#!/usr/bin/env bash
# collect-context.sh — збирає контекст усієї кодової бази в один Markdown-файл.
# Запуск з кореня проєкту:  bash collect-context.sh [вихідний_файл]
# За замовчуванням результат: project_context.md

set -u
ROOT="$(pwd)"
OUT="${1:-project_context.md}"
MAX_FILE_BYTES=200000          # файли більші за цей розмір обрізаються
MAX_LOCK_LINES=0               # 0 = lock-файли не включати вмістом (лише згадка)

# Каталоги, які не потрібні
EXCLUDE_DIRS=(node_modules .git bin obj dist build out .angular .vs .vscode .idea
              coverage .next .cache __pycache__ .venv venv packages TestResults .nuget)
# Файли, які не включаємо вмістом (великі/згенеровані/секрети)
EXCLUDE_FILES=("package-lock.json" "yarn.lock" "pnpm-lock.yaml" "$OUT"
               "collect-context.sh" "*.min.js" "*.map" "*.dll" "*.exe" "*.pdb"
               "*.png" "*.jpg" "*.jpeg" "*.gif" "*.ico" "*.svg" "*.woff" "*.woff2"
               "*.ttf" "*.eot" "*.pdf" "*.zip" "*.docx" "*.xlsx" "*.pptx" "*.mp4"
               "*.db" "*.sqlite" "*.sqlite3" ".env" ".env.*" "*.pfx" "*.pem" "*.key")

# ---------- допоміжні функції ----------
prune_args() {
  local first=1
  for d in "${EXCLUDE_DIRS[@]}"; do
    if [ $first -eq 1 ]; then printf -- "-name %q" "$d"; first=0
    else printf -- " -o -name %q" "$d"; fi
  done
}

list_files() {
  # Вивід: відносні шляхи текстових файлів
  eval "find . \\( -type d \\( $(prune_args) \\) -prune \\) -o -type f -print" \
    | sed 's|^\./||' | sort | while IFS= read -r f; do
      skip=0
      base="$(basename "$f")"
      for pat in "${EXCLUDE_FILES[@]}"; do
        case "$base" in $pat) skip=1; break;; esac
      done
      [ $skip -eq 1 ] && continue
      # пропускаємо бінарні файли
      if ! grep -Iq . "$f" 2>/dev/null && [ -s "$f" ]; then continue; fi
      echo "$f"
    done
}

lang_of() {
  case "${1##*.}" in
    cs) echo csharp;; ts) echo typescript;; tsx) echo tsx;; js|mjs|cjs) echo javascript;;
    jsx) echo jsx;; json) echo json;; html) echo html;; css) echo css;; scss) echo scss;;
    md) echo markdown;; sh) echo bash;; csproj|xml|config|sln|slnx) echo xml;;
    yml|yaml) echo yaml;; http) echo http;; sql) echo sql;; ps1) echo powershell;;
    *) echo "";;
  esac
}

# ---------- початок звіту ----------
{
echo "# Контекст кодової бази"
echo
echo "- Дата збору: $(date '+%Y-%m-%d %H:%M:%S')"
echo "- Корінь: \`$ROOT\`"
echo "- Хост: $(uname -srm)"
echo

# ---------- Git ----------
echo "## 1. Git"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo '```'
  echo "Гілка: $(git rev-parse --abbrev-ref HEAD 2>/dev/null)"
  echo "Remote:"; git remote -v 2>/dev/null
  echo; echo "Останні 15 комітів:"; git log --oneline -15 2>/dev/null
  echo; echo "Статус:"; git status --short 2>/dev/null | head -50
  echo '```'
else
  echo "Не є git-репозиторієм."
fi
echo

# ---------- Версії інструментів ----------
echo "## 2. Середовище та версії інструментів"
echo '```'
for cmd in "dotnet --version" "node --version" "npm --version" "npx --no-install ng version"; do
  printf '$ %s\n' "$cmd"
  eval "$cmd" 2>&1 | grep -v '^$' | head -25
  echo
done
echo '```'
echo

# ---------- Дерево каталогів ----------
echo "## 3. Структура проєкту (без node_modules, bin, obj, dist, .git тощо)"
echo '```'
if command -v tree >/dev/null 2>&1; then
  tree -a -I "$(IFS='|'; echo "${EXCLUDE_DIRS[*]}")" --dirsfirst 2>/dev/null
else
  list_files
fi
echo '```'
echo

# ---------- Статистика ----------
echo "## 4. Статистика"
echo '```'
echo "Файлів (включених): $(list_files | wc -l)"
echo "Рядків загалом: $(list_files | xargs -r -d '\n' cat 2>/dev/null | wc -l)"
echo
echo "За розширеннями:"
list_files | sed -E 's/.*\.([^./]+)$/\1/' | sort | uniq -c | sort -rn
echo '```'
echo

# ---------- Технології ----------
echo "## 5. Технології та залежності"
echo
echo "### Файли проєктів .NET (*.csproj)"
find . \( -type d \( -name node_modules -o -name bin -o -name obj -o -name .git \) -prune \) -o -name '*.csproj' -print | sort | while IFS= read -r f; do
  echo "**$f**"; echo '```xml'; cat "$f"; echo '```'
done
echo
echo "### package.json (усі)"
find . \( -type d \( -name node_modules -o -name .git -o -name dist \) -prune \) -o -name 'package.json' -print | sort | while IFS= read -r f; do
  echo "**$f**"; echo '```json'; cat "$f"; echo '```'
done
echo
echo "### Конфігурації (angular.json, tsconfig*, vite.config.*, proxy.conf.json, launchSettings, appsettings*)"
find . \( -type d \( -name node_modules -o -name .git -o -name dist -o -name bin -o -name obj -o -name .angular \) -prune \) -o \
  \( -name 'angular.json' -o -name 'tsconfig*.json' -o -name 'vite.config.*' -o -name 'proxy.conf.json' \
     -o -name 'launchSettings.json' -o -name 'appsettings*.json' -o -name 'eslint.config.*' -o -name '.eslintrc*' \
     -o -name '.prettierrc*' -o -name 'Dockerfile*' -o -name 'docker-compose*.yml' \) -print | sort | while IFS= read -r f; do
  echo "**$f**"; echo "\`\`\`$(lang_of "$f")"; head -c "$MAX_FILE_BYTES" "$f"; echo; echo '```'
done
echo

# ---------- API-ендпоінти ----------
echo "## 6. API-ендпоінти (знайдено за атрибутами та Map*)"
echo '```'
grep -rnE '\[(Http(Get|Post|Put|Patch|Delete)|Route|ApiController)|app\.Map(Get|Post|Put|Delete|Controllers)|MapGroup' \
  --include='*.cs' --exclude-dir=bin --exclude-dir=obj . 2>/dev/null
echo '```'
echo
echo "## 7. Angular/React: компоненти, сервіси, маршрути"
echo '```'
grep -rnE '@Component|@Injectable|@NgModule|createRoot|<Route |provideRouter|provideHttpClient|useState\(|useEffect\(|signal\(|inject\(' \
  --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' \
  --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.angular . 2>/dev/null | head -300
echo '```'
echo

# ---------- Документація ----------
echo "## 8. Документація (README та docs/)"
for f in $(list_files | grep -Ei '(^|/)readme\.md$|^docs/'); do
  echo "### $f"; echo '```markdown'; head -c "$MAX_FILE_BYTES" "$f"; echo; echo '```'
done
echo

# ---------- Вміст усіх файлів ----------
echo "## 9. Вміст усіх файлів"
echo
echo "_Lock-файли (package-lock.json тощо), зображення та бінарні файли пропущено._"
echo
list_files | while IFS= read -r f; do
  size=$(wc -c < "$f")
  echo "### \`$f\`  ($size байт)"
  echo "\`\`\`$(lang_of "$f")"
  if [ "$size" -gt "$MAX_FILE_BYTES" ]; then
    head -c "$MAX_FILE_BYTES" "$f"; echo; echo "... [файл обрізано: показано перші $MAX_FILE_BYTES байт з $size]"
  else
    cat "$f"; echo
  fi
  echo '```'
  echo
done
} > "$OUT" 2>/dev/null

echo "Готово: $OUT ($(wc -c < "$OUT") байт, $(wc -l < "$OUT") рядків)"
echo "Файл не містить node_modules, bin/obj, .git, lock-файлів і .env. Перевірте його на секрети перед передачею."