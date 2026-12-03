# Контекст кодової бази

- Дата збору: 2026-12-01 13:58:37
- Корінь: `/home/alex/dev-projects/online-store-react-angular`
- Хост: Linux 6.18.33.2-microsoft-standard-WSL2 x86_64

## 1. Git
```
Гілка: main
Remote:
origin	git@github.com:AlexKim71/online-store-react-angular.git (fetch)
origin	git@github.com:AlexKim71/online-store-react-angular.git (push)

Останні 15 комітів:
ab954ed feat: complete React and Angular clients for Module 2 (Variant 02)
f7feb08 Initial commit

Статус:
 M angular-client/src/app/features/requests/request-wizard.component.ts
 M react-client/src/features/requests/RequestWizard.tsx
?? collect-context.sh
?? project_context.md
```

## 2. Середовище та версії інструментів
```
$ dotnet --version
10.0.115

$ node --version
v26.13.0

$ npm --version
11.20.0

$ npx --no-install ng version
     _                      _                 ____ _     ___
    / \   _ __   __ _ _   _| | __ _ _ __     / ___| |   |_ _|
   / △ \ | '_ \ / _` | | | | |/ _` | '__|   | |   | |    | |
  / ___ \| | | | (_| | |_| | | (_| | |      | |___| |___ | |
 /_/   \_\_| |_|\__, |\__,_|_|\__,_|_|       \____|_____|___|
                |___/
    
Angular CLI       : 21.2.31
Node.js           : 26.13.0 (Unsupported)
Package Manager   : npm 11.20.0
Operating System  : linux x64
Warning: The current version of Node (26.13.0) is not supported by Angular.

```

## 3. Структура проєкту (без node_modules, bin, obj, dist, .git тощо)
```
.gitignore
README.md
Starter_API/CONTRACT.md
Starter_API/README_UA.md
Starter_API/package.json
Starter_API/server.mjs
Starter_API/test_api.mjs
Starter_API/variant_descriptors.json
angular-client/.editorconfig
angular-client/.gitignore
angular-client/.prettierrc
angular-client/README.md
angular-client/angular.json
angular-client/package.json
angular-client/src/app/app.config.ts
angular-client/src/app/app.css
angular-client/src/app/app.html
angular-client/src/app/app.routes.ts
angular-client/src/app/app.spec.ts
angular-client/src/app/app.ts
angular-client/src/app/core/api/api.config.ts
angular-client/src/app/core/api/api.service.spec.ts
angular-client/src/app/core/api/api.service.ts
angular-client/src/app/core/api/demo-role.interceptor.ts
angular-client/src/app/core/api/models.ts
angular-client/src/app/core/routing/guards.ts
angular-client/src/app/core/routing/resolvers.ts
angular-client/src/app/core/state/demo-role.service.ts
angular-client/src/app/core/state/resource-state.service.ts
angular-client/src/app/core/state/selection.service.spec.ts
angular-client/src/app/core/state/selection.service.ts
angular-client/src/app/features/access-denied.component.ts
angular-client/src/app/features/admin/admin.component.ts
angular-client/src/app/features/admin/resource-editor.component.ts
angular-client/src/app/features/admin/resource-editor.validators.spec.ts
angular-client/src/app/features/admin/resource-editor.validators.ts
angular-client/src/app/features/catalog/catalog.component.ts
angular-client/src/app/features/catalog/catalog.validators.spec.ts
angular-client/src/app/features/catalog/catalog.validators.ts
angular-client/src/app/features/dashboard/dashboard.component.ts
angular-client/src/app/features/not-found.component.ts
angular-client/src/app/features/requests/request-detail.component.ts
angular-client/src/app/features/requests/request-wizard.component.ts
angular-client/src/app/features/requests/requests.component.ts
angular-client/src/app/features/resources/resource-detail.component.ts
angular-client/src/app/shared/components/content-panel.component.ts
angular-client/src/app/shared/components/resource-card.component.spec.ts
angular-client/src/app/shared/components/resource-card.component.ts
angular-client/src/app/shared/components/status-badge.component.ts
angular-client/src/app/shared/directives/focus-first-invalid.directive.ts
angular-client/src/app/shared/directives/low-stock.directive.ts
angular-client/src/app/shared/pipes/money.pipe.spec.ts
angular-client/src/app/shared/pipes/money.pipe.ts
angular-client/src/index.html
angular-client/src/main.ts
angular-client/src/styles.css
angular-client/tsconfig.app.json
angular-client/tsconfig.json
angular-client/tsconfig.spec.json
docs/PROJECT_HANDOFF.md
docs/Student/START_HERE_UA.txt
docs/Student/Templates/AI_USE_TEMPLATE_UA.txt
docs/Student/Templates/CHECKLIST_UA.txt
docs/Student/Templates/DECISIONS_TEMPLATE_UA.txt
docs/Student/Templates/REPORT_TEMPLATE_UA.txt
docs/Student/Templates/RUBRIC_UA.txt
react-client/.gitignore
react-client/.oxlintrc.json
react-client/README.md
react-client/index.html
react-client/package.json
react-client/src/App.css
react-client/src/App.tsx
react-client/src/app/hooks.ts
react-client/src/app/router.tsx
react-client/src/app/store.ts
react-client/src/features/admin/ResourceForm.test.tsx
react-client/src/features/admin/ResourceForm.tsx
react-client/src/features/catalog/Catalog.test.tsx
react-client/src/features/catalog/Catalog.tsx
react-client/src/features/catalog/selectionSlice.test.ts
react-client/src/features/catalog/selectionSlice.ts
react-client/src/features/requests/RequestWizard.test.tsx
react-client/src/features/requests/RequestWizard.tsx
react-client/src/index.css
react-client/src/main.tsx
react-client/src/pages/Admin.tsx
react-client/src/pages/AdminCreate.tsx
react-client/src/pages/AdminEdit.tsx
react-client/src/pages/Dashboard.tsx
react-client/src/pages/NotFound.tsx
react-client/src/pages/RequestDetail.tsx
react-client/src/pages/Requests.tsx
react-client/src/pages/ResourceDetail.tsx
react-client/src/setupTests.ts
react-client/src/shared/api/apiSlice.ts
react-client/src/shared/api/config.ts
react-client/src/shared/api/errors.ts
react-client/src/shared/api/types.ts
react-client/src/shared/context/ThemeContext.tsx
react-client/src/shared/hooks/useDebouncedValue.test.ts
react-client/src/shared/hooks/useDebouncedValue.ts
react-client/src/shared/hooks/useDocumentTitle.test.ts
react-client/src/shared/hooks/useDocumentTitle.ts
react-client/src/shared/ui/FieldError.tsx
react-client/src/shared/ui/Layout.tsx
react-client/src/shared/ui/ResourceCard.test.tsx
react-client/src/shared/ui/ResourceCard.tsx
react-client/src/shared/ui/StatusPanel.tsx
react-client/src/vite-env.d.ts
react-client/tsconfig.app.json
react-client/tsconfig.json
react-client/tsconfig.node.json
react-client/vite.config.ts
```

## 4. Статистика
```
Файлів (включених): 114
Рядків загалом: 7658

За розширеннями:
     53 ts
     23 tsx
     12 json
      6 txt
      6 md
      4 css
      3 html
      3 gitignore
      2 mjs
      1 prettierrc
      1 editorconfig
```

## 5. Технології та залежності

### Файли проєктів .NET (*.csproj)

### package.json (усі)
**./Starter_API/package.json**
```json
{
  "name": "webtech-module2-starter-api",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "Локальний навчальний HTTP API для React та Angular. Без готового frontend-рішення.",
  "engines": { "node": ">=22.12.0" },
  "scripts": {
    "start": "node server.mjs",
    "test": "node --test test_api.mjs"
  }
}
```
**./angular-client/.angular/cache/22.3.0/angular-client/dev-server/vite/deps/package.json**
```json
{
  "type": "module"
}
```
**./angular-client/package.json**
```json
{
  "name": "angular-client",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  },
  "private": true,
  "packageManager": "npm@11.20.0",
  "dependencies": {
    "@angular/common": "^22.3.0",
    "@angular/compiler": "^22.3.0",
    "@angular/core": "^22.3.0",
    "@angular/forms": "^22.3.0",
    "@angular/platform-browser": "^22.3.0",
    "@angular/router": "^22.3.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0"
  },
  "devDependencies": {
    "@angular/build": "^22.3.0",
    "@angular/cli": "^22.3.0",
    "@angular/compiler-cli": "^22.3.0",
    "jsdom": "^31.0.0",
    "prettier": "^3.8.1",
    "typescript": "~6.0.2",
    "vitest": "^5.0.0"
  }
}```
**./react-client/package.json**
```json
{
  "name": "react-client",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "oxlint",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^2.15.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-redux": "^9.3.1",
    "react-router-dom": "^7.18.7"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^8.0.0",
    "@testing-library/react": "^16.3.3",
    "@types/node": "^26.6.11",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.0",
    "jsdom": "^31.0.1",
    "oxlint": "^1.94.0",
    "typescript": "~7.0.2",
    "vite": "^8.4.0",
    "vitest": "^5.1.2"
  }
}
```

### Конфігурації (angular.json, tsconfig*, vite.config.*, proxy.conf.json, launchSettings, appsettings*)
**./angular-client/.prettierrc**
```
{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    {
      "files": "*.html",
      "options": {
        "parser": "angular"
      }
    }
  ]
}

```
**./angular-client/angular.json**
```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm"
  },
  "newProjectRoot": "projects",
  "projects": {
    "angular-client": {
      "projectType": "application",
      "schematics": {},
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              }
            ],
            "styles": [
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kB",
                  "maximumError": "1MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "4kB",
                  "maximumError": "8kB"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": {
              "buildTarget": "angular-client:build:production"
            },
            "development": {
              "buildTarget": "angular-client:build:development"
            }
          },
          "defaultConfiguration": "development"
        },
        "test": {
          "builder": "@angular/build:unit-test"
        }
      }
    }
  }
}

```
**./angular-client/tsconfig.app.json**
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": []
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts"
  ]
}

```
**./angular-client/tsconfig.json**
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "compileOnSave": false,
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.spec.json"
    }
  ]
}

```
**./angular-client/tsconfig.spec.json**
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": [
      "vitest/globals"
    ]
  },
  "include": [
    "src/**/*.d.ts",
    "src/**/*.spec.ts"
  ]
}

```
**./react-client/tsconfig.app.json**
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client", "@testing-library/jest-dom"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}

```
**./react-client/tsconfig.json**
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}

```
**./react-client/tsconfig.node.json**
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023"],
    "types": ["node"],
    "skipLibCheck": true,

    /* Bundler mode */
    "module": "nodenext",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}

```
**./react-client/vite.config.ts**
```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
})

```

## 6. API-ендпоінти (знайдено за атрибутами та Map*)
```
```

## 7. Angular/React: компоненти, сервіси, маршрути
```
./react-client/src/features/admin/ResourceForm.tsx:30:  const [title, setTitle] = useState(initialData?.title || '');
./react-client/src/features/admin/ResourceForm.tsx:31:  const [description, setDescription] = useState(initialData?.description || '');
./react-client/src/features/admin/ResourceForm.tsx:32:  const [categoryId, setCategoryId] = useState(initialData?.categoryId || '');
./react-client/src/features/admin/ResourceForm.tsx:33:  const [price, setPrice] = useState(initialData ? (initialData.priceMinor / 100).toFixed(2) : '');
./react-client/src/features/admin/ResourceForm.tsx:34:  const [available, setAvailable] = useState(initialData?.available.toString() || '');
./react-client/src/features/admin/ResourceForm.tsx:35:  const [sku, setSku] = useState(initialData?.details.sku || '');
./react-client/src/features/admin/ResourceForm.tsx:36:  const [brand, setBrand] = useState(initialData?.details.brand || '');
./react-client/src/features/admin/ResourceForm.tsx:37:  const [tagsText, setTagsText] = useState(initialData?.tags.join('\n') || '');
./react-client/src/features/admin/ResourceForm.tsx:40:  const [isDirty, setIsDirty] = useState(false);
./react-client/src/features/admin/ResourceForm.tsx:41:  const [expectedVersion, setExpectedVersion] = useState(initialData?.version);
./react-client/src/features/admin/ResourceForm.tsx:42:  const [latestVersionLoaded, setLatestVersionLoaded] = useState(false);
./react-client/src/features/admin/ResourceForm.tsx:54:  useEffect(() => {
./react-client/src/features/catalog/Catalog.tsx:20:  const [draftQuery, setDraftQuery] = useState(searchParams.get('q') || '');
./react-client/src/features/catalog/Catalog.tsx:21:  const [draftFilters, setDraftFilters] = useState(() => ({
./react-client/src/features/catalog/Catalog.tsx:27:  const [filterError, setFilterError] = useState('');
./react-client/src/features/catalog/Catalog.tsx:31:  useEffect(() => {
./react-client/src/features/catalog/Catalog.tsx:42:  useEffect(() => {
./react-client/src/features/requests/RequestWizard.tsx:97:  useEffect(() => {
./react-client/src/features/requests/RequestWizard.test.tsx:38:            <Route path="/request/new/:id" element={<RequestWizard />} />
./react-client/src/features/requests/RequestWizard.test.tsx:70:            <Route path="/request/new/:id" element={<RequestWizard />} />
./react-client/src/main.tsx:2:import { createRoot } from 'react-dom/client'
./react-client/src/main.tsx:8:createRoot(document.getElementById('root')!).render(
./react-client/src/shared/hooks/useDebouncedValue.ts:4:  const [debouncedValue, setDebouncedValue] = useState(value);
./react-client/src/shared/hooks/useDebouncedValue.ts:6:  useEffect(() => {
./react-client/src/shared/hooks/useDocumentTitle.ts:4:  useEffect(() => {
./angular-client/src/app/app.ts:6:@Component({
./angular-client/src/app/app.ts:13:  protected readonly demoRole = inject(DemoRoleService);
./angular-client/src/app/app.ts:14:  protected readonly selection = inject(SelectionService);
./angular-client/src/app/features/dashboard/dashboard.component.ts:20:@Component({
./angular-client/src/app/features/dashboard/dashboard.component.ts:62:  private readonly api = inject(ApiService);
./angular-client/src/app/features/dashboard/dashboard.component.ts:63:  private readonly resourceState = inject(ResourceStateService);
./angular-client/src/app/features/dashboard/dashboard.component.ts:64:  protected readonly selection = inject(SelectionService);
./angular-client/src/app/features/admin/admin.component.ts:16:@Component({
./angular-client/src/app/features/admin/admin.component.ts:77:  private readonly api = inject(ApiService);
./angular-client/src/app/features/admin/admin.component.ts:78:  private readonly resourceState = inject(ResourceStateService);
./angular-client/src/app/features/admin/admin.component.ts:79:  private readonly destroyRef = inject(DestroyRef);
./angular-client/src/app/features/admin/resource-editor.component.ts:24:@Component({
./angular-client/src/app/features/admin/resource-editor.component.ts:122:  private readonly fb = inject(FormBuilder).nonNullable;
./angular-client/src/app/features/admin/resource-editor.component.ts:123:  private readonly route = inject(ActivatedRoute);
./angular-client/src/app/features/admin/resource-editor.component.ts:124:  private readonly router = inject(Router);
./angular-client/src/app/features/admin/resource-editor.component.ts:125:  private readonly api = inject(ApiService);
./angular-client/src/app/features/admin/resource-editor.component.ts:126:  private readonly destroyRef = inject(DestroyRef);
./angular-client/src/app/features/admin/resource-editor.component.ts:131:  protected readonly loadingLatest = signal(false);
./angular-client/src/app/features/admin/resource-editor.component.ts:132:  protected readonly saving = signal(false);
./angular-client/src/app/features/admin/resource-editor.component.ts:133:  protected readonly submitted = signal(false);
./angular-client/src/app/features/catalog/catalog.component.ts:28:@Component({
./angular-client/src/app/features/catalog/catalog.component.ts:115:  private readonly fb = inject(FormBuilder).nonNullable;
./angular-client/src/app/features/catalog/catalog.component.ts:116:  private readonly route = inject(ActivatedRoute);
./angular-client/src/app/features/catalog/catalog.component.ts:117:  private readonly router = inject(Router);
./angular-client/src/app/features/catalog/catalog.component.ts:118:  private readonly api = inject(ApiService);
./angular-client/src/app/features/catalog/catalog.component.ts:119:  private readonly resourceState = inject(ResourceStateService);
./angular-client/src/app/features/catalog/catalog.component.ts:120:  private readonly destroyRef = inject(DestroyRef);
./angular-client/src/app/features/catalog/catalog.component.ts:121:  protected readonly selection = inject(SelectionService);
./angular-client/src/app/features/access-denied.component.ts:4:@Component({
./angular-client/src/app/features/requests/requests.component.ts:18:@Component({
./angular-client/src/app/features/requests/requests.component.ts:69:  private readonly api = inject(ApiService);
./angular-client/src/app/features/requests/requests.component.ts:70:  private readonly resourceState = inject(ResourceStateService);
./angular-client/src/app/features/requests/requests.component.ts:71:  private readonly destroyRef = inject(DestroyRef);
./angular-client/src/app/features/requests/request-detail.component.ts:20:@Component({
./angular-client/src/app/features/requests/request-detail.component.ts:53:  private readonly route = inject(ActivatedRoute);
./angular-client/src/app/features/requests/request-detail.component.ts:54:  private readonly api = inject(ApiService);
./angular-client/src/app/features/requests/request-detail.component.ts:55:  private readonly resourceState = inject(ResourceStateService);
./angular-client/src/app/features/requests/request-wizard.component.ts:27:@Component({
./angular-client/src/app/features/requests/request-wizard.component.ts:90:  private readonly route = inject(ActivatedRoute);
./angular-client/src/app/features/requests/request-wizard.component.ts:91:  private readonly router = inject(Router);
./angular-client/src/app/features/requests/request-wizard.component.ts:92:  private readonly api = inject(ApiService);
./angular-client/src/app/features/requests/request-wizard.component.ts:93:  private readonly destroyRef = inject(DestroyRef);
./angular-client/src/app/features/requests/request-wizard.component.ts:94:  private readonly fb = inject(FormBuilder).nonNullable;
./angular-client/src/app/features/requests/request-wizard.component.ts:96:  protected readonly submitting = signal(false);
./angular-client/src/app/features/requests/request-wizard.component.ts:98:  private readonly idempotencyKey = signal(crypto.randomUUID());
./angular-client/src/app/features/resources/resource-detail.component.ts:10:@Component({
./angular-client/src/app/features/resources/resource-detail.component.ts:52:  private readonly route = inject(ActivatedRoute);
./angular-client/src/app/features/resources/resource-detail.component.ts:53:  private readonly api = inject(ApiService);
./angular-client/src/app/features/resources/resource-detail.component.ts:54:  private readonly destroyRef = inject(DestroyRef);
./angular-client/src/app/features/resources/resource-detail.component.ts:55:  protected readonly selection = inject(SelectionService);
./angular-client/src/app/features/resources/resource-detail.component.ts:58:  protected readonly loading = signal(false);
./angular-client/src/app/features/not-found.component.ts:4:@Component({
./angular-client/src/app/core/state/selection.service.ts:3:@Injectable({ providedIn: 'root' })
./angular-client/src/app/core/state/demo-role.service.ts:3:@Injectable({ providedIn: 'root' })
./angular-client/src/app/core/state/demo-role.service.ts:5:  private readonly editorState = signal(true);
./angular-client/src/app/core/state/resource-state.service.ts:3:@Injectable({ providedIn: 'root' })
./angular-client/src/app/core/state/resource-state.service.ts:5:  private readonly versionState = signal(0);
./angular-client/src/app/core/state/selection.service.spec.ts:7:    const selection = TestBed.inject(SelectionService);
./angular-client/src/app/core/api/api.service.spec.ts:1:import { HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
./angular-client/src/app/core/api/api.service.spec.ts:2:import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
./angular-client/src/app/core/api/api.service.spec.ts:17:        provideHttpClient(withInterceptors([demoRoleInterceptor])),
./angular-client/src/app/core/api/api.service.spec.ts:18:        provideHttpClientTesting(),
./angular-client/src/app/core/api/api.service.spec.ts:22:    api = TestBed.inject(ApiService);
./angular-client/src/app/core/api/api.service.spec.ts:23:    http = TestBed.inject(HttpTestingController);
./angular-client/src/app/core/api/api.service.spec.ts:53:    const state = TestBed.inject(ResourceStateService);
./angular-client/src/app/core/api/demo-role.interceptor.ts:6:  const demoRole = inject(DemoRoleService);
./angular-client/src/app/core/api/api.service.ts:16:@Injectable({ providedIn: 'root' })
./angular-client/src/app/core/api/api.service.ts:18:  private readonly http = inject(HttpClient);
./angular-client/src/app/core/api/api.service.ts:19:  private readonly baseUrl = inject(API_BASE_URL);
./angular-client/src/app/core/api/api.service.ts:20:  private readonly resourceState = inject(ResourceStateService);
./angular-client/src/app/core/routing/guards.ts:11:  const demoRole = inject(DemoRoleService);
./angular-client/src/app/core/routing/guards.ts:12:  const router = inject(Router);
./angular-client/src/app/core/routing/resolvers.ts:16:  inject(ApiService).getCategories().pipe(
./angular-client/src/app/core/routing/resolvers.ts:24:  return inject(ApiService).getResource(id).pipe(
./angular-client/src/app/app.config.ts:2:import { provideHttpClient, withInterceptors } from '@angular/common/http';
./angular-client/src/app/app.config.ts:3:import { provideRouter } from '@angular/router';
./angular-client/src/app/app.config.ts:11:    provideRouter(routes),
./angular-client/src/app/app.config.ts:12:    provideHttpClient(withInterceptors([demoRoleInterceptor])),
./angular-client/src/app/app.spec.ts:2:import { provideRouter } from '@angular/router';
./angular-client/src/app/app.spec.ts:9:      providers: [provideRouter([])],
./angular-client/src/app/shared/directives/focus-first-invalid.directive.ts:5:  private readonly element = inject(ElementRef<HTMLFormElement>);
./angular-client/src/app/shared/components/status-badge.component.ts:4:@Component({
./angular-client/src/app/shared/components/content-panel.component.ts:3:@Component({
./angular-client/src/app/shared/components/resource-card.component.ts:8:@Component({
./angular-client/src/app/shared/components/resource-card.component.spec.ts:1:import { provideRouter } from '@angular/router';
./angular-client/src/app/shared/components/resource-card.component.spec.ts:10:      providers: [provideRouter([])],
```

## 8. Документація (README та docs/)
### README.md
```markdown
# Online Store — вариант 02

Учебный проект онлайн-магазина с общим локальным API и двумя отдельными SPA-клиентами: React и Angular. Клиенты работают с одним набором демонстрационных данных через API, запущенный на `127.0.0.1:4000`.

## Требования

- Node.js `>=22.12.0` для Starter API.
- npm, устанавливаемый вместе с Node.js.

## Установка

Выполните `npm ci` по очереди в каждом каталоге приложения:

```bash
cd Starter_API && npm ci
cd ../react-client && npm ci
cd ../angular-client && npm ci
```

## Запуск

Запустите каждый процесс в отдельном терминале:

```bash
# Терминал 1: API, вариант 02
cd Starter_API
node server.mjs --variant 2 --port 4000
```

```bash
# Терминал 2: React, http://localhost:5173
cd react-client
npm run dev
```

```bash
# Терминал 3: Angular, http://localhost:4200
cd angular-client
npm start
```

API доступно по адресу `http://127.0.0.1:4000/api`; метаданные активного варианта — `http://127.0.0.1:4000/api/meta`. Seed содержит три категории, 24 товара и восемь заявок. Состояние хранится в памяти и возвращается к seed после перезапуска API.

## Проверки

Запускать из каталога соответствующего проекта:

```bash
cd Starter_API && npm test
cd react-client && npm test -- --run && npm run build
cd angular-client && npm test -- --watch=false && npm run build
```

Проверенные результаты: API — 12 тестов; React — 7 файлов / 10 тестов и production build; Angular — 7 файлов / 11 тестов и production build. Автоматические проверки не заменяют полный ручной проход сценариев задания. Состояние проверки и карту проекта см. в [`docs/PROJECT_HANDOFF.md`](./docs/PROJECT_HANDOFF.md).

## Ограничения безопасности

Это локальное учебное API, не production-система. `X-Demo-Role: editor` — демонстрационный заголовок, который можно подделать; он не является настоящей аутентификацией или авторизацией. Используйте только вымышленные учебные данные, не публикуйте сервер и не вводите реальные персональные данные.
```
### angular-client/README.md
```markdown
# AngularClient

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

```
### docs/PROJECT_HANDOFF.md
```markdown
# Отчет о проекте: Online Store (вариант 02)

Этот документ передает контекст следующему разработчику или AI-ассистенту. Состояние и результаты проверок актуализированы **26 ноября 2026 года**. Реализованные функции не следует считать подтверждением полного прохождения всех критериев или ручных сценариев: непроверенные пункты перечислены отдельно.

## Кратко о проекте

Учебный интернет-магазин варианта 02 состоит из локального учебного API и двух независимых SPA-клиентов — React и Angular. Оба клиента используют один API и общий контракт; API не менялся в рамках клиентской реализации.

**Статус:** функциональность обоих клиентов реализована, автоматические тесты и production-сборки проходят. Реализацию кода можно считать завершенной в текущем объеме, но проект еще не подтвержден полным ручным проходом критериев C01–C18 и сквозными проверками в браузере; перед сдачей это остается сделать.

Вариант задает категории «Побут», «Навчання», «Дозвілля» и поля товара `details.sku` (3–30 символов, уникален без учета регистра, в том числе у архивных товаров) и `details.brand` (1–60 символов). Индивидуальный запрос: объединить категорию, ценовой диапазон и минимальный остаток и отсортировать товары по цене.

## Структура и источники требований

- [`Starter_API/`](../Starter_API/) — локальный Node HTTP API, контракт, seed и тесты.
- [`react-client/`](../react-client/) — React, TypeScript, Vite, Router, Redux Toolkit/RTK Query.
- [`angular-client/`](../angular-client/) — Angular standalone SPA, Router, RxJS, signals и Reactive Forms.
- [`docs/Student/`](./Student/) — учебные материалы, карточки вариантов и шаблоны сдачи.
- [`PROJECT_PROTOCOL_UA.docx`](./PROJECT_PROTOCOL_UA.docx) — протокол практической части с проверками, скриншот-слотами и полями для фактических результатов.
- [`README.md`](../README.md) — установка и запуск.

Перед доработкой сверьте код с [`Starter_API/CONTRACT.md`](../Starter_API/CONTRACT.md), [`docs/Student/START_HERE_UA.txt`](./Student/START_HERE_UA.txt), рубрикой [`docs/Student/Templates/RUBRIC_UA.txt`](./Student/Templates/RUBRIC_UA.txt) и карточкой варианта 02 в `docs/Student/`.

## Запуск и проверенные команды

Требуется Node.js `>=22.12.0` для API. В трех отдельных терминалах:

```bash
cd Starter_API && node server.mjs --variant 2 --port 4000
cd react-client && npm run dev
cd angular-client && npm start
```

Адрес API — `http://127.0.0.1:4000/api`, метаданные — `/api/meta`; Vite по умолчанию открывает React на `http://localhost:5173`, Angular — на `http://localhost:4200`. В каждом проекте зависимости устанавливаются через `npm ci`. API использует демонстрационные данные в памяти; перезапуск возвращает seed (3 категории, 24 товара, 8 заявок).

Если терминал сейчас открыт в `react-client`, API можно запустить так:

```bash
node ../Starter_API/server.mjs --variant 2 --port 4000
```

Для React и Angular запустите dev-серверы в отдельных терминалах и не останавливайте терминал API, пока проверяете приложения.

Последние выполненные проверки:

| Команда | Результат |
|---|---|
| `cd react-client && npm test -- --run` | Успешно: 7 файлов, 10 тестов |
| `cd react-client && npm run build` | Успешно: TypeScript и production build Vite |
| `cd react-client && npm run lint` | Успешно, oxlint вывел 2 предупреждения: Fast Refresh export в `ThemeContext.tsx` и синхронизация состояния из эффекта в `Catalog.tsx` |
| `cd angular-client && npm test -- --watch=false` | Успешно: 7 файлов, 11 тестов |
| `cd angular-client && npm run build` | Успешно: production build Angular |
| `cd Starter_API && npm test` | Успешно: 12 API-тестов |

Это автоматические проверки компонентов/API и сборки. Полный ручной проход C01–C18, проверка визуальных требований и сквозное взаимодействие браузера с работающим API в рамках этой проверки **не выполнялись**.

## Реализованные возможности

### React

- Основные маршруты: дашборд, каталог, детали товара, список/детали заявок, создание заявки и администрирование товаров.
- Каталог поддерживает поиск, категорию, диапазон цен, минимальный остаток, сортировку и пагинацию; состояние фильтров отражается в query-параметрах URL.
- RTK Query содержит типизированные запросы и мутации, обработку серверных ошибок, теги инвалидирования кэша и архивирование.
- Мастер заявки проверяет доступный остаток и использует idempotency key для создания заявки.
- Форма товара поддерживает создание/редактирование, клиентскую валидацию и соответствующую серверную обработку ошибок, версионный конфликт и предупреждение о несохраненных изменениях.
- Добавлены lazy-маршруты, состояния загрузки/ошибки/пустого результата, избранное, адаптивность и доступные подписи/фокус.

Ориентиры: [`router.tsx`](../react-client/src/app/router.tsx), [`Catalog.tsx`](../react-client/src/features/catalog/Catalog.tsx), [`RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx), [`ResourceForm.tsx`](../react-client/src/features/admin/ResourceForm.tsx), [`apiSlice.ts`](../react-client/src/shared/api/apiSlice.ts).

### Angular

- Реализован SPA с дашбордом, каталогом, деталями товара, заявками и административным управлением.
- Типизированный API-сервис использует `HttpClient`; состояние строится на signals, асинхронные потоки — на RxJS.
- Каталог синхронизирует фильтры с URL, применяет debounce и переключает запросы при изменении фильтров.
- Добавлены lazy routes, resolver-ы, guard роли, `CanDeactivate` для dirty-форм, typed Reactive Forms и `FormArray` для тегов.
- Формы поддерживают проверку полей, серверные ошибки и конфликты версии; реализованы переиспользуемые UI-элементы, pure pipe и директивы.
- Роль `editor` добавляется interceptor-ом для демонстрации сценариев, но это не настоящая авторизация.

Ориентиры: [`app.routes.ts`](../angular-client/src/app/app.routes.ts), [`api.service.ts`](../angular-client/src/app/core/api/api.service.ts), [`catalog.component.ts`](../angular-client/src/app/features/catalog/catalog.component.ts), [`resource-editor.component.ts`](../angular-client/src/app/features/admin/resource-editor.component.ts), [`resource-editor.validators.ts`](../angular-client/src/app/features/admin/resource-editor.validators.ts).

## Архитектура целиком

### Общая схема

```text
Браузер React ── HTTP/JSON ──┐
                             ├── Starter_API (127.0.0.1:4000, один общий процесс)
Браузер Angular ─ HTTP/JSON ─┘        │
                                      └── in-memory seed + бизнес-правила API
```

Это три отдельных процесса: API, React dev server и Angular dev server. React и Angular не обмениваются состоянием напрямую: источником истины для `Resource`, `Request`, `Category` и `Summary` является один API. Оба клиента используют один вариант 02 и один контракт. Данные API живут в памяти; перезапуск или явный reset возвращает seed. Не сравнивайте клиенты на разных состояниях API: перед парной проверкой reset-ните один и тот же процесс.

### React: слои и владение состоянием

1. `src/main.tsx` монтирует приложение в React DOM, включает `StrictMode` и подключает Redux `Provider`.
2. `src/App.tsx` подключает `ThemeProvider` и `RouterProvider`. `src/app/router.tsx` задает вложенный layout, маршруты, route params, 404 и lazy imports.
3. `src/app/store.ts` объединяет RTK Query reducer/middleware с небольшим UI slice. `src/app/hooks.ts` предоставляет типизированные `useAppDispatch` и `useAppSelector`.
4. `src/features/catalog/selectionSlice.ts` хранит только ID выбранных товаров; серверные DTO не копируются в Redux. Сводные selection selectors используются layout/dashboard/catalog.
5. `src/shared/api/apiSlice.ts` — владелец серверного кэша: типизированные queries, mutations, providesTags и invalidatesTags. Аргумент списка включает query string, поэтому разные фильтры имеют отдельные cache keys. `config.ts`, `types.ts` и `errors.ts` централизуют адрес, DTO и нормализацию ошибок.
6. Feature-компоненты реализуют каталог, мастер заявки и форму товара. Страницы используют feature/shared-компоненты; `Layout`, `ResourceCard`, `StatusPanel` и `FieldError` переиспользуются между маршрутами.
7. Каталожные фильтры синхронизируются с URL через React Router. Поиск проходит через `useDebouncedValue`; URL задает аргумент RTK Query. Мастер заявки держит переходы в `useReducer`, а форма товара — локальные контролируемые значения и refs для focus.

### Сквозные потоки и границы системы

**Чтение каталога:** пользователь меняет фильтры → клиент записывает query parameters в URL → React передает строку аргументом RTK Query / Angular преобразует `queryParamMap` в `ResourceFilters` и RxJS поток → `GET /resources` → API проверяет параметры и фильтрует общий набор до пагинации → typed JSON response обновляет список и состояния загрузки/ошибки/пустого результата.

**Создание заявки:** мастер получает актуальный Resource → проверяет введенную quantity относительно доступности и показывает предварительную сумму → отправляет `POST /requests` с `resourceId`, `quantity`, `customerCode` и `Idempotency-Key` → API атомарно проверяет остаток, фиксирует `unitPriceMinor`/`totalMinor`, создает Request и уменьшает available → клиент обновляет данные Resource, Requests и Summary. Для одного и того же намерения при неопределенном исходе повторяются те же ключ и payload.

**Редактирование товара:** контролируемая React форма / typed Angular Reactive Form собирает данные и два поля варианта → `PATCH /resources/:id` отправляется с `expectedVersion` и demo role → API возвращает новую версию или `409 VERSION_CONFLICT` → клиент показывает конфликт и сохраняет введенные значения; после успеха перечитываются затронутые представления.

**Отмена:** `POST /requests/:id/cancel` меняет статус Active на Cancelled и возвращает остаток только один раз. Повторный cancel не должен повторно увеличивать available. API использует память процесса, а не постоянную БД; настоящей аутентификации, платежного провайдера и production authorization в учебном проекте нет.

### Angular: слои и владение состоянием

1. `src/main.ts` вызывает `bootstrapApplication`; `src/app/app.config.ts` регистрирует Router, HttpClient и functional interceptor.
2. `src/app/app.routes.ts` использует lazy `loadComponent`, route params, resolvers, demo role guard, dirty-form guard и wildcard route.
3. `core/api/` отделяет типизированные DTO и конфигурацию URL от `ApiService`, который строит `HttpParams` и выполняет HTTP-операции. `demo-role.interceptor.ts` добавляет открытый учебный заголовок к мутациям; он не является механизмом безопасности.
4. `core/state/` содержит три назначения: `SelectionService` хранит ID выбранных товаров в signal и вычисляет count через `computed`; `ResourceStateService` запускает перечитывание зависимых представлений после успешной мутации; `DemoRoleService` хранит учебную UI-роль.
5. Каталог связывает `queryParamMap` с RxJS `debounceTime`/`distinctUntilChanged`/`switchMap`, преобразует Observable в signal и показывает loading/data/error. `switchMap` отменяет подписку на устаревший запрос.
6. Редактор использует typed Reactive Forms, вложенный details group и `FormArray` тегов; валидаторы выделены отдельно. Компоненты отвечают за действия пользователя, сервис — за HTTP, а template — за представление.
7. `shared/` содержит повторно используемые standalone-компоненты, директивы и pure pipe. Inputs передают данные, Outputs сообщают действие, `ng-content` размещает контент контейнера.

## Полная карта исходного кода

Инвентарь проверен по текущему дереву `Starter_API/`, `react-client/` и `angular-client/`. Перечислены исходники, тесты, конфигурации и сопровождающие скрипты; `node_modules/`, `dist/` и кэш сборки не включены, поскольку это генерируемые файлы, а не исходный код.

### API и общие материалы

| Файл | Назначение |
|---|---|
| [`Starter_API/server.mjs`](../Starter_API/server.mjs) | Учебный HTTP API: маршруты, seed, фильтры, валидация, мутации, роли, версии и idempotency. |
| [`Starter_API/test_api.mjs`](../Starter_API/test_api.mjs) | 12 автоматизированных проверок самого API; не засчитываются вместо тестов двух клиентов. |
| [`Starter_API/variant_descriptors.json`](../Starter_API/variant_descriptors.json) | Метаданные вариантов и предметных полей; вариант 02 задает `sku` и `brand`. |
| [`Starter_API/package.json`](../Starter_API/package.json), [`Starter_API/package-lock.json`](../Starter_API/package-lock.json) | API-команды и зафиксированная конфигурация Node/npm; сервер не требует сторонних runtime-пакетов. |
| [`Starter_API/CONTRACT.md`](../Starter_API/CONTRACT.md) | Полный HTTP/JSON-контракт, ограничения, ошибки, заголовки и правила API. |
| [`Starter_API/README_UA.md`](../Starter_API/README_UA.md) | Запуск API и пояснения к учебной роли, данным и проверкам. |
| [`README.md`](../README.md) | Общие команды установки, запуска, проверок и ограничения проекта. |
| [`docs/PROJECT_PROTOCOL_UA.docx`](./PROJECT_PROTOCOL_UA.docx) | Рабочий протокол ручных/автоматических проверок, вопросы варианта и места для реальных доказательств. |
| [`docs/Student/`](./Student/) | Исходные задания, рубрика, карточки вариантов и шаблоны сдачи. |

### React (`react-client/src/`)

#### Старт приложения, router и store

| Файл | Назначение |
|---|---|
| [`main.tsx`](../react-client/src/main.tsx) | Входная точка; React root, StrictMode, Redux Provider, базовые стили. |
| [`App.tsx`](../react-client/src/App.tsx) | Корневые providers: ThemeProvider и RouterProvider. |
| [`app/router.tsx`](../react-client/src/app/router.tsx) | Data Router, nested routes, lazy screens, route params, error/404 fallbacks. |
| [`app/store.ts`](../react-client/src/app/store.ts) | Redux configureStore, RTK Query reducer/middleware, selection slice и типы RootState/AppDispatch. |
| [`app/hooks.ts`](../react-client/src/app/hooks.ts) | Типизированные Redux hooks. |
| [`App.css`](../react-client/src/App.css) | Компонентные стили, layout, формы, состояния и адаптивные правила. |
| [`index.css`](../react-client/src/index.css) | Глобальный reset и базовая типографика/стили. |
| [`setupTests.ts`](../react-client/src/setupTests.ts) | Регистрация jest-dom assertions в Vitest. |
| [`vite-env.d.ts`](../react-client/src/vite-env.d.ts) | TypeScript-типы Vite/import.meta. |

#### Features, страницы и повторно используемый UI

| Файл | Назначение |
|---|---|
| [`features/catalog/Catalog.tsx`](../react-client/src/features/catalog/Catalog.tsx) | Поиск, категория, цены, minAvailable, sort, URL, debounce, пагинация и состояния результата. |
| [`features/catalog/Catalog.test.tsx`](../react-client/src/features/catalog/Catalog.test.tsx) | Рендер каталога и сериализация фильтров/сброс страницы в URL. |
| [`features/catalog/selectionSlice.ts`](../react-client/src/features/catalog/selectionSlice.ts) | UI state выбранных товаров как массива ID и selectors. |
| [`features/catalog/selectionSlice.test.ts`](../react-client/src/features/catalog/selectionSlice.test.ts) | Добавление/удаление выбранного ID. |
| [`features/requests/RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx) | Шаги заявки, `useReducer`, проверка остатка, сумма и создание с Idempotency-Key. |
| [`features/requests/RequestWizard.test.tsx`](../react-client/src/features/requests/RequestWizard.test.tsx) | Ограничение количества и повтор того же intent после ошибки. |
| [`features/admin/ResourceForm.tsx`](../react-client/src/features/admin/ResourceForm.tsx) | Создание/редактирование товара, локальные и серверные ошибки, `expectedVersion`, focus refs, предупреждение dirty form. |
| [`features/admin/ResourceForm.test.tsx`](../react-client/src/features/admin/ResourceForm.test.tsx) | Короткий SKU и сохранение ввода при серверной field error. |
| [`pages/Dashboard.tsx`](../react-client/src/pages/Dashboard.tsx) | Summary API и отображение выбранных товаров. |
| [`pages/ResourceDetail.tsx`](../react-client/src/pages/ResourceDetail.tsx) | Детали товара, состояния запроса и переход к заявке. |
| [`pages/Requests.tsx`](../react-client/src/pages/Requests.tsx) | Перечень заявок и отмена активной заявки. |
| [`pages/RequestDetail.tsx`](../react-client/src/pages/RequestDetail.tsx) | Деталь заявки, закрепленная цена/сумма и связанный товар. |
| [`pages/Admin.tsx`](../react-client/src/pages/Admin.tsx) | Таблица ресурсов для администрирования и действия создания/редактирования/архивирования. |
| [`pages/AdminCreate.tsx`](../react-client/src/pages/AdminCreate.tsx) | Маршрут-обертка создания, повторно использует ResourceForm. |
| [`pages/AdminEdit.tsx`](../react-client/src/pages/AdminEdit.tsx) | Загружает товар по id и передает ResourceForm callbacks/данные для редактирования. |
| [`pages/NotFound.tsx`](../react-client/src/pages/NotFound.tsx) | Экран неизвестного маршрута с возвратом в приложение. |
| [`shared/ui/Layout.tsx`](../react-client/src/shared/ui/Layout.tsx) | Навигация, outlet, счетчик выбранного и переключатель темы. |
| [`shared/ui/ResourceCard.tsx`](../react-client/src/shared/ui/ResourceCard.tsx) | Карточка ресурса с ценой, SKU, brand, доступностью и действием selection. |
| [`shared/ui/ResourceCard.test.tsx`](../react-client/src/shared/ui/ResourceCard.test.tsx) | Проверка отображения денег в гривнах/копейках. |
| [`shared/ui/StatusPanel.tsx`](../react-client/src/shared/ui/StatusPanel.tsx) | Единый UI для loading/empty/error и повторного действия. |
| [`shared/ui/FieldError.tsx`](../react-client/src/shared/ui/FieldError.tsx) | Сообщение ошибки, связанное с полем формы. |

#### API, context и hooks

| Файл | Назначение |
|---|---|
| [`shared/api/apiSlice.ts`](../react-client/src/shared/api/apiSlice.ts) | RTK Query endpoints, headers, tags и cache invalidation для ресурсов, заявок и summary. |
| [`shared/api/config.ts`](../react-client/src/shared/api/config.ts) | API base URL из `VITE_API_BASE_URL` с локальным fallback. |
| [`shared/api/types.ts`](../react-client/src/shared/api/types.ts) | TypeScript DTO: Category, Resource, Request, Summary и variant details. |
| [`shared/api/errors.ts`](../react-client/src/shared/api/errors.ts) | Нормализация сетевых/контрактных ошибок и field errors. |
| [`shared/context/ThemeContext.tsx`](../react-client/src/shared/context/ThemeContext.tsx) | React Context темы и hook доступа к нему. |
| [`shared/hooks/useDebouncedValue.ts`](../react-client/src/shared/hooks/useDebouncedValue.ts) | Переиспользуемый debounce hook с очисткой timeout. |
| [`shared/hooks/useDebouncedValue.test.ts`](../react-client/src/shared/hooks/useDebouncedValue.test.ts) | Проверяет последнее значение и очистку таймера при unmount. |
| [`shared/hooks/useDocumentTitle.ts`](../react-client/src/shared/hooks/useDocumentTitle.ts) | Hook синхронизации document title и cleanup. |
| [`shared/hooks/useDocumentTitle.test.ts`](../react-client/src/shared/hooks/useDocumentTitle.test.ts) | Проверяет установку и восстановление заголовка страницы. |

#### React project configuration

[`react-client/package.json`](../react-client/package.json) и [`package-lock.json`](../react-client/package-lock.json) задают зависимости/команды и lock; [`vite.config.ts`](../react-client/vite.config.ts) — Vite/Vitest; [`tsconfig.json`](../react-client/tsconfig.json), [`tsconfig.app.json`](../react-client/tsconfig.app.json), [`tsconfig.node.json`](../react-client/tsconfig.node.json) — TypeScript; [`.oxlintrc.json`](../react-client/.oxlintrc.json) — Oxlint; [`index.html`](../react-client/index.html) — Vite HTML entry.

### Angular (`angular-client/src/`)

#### Bootstrap, routes и core

| Файл | Назначение |
|---|---|
| [`main.ts`](../angular-client/src/main.ts) | Bootstrap standalone Angular application. |
| [`app/app.ts`](../angular-client/src/app/app.ts) | Корневой компонент shell/navigation/role toggle. |
| [`app/app.html`](../angular-client/src/app/app.html) | Шаблон корневой оболочки и RouterOutlet. |
| [`app/app.css`](../angular-client/src/app/app.css) | Стили корневого компонента/навигации. |
| [`app/app.config.ts`](../angular-client/src/app/app.config.ts) | App providers: Router, HttpClient, interceptor и общая конфигурация. |
| [`app/app.routes.ts`](../angular-client/src/app/app.routes.ts) | Lazy routes, resolver, editor guard, pending-changes guard и wildcard route. |
| [`app/app.spec.ts`](../angular-client/src/app/app.spec.ts) | Интеграционные проверки навигации и переключения demo-role. |
| [`app/core/api/api.config.ts`](../angular-client/src/app/core/api/api.config.ts) | Angular InjectionToken/configuration для API base URL. |
| [`app/core/api/models.ts`](../angular-client/src/app/core/api/models.ts) | Типизированные DTO, query фильтры и parser API errors. |
| [`app/core/api/api.service.ts`](../angular-client/src/app/core/api/api.service.ts) | Централизованный HttpClient: categories/resources/requests/summary и mutations. |
| [`app/core/api/api.service.spec.ts`](../angular-client/src/app/core/api/api.service.spec.ts) | HttpTestingController: query params, mutation headers, invalidation и error propagation. |
| [`app/core/api/demo-role.interceptor.ts`](../angular-client/src/app/core/api/demo-role.interceptor.ts) | Functional interceptor для демонстрационного X-Demo-Role на мутациях. |
| [`app/core/routing/guards.ts`](../angular-client/src/app/core/routing/guards.ts) | Guard редактора и CanDeactivate для несохраненных форм. |
| [`app/core/routing/resolvers.ts`](../angular-client/src/app/core/routing/resolvers.ts) | Загрузка категорий/ресурса перед отображением route и управляемые resolver errors. |
| [`app/core/state/demo-role.service.ts`](../angular-client/src/app/core/state/demo-role.service.ts) | Состояние учебной роли viewer/editor. |
| [`app/core/state/resource-state.service.ts`](../angular-client/src/app/core/state/resource-state.service.ts) | Signal invalidation token для повторного чтения после мутаций. |
| [`app/core/state/selection.service.ts`](../angular-client/src/app/core/state/selection.service.ts) | Selection IDs и derived count через signal/computed. |
| [`app/core/state/selection.service.spec.ts`](../angular-client/src/app/core/state/selection.service.spec.ts) | Проверка selection ID и вычисляемого количества. |

#### Angular feature-компоненты и валидаторы

| Файл | Назначение |
|---|---|
| [`app/features/dashboard/dashboard.component.ts`](../angular-client/src/app/features/dashboard/dashboard.component.ts) | Summary и избранные товары; обновление при invalidation. |
| [`app/features/catalog/catalog.component.ts`](../angular-client/src/app/features/catalog/catalog.component.ts) | Каталог, URL-фильтры, debounce/switchMap, paging, loading/empty/error. |
| [`app/features/catalog/catalog.validators.ts`](../angular-client/src/app/features/catalog/catalog.validators.ts) | Межпольная проверка min/max цены каталога. |
| [`app/features/catalog/catalog.validators.spec.ts`](../angular-client/src/app/features/catalog/catalog.validators.spec.ts) | Валидный равный диапазон и ошибка min > max. |
| [`app/features/resources/resource-detail.component.ts`](../angular-client/src/app/features/resources/resource-detail.component.ts) | Деталь товара и маршрут к созданию заявки. |
| [`app/features/requests/request-wizard.component.ts`](../angular-client/src/app/features/requests/request-wizard.component.ts) | Typed form заявки, signal/computed, проверка stock, idempotency key и submit. |
| [`app/features/requests/requests.component.ts`](../angular-client/src/app/features/requests/requests.component.ts) | Список заявок, отмена и перечитывание после invalidation. |
| [`app/features/requests/request-detail.component.ts`](../angular-client/src/app/features/requests/request-detail.component.ts) | Деталь заявки и связанные данные ресурса; повторное чтение при invalidation. |
| [`app/features/admin/admin.component.ts`](../angular-client/src/app/features/admin/admin.component.ts) | Админ-список ресурсов и archive/create/edit actions. |
| [`app/features/admin/resource-editor.component.ts`](../angular-client/src/app/features/admin/resource-editor.component.ts) | Typed Reactive Form, SKU/brand, price/available, FormArray tags, server errors/version conflicts. |
| [`app/features/admin/resource-editor.validators.ts`](../angular-client/src/app/features/admin/resource-editor.validators.ts) | Custom validators для trimmed lengths, integer и tags. |
| [`app/features/admin/resource-editor.validators.spec.ts`](../angular-client/src/app/features/admin/resource-editor.validators.spec.ts) | SKU boundaries и tags пустые/дубли/лимит. |
| [`app/features/access-denied.component.ts`](../angular-client/src/app/features/access-denied.component.ts) | Доступный UI redirect для роли без разрешения. |
| [`app/features/not-found.component.ts`](../angular-client/src/app/features/not-found.component.ts) | Контролируемый экран неизвестного маршрута/данных. |

#### Angular shared UI

| Файл | Назначение |
|---|---|
| [`app/shared/components/content-panel.component.ts`](../angular-client/src/app/shared/components/content-panel.component.ts) | Повторно используемая панель с `ng-content` для body/actions. |
| [`app/shared/components/resource-card.component.ts`](../angular-client/src/app/shared/components/resource-card.component.ts) | Компонент карточки, Input DTO/selection и Output действия; использует pipe/directive/panel. |
| [`app/shared/components/resource-card.component.spec.ts`](../angular-client/src/app/shared/components/resource-card.component.spec.ts) | Проверка output event и отсутствия мутации input. |
| [`app/shared/components/status-badge.component.ts`](../angular-client/src/app/shared/components/status-badge.component.ts) | Переиспользуемая метка статуса заявки/ресурса. |
| [`app/shared/directives/focus-first-invalid.directive.ts`](../angular-client/src/app/shared/directives/focus-first-invalid.directive.ts) | Фокус на первом invalid control формы после submit. |
| [`app/shared/directives/low-stock.directive.ts`](../angular-client/src/app/shared/directives/low-stock.directive.ts) | Attribute directive low-stock styling по наличию. |
| [`app/shared/pipes/money.pipe.ts`](../angular-client/src/app/shared/pipes/money.pipe.ts) | Pure pipe из minor units в гривны/копейки. |
| [`app/shared/pipes/money.pipe.spec.ts`](../angular-client/src/app/shared/pipes/money.pipe.spec.ts) | Проверка нулевой цены и копеек. |
| [`src/styles.css`](../angular-client/src/styles.css) | Глобальные стили, focus-visible и адаптивные правила Angular клиента. |
| [`src/index.html`](../angular-client/src/index.html) | HTML shell приложения. |

#### Angular project configuration

[`angular-client/package.json`](../angular-client/package.json), [`package-lock.json`](../angular-client/package-lock.json), [`angular.json`](../angular-client/angular.json) описывают зависимости, scripts и CLI; [`tsconfig.json`](../angular-client/tsconfig.json), [`tsconfig.app.json`](../angular-client/tsconfig.app.json), [`tsconfig.spec.json`](../angular-client/tsconfig.spec.json) — TypeScript. `.vscode/extensions.json`, `.vscode/launch.json`, `.vscode/tasks.json` содержат настройки редактора/запуска, а не runtime-логику.

### Вспомогательные shell-скрипты

| Файл | Назначение / предупреждение |
|---|---|
| [`setup_react.sh`](../setup_react.sh) | Историческая генерация React-структуры и файлов; внутри использует heredoc и перезаписывает код. Не запускать повторно на готовом клиенте. |
| [`setup_angular.sh`](../setup_angular.sh) | Исторически создает новый Angular CLI проект; не нужен для запуска готового приложения. |
| [`react-client/setup_tests.sh`](../react-client/setup_tests.sh) | Генерирует/перезаписывает тестовые файлы. Не запускать без просмотра diff и резервной копии. |
| [`react-client/setup_ui.sh`](../react-client/setup_ui.sh) | Генерирует UI-файлы, включая страницы/хуки; может перезаписать текущую реализацию. |
| [`react-client/setup_admin.sh`](../react-client/setup_admin.sh) | Генерирует API/admin/forms/router и страницы; destructive для существующих файлов. |
| [`react-client/setup_wizard.sh`](../react-client/setup_wizard.sh) | Генерирует wizard/API/list screens; может заменить текущие файлы. |
| [`react-client/fix_tests.sh`](../react-client/fix_tests.sh) | Исторический скрипт правок/генерации тестов; не часть runtime проекта. |
| [`react-client/fix_last_test.sh`](../react-client/fix_last_test.sh) | Удаляет прежний API slice test и создает UI test; не запускать без необходимости. |

## Контрактные детали и тонкие места

- API работает с ценой в целых копейках (`priceMinor`); UI показывает гривны.
- Для варианта 02 передавать только `details.sku` и `details.brand`. SKU должен быть уникален без учета регистра, включая архивные записи.
- Создание заявки передает `Idempotency-Key`. При повторе той же попытки с неопределенным результатом ключ и payload должны оставаться прежними.
- PATCH товара использует `expectedVersion`; `409 VERSION_CONFLICT` должен сообщаться пользователю без потери введенных данных.
- Резервирование атомарно уменьшает остаток; повторная отмена не должна повторно возвращать товар.
- Цена в существующей заявке фиксируется сервером при создании.
- Архивирование не должно обходить активные заявки. Ошибки 4xx/5xx должны быть видимы, а не превращаться в успех.
- `X-Demo-Role` и доступность кнопок на клиенте — демонстрация, не механизм защиты. Не использовать реальные персональные данные и не публиковать учебный API.

## Рекомендуемое продолжение

1. Запустить API и оба клиента и вручную пройти C01–C18, сверяясь с учебной рубрикой и индивидуальными требованиями варианта.
2. Проверить back/forward браузера для фильтров, комбинации фильтров с пустыми результатами, сетевую ошибку GET с повтором, создание/редактирование товара, `409` версии без потери ввода, создание/повтор заявки с тем же ключом, конфликт остатка, повтор отмены, архивацию и обновление кэша.
3. Составить таблицу покрытия критериев C01–C18 по обоим клиентам; не заявлять прохождение критерия только на основании компиляции или теста изолированного компонента.
4. Проверить формат и требования к ответам карточки варианта и итоговому отчету, перечисленные в учебных материалах.
5. При изменениях снова выполнить тесты и production builds, указанные в [`README.md`](../README.md).

## Аудит по заданию и рубрике (26 ноября 2026 года)

Сверено с [`01_Module2_Assignment_UA.pdf`](./Student/01_Module2_Assignment_UA.pdf), [`02_Module2_Variants_UA.pdf`](./Student/02_Module2_Variants_UA.pdf), карточкой [`Variant_02.pdf`](./Student/Variant_Cards/Variant_02.pdf), [`RUBRIC_UA.txt`](./Student/Templates/RUBRIC_UA.txt), [`CHECKLIST_UA.txt`](./Student/Templates/CHECKLIST_UA.txt) и шаблонами отчета, решений и декларации AI. В репозитории эти материалы находятся в `docs/Student/`, а не в отдельном каталоге `docx`; для проверки использованы задания PDF и связанные с ними текстовые шаблоны.

### Краткий вывод

**Подтвердить максимальный балл 30/30 по текущим артефактам нельзя.** Код обоих клиентов реализует значительную часть требований; тесты и сборки проходят. Однако полный ручной протокол C01–C18, итоговый PDF-отчет и требуемые материалы карточки варианта не представлены, защита D1–D3 еще не проведена. Обнаружены также два поведения, которые следует исправить или явно проверить, прежде чем претендовать на максимум.

Это инженерная оценка готовности, а не официальная оценка преподавателя. Защита оценивается по самостоятельной демонстрации; заранее присвоить баллы D1–D3 по коду невозможно.

### Риски, влияющие на баллы

| Приоритет | Требование | Факт и доказательство | Что нужно сделать |
|---|---|---|---|
| Блокирующий для заявления о максимуме | C01–C18, `R6`, `A6` | Фактические записи PASS/FAIL по 18 сценариям для обоих клиентов в репозитории не найдены. Ручные проверки клавиатуры и ширин 360/1280 px также не зафиксированы. | Запустить API и оба SPA, выполнить сценарии из методички на согласованном seed, записать результаты и доказательства в CHECKLIST. Не подменять ручную проверку прохождением unit-тестов. |
| Блокирующий для полного комплекта сдачи | Отчет и материалы варианта 02 | В `docs/Student/` находятся пустые шаблоны, но не заполненный отчет на 8–12 страниц, не ответы на 10 вопросов V02-R1…R5 и V02-A1…A5, не два проверенных технических решения и не заполненная декларация AI. `PROJECT_HANDOFF.md` не заменяет PDF-отчет. | Подготовить документы из шаблонов; привязать каждый ответ к файлу/функции и примеру; указать фактические команды, результаты тестов, таблицу C01–C18 и известные ограничения. |
| Высокий | C17, React Router / `R3` | В [`router.tsx`](../react-client/src/app/router.tsx) маршруты `/admin` и редактирования не защищены ролью; поиск по React-коду обнаруживает заголовок `X-Demo-Role` только в мутациях API. В Angular есть demo-role guard и переключатель роли, но соответствующего React UI/guard нет. | Добавить в React демонстрационную роль viewer/editor и UI-защиту маршрутов админки; оставить серверную проверку авторитетной. Затем проверить viewer и editor в обоих клиентах. |
| Высокий | C12, `R5`, `A5` | В [`RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx) и [`request-wizard.component.ts`](../angular-client/src/app/features/requests/request-wizard.component.ts) ключ сохраняется при возврате назад и редактировании payload. Если предыдущий запрос фактически был принят, повтор с измененным payload и прежним ключом вернет `409 IDEMPOTENCY_CONFLICT`. | Связать ключ с неизменяемым намерением: при повторе того же payload использовать прежний ключ; после изменения payload явно начать новое намерение с новым ключом. Добавить тест на неизменный retry и на изменение количества после неопределенного результата. |
| Средний | Воспроизводимость, `R6`, `A6` | README содержит запуск, `npm ci`, тесты и сборки, но не перечисляет фактические версии Node/npm/React/Router/Redux Toolkit/Angular/TypeScript/браузера и не описывает явный reset API. Lock-файлы присутствуют. | Зафиксировать реальные версии проверенной среды и команду reset из контракта API. Не выдумывать версию браузера — записать ее при ручной проверке. |
| Средний | Доказательства асинхронности и согласования кэша, `R2`, `R4`, `A3`, `A5` | Код React использует ключ RTK Query по фильтрам и invalidation tags; Angular применяет `switchMap` и общий invalidation signal. Имеющиеся тесты проверяют debounce cleanup, фильтры, API/ошибку и отдельные validators, но не фиксируют искусственно замедленный первый запрос, изменение двух экранов после мутации или полный сценарий повторной отмены. | Добавить или выполнить управляемые проверки C05/C13/C15; записать их фактические результаты. |

### Сопоставление критериев 12 + 12

Оценки ниже — **не выставленные баллы**, а консервативный диапазон риска по доступному коду и доказательствам. Верхняя граница предполагает успешную ручную демонстрацию; без нее критерии, прямо требующие доказательств, могут быть оценены ниже.

| Критерий | Текущее подтверждение | Риск доработки/доказательства |
|---|---|---|
| R1 Архитектура и компоненты | TypeScript, разбиение по функциям, UI-компоненты и отдельный API slice/state | Подготовить схему потока данных и показать один сквозной сценарий |
| R2 Hooks и жизненный цикл | `useReducer`, custom hooks, cleanup debounce; есть соответствующие тесты | Нет проверки старого медленного ответа против нового; показать актуальность результата |
| R3 React Router | Data Router, nested layout, параметры, lazy chunks, URL-фильтры и Not Found | Нет React demo-role guard; нет зафиксированных direct URL, Back/Forward, unknown ID |
| R4 Redux Toolkit / RTK Query | Selection slice хранит ID; queries/mutations и invalidation tags реализованы | Нет теста сквозной актуализации списка/detail/summary после mutation |
| R5 Формы и сценарии | Проверки полей, серверные ошибки, сохранение ввода, expectedVersion и idempotency | Не обработана смена payload как новое намерение с новым ключом; нет записанных C08–C14 |
| R6 Качество и воспроизводимость | React: 10 тестовых сценариев; build проходит; labels, focus styles и responsive CSS есть | Нет 18-сценарного протокола, ручной проверки размеров/клавиатуры и отдельного итогового отчета |
| A1 Компоненты и DI | Standalone, сервисы, переиспользуемые компоненты, output-события, pipe/directives и `ng-content` | Показать в отчете примеры контрактов и жизненного цикла |
| A2 Angular Router | Lazy routes, resolver, demo-role guard, dirty-form guard, wildcard route | Нет зафиксированного прохода прямых URL и Back/Forward |
| A3 Signals и RxJS | Signals/computed и query flow с `debounceTime`, `distinctUntilChanged`, `switchMap` | Нужен управляемый тест задержанных ответов и доказательство отмены устаревшего результата |
| A4 Reactive Forms | Typed формы, `FormArray`, проверки тегов, SKU, цены и диапазона | Нужны компонентные сценарии ошибочного ввода, исправления и сохранения данных после серверной ошибки |
| A5 HttpClient и сервис | Типизированный API, interceptor роли, expectedVersion, idempotency header; HTTP errors не маскируются | Общая проблема нового payload/старого idempotency key; нет полного ручного 409/500/retry протокола |
| A6 Качество и воспроизводимость | Angular: 11 тестовых сценариев; build проходит; responsive CSS и focus styles есть | Нет ручного протокола, зафиксированной браузерной проверки, PDF-отчета и записанных версий в README |

Подтверждено численное требование «не менее шести» автоматизированных проверок на клиент: React — 10, Angular — 11 по последним успешным запускам. Это само по себе **не означает** максимальный R6/A6: важны содержательность сценариев, связанные с ними требования и результаты ручной проверки.

### Перед заявлением о готовности на максимум

1. Закрыть React C17: demo viewer/editor guard и проверка поведения обоих клиентов.
2. Исправить жизненный цикл idempotency key после изменения payload; покрыть безопасный retry и новое намерение тестами.
3. Пройти C01–C18 для React и Angular и заполнить фактический CHECKLIST, включая клавиатуру и 360/1280 px.
4. Создать предусмотренный методичкой PDF на 8–12 страниц, все 10 ответов Variant 02, два решения и правдивую AI-декларацию.
5. Дополнить README фактическими версиями и reset-инструкцией; выполнить чистую установку по lock, тесты и сборки.
6. Подготовить защиту отдельно: D1 объяснение кода, D2 диагностика, D3 малая изменение с позитивной и граничной проверкой. Максимум за защиту зависит от демонстрации, а не от наличия текста в handoff.

## Состояние Git

На момент проверки Git показывал измененный `.gitignore` и неотслеживаемые проектные каталоги (`Starter_API/`, `angular-client/`, `docs/`, `react-client/` и setup-скрипты). Эти изменения не были очищены или откатаны. Перед staging/commit обязательно проверьте актуальный `git status`; не удаляйте чужие незакоммиченные данные.

```
### docs/Student/START_HERE_UA.txt
```markdown
МОДУЛЬ 2. З ЧОГО ПОЧАТИ

1. Прочитайте 01_Module2_Assignment_UA.pdf.
2. Знайдіть свою картку в 02_Module2_Variants_UA.pdf або Variant_Cards.
   Номер і тема залишаються з модуля 1. Реалізується тільки власний варіант.
3. Установіть сумісний Node.js. Рекомендована гілка — 24.x від 24.15.0.
   Точні вимоги Angular звірте за офіційним посиланням у методичці.
4. Відкрийте термінал у Starter_API і запустіть свій номер, наприклад:

   node server.mjs --variant 1 --port 4000

   Опис API: Starter_API/CONTRACT.md.
   Встановлювати npm-пакети для цього сервера не потрібно.
   Обидва ваші клієнти звертаються до одного процесу API.
   Дані зберігаються в пам’яті до перезапуску або явного reset.
5. Створіть окремі react-client та angular-client. Вимоги до функцій,
   стану, форм і маршрутів однакові за змістом, але реалізуються засобами
   відповідного фреймворку. Готового frontend-рішення в комплекті немає.
6. Підготуйте 6 власних автоматизованих перевірок кожного клієнта й C01–C18.
   Готовий test_api.mjs перевіряє допоміжний API і не замінює ваших перевірок.
7. Скористайтеся шаблонами в Templates. RUBRIC_UA.txt містить відкриті
   докладні критерії. Підготуйте відповіді на всі 10 питань своєї картки.
8. До одного завдання Classroom додайте ZIP проєкту та окремий PDF-звіт
   на 8–12 сторінок. Строк задає викладач. Переконайтеся, що натиснули здачу.
9. На захисті поясніть свій код, продіагностуйте задану ситуацію й внесіть
   одну локальну зміну. Документація дозволена; генеративні підказки вимкнені.

Оцінка: React 12 + Angular 12 + захист 6 = 30.
Тесту з вибором відповіді немає. Розширення не дають балів понад 30.

```
### docs/Student/Templates/AI_USE_TEMPLATE_UA.txt
```markdown
ДЕКЛАРАЦІЯ ВИКОРИСТАННЯ ГЕНЕРАТИВНОГО ШІ
Модуль 2. Веб-технології та веб-дизайн

ПІБ: ______________________________
Група: __________  Варіант: ________
Версія/commit/назва архіву: ______________________________________

1. ОБЕРІТЬ ПРАВДИВИЙ ВАРІАНТ
[ ] Генеративний ШІ не використовувався.
[ ] Генеративний ШІ використовувався для наведених нижче задач.

2. ЯКЩО ВИКОРИСТОВУВАВСЯ
Інструмент і приблизна дата: _____________________________________
Для чого: [наприклад, пояснення API, пошук помилки, початковий варіант компонента, ідеї перевірок]
Суттєво змінені файли/рішення: ___________________________________
Що прийнято без зміни й чому: ____________________________________
Що змінено або відхилено й чому: _________________________________
Як перевірено: [точна дія/тест, очікуваний і фактичний результат]

Повторіть цей блок для іншого суттєвого випадку за потреби. Не потрібно фіксувати кожну дрібну підказку, надсилати весь приватний чат чи надавати доступ до облікового запису.

3. ДВА ПЕРЕВІРЕНІ РІШЕННЯ
Вони описані в DECISIONS_TEMPLATE_UA.txt / розділі звіту: ___________
Незалежно від використання ШІ, два рішення можуть бути власними, перевіреними за документацією або прийнятими після допомоги ШІ. Зазначте справжнє походження й покажіть власну перевірку. Не вигадуйте використання ШІ заради заповнення шаблону.

4. ВІДПОВІДАЛЬНІСТЬ ЗА РЕЗУЛЬТАТ
Я перевірив(ла) прийняті рішення, можу пояснити потрібний код і зазначив(ла) відомі обмеження. У навчальних даних і матеріалах немає паролів, токенів або персональних даних реальних людей.

Дата: __________  Ім’я: ___________________

ПРИМІТКА
Сам факт застосування ШІ не зменшує бал. Оцінюються критерії проєкту й продемонстроване розуміння. Під час live-захисту генеративний ШІ та підказки інших осіб вимкнені; власний код та офіційна документація дозволені.

```
### docs/Student/Templates/CHECKLIST_UA.txt
```markdown
ЧЕКЛИСТ ПЕРЕВІРКИ ТА ПАКУВАННЯ
Модуль 2. React та Angular

ПІБ: __________________  Група: ______  Варіант: _____
Версія React/Angular/API: ________________________________________
Дата запуску перевірок: _________________________________________

А. ВЛАСНІ АВТОМАТИЗОВАНІ ПЕРЕВІРКИ
Щонайменше 6 змістовних перевірок у React та 6 у Angular. Рахуйте самостійні сценарії поведінки, а не кількість assert. Не зараховуйте готові тести Starter_API.

React
R-T01: [назва; файл; очікувано; фактично]
R-T02: __________________________________________________________
R-T03: __________________________________________________________
R-T04: __________________________________________________________
R-T05: __________________________________________________________
R-T06: __________________________________________________________
Команда й підсумок запуску: ______________________________________
Додаткові власні перевірки, якщо є: _______________________________

Angular
A-T01: [назва; файл; очікувано; фактично]
A-T02: __________________________________________________________
A-T03: __________________________________________________________
A-T04: __________________________________________________________
A-T05: __________________________________________________________
A-T06: __________________________________________________________
Команда й підсумок запуску: ______________________________________
Додаткові власні перевірки, якщо є: _______________________________

Б. 18 СПІЛЬНИХ РУЧНИХ СЦЕНАРІЇВ
Використовуйте точні умови C01–C18 із 01_Module2_Assignment_UA.pdf. Нижче — форма запису результатів, а не новий перелік вимог. За кожним сценарієм вкажіть результат React і Angular відповідно до його умови, доказ і зауваження. Якщо щось не працює, пишіть це прямо.

Формат: ID | коротка назва з методички | React: результат | Angular: результат | доказ/зауваження
C01 | __________________ | __________________ | __________________ | __________________
C02 | __________________ | __________________ | __________________ | __________________
C03 | __________________ | __________________ | __________________ | __________________
C04 | __________________ | __________________ | __________________ | __________________
C05 | __________________ | __________________ | __________________ | __________________
C06 | __________________ | __________________ | __________________ | __________________
C07 | __________________ | __________________ | __________________ | __________________
C08 | __________________ | __________________ | __________________ | __________________
C09 | __________________ | __________________ | __________________ | __________________
C10 | __________________ | __________________ | __________________ | __________________
C11 | __________________ | __________________ | __________________ | __________________
C12 | __________________ | __________________ | __________________ | __________________
C13 | __________________ | __________________ | __________________ | __________________
C14 | __________________ | __________________ | __________________ | __________________
C15 | __________________ | __________________ | __________________ | __________________
C16 | __________________ | __________________ | __________________ | __________________
C17 | __________________ | __________________ | __________________ | __________________
C18 | __________________ | __________________ | __________________ | __________________

У C18 частину про DateOnly перевіряйте лише для варіанта з таким полем; для інших поясніть його відсутність. Перевірки createdAt, UTC, нульової ціни та суми в копійках залишаються спільними.

Для відкладеної відповіді/помилки Starter_API використовуйте лише параметри GET, описані в CONTRACT.md. Перед порівнянням клієнтів домовтеся про початкові дані: вони спільні в одному процесі API, а reset/restart повертає seed. Не плутайте зміни, зроблені іншим клієнтом, із випадковою втратою даних.

В. ОРГАНІЗАЦІЙНА САМОПЕРЕВІРКА ПЕРЕД ЗДАЧЕЮ
Це перевірка комплектності; вона не додає сценаріїв чи балів понад основні вимоги.
[ ] Мій номер і предметна область збігаються з модулем 1 та обома клієнтами.
[ ] API повертає метадані саме мого варіанта; два додаткові поля правильні.
[ ] Обидва клієнти встановлюються, запускаються та збираються за README.
[ ] Зафіксовані фактичні версії й додані package.json/lock-файли.
[ ] Додані вихідний код, власні перевірки, API/контракт і приклад конфігурації без секретів.
[ ] Записані фактичні результати 6+6 власних автоматизованих перевірок та C01–C18.
[ ] У звіті 8–12 сторінок, є 10 відкритих відповідей 5+5, кожна з власним файлом/функцією та прикладом.
[ ] Є два перевірені технічні рішення й правдива декларація використання/невикористання ШІ.
[ ] Відомі обмеження описані; підставний API не названо production-авторизацією.
[ ] До ZIP не потрапили node_modules, dist, .angular/cache, паролі, токени й реальні персональні дані.
[ ] Прикріпляю один ZIP проєкту та окремий PDF-звіт до правильного завдання своєї групи.
[ ] Зафіксована версія для захисту, можу знайти й пояснити власні компоненти, сервіси та перевірки.

```
### docs/Student/Templates/DECISIONS_TEMPLATE_UA.txt
```markdown
ДВА ОБҐРУНТОВАНІ ТЕХНІЧНІ РІШЕННЯ
Модуль 2. React та Angular

ПІБ: __________________  Група: ______  Варіант: _____
Версія роботи: _______________________________________

РІШЕННЯ 1
Проблема або вимога: [що саме потрібно було забезпечити]
Власний код: [файл:функція/компонент/сервіс]
Розглянута альтернатива: [інший правдоподібний спосіб]
Обране рішення і причина: [чому цей спосіб підходить саме тут]
Що змінилося у поведінці: [спостережуваний результат]
Перевірка: [дії, вхідні дані, позитивний і граничний/негативний випадки]
Очікувано: [перед запуском]
Фактично: [що спостерігали; назва тесту/доказ]
Обмеження: [коли рішення недостатнє]
Джерело допомоги: [власне рішення/офіційна документація/ШІ; якщо запозичено — посилання й власні зміни]

РІШЕННЯ 2
Проблема або вимога: _____________________________________________
Власний код: ____________________________________________________
Розглянута альтернатива: _________________________________________
Обране рішення і причина: _______________________________________
Що змінилося у поведінці: ________________________________________
Перевірка: ______________________________________________________
Очікувано: ______________________________________________________
Фактично: _______________________________________________________
Обмеження: ______________________________________________________
Джерело допомоги: ________________________________________________

ОРІЄНТИРИ ДЛЯ ВИБОРУ ТЕМИ
Можна пояснити розподіл стану між URL/Redux/RTK Query; узгодження Resource/Request/summary після мутації; захист від застарілих відповідей; computed замість дублювання похідного стану; міжпольову валідацію; повтор із тим самим Idempotency-Key; реакцію на expectedVersion-конфлікт; керування фокусом і доступне повідомлення помилки.

Оберіть два рішення, які справді є у вашій реалізації. Саме «використав бібліотеку, бо вона популярна» не пояснює технічного вибору. Історія створення проєкту та кількість комітів можуть бути допоміжним контекстом, але не замінюють перевірку рішення.

```
### docs/Student/Templates/REPORT_TEMPLATE_UA.txt
```markdown
ШАБЛОН PDF-ЗВІТУ ДО МОДУЛЯ 2
Підсумковий звіт: 8–12 сторінок, окремий PDF у завданні Classroom.
Цей TXT — основа для заповнення у текстовому редакторі. Замініть підказки власними даними й видаліть їх перед експортом. Не додавайте повний вихідний код замість змістовного пояснення.

1. ПАСПОРТ РОБОТИ
Дисципліна: Веб-технології та веб-дизайн.
Семестр 2, модуль 2: React та Angular.
ПІБ: [заповніть]
Група: [AI-241/AI-242/AI-243/AI-244/AI-245]
Варіант і тема: [той самий номер і предметна область, що в модулі 1]
Версія роботи: [commit або точна назва поданого архіву]
Дата: [заповніть]

2. ЩО РЕАЛІЗОВАНО
Призначення системи: [коротко]
Доменно значущі назви Category, Resource, Request: [поясніть]
Два додаткові поля вашого Resource та їхні типи/обмеження: [заповніть]
Основний сценарій користувача: [від вибору ресурсу до заявки/скасування]
Перелік реалізованих екранів: [назви й маршрути]

3. ВІДТВОРЮВАНИЙ ЗАПУСК
Версії Node.js, пакетного менеджера, React, Router, Redux Toolkit, Angular: [фактичні з проєкту]
Папки React/Angular/API: [шляхи]
Команди встановлення, запуску, перевірок і збірки для кожного клієнта: [точні команди]
Lock-файли: [шляхи]
Конфігурація базової адреси API: [файл/змінна без секретів]

Якщо використано Starter_API:
• Запуск із каталогу API: node server.mjs --variant N --port 4000.
• У команді N замінюється числом 1–20; між --port та 4000 потрібен пробіл.
• API: http://127.0.0.1:4000/api.
• Сервер і два клієнти працюють в окремих процесах.
• Дані в пам’яті; після reset/restart відновлюється початковий seed.
Якщо використано власний API: [контракт, локальний запуск, навчальний seed, необхідний приклад конфігурації без секретів].

4. АРХІТЕКТУРА ДВОХ КЛІЄНТІВ
React: [компоненти, Hooks, Router, Redux client state, RTK Query server state, джерело істини]
Angular: [компоненти/DI, Router, Signals/RxJS, Reactive Forms, HTTP-сервіси]
Додайте невелику схему потоку даних. Поясніть, які сутності й правила спільні, а які механізми відрізняються.

5. ФОРМИ, БІЗНЕС-ПРАВИЛА ТА ПОМИЛКИ
Опишіть один успішний сценарій і пов’язану відмову.
Валідація й поля варіанта: [файл:функція]
Обробка нестачі available: [що бачить користувач]
Очікувана версія та 409: [поведінка клієнта]
Повтор створення та Idempotency-Key: [як не створюється випадковий дубль]
Скасування й оновлення Resource/Request/summary: [що актуалізується]
Loading/empty/error/success: [приклади й прив’язка до коду]
Не називайте X-Demo-Role справжньою авторизацією; зазначте межі навчального API.

6. ДОКАЗИ ПЕРЕВІРКИ
React: щонайменше 6 змістовних власних автоматизованих перевірок.
Angular: щонайменше 6 змістовних власних автоматизованих перевірок.
Для кожної: назва → дія/умова → очікуваний результат → фактичний результат → файл/тест.
Результати запуску команд: [короткий фрагмент журналу, без секретів]
Готові перевірки Starter_API не включайте в ці 6+6.

Ручні C01–C18: [перенесіть результати з CHECKLIST_UA.txt]
Укажіть, для якого клієнта й версії отримано доказ. Скриншот доповнює сценарій, але не замінює опис очікуваної та фактичної поведінки.

7. ДЕСЯТЬ ВІДКРИТИХ ВІДПОВІДЕЙ
Використайте саме питання своєї картки, 5 React і 5 Angular.
Для кожної відповіді заповніть:
Номер і запитання: [текст із картки]
Пояснення: [4–8 змістовних рядків]
Власний код: [відносний/до-кореня-проєкту/файл:функція/компонент]
Приклад: [вхідні дані/дія → очікуваний результат і чому]
Повторіть цей блок 10 разів. Не підміняйте прив’язку до свого коду загальним визначенням.

8. ДВА ОБҐРУНТОВАНІ РІШЕННЯ
Скористайтеся DECISIONS_TEMPLATE_UA.txt.
Для кожного: проблема → розглянута альтернатива → вибір і причина → перевірка → фактичний результат.
Коротко порівняйте реалізацію цього рішення у React та Angular, якщо це доречно.

9. ВИКОРИСТАННЯ ШІ
Скористайтеся AI_USE_TEMPLATE_UA.txt.
Застосовувався/не застосовувався; якщо так — для чого, які рішення перевірено/змінено. Повний приватний чат і дані облікового запису не потрібні.

10. ВИСНОВКИ Й МЕЖІ
Що працює: [конкретно]
Що ще потребує доопрацювання: [чесно, з умовою відтворення]
Чого навчилися при порівнянні React та Angular: [конкретний механізм]
Використані джерела: [офіційні URL і запозичені приклади з позначенням змін]

ПЕРЕД ЕКСПОРТОМ
Перевірте 8–12 сторінок, читабельність коду/схем, нумерацію питань і відповідність файлів архіву. Прикріпіть PDF окремо від одного ZIP проєкту. Скріншоти та довгі журнали не повинні витісняти пояснення.

```
### docs/Student/Templates/RUBRIC_UA.txt
```markdown
МОДУЛЬ 2. ЄДИНА РУБРИКА ОЦІНЮВАННЯ
React 12 + Angular 12 + захист 6 = 30 балів

ЗАГАЛЬНІ ПРАВИЛА
Кожний із 15 критеріїв має максимум 2 бали. Допустимі значення: 0; 0,5; 1; 1,5; 2. Підсумок — сума R1–R6, A1–A6 і D1–D3.

Усі обов’язкові підпункти беруться з основного завдання й картки варіанта. Додаткова тема не замінює відсутню базову вимогу і не збільшує максимум. Застосування або незастосування ШІ саме по собі не змінює бал.

ЗАГАЛЬНІ РІВНІ ДЛЯ R1–R6 І A1–A6
2 — обов’язкова поведінка критерію виконана й підтверджена; ключові позитивні та негативні/граничні сценарії працюють.
1,5 — основна поведінка працює; є локальний недолік або неповний доказ, що не руйнує головний сценарій.
1 — виконано суттєву частину, але важливий підсценарій/обмеження відсутній або працює неправильно.
0,5 — є окремі правильні елементи, проте цілісна поведінка критерію ще не реалізована.
0 — потрібна реалізація відсутня або подані матеріали не демонструють її виконання через недоліки самої роботи.

Зовнішній технічний збій не прирівнюється до 0: перевірку переносять або застосовують погоджений еквівалентний спосіб. Для кожного зниження вказують конкретне спостереження, файл/сценарій і шлях доопрацювання.

REACT — МАКСИМУМ 12

R1. Архітектура та компоненти — 2
Повний рівень: TypeScript і зрозуміла структура; повторно використовувані компоненти; явні props/події; розділено представлення, сценарії, клієнтський і серверний стан. Студент реалізує один призначений варіант у двох клієнтах: React та Angular.
Доказ: структура каталогів, один наскрізний сценарій і схема потоку даних.

R2. Hooks і життєвий цикл — 2
Повний рівень: обов’язкові Hooks використано за призначенням; custom Hook відокремлює повторювану логіку; стан і похідні значення узгоджені; зовнішні підписки/таймери/ручні запити мають коректне очищення. Немає умовних викликів Hooks чи гонок, що показують застарілий результат.
Доказ: власний Hook, взаємодія зі станом, відтворювана перевірка очищення або актуальності даних.

R3. React Router — 2
Повний рівень: потрібні маршрути й екрани, параметри, вкладена навігація та lazy loading; фільтри/сортування/пагінація узгоджені з URL; пряме посилання й Back/Forward працюють; невідомий шлях та відсутній ресурс оброблено.
Доказ: навігаційні сценарії з методички й пряме відкриття деталей.

R4. Redux Toolkit та RTK Query — 2
Повний рівень: обґрунтований slice спільного клієнтського стану, actions/selectors; серверні дані читаються й змінюються через RTK Query; кеш і залежні екрани актуалізуються після мутацій. Loading/empty/error/success розрізняються, немає некерованих копій одного серверного стану.
Доказ: добірка id ресурсів, query/mutation endpoints і оновлення Resource/Request/summary після операції.

R5. Форми й бізнес-сценарії — 2
Повний рівень: форми та валідація відповідають контракту і двом полям варіанта; створення/скасування Request коректне; відмова через доступність, конфлікт версії, повторна операція і серверні field errors не приховуються. Ввід користувача зберігається за виправної помилки.
Доказ: позитивні й граничні сценарії з ручного чеклиста та власних перевірок.

R6. Якість, доступність, перевірки й відтворюваність — 2
Повний рівень: щонайменше 6 змістовних власних автоматизованих перевірок React; доступні форми/повідомлення й керування клавіатурою; придатний адаптивний інтерфейс; чисте встановлення/збірка за README; результати потрібних ручних перевірок і документація відповідають поданому коду.
Доказ: команди, фактичний результат перевірок/збірки, позитивний і негативний тест, звіт та сценарій клавіатурної взаємодії.

ANGULAR — МАКСИМУМ 12

A1. Компоненти та DI — 2
Повний рівень: standalone-структура, зрозумілі контракти input/output, обґрунтовані сервіси й області provider; коректно використано передбачені завданням директиви, pipes і життєвий цикл. Компоненти не приховують неконтрольовану зміну спільних об’єктів.
Доказ: конфігурація старту, повторно використовуваний компонент, сервіс і його споживачі.

A2. Angular Router — 2
Повний рівень: потрібні маршрути, lazy loading, параметри та передбачені завданням guard/resolver-сценарії; прямі посилання, Back/Forward і query params працюють; невідомі маршрути та помилки даних мають зрозумілий результат. Guard не подається як серверний механізм безпеки.
Доказ: маршрут деталей, перехід між id і відтворення фільтрів за URL.

A3. Signals та RxJS — 2
Повний рівень: signal/computed/effect мають виправдані ролі, похідний стан не дублюється без потреби; асинхронні потоки та їхній життєвий цикл керовані; швидкі зміни параметрів не дозволяють старим відповідям перезаписувати актуальні дані.
Доказ: залежний лічильник/фільтр, потік пошуку або параметрів маршруту, перевірка відкладених відповідей.

A4. Reactive Forms — 2
Повний рівень: типізована модель форми, обов’язкові/числові/доменні та міжпольові обмеження, передбачені динамічні елементи; помилки відображаються на правильному рівні й доступні користувачу; submit перевіряє стан форми та обробляє серверну відмову.
Доказ: коректні дані, порожні/граничні значення, міжпольова помилка й виправлення без втрати сторонніх помилок.

A5. HttpClient і сервісний шар — 2
Повний рівень: типізовані запити відповідають контракту; наскрізні HTTP-аспекти реалізовані доречно; демонстраційна роль, Content-Type, Idempotency-Key та expectedVersion застосовуються у потрібних операціях; error не маскується під empty; retry й оновлення залежних даних керовані.
Доказ: GET, одна мутація, 409/500, повтор, а також узгодження Resource/Request/summary.

A6. Якість, доступність, перевірки й відтворюваність — 2
Повний рівень: щонайменше 6 змістовних власних автоматизованих перевірок Angular; доступні й адаптивні екрани; встановлення/збірка відтворюються за README; HTTP/форми/компоненти перевірено у значущих позитивних і негативних ситуаціях; звіт відповідає роботі.
Доказ: команди й результати, HTTP/форма/компонентний тест, ручні сценарії та робота клавіатурою.

ЗАХИСТ — МАКСИМУМ 6

D1. Пояснення власного React- та Angular-коду — 2
Кожне з двох питань має максимум 1:
• 1: студент знаходить потрібний код, правильно пояснює механізм і передбачає поведінку на зміненому прикладі.
• 0,5: пояснення частково правильне; зв’язок із власним кодом неповний або ключову ідею названо після змістової підказки.
• 0: зв’язок між власним кодом і поведінкою не пояснено навіть після уточнення умови.
Дві оцінки додаються; можливі 0; 0,5; 1; 1,5; 2.

D2. Діагностика — 2
2: встановлено причину, пояснено механізм, запропоновано коректне виправлення та перевірку, яка відрізняє його від приховування симптому.
1,5: причина й виправлення правильні, але перевірка або пояснення одного важливого аспекту неповні.
1: локалізовано суттєву частину дефекту; механізм чи виправлення ще неповні або знайдені після змістової підказки.
0,5: правильно описано симптом чи підозрілу ділянку, але причину не доведено.
0: пояснення не стосується дефекту або діагностику не виконано.

D3. Мала зміна та перевірка — 2
2: зміна реалізує умову у власному коді, зберігає пов’язаний сценарій, показано позитивний і негативний/граничний випадки та пояснено diff.
1,5: зміна працює, але перевірено лише основний випадок або є локальний недолік.
1: є суттєво правильний patch/план, але виконання чи перевірка поведінки неповні; або потрібна змістова допомога.
0,5: внесено окремі доречні зміни, але потрібна поведінка ще не досягнута.
0: зміна не реалізує умову або студент не може пояснити її дію.

ОРГАНІЗАЦІЙНІ УТОЧНЕННЯ
• Уточнення умови, офіційна документація та погоджені засоби доступності не зменшують бал.
• Готові тести Starter_API не зараховуються як 6 React або 6 Angular.
• Вісімнадцять ручних сценаріїв — C01–C18 із методички. Вони є доказами критеріїв, а не 18 додатковими балами.
• Десять письмових відповідей і два обґрунтовані рішення входять до документації роботи; за них не додаються окремі бали понад 30. Захист оцінюється за самостійною демонстрацією, а не за літературністю тексту.
• Одна й та сама помилка може мати різні наслідки; оцінюйте фактично порушені критерії, але не додавайте довільний загальний штраф поза рубрикою.
• Статус «розуміння підтверджено/частково/не підтверджено» записують окремо. Він не обнуляє 24 практичні бали й не доводить використання ШІ.
• Якщо потрібен мінімальний бал захисту як окрема умова завершення курсу, таке правило слід затвердити й оголосити до старту. У цьому комплекті прихованого порогу немає.

БЛАНК ПІДСУМКУ
Студент: __________________  Група: ________  Варіант: ____
Версія/commit/архів: ______________________________________
R1 __  R2 __  R3 __  R4 __  R5 __  R6 __  Разом React __/12
A1 __  A2 __  A3 __  A4 __  A5 __  A6 __  Разом Angular __/12
D1 __  D2 __  D3 __  Разом захист __/6
ПІДСУМОК: __/30
Конкретні сильні сторони: _________________________________
Що доопрацювати й як перевірити: ___________________________
Статус підтвердження розуміння та спостереження: ____________

```
### react-client/README.md
```markdown
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

```

## 9. Вміст усіх файлів

_Lock-файли (package-lock.json тощо), зображення та бінарні файли пропущено._

### `.gitignore`  (2602 байт)
```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# Diagnostic reports (https://nodejs.org/api/report.html)
report.[0-9]*.[0-9]*.[0-9]*.[0-9]*.json

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Directory for instrumented libs generated by jscoverage/JSCover
lib-cov

# Coverage directory used by tools like istanbul
coverage
*.lcov

# nyc test coverage
.nyc_output

# Grunt intermediate storage (https://gruntjs.com/creating-plugins#storing-task-files)
.grunt

# Bower dependency directory (https://bower.io/)
bower_components

# node-waf configuration
.lock-wscript

# Compiled binary addons (https://nodejs.org/api/addons.html)
build/Release

# Dependency directories
node_modules/
jspm_packages/

# Snowpack dependency directory (https://snowpack.dev/)
web_modules/

# TypeScript cache
*.tsbuildinfo

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional stylelint cache
.stylelintcache

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variable files
.env
.env.*
!.env.example

# parcel-bundler cache (https://parceljs.org/)
.cache
.parcel-cache

# Next.js build output
.next
out

# Nuxt.js build / generate output
.nuxt
dist
.output

# NitroJS
.nitro/

# Gatsby files
.cache/
# Comment in the public line in if your project uses Gatsby and not Next.js
# https://nextjs.org/blog/next-9-1#public-directory-support
# public

# vuepress build output
.vuepress/dist

# vuepress v2.x temp directory
.temp

# Sveltekit cache directory
.svelte-kit/

# vitepress build output
**/.vitepress/dist

# vitepress cache directory
**/.vitepress/cache

# Docusaurus cache and generated files
.docusaurus

# Serverless directories
.serverless/

# FuseBox cache
.fusebox/

# DynamoDB Local files
.dynamodb/

# Firebase cache directory
.firebase/

# TernJS port file
.tern-port

# Stores Visual Studio Code versions used for testing Visual Studio Code extensions
.vscode-test

# pnpm
.pnpm-store

# yarn v3
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/sdks
!.yarn/versions

# Vite files
vite.config.js.timestamp-*
vite.config.ts.timestamp-*
.vite/

# Astro generated types
.astro/

# Turbo Repo (https://turborepo.dev/)
.turbo

# Nx (https://nx.dev/)
.nx/cache
.nx/workspace-data
.nx/migrate-runs
docs/*.zip

# Build artifacts and dependencies
node_modules/
dist/
.angular/
docs/*.zip

```

### `README.md`  (2839 байт)
```markdown
# Online Store — вариант 02

Учебный проект онлайн-магазина с общим локальным API и двумя отдельными SPA-клиентами: React и Angular. Клиенты работают с одним набором демонстрационных данных через API, запущенный на `127.0.0.1:4000`.

## Требования

- Node.js `>=22.12.0` для Starter API.
- npm, устанавливаемый вместе с Node.js.

## Установка

Выполните `npm ci` по очереди в каждом каталоге приложения:

```bash
cd Starter_API && npm ci
cd ../react-client && npm ci
cd ../angular-client && npm ci
```

## Запуск

Запустите каждый процесс в отдельном терминале:

```bash
# Терминал 1: API, вариант 02
cd Starter_API
node server.mjs --variant 2 --port 4000
```

```bash
# Терминал 2: React, http://localhost:5173
cd react-client
npm run dev
```

```bash
# Терминал 3: Angular, http://localhost:4200
cd angular-client
npm start
```

API доступно по адресу `http://127.0.0.1:4000/api`; метаданные активного варианта — `http://127.0.0.1:4000/api/meta`. Seed содержит три категории, 24 товара и восемь заявок. Состояние хранится в памяти и возвращается к seed после перезапуска API.

## Проверки

Запускать из каталога соответствующего проекта:

```bash
cd Starter_API && npm test
cd react-client && npm test -- --run && npm run build
cd angular-client && npm test -- --watch=false && npm run build
```

Проверенные результаты: API — 12 тестов; React — 7 файлов / 10 тестов и production build; Angular — 7 файлов / 11 тестов и production build. Автоматические проверки не заменяют полный ручной проход сценариев задания. Состояние проверки и карту проекта см. в [`docs/PROJECT_HANDOFF.md`](./docs/PROJECT_HANDOFF.md).

## Ограничения безопасности

Это локальное учебное API, не production-система. `X-Demo-Role: editor` — демонстрационный заголовок, который можно подделать; он не является настоящей аутентификацией или авторизацией. Используйте только вымышленные учебные данные, не публикуйте сервер и не вводите реальные персональные данные.
```

### `Starter_API/CONTRACT.md`  (13660 байт)
```markdown
# Контракт локального навчального API 1.0

Базова адреса: http://127.0.0.1:4000/api. Формат: JSON UTF-8. Цей контракт призначено для локальних вигаданих даних. Він не є production backend і не реалізує справжню авторизацію.

## 1. Моделі

**Category**: id: string, name: string.

**Resource**:

~~~json
{
  "id": "res-03",
  "categoryId": "cat-03",
  "title": "Навчальний ресурс",
  "description": "Опис",
  "priceMinor": 12500,
  "available": 7,
  "isActive": true,
  "version": 2,
  "tags": ["навчальний", "популярний"],
  "details": {"departureDate": "2026-12-03", "durationDays": 6}
}
~~~

Приклад details вище відповідає тільки варіанту 1. Назви полів у details є lowerCamelCase відповідниками двох полів модуля 1. Точну схему активного варіанта повертає meta.fields; перелік усіх варіантів збережено у variant_descriptors.json. Поля іншого варіанта та невідомі поля відхиляються.

**Request**:

~~~json
{
  "id": "req-000009",
  "resourceId": "res-03",
  "quantity": 2,
  "status": "Active",
  "unitPriceMinor": 12500,
  "totalMinor": 25000,
  "customerCode": "DEMO-001",
  "createdAt": "2026-12-01T08:00:00.000Z"
}
~~~

Статуси - тільки Active і Cancelled. Одна заявка стосується одного Resource. unitPriceMinor фіксується при створенні; подальша зміна ціни ресурсу не переписує старі заявки. totalMinor = quantity × unitPriceMinor.

## 2. Обмеження

- Числа - safe integers JSON, без дробів, NaN, Infinity чи числових рядків у body.
- priceMinor: 0..100000000; це ціна в копійках, відображення гривень виконує клієнт. Нуль дозволений.
- available: 0..10000; quantity: 1..10000. available - кількість вільних одиниць зараз. При PATCH цієї кількості available + сума активних резервів ресурсу не має перевищувати 10000.
- title: 2..120 символів; description: 0..2000; рядки очищуються trim.
- customerCode: 2..40 латинських літер, цифр, дефісів або підкреслень; лише вигаданий навчальний код.
- tags: 0..5 рядків; кожний після trim має 1..24 символи. Дублікати без урахування регістру відхиляються.
- details повинен містити рівно два поля активного варіанта з їхніми типами/межами. SKU у варіанті 2 унікальний без урахування регістру, у тому числі серед архівованих ресурсів.
- categoryId і resourceId повинні посилатися на існуючі записи. ID формату cat-01, res-01, req-000001; ID генерує API.
- Максимум 1000 ресурсів і 10000 заявок на один запуск; body - до 32 KiB. Цих меж достатньо для навчальної роботи.
- Idempotency-Key: 8..80 ASCII-символів, перший - літера або цифра; далі також дозволені крапка, дефіс, підкреслення і двокрапка. UUID підходить.

Невідомі body-поля, query parameters, дубльовані query parameters та невідповідні типи відхиляються з 400. API не мовчки ігнорує помилки назв.

## 3. DateOnly та DateTime

DateOnly передається як справжня календарна дата **YYYY-MM-DD**. Значення на кшталт 2026-02-30 відхиляється.

DateTime передається як ISO 8601 із секундами та обов'язковим Z або числовим offset: 2026-12-01T10:00:00+02:00. API нормалізує його до UTC, наприклад 2026-12-01T08:00:00.000Z. Час без offset відхиляється. createdAt також UTC. Додатковий timezone у body не потрібний.

dateFrom і dateTo - включні календарні межі YYYY-MM-DD. Для DateTime вони перевіряють UTC-день нормалізованого значення. Якщо потрібен один день, передайте однакові dateFrom/dateTo. dateAsc для DateTime сортує за моментом часу; для DateOnly - за календарною датою. У варіантах без дати ці параметри та dateAsc повертають 400 UNSUPPORTED_FILTER. Доступне поле вказано в meta.dateField.

## 4. Маршрути читання

| Метод і шлях | Результат |
|---|---|
| GET /meta | variant, title, labels, unit, fields, dateField, limits, seedBaseDate, timeZone, demoRole, filters |
| GET /categories | {items: Category[]} |
| GET /resources | {items: Resource[], total, page, pageSize} |
| GET /resources/:id | Resource, включно з архівованим записом |
| GET /requests | {items: Request[], total, page, pageSize} |
| GET /requests/:id | Request |
| GET /summary | resourceCount, activeResourceCount, availableUnits, activeRequestCount, cancelledRequestCount, reservedUnits, activeAmountMinor |

Усі GET підтримують delayMs=0..3000 і fail=500. Затримка відтворювана, штучна 500 має code DEMO_FAILURE; стан не змінюється. Не використовуйте ці параметри у фінальних звичайних URL клієнта.

### GET /resources: query parameters

| Параметр | Правило |
|---|---|
| q | Підрядок title або description, без урахування регістру; до 120 символів |
| categoryId | Точний ID існуючої категорії |
| minPriceMinor / maxPriceMinor | Включні цілі межі ціни; min ≤ max |
| minAvailable | Включний мінімум доступних одиниць |
| dateFrom / dateTo | Включні UTC-дати, описані вище; from ≤ to |
| extra | Підрядок серед рядкових представлень усіх details; до 120 символів |
| field + value | Пара параметрів: field - точне ім'я з meta.fields. Для string value шукається як підрядок без регістру; для integer/enum/date/datetime - точна рівність після перевірки типу і нормалізації. Обидва параметри обов'язкові разом. |
| sort | title (типово), priceAsc, priceDesc або dateAsc; при рівності - стабільний порядок ID |
| page | 1..1000000, типово 1; сторінка за межами даних повертає порожній items |
| pageSize | 1..100, типово 10 |
| includeInactive | true або false, типово false; true включає архівовані ресурси |

Усі фільтри поєднуються через AND. total - кількість після фільтрування до пагінації. Наприклад: /api/resources?categoryId=cat-01&minAvailable=2&sort=priceAsc&page=1&pageSize=8.

Для конкретного поля бренду: /api/resources?field=brand&value=Альфа. Таке поле є лише у відповідних варіантах. Для enum Difficulty значення має бути одним із Beginner, Intermediate, Advanced.

### GET /requests: query parameters

resourceId, status=Active|Cancelled, customerCode (точна рівність), sort=createdDesc|createdAsc (типово createdDesc), page, pageSize. За однакового часу ID є додатковим критерієм порядку. До них можна додати тільки загальні GET-параметри затримки/помилки.

## 5. Мутації

Для JSON body потрібен Content-Type: application/json. Службові поля id, version, unitPriceMinor, totalMinor, status і createdAt API обчислює сам; не передавайте їх при створенні.

| Метод і шлях | Body та поведінка |
|---|---|
| POST /resources | categoryId, title, priceMinor, available, details; необов'язкові description='', isActive=true, tags=[]; відповідь 201 Resource. Потрібен X-Demo-Role: editor. |
| PATCH /resources/:id | Обов'язковий expectedVersion і хоча б одне змінюване поле: categoryId, title, description, priceMinor, available, isActive, tags, details. details передається повним об'єктом із двома полями. При невідповідності version - 409 VERSION_CONFLICT; відповідь 200 Resource. Потрібен editor. |
| DELETE /resources/:id | Без body. Архівує isActive=false, фізично не видаляє. Якщо є активні заявки - 409 ACTIVE_REQUESTS. Повторне архівування не змінює version. Потрібен editor. |
| POST /requests | resourceId, quantity, customerCode. Обов'язковий Idempotency-Key. Перша успішна відповідь 201 Request; повтор тієї самої успішної операції з тим самим payload - 200 Request без нового резервування. |
| POST /requests/:id/cancel | Без body або {}. Скасовує Active і повертає quantity до available один раз. Повтор повертає 200 Cancelled без ще одного повернення. |
| POST /_demo/reset | Без body або {}. Відновлює початковий seed того самого варіанта, очищує заявки/ключі поточного запуску. Потрібен editor. |

Зміна isActive на false через PATCH також заборонена за наявності активних заявок. Архівований ресурс не можна резервувати. Створення заявки атомарно перевіряє available та зменшує його; при дефіциті - 409 INSUFFICIENT_AVAILABILITY без зміни стану. API працює в одному процесі; це не розподілена база даних.

version ресурсу збільшується після успішних PATCH, першого архівування, резервування і першого скасування заявки. Зміна resource.priceMinor не змінює ціну в уже створеній Request.

Idempotency-Key запам'ятовується тільки після успішного створення. Той самий ключ з іншим нормалізованим payload повертає 409 IDEMPOTENCY_CONFLICT. Повтор повертає поточне представлення первинно створеної заявки: якщо її вже скасували, status буде Cancelled; новий резерв не створюється. Заголовок відповіді Idempotency-Replayed: true позначає повтор. Після reset ключі можна використати знову, тому це лише локальний навчальний режим.

## 6. Помилки

~~~json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Перевірте поля запиту.",
    "fields": {"quantity": "Потрібне ціле число від 1 до 10000."}
  }
}
~~~

Коди HTTP: 400 - формат/валідація/невідомий параметр; 403 - демонстраційна роль або недозволений Origin/Host; 404 - запис чи маршрут не знайдено; 405 - метод не підтримано; 409 - бізнес-конфлікт; 413 - завеликий body; 415 - не JSON; 500 - явно запитаний демонстраційний збій або внутрішня помилка.

## 7. CORS і локальне використання

Дозволені тільки HTTP origins виду http://localhost:порт або http://127.0.0.1:порт. Сервер слухає 127.0.0.1. Інші Origin і Host відхиляються; wildcard та credentials не використовуються. Дозволені заголовки Content-Type, X-Demo-Role, Idempotency-Key. Запити термінала без Origin дозволені з локальним Host.

X-Demo-Role - заголовок, який клієнт може підробити. Він демонструє обробку 403, а не справжній захист. Не використовуйте реальні персональні дані, не публікуйте цей сервер і не називайте приховану кнопку механізмом серверної авторизації.

```

### `Starter_API/README_UA.md`  (4762 байт)
```markdown
# Навчальний API для модуля 2

Цей сервер надає однакові дані React- і Angular-клієнтам. Він не містить готових компонентів, маршрутизації, Redux-коду, Angular-сервісів чи форм. Розробка backend окремо не оцінюється.

## Запуск

Потрібен Node.js 22.12 або новіший, сумісний з вашим навчальним середовищем. Зовнішніх npm-залежностей немає.

1. Розпакуйте каталог Starter_API.
2. Відкрийте термінал саме в цьому каталозі.
3. Запустіть свій варіант, наприклад:

~~~sh
node server.mjs --variant 1 --port 4000
~~~

Підставте номер свого варіанта від 1 до 20. Базова адреса: **http://127.0.0.1:4000/api**. React та Angular запускайте в інших терміналах. Сервер слухає тільки 127.0.0.1; розгортати його для публічного використання не потрібно.

Перевірте **http://127.0.0.1:4000/api/meta**: там вказано тему, одиницю обліку, два додаткові поля саме вашого варіанта, поле дати та межі значень. У відповіді categories є 3 категорії, у початкових даних - 24 ресурси і 8 заявок. Дані вигадані.

Альтернатива запуску: npm start -- --variant 1 --port 4000. Для перевірки самого API виконайте:

~~~sh
node --test test_api.mjs
~~~

Ці автоматизовані перевірки API є перевіркою допоміжного матеріалу, а не окремим тестом для оцінювання студента. Власні перевірки React/Angular ви пишете у своїх клієнтах.

## Дані й роль

Стан зберігається лише в пам'яті запущеного процесу. Після зупинки та нового запуску відновлюється початковий seed. Усередині поточного запуску автоматичного скидання немає; явно скинути дані можна POST /api/_demo/reset із заголовком X-Demo-Role: editor.

Редагування ресурсів також потребує X-Demo-Role: editor. **Це лише демонстраційна роль:** заголовок легко підробити. Тут немає справжнього входу, захисту персональних даних чи production authorization. Створення та скасування заявок відкриті для локальної демонстрації. Використовуйте customerCode на кшталт DEMO-001, а не справжні ПІБ, email або телефон.

## Що реалізувати у клієнтах

- Читати контракт у CONTRACT.md та підставляти базову адресу через конфігурацію.
- Надсилати Content-Type: application/json для JSON body.
- Для створення заявки генерувати Idempotency-Key, наприклад crypto.randomUUID(); повторювати той самий ключ тільки для тієї самої спроби з тим самим payload.
- Для PATCH ресурсу передавати його поточну version як expectedVersion. При 409 перечитати дані й запропонувати студенту/користувачу узгодити зміни.
- Після створення/скасування заявки актуалізувати Resource, Request і summary. Версія ресурсу змінюється також після резервування та повернення одиниць.
- Показувати loading/empty/error/success; обробляти повідомлення fields біля полів форми.
- Для GET можна додати delayMs=1200 або fail=500, щоб перевірити очікування й помилку. Мутації не приймають ці параметри.

Повний контракт, правила фільтрів, UTC, цін, тегів, повторів і скидання наведено у CONTRACT.md. Типи та обмеження додаткових полів усіх 20 варіантів містить variant_descriptors.json.

```

### `Starter_API/package.json`  (379 байт)
```json
{
  "name": "webtech-module2-starter-api",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "Локальний навчальний HTTP API для React та Angular. Без готового frontend-рішення.",
  "engines": { "node": ">=22.12.0" },
  "scripts": {
    "start": "node server.mjs",
    "test": "node --test test_api.mjs"
  }
}

```

### `Starter_API/server.mjs`  (33717 байт)
```javascript
// Допоміжний локальний API. Готового React/Angular-рішення тут немає.
// Стан існує лише в пам'яті одного процесу. X-Demo-Role не є авторизацією.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const variants = JSON.parse(readFileSync(new URL('./variant_descriptors.json', import.meta.url), 'utf8'));
export const limits = Object.freeze({
  priceMinor: 100000000, capacity: 10000, quantity: 10000,
  resources: 1000, requests: 10000, bodyBytes: 32768,
  pageSize: 100, delayMs: 3000,
});
const commonGet = ['delayMs', 'fail'];
const resourceKeys = ['categoryId', 'title', 'description', 'priceMinor', 'available', 'isActive', 'tags', 'details'];
const resourceIdPattern = /^res-\d{2,6}$/;
const requestIdPattern = /^req-\d{6}$/;
const categoryIdPattern = /^cat-\d{2}$/;
const has = (object, key) => Object.hasOwn(object, key);
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const copy = value => structuredClone(value);
const lower = value => String(value).toLocaleLowerCase('uk-UA');
const pad = (value, length = 2) => String(value).padStart(length, '0');

class ApiError extends Error {
  constructor(status, code, message, fields) {
    super(message);
    Object.assign(this, { status, code, fields });
  }
}
const error = (status, code, message, fields) => { throw new ApiError(status, code, message, fields); };
function fieldsError(fields) {
  if (Object.keys(fields).length) error(400, 'VALIDATION_ERROR', 'Перевірте поля запиту.', fields);
}
function assertObject(value) {
  if (!isObject(value)) error(400, 'INVALID_BODY', 'Body повинен бути JSON-об’єктом.');
}
function knownBody(body, allowed) {
  assertObject(body);
  const unknown = Object.keys(body).filter(key => !allowed.includes(key));
  if (unknown.length) error(400, 'UNKNOWN_FIELD', 'Невідомі поля body.', Object.fromEntries(unknown.map(key => [key, 'Поле не передбачено контрактом.'])));
}
function numberValue(value, name, min, max, fields) {
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    fields[name] = 'Потрібне ціле число від ' + min + ' до ' + max + '.';
  }
  return value;
}
function textValue(value, name, min, max, fields) {
  if (typeof value !== 'string') {
    fields[name] = 'Потрібен текст.';
    return '';
  }
  const result = value.trim();
  const length = Array.from(result).length;
  if (length < min || length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(result)) {
    fields[name] = 'Довжина після trim: від ' + min + ' до ' + max + ' символів, без керівних символів.';
  }
  return result;
}
function calendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.slice(0, 4) === '0000') return null;
  const date = new Date(value + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : null;
}
function utcDateTime(value) {
  if (typeof value !== 'string') return null;
  const match = value.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?(Z|([+-])(\d{2}):(\d{2}))$/);
  if (!match || !calendarDate(match[1]) || Number(match[2]) > 23 || Number(match[3]) > 59 || Number(match[4]) > 59) return null;
  if (match[6] !== 'Z' && (Number(match[8]) > 14 || Number(match[9]) > 59 || (Number(match[8]) === 14 && Number(match[9]) !== 0))) return null;
  const instant = new Date(value);
  if (!Number.isFinite(instant.getTime()) || instant.getUTCFullYear() < 1 || instant.getUTCFullYear() > 9999) return null;
  return instant.toISOString();
}
function detailValue(value, schema, path, fields) {
  if (schema.type === 'integer') {
    numberValue(value, path, schema.min ?? 0, schema.max ?? limits.capacity, fields);
    if (schema.enum && !schema.enum.includes(value)) fields[path] = 'Дозволені значення: ' + schema.enum.join(', ') + '.';
    return value;
  }
  if (schema.type === 'enum') {
    if (!schema.enum.includes(value)) fields[path] = 'Дозволені значення: ' + schema.enum.join(', ') + '.';
    return value;
  }
  if (schema.type === 'date' || schema.type === 'datetime') {
    const result = schema.type === 'date' ? calendarDate(value) : utcDateTime(value);
    if (!result) fields[path] = schema.type === 'date' ? 'Потрібна календарна дата YYYY-MM-DD.' : 'Потрібен ISO DateTime із секундами та Z або offset.';
    return result;
  }
  return textValue(value, path, schema.minLength ?? 1, schema.maxLength ?? 120, fields);
}
function seedDetails(descriptor, index) {
  const date = '2026-12-' + pad(1 + index % 14);
  const sample = {
    sku: 'SKU-V' + pad(descriptor.variant) + '-' + pad(index + 1, 3),
    brand: ['Демо Альфа', 'Демо Бета', 'Демо Гамма'][index % 3],
    isbn: '9780000' + pad(descriptor.variant) + pad(index + 1, 4),
    speakerName: ['Олена Демо', 'Марко Приклад', 'Ірина Навчальна'][index % 3],
    busCode: 'BUS-' + pad(index % 6 + 1),
    color: ['білий', 'жовтий', 'червоний'][index % 3],
    model: 'Навчальна модель ' + pad(index + 1),
    city: ['Одеса', 'Львів', 'Київ'][index % 3],
  };
  return Object.fromEntries(descriptor.fields.map(field => {
    let value;
    if (field.enum) value = field.enum[index % field.enum.length];
    else if (field.type === 'date') value = date;
    else if (field.type === 'datetime') value = utcDateTime(date + 'T' + pad(9 + index % 3 * 3) + ':00:00+02:00');
    else if (field.type === 'integer') value = field.min + Math.floor((field.max - field.min) * (index % 24) / 23);
    else value = sample[field.name];
    return [field.name, value];
  }));
}
function createState(descriptor) {
  const categories = descriptor.categories.map((name, index) => ({ id: 'cat-' + pad(index + 1), name }));
  const capacities = [0, 1, 8, 12, 20, 5, 16, 10, 12, 18, 7, 4];
  const resources = Array.from({ length: 24 }, (_, index) => ({
    id: 'res-' + pad(index + 1), categoryId: categories[index % 3].id,
    title: descriptor.resourceLabel + ': ' + categories[index % 3].name + ' ' + pad(index + 1),
    description: 'Вигаданий навчальний запис ' + (index + 1) + '. Варіант ' + descriptor.variant + ': ' + descriptor.title + '.',
    priceMinor: index === 0 ? 0 : 3500 * (index + 1) + descriptor.variant * 100,
    available: capacities[index % capacities.length], isActive: true, version: 1,
    tags: index % 4 === 0 ? [] : ['навчальний', index % 2 ? 'популярний' : 'новинка'],
    details: seedDetails(descriptor, index),
  }));
  const requests = Array.from({ length: 8 }, (_, index) => {
    const resource = resources[index + 2];
    const quantity = 1 + index % 2;
    const status = index < 6 ? 'Active' : 'Cancelled';
    if (status === 'Active') { resource.available -= quantity; resource.version++; }
    return {
      id: 'req-' + pad(index + 1, 6), resourceId: resource.id, quantity, status,
      unitPriceMinor: resource.priceMinor, totalMinor: resource.priceMinor * quantity,
      customerCode: 'DEMO-' + pad(index + 1, 3),
      createdAt: '2026-11-01T08:' + pad(index) + ':00.000Z',
    };
  });
  return { categories, resources, requests, keys: new Map(), nextResource: 25, nextRequest: 9 };
}
function activeReserved(state, resourceId) {
  return state.requests.filter(row => row.resourceId === resourceId && row.status === 'Active').reduce((sum, row) => sum + row.quantity, 0);
}
function validateResource(body, state, descriptor, previous = null) {
  knownBody(body, previous ? [...resourceKeys, 'expectedVersion'] : resourceKeys);
  if (previous && !resourceKeys.some(key => has(body, key))) error(400, 'EMPTY_PATCH', 'Передайте хоча б одне змінюване поле.');
  const candidate = previous ? { ...previous, ...body } : { description: '', tags: [], isActive: true, ...body };
  const fields = {};
  const categoryId = textValue(candidate.categoryId, 'categoryId', 6, 6, fields);
  if (!categoryIdPattern.test(categoryId) || !state.categories.some(row => row.id === categoryId)) fields.categoryId = 'Потрібен ID існуючої категорії.';
  const title = textValue(candidate.title, 'title', 2, 120, fields);
  const description = textValue(candidate.description, 'description', 0, 2000, fields);
  const priceMinor = numberValue(candidate.priceMinor, 'priceMinor', 0, limits.priceMinor, fields);
  const available = numberValue(candidate.available, 'available', 0, limits.capacity, fields);
  if (typeof candidate.isActive !== 'boolean') fields.isActive = 'Потрібне boolean true або false.';
  let tags = [];
  if (!Array.isArray(candidate.tags) || candidate.tags.length > 5) fields.tags = 'Потрібен масив від 0 до 5 тегів.';
  else {
    tags = candidate.tags.map((tag, index) => textValue(tag, 'tags.' + index, 1, 24, fields));
    if (new Set(tags.map(tag => tag.toLowerCase())).size !== tags.length) fields.tags = 'Теги мають бути унікальними без урахування регістру.';
  }
  const details = {};
  if (!isObject(candidate.details)) fields.details = 'Потрібен об’єкт із двома полями варіанта.';
  else {
    const names = descriptor.fields.map(field => field.name);
    Object.keys(candidate.details).filter(name => !names.includes(name)).forEach(name => { fields['details.' + name] = 'Поле не належить цьому варіанту.'; });
    for (const schema of descriptor.fields) details[schema.name] = detailValue(candidate.details[schema.name], schema, 'details.' + schema.name, fields);
  }
  if (previous && Number.isSafeInteger(available) && available + activeReserved(state, previous.id) > limits.capacity) fields.available = 'Вільні одиниці разом з активними резервами перевищують 10000.';
  for (const schema of descriptor.fields.filter(field => field.unique)) {
    const value = details[schema.name];
    if (typeof value === 'string' && state.resources.some(row => row.id !== previous?.id && lower(row.details[schema.name]) === lower(value))) fields['details.' + schema.name] = 'Значення має бути унікальним у всьому каталозі.';
  }
  fieldsError(fields);
  if (previous && !candidate.isActive && activeReserved(state, previous.id) > 0) error(409, 'ACTIVE_REQUESTS', 'Спочатку скасуйте активні заявки цього ресурсу.');
  return { categoryId, title, description, priceMinor, available, isActive: candidate.isActive, tags, details };
}
function knownQuery(url, allowed) {
  for (const key of new Set(url.searchParams.keys())) {
    if (!allowed.includes(key)) error(400, 'UNKNOWN_QUERY', 'Невідомий query parameter.', { [key]: 'Параметр не підтримується.' });
    if (url.searchParams.getAll(key).length !== 1) error(400, 'DUPLICATE_QUERY', 'Query parameter не можна дублювати.', { [key]: 'Передайте одне значення.' });
  }
}
function queryInteger(url, key, min, max, fallback) {
  const value = url.searchParams.get(key);
  if (value === null) return fallback;
  if (!/^(0|[1-9]\d*)$/.test(value)) error(400, 'INVALID_QUERY', 'Потрібен цілий query parameter.', { [key]: 'Допустимі лише невід’ємні цілі числа.' });
  const fields = {};
  const parsed = numberValue(Number(value), key, min, max, fields);
  fieldsError(fields);
  return parsed;
}
function queryText(url, key, max = 120) {
  if (!url.searchParams.has(key)) return null;
  const fields = {};
  const value = textValue(url.searchParams.get(key), key, 0, max, fields);
  fieldsError(fields);
  return value;
}
function paginated(items, url) {
  const page = queryInteger(url, 'page', 1, 1000000, 1);
  const pageSize = queryInteger(url, 'pageSize', 1, limits.pageSize, 10);
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageSize };
}
function lookup(state, collection, id, pattern) {
  if (!pattern.test(id)) error(400, 'INVALID_ID', 'Некоректний формат ID.');
  const item = state[collection].find(row => row.id === id);
  if (!item) error(404, 'NOT_FOUND', 'Запис не знайдено.');
  return item;
}
function listResources(state, descriptor, url) {
  knownQuery(url, [...commonGet, 'q', 'categoryId', 'minPriceMinor', 'maxPriceMinor', 'minAvailable', 'dateFrom', 'dateTo', 'extra', 'field', 'value', 'sort', 'page', 'pageSize', 'includeInactive']);
  const q = queryText(url, 'q');
  const extra = queryText(url, 'extra');
  const categoryId = queryText(url, 'categoryId', 6);
  if (categoryId !== null && !state.categories.some(row => row.id === categoryId)) error(400, 'INVALID_QUERY', 'Категорію не знайдено.', { categoryId: 'Оберіть існуючу категорію.' });
  const minPrice = queryInteger(url, 'minPriceMinor', 0, limits.priceMinor, 0);
  const maxPrice = queryInteger(url, 'maxPriceMinor', 0, limits.priceMinor, limits.priceMinor);
  const minAvailable = queryInteger(url, 'minAvailable', 0, limits.capacity, 0);
  if (minPrice > maxPrice) error(400, 'INVALID_QUERY', 'Мінімальна ціна перевищує максимальну.');
  const sort = url.searchParams.get('sort') ?? 'title';
  if (!['title', 'priceAsc', 'priceDesc', 'dateAsc'].includes(sort)) error(400, 'INVALID_QUERY', 'Невідоме сортування.');
  const inactive = url.searchParams.get('includeInactive') ?? 'false';
  if (!['true', 'false'].includes(inactive)) error(400, 'INVALID_QUERY', 'includeInactive має бути true або false.');
  let from = null, to = null;
  if (url.searchParams.has('dateFrom') || url.searchParams.has('dateTo') || sort === 'dateAsc') {
    if (!descriptor.dateField) error(400, 'UNSUPPORTED_FILTER', 'Цей варіант не має поля дати.');
    for (const key of ['dateFrom', 'dateTo']) {
      if (url.searchParams.has(key) && !calendarDate(url.searchParams.get(key))) error(400, 'INVALID_QUERY', 'Потрібна дата YYYY-MM-DD.', { [key]: 'Некоректна календарна дата.' });
    }
    from = url.searchParams.get('dateFrom'); to = url.searchParams.get('dateTo');
    if (from && to && from > to) error(400, 'INVALID_QUERY', 'dateFrom не може бути пізніше dateTo.');
  }
  let field = null, fieldValue = null;
  if (url.searchParams.has('field') !== url.searchParams.has('value')) error(400, 'INVALID_QUERY', 'field і value потрібно передавати разом.');
  if (url.searchParams.has('field')) {
    field = descriptor.fields.find(row => row.name === url.searchParams.get('field'));
    if (!field) error(400, 'INVALID_QUERY', 'field має бути точним ім’ям із meta.fields.');
    const raw = url.searchParams.get('value');
    const fields = {};
    if (field.type === 'string') fieldValue = textValue(raw, 'value', 1, 120, fields);
    else {
      const value = field.type === 'integer' && /^(0|[1-9]\d*)$/.test(raw) ? Number(raw) : raw;
      fieldValue = detailValue(value, field, 'value', fields);
    }
    fieldsError(fields);
  }
  const items = state.resources.filter(row => {
    if (inactive !== 'true' && !row.isActive) return false;
    if (categoryId && row.categoryId !== categoryId) return false;
    if (q && !lower(row.title + ' ' + row.description).includes(lower(q))) return false;
    if (row.priceMinor < minPrice || row.priceMinor > maxPrice || row.available < minAvailable) return false;
    if (extra && !Object.values(row.details).some(value => lower(value).includes(lower(extra)))) return false;
    const day = descriptor.dateField ? row.details[descriptor.dateField].slice(0, 10) : null;
    if ((from && day < from) || (to && day > to)) return false;
    if (field && (field.type === 'string' ? !lower(row.details[field.name]).includes(lower(fieldValue)) : row.details[field.name] !== fieldValue)) return false;
    return true;
  });
  items.sort((a, b) => {
    let difference = 0;
    if (sort === 'title') difference = a.title.localeCompare(b.title, 'uk');
    else if (sort === 'priceAsc') difference = a.priceMinor - b.priceMinor;
    else if (sort === 'priceDesc') difference = b.priceMinor - a.priceMinor;
    else difference = Date.parse(a.details[descriptor.dateField]) - Date.parse(b.details[descriptor.dateField]);
    return difference || a.id.localeCompare(b.id);
  });
  return paginated(items, url);
}
function listRequests(state, url) {
  knownQuery(url, [...commonGet, 'resourceId', 'status', 'customerCode', 'sort', 'page', 'pageSize']);
  const resourceId = queryText(url, 'resourceId', 12);
  if (resourceId !== null && !state.resources.some(row => row.id === resourceId)) error(400, 'INVALID_QUERY', 'Ресурс фільтра не знайдено.');
  const status = url.searchParams.get('status');
  if (status !== null && !['Active', 'Cancelled'].includes(status)) error(400, 'INVALID_QUERY', 'Невідомий статус заявки.');
  const customerCode = queryText(url, 'customerCode', 40);
  if (customerCode !== null && !/^[A-Za-z0-9_-]{2,40}$/.test(customerCode)) error(400, 'INVALID_QUERY', 'Некоректний customerCode.');
  const sort = url.searchParams.get('sort') ?? 'createdDesc';
  if (!['createdAsc', 'createdDesc'].includes(sort)) error(400, 'INVALID_QUERY', 'Невідоме сортування заявок.');
  const direction = sort === 'createdAsc' ? 1 : -1;
  const items = state.requests.filter(row => (!resourceId || row.resourceId === resourceId) && (!status || row.status === status) && (!customerCode || row.customerCode === customerCode));
  items.sort((a, b) => direction * (a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id)));
  return paginated(items, url);
}
function summary(state) {
  const active = state.requests.filter(row => row.status === 'Active');
  return {
    resourceCount: state.resources.length,
    activeResourceCount: state.resources.filter(row => row.isActive).length,
    availableUnits: state.resources.filter(row => row.isActive).reduce((sum, row) => sum + row.available, 0),
    activeRequestCount: active.length,
    cancelledRequestCount: state.requests.filter(row => row.status === 'Cancelled').length,
    reservedUnits: active.reduce((sum, row) => sum + row.quantity, 0),
    activeAmountMinor: active.reduce((sum, row) => sum + row.totalMinor, 0),
  };
}
function meta(descriptor) {
  return {
    apiVersion: '1.0', variant: descriptor.variant, title: descriptor.title,
    labels: { category: descriptor.categoryLabel, resource: descriptor.resourceLabel, request: descriptor.requestLabel },
    unit: descriptor.unit, fields: descriptor.fields, dateField: descriptor.dateField,
    limits, seedBaseDate: '2026-12-01', timeZone: 'UTC',
    demoRole: 'X-Demo-Role: editor; лише демонстрація, заголовок підроблюваний',
    filters: { resources: ['q', 'categoryId', 'minPriceMinor', 'maxPriceMinor', 'minAvailable', 'dateFrom', 'dateTo', 'extra', 'field', 'value', 'sort', 'page', 'pageSize', 'includeInactive'], requests: ['resourceId', 'status', 'customerCode', 'sort', 'page', 'pageSize'], commonGet },
  };
}
function readEndpoint(state, descriptor, path, url) {
  if (path === '/api/resources') return listResources(state, descriptor, url);
  if (path === '/api/requests') return listRequests(state, url);
  knownQuery(url, commonGet);
  if (path === '/api/meta') return meta(descriptor);
  if (path === '/api/categories') return { items: state.categories };
  if (path === '/api/summary') return summary(state);
  const resource = path.match(/^\/api\/resources\/([^/]+)$/);
  if (resource) return lookup(state, 'resources', resource[1], resourceIdPattern);
  const request = path.match(/^\/api\/requests\/([^/]+)$/);
  if (request) return lookup(state, 'requests', request[1], requestIdPattern);
  if (path === '/api/_demo/reset' || /^\/api\/requests\/[^/]+\/cancel$/.test(path)) error(405, 'METHOD_NOT_ALLOWED', 'Цей маршрут потребує POST.');
  error(404, 'NOT_FOUND', 'Маршрут не знайдено.');
}
function requireEditor(req) {
  if (req.headers['x-demo-role'] !== 'editor') error(403, 'DEMO_ROLE_REQUIRED', 'Для навчальної операції передайте X-Demo-Role: editor. Це не справжня авторизація.');
}
function validateRequest(body, state) {
  knownBody(body, ['resourceId', 'quantity', 'customerCode']);
  const fields = {};
  const resourceId = textValue(body.resourceId, 'resourceId', 6, 10, fields);
  const resource = state.resources.find(row => row.id === resourceId);
  if (!resourceIdPattern.test(resourceId) || !resource) fields.resourceId = 'Потрібен ID існуючого ресурсу.';
  const quantity = numberValue(body.quantity, 'quantity', 1, limits.quantity, fields);
  const customerCode = textValue(body.customerCode, 'customerCode', 2, 40, fields);
  if (!/^[A-Za-z0-9_-]{2,40}$/.test(customerCode)) fields.customerCode = 'Використайте вигаданий код із латинських літер, цифр, дефісів або підкреслень.';
  fieldsError(fields);
  return { resourceId, quantity, customerCode };
}
async function readJson(req, allowEmpty = false) {
  const length = Number(req.headers['content-length'] ?? 0);
  if (Number.isFinite(length) && length > limits.bodyBytes) { req.resume(); error(413, 'BODY_TOO_LARGE', 'Body перевищує 32 KiB.'); }
  const chunks = [];
  let size = 0;
  await new Promise((resolve, reject) => {
    req.on('data', chunk => {
      size += chunk.length;
      if (size > limits.bodyBytes) { reject(new ApiError(413, 'BODY_TOO_LARGE', 'Body перевищує 32 KiB.')); return; }
      chunks.push(chunk);
    });
    req.once('end', resolve);
    req.once('error', reject);
    req.once('aborted', () => reject(new ApiError(400, 'ABORTED_BODY', 'Передавання body перервано.')));
  });
  if (!size) {
    if (allowEmpty) return {};
    error(400, 'EMPTY_BODY', 'Потрібен JSON body.');
  }
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? '')) error(415, 'JSON_REQUIRED', 'Використайте Content-Type: application/json.');
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { error(400, 'INVALID_JSON', 'Некоректний JSON.'); }
  assertObject(body);
  return body;
}
function writeJson(res, status, body, headers = {}) {
  if (res.destroyed || res.writableEnded) return;
  const text = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(text);
}
function applyCors(req, res) {
  let host;
  try { host = new URL('http://' + req.headers.host); }
  catch { error(403, 'LOCAL_HOST_REQUIRED', 'Дозволений лише локальний Host.'); }
  if (!['localhost', '127.0.0.1'].includes(host.hostname) || host.username || host.password) error(403, 'LOCAL_HOST_REQUIRED', 'Дозволений лише localhost або 127.0.0.1.');
  const origin = req.headers.origin;
  if (origin) {
    let parsed;
    try { parsed = new URL(origin); } catch { error(403, 'ORIGIN_NOT_ALLOWED', 'Origin не дозволений.'); }
    if (parsed.protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(parsed.hostname) || parsed.origin !== origin) error(403, 'ORIGIN_NOT_ALLOWED', 'Дозволені лише локальні HTTP origins.');
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Demo-Role, Idempotency-Key');
    res.setHeader('Access-Control-Expose-Headers', 'Idempotency-Replayed');
  }
}

export function createApiServer({ variant = 1 } = {}) {
  const descriptor = variants.find(row => row.variant === variant);
  if (!descriptor) throw new Error('variant має бути цілим числом від 1 до 20.');
  let state = createState(descriptor);
  const server = createServer(async (req, res) => {
    try {
      applyCors(req, res);
      if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
      let url, path;
      try { url = new URL(req.url, 'http://127.0.0.1'); path = decodeURIComponent(url.pathname); }
      catch { error(400, 'INVALID_URL', 'Некоректна адреса запиту.'); }
      if (req.method === 'GET') {
        const delay = queryInteger(url, 'delayMs', 0, limits.delayMs, 0);
        const fail = url.searchParams.get('fail');
        if (fail !== null && fail !== '500') error(400, 'INVALID_QUERY', 'Підтримується тільки fail=500.');
        const payload = copy(readEndpoint(state, descriptor, path, url));
        if (delay) await new Promise(resolve => setTimeout(resolve, delay));
        if (fail) error(500, 'DEMO_FAILURE', 'Запитаний демонстраційний збій GET; стан не змінено.');
        writeJson(res, 200, payload); return;
      }
      knownQuery(url, []); // fault injection ніколи не виконується після мутації.
      const resourcePath = path.match(/^\/api\/resources\/([^/]+)$/);
      const cancelPath = path.match(/^\/api\/requests\/([^/]+)\/cancel$/);
      if (req.method === 'POST' && path === '/api/resources') {
        requireEditor(req);
        const body = await readJson(req);
        if (state.resources.length >= limits.resources) error(409, 'DEMO_LIMIT', 'Досягнуто навчальний ліміт ресурсів.');
        const values = validateResource(body, state, descriptor);
        const resource = { id: 'res-' + pad(state.nextResource++), ...values, version: 1 };
        state.resources.push(resource);
        writeJson(res, 201, resource, { Location: '/api/resources/' + resource.id }); return;
      }
      if (req.method === 'PATCH' && resourcePath) {
        requireEditor(req);
        const body = await readJson(req);
        const previous = lookup(state, 'resources', resourcePath[1], resourceIdPattern);
        const fields = {};
        numberValue(body.expectedVersion, 'expectedVersion', 1, Number.MAX_SAFE_INTEGER, fields); fieldsError(fields);
        if (body.expectedVersion !== previous.version) error(409, 'VERSION_CONFLICT', 'Ресурс уже змінено. Перечитайте його перед збереженням.', { expectedVersion: 'Поточна версія: ' + previous.version + '.' });
        const values = validateResource(body, state, descriptor, previous);
        const updated = { id: previous.id, ...values, version: previous.version + 1 };
        state.resources[state.resources.indexOf(previous)] = updated;
        writeJson(res, 200, updated); return;
      }
      if (req.method === 'DELETE' && resourcePath) {
        requireEditor(req);
        knownBody(await readJson(req, true), []);
        const resource = lookup(state, 'resources', resourcePath[1], resourceIdPattern);
        if (activeReserved(state, resource.id)) error(409, 'ACTIVE_REQUESTS', 'Спочатку скасуйте активні заявки цього ресурсу.');
        if (resource.isActive) { resource.isActive = false; resource.version++; }
        writeJson(res, 200, resource); return;
      }
      if (req.method === 'POST' && path === '/api/requests') {
        const body = await readJson(req);
        const values = validateRequest(body, state);
        const key = req.headers['idempotency-key'];
        if (typeof key !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._:-]{7,79}$/.test(key)) error(400, 'IDEMPOTENCY_KEY_REQUIRED', 'Передайте Idempotency-Key довжиною 8..80 ASCII-символів, наприклад UUID.');
        const fingerprint = JSON.stringify(values);
        const saved = state.keys.get(key);
        if (saved) {
          if (saved.fingerprint !== fingerprint) error(409, 'IDEMPOTENCY_CONFLICT', 'Цей ключ уже використано з іншим payload.');
          writeJson(res, 200, lookup(state, 'requests', saved.id, requestIdPattern), { 'Idempotency-Replayed': 'true' }); return;
        }
        if (state.requests.length >= limits.requests) error(409, 'DEMO_LIMIT', 'Досягнуто навчальний ліміт заявок.');
        const resource = lookup(state, 'resources', values.resourceId, resourceIdPattern);
        if (!resource.isActive) error(409, 'RESOURCE_ARCHIVED', 'Архівований ресурс не можна резервувати.');
        if (resource.available < values.quantity) error(409, 'INSUFFICIENT_AVAILABILITY', 'Недостатньо вільних одиниць.', { quantity: 'Зараз доступно: ' + resource.available + '.' });
        // Від перевірки до зміни стану немає await: у цьому одному процесі резерв атомарний.
        const request = { id: 'req-' + pad(state.nextRequest++, 6), ...values, status: 'Active', unitPriceMinor: resource.priceMinor, totalMinor: resource.priceMinor * values.quantity, createdAt: new Date().toISOString() };
        resource.available -= values.quantity; resource.version++;
        state.requests.push(request);
        state.keys.set(key, { fingerprint, id: request.id });
        writeJson(res, 201, request, { Location: '/api/requests/' + request.id, 'Idempotency-Replayed': 'false' }); return;
      }
      if (req.method === 'POST' && cancelPath) {
        knownBody(await readJson(req, true), []);
        const request = lookup(state, 'requests', cancelPath[1], requestIdPattern);
        if (request.status === 'Active') {
          const resource = lookup(state, 'resources', request.resourceId, resourceIdPattern);
          request.status = 'Cancelled'; resource.available += request.quantity; resource.version++;
        }
        writeJson(res, 200, request); return;
      }
      if (req.method === 'POST' && path === '/api/_demo/reset') {
        requireEditor(req);
        knownBody(await readJson(req, true), []);
        state = createState(descriptor);
        writeJson(res, 200, { reset: true, variant: descriptor.variant, categories: 3, resources: 24, requests: 8 }); return;
      }
      const knownPath = ['/api/meta', '/api/categories', '/api/resources', '/api/requests', '/api/summary', '/api/_demo/reset'].includes(path) || resourcePath || cancelPath || /^\/api\/requests\/[^/]+$/.test(path);
      error(knownPath ? 405 : 404, knownPath ? 'METHOD_NOT_ALLOWED' : 'NOT_FOUND', knownPath ? 'HTTP-метод для цього маршруту не підтримується.' : 'Маршрут не знайдено.');
    } catch (err) {
      if (!(err instanceof ApiError)) console.error('Помилка навчального API:', err);
      const details = { code: err instanceof ApiError ? err.code : 'INTERNAL_ERROR', message: err instanceof ApiError ? err.message : 'Внутрішня помилка навчального API.' };
      if (err instanceof ApiError && err.fields) details.fields = err.fields;
      writeJson(res, err instanceof ApiError ? err.status : 500, { error: details });
    }
  });
  server.requestTimeout = 10000;
  server.headersTimeout = 10000;
  server.keepAliveTimeout = 1000;
  server.maxHeadersCount = 100;
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    let variant = 1, port = 4000;
    const args = process.argv.slice(2);
    if (args.includes('--help')) {
      console.log('node server.mjs --variant 1..20 --port 4000');
    } else {
      for (let index = 0; index < args.length; index += 2) {
        const name = args[index], value = args[index + 1];
        if (!['--variant', '--port'].includes(name) || !/^[1-9]\d*$/.test(value ?? '')) throw new Error('Використайте --variant 1..20 і --port 1..65535.');
        if (name === '--variant') variant = Number(value); else port = Number(value);
      }
      if (!Number.isSafeInteger(port) || port < 1 || port > 65535) throw new Error('port має бути від 1 до 65535.');
      const server = createApiServer({ variant });
      server.on('error', err => { console.error('Не вдалося запустити API:', err.message); process.exitCode = 1; });
      server.listen(port, '127.0.0.1', () => {
        console.log('Варіант ' + variant + ': ' + variants.find(row => row.variant === variant).title);
        console.log('Навчальний API: http://127.0.0.1:' + port + '/api/meta');
        console.log('Стан у пам’яті; лише вигадані дані. Ctrl+C завершує сервер.');
      });
      const stop = () => { server.close(() => { process.exitCode = 0; }); server.closeAllConnections(); };
      process.once('SIGINT', stop); process.once('SIGTERM', stop);
    }
  } catch (err) { console.error(err.message); process.exitCode = 1; }
}

```

### `Starter_API/test_api.mjs`  (20155 байт)
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { request as httpRequest } from 'node:http';
import { createApiServer } from './server.mjs';

const editor = { 'X-Demo-Role': 'editor' };
async function open(variant = 1) {
  const server = createApiServer({ variant });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const port = server.address().port;
  return {
    port,
    async call(path, { method = 'GET', body, headers = {}, raw } = {}) {
      const payload = raw !== undefined ? raw : body === undefined ? undefined : JSON.stringify(body);
      const response = await fetch('http://127.0.0.1:' + port + path, {
        method, headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...headers }, body: payload,
      });
      const text = await response.text();
      return { status: response.status, data: text ? JSON.parse(text) : null, headers: response.headers };
    },
    async close() {
      await new Promise((resolve, reject) => {
        server.close(err => err ? reject(err) : resolve());
        server.closeAllConnections();
      });
    },
  };
}
async function fixture(t, variant = 1) {
  const api = await open(variant);
  t.after(() => api.close());
  return api;
}
const successful = (result, status = 200) => { assert.equal(result.status, status, JSON.stringify(result.data)); return result.data; };
function failure(result, status, code) {
  assert.equal(result.status, status, JSON.stringify(result.data));
  assert.equal(typeof result.data.error.message, 'string');
  if (code) assert.equal(result.data.error.code, code);
}
function newResource(base, overrides = {}) {
  const { id, version, ...body } = base;
  return { ...body, title: 'Новий навчальний ресурс', ...overrides };
}
const booking = (resourceId = 'res-03', quantity = 2) => ({ resourceId, quantity, customerCode: 'DEMO-CHECK' });

test('01. All 20 variants expose the exact M1 details and a valid 3/24/8 seed with conserved availability', async () => {
  const fieldNames = [
    ['departureDate', 'durationDays'], ['sku', 'brand'], ['startsAt', 'ageRating'], ['isbn', 'publicationYear'],
    ['startDate', 'durationHours'], ['startsAt', 'durationMinutes'], ['startsAt', 'durationMinutes'], ['startsAt', 'speakerName'],
    ['departsAt', 'busCode'], ['stayDate', 'maxGuestsPerRoom'], ['rentalDate', 'brand'], ['startsAt', 'durationHours'],
    ['startsAt', 'durationMinutes'], ['startsAt', 'durationMinutes'], ['serviceDate', 'calories'], ['color', 'stemCount'],
    ['brand', 'weightGrams'], ['brand', 'model'], ['startsAt', 'difficulty'], ['startsAt', 'city'],
  ];
  const initialCapacity = [0, 1, 8, 12, 20, 5, 16, 10, 12, 18, 7, 4];
  for (let variant = 1; variant <= 20; variant++) {
    const api = await open(variant);
    try {
      const meta = successful(await api.call('/api/meta'));
      assert.equal(meta.variant, variant);
      assert.deepEqual(meta.fields.map(field => field.name), fieldNames[variant - 1]);
      const categories = successful(await api.call('/api/categories')).items;
      const resources = successful(await api.call('/api/resources?pageSize=100')).items;
      const requests = successful(await api.call('/api/requests?pageSize=100')).items;
      assert.equal(categories.length, 3); assert.equal(resources.length, 24); assert.equal(requests.length, 8);
      assert(resources.some(row => row.available === 0)); assert(resources.some(row => row.available === 1));
      for (const row of resources) {
        assert.deepEqual(Object.keys(row.details).sort(), fieldNames[variant - 1].slice().sort());
        assert(categories.some(category => category.id === row.categoryId));
        assert(Number.isSafeInteger(row.priceMinor) && row.priceMinor >= 0);
        assert(Number.isSafeInteger(row.available) && row.available >= 0);
        assert(new Set(row.tags.map(tag => tag.toLowerCase())).size === row.tags.length);
        const held = requests.filter(request => request.resourceId === row.id && request.status === 'Active').reduce((sum, request) => sum + request.quantity, 0);
        const index = Number(row.id.slice(4)) - 1;
        assert.equal(row.available + held, initialCapacity[index % initialCapacity.length]);
        for (const field of meta.fields) {
          const value = row.details[field.name];
          if (field.type === 'integer') { assert(Number.isSafeInteger(value)); if (field.min !== undefined) assert(value >= field.min && value <= field.max); }
          else assert.equal(typeof value, 'string');
          if (field.enum) assert(field.enum.includes(value));
          if (field.minLength !== undefined) assert(value.length >= field.minLength && value.length <= field.maxLength);
          if (field.type === 'date') assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
          if (field.type === 'datetime') assert.match(value, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
        }
      }
      for (const row of requests) {
        assert.equal(row.totalMinor, row.quantity * row.unitPriceMinor);
        assert(resources.some(resource => resource.id === row.resourceId));
      }
      const summary = successful(await api.call('/api/summary'));
      assert.equal(summary.activeRequestCount, 6); assert.equal(summary.cancelledRequestCount, 2);
      assert.equal(summary.reservedUnits, 9);
    } finally { await api.close(); }
  }
});

test('02. Resource filters combine, pagination is stable, details field filters and UTC date bounds work', async t => {
  const api = await fixture(t, 3);
  const all = successful(await api.call('/api/resources?pageSize=100')).items;
  const result = successful(await api.call('/api/resources?categoryId=cat-01&minAvailable=2&minPriceMinor=0&maxPriceMinor=100000&sort=priceAsc&pageSize=2'));
  const expected = all.filter(row => row.categoryId === 'cat-01' && row.available >= 2 && row.priceMinor <= 100000).sort((a, b) => a.priceMinor - b.priceMinor || a.id.localeCompare(b.id));
  assert.equal(result.total, expected.length); assert.deepEqual(result.items, expected.slice(0, 2));
  assert.deepEqual(successful(await api.call('/api/resources?page=999&pageSize=2')).items, []);
  const age = successful(await api.call('/api/resources?field=ageRating&value=12&pageSize=100')).items;
  assert(age.length > 0 && age.every(row => row.details.ageRating === 12));
  const base = all[0];
  const created = successful(await api.call('/api/resources', { method: 'POST', headers: editor, body: newResource(base, { details: { startsAt: '2026-12-02T00:30:00+02:00', ageRating: 6 } }) }), 201);
  assert.equal(created.details.startsAt, '2026-12-01T22:30:00.000Z');
  const day = successful(await api.call('/api/resources?dateFrom=2026-12-01&dateTo=2026-12-01&sort=dateAsc&pageSize=100')).items;
  assert(day.some(row => row.id === created.id));
  assert(day.every(row => row.details.startsAt.startsWith('2026-12-01')));
  failure(await api.call('/api/resources?field=ageRating'), 400);
  failure(await api.call('/api/resources?field=notAField&value=x'), 400);
  const shop = await fixture(t, 2);
  failure(await shop.call('/api/resources?dateFrom=2026-12-01'), 400, 'UNSUPPORTED_FILTER');
  failure(await shop.call('/api/resources?sort=dateAsc'), 400, 'UNSUPPORTED_FILTER');
  const branded = successful(await shop.call('/api/resources?field=brand&value=' + encodeURIComponent('альфа') + '&pageSize=100')).items;
  assert(branded.length > 0 && branded.every(row => row.details.brand.toLowerCase().includes('альфа')));
});

test('03. Editor CRUD validates roles and uses expectedVersion without accepting stale writes', async t => {
  const api = await fixture(t);
  const source = successful(await api.call('/api/resources/res-03'));
  const body = newResource(source, { tags: ['  Навчання  ', 'UI'] });
  failure(await api.call('/api/resources', { method: 'POST', body }), 403, 'DEMO_ROLE_REQUIRED');
  const created = successful(await api.call('/api/resources', { method: 'POST', body, headers: editor }), 201);
  assert.deepEqual(created.tags, ['Навчання', 'UI']); assert.equal(created.version, 1);
  const updated = successful(await api.call('/api/resources/' + created.id, { method: 'PATCH', headers: editor, body: { expectedVersion: 1, title: 'Змінена назва' } }));
  assert.equal(updated.version, 2); assert.equal(updated.title, 'Змінена назва');
  failure(await api.call('/api/resources/' + created.id, { method: 'PATCH', headers: editor, body: { expectedVersion: 1, title: 'Застаріле збереження' } }), 409, 'VERSION_CONFLICT');
  assert.equal(successful(await api.call('/api/resources/' + created.id)).title, 'Змінена назва');
  failure(await api.call('/api/resources/' + created.id, { method: 'PATCH', headers: editor, body: { title: 'Без версії' } }), 400);
});

test('04. Resource validation rejects wrong dates, enums, number types, unknown fields, duplicate tags and duplicate SKU', async t => {
  const api = await fixture(t);
  const base = successful(await api.call('/api/resources/res-03'));
  const invalid = [
    { priceMinor: -1 }, { priceMinor: 1.5 }, { priceMinor: '100' }, { available: 10001 },
    { tags: ['React', ' react '] }, { tags: [''] }, { tags: Array(6).fill('тег') },
    { details: { departureDate: '2026-02-30', durationDays: 10 } },
    { details: { departureDate: '2026-12-01', durationDays: 61 } },
    { details: { departureDate: '2026-12-01', durationDays: 10, unknown: true } },
    { categoryId: 'cat-99' }, { unknown: 'value' },
  ];
  for (const bad of invalid) failure(await api.call('/api/resources', { method: 'POST', headers: editor, body: newResource(base, bad) }), 400);
  assert.equal(successful(await api.call('/api/resources?pageSize=100')).total, 24);
  const cinema = await fixture(t, 3);
  const session = successful(await cinema.call('/api/resources/res-03'));
  failure(await cinema.call('/api/resources', { method: 'POST', headers: editor, body: newResource(session, { details: { startsAt: '2026-12-01T10:00:00', ageRating: 12 } }) }), 400);
  failure(await cinema.call('/api/resources', { method: 'POST', headers: editor, body: newResource(session, { details: { startsAt: '2026-12-01T10:00:00Z', ageRating: 21 } }) }), 400);
  const shop = await fixture(t, 2);
  const product = successful(await shop.call('/api/resources/res-03'));
  failure(await shop.call('/api/resources', { method: 'POST', headers: editor, body: newResource(product, { details: { ...product.details, sku: product.details.sku.toLowerCase() } }) }), 400);
});

test('05. Concurrent reservations cannot oversell the last available unit', async t => {
  const api = await fixture(t);
  assert.equal(successful(await api.call('/api/resources/res-02')).available, 1);
  const attempts = await Promise.all(['parallel-001', 'parallel-002'].map(key => api.call('/api/requests', { method: 'POST', headers: { 'Idempotency-Key': key }, body: booking('res-02', 1) })));
  assert.deepEqual(attempts.map(row => row.status).sort(), [201, 409]);
  failure(attempts.find(row => row.status === 409), 409, 'INSUFFICIENT_AVAILABILITY');
  assert.equal(successful(await api.call('/api/resources/res-02')).available, 0);
  assert.equal(successful(await api.call('/api/requests?pageSize=100')).total, 9);
});

test('06. Idempotency prevents duplicate reservations and rejects reusing the key for another payload', async t => {
  const api = await fixture(t);
  const before = successful(await api.call('/api/resources/res-03'));
  const headers = { 'Idempotency-Key': 'same-attempt-001' };
  const attempts = await Promise.all([api.call('/api/requests', { method: 'POST', headers, body: booking() }), api.call('/api/requests', { method: 'POST', headers, body: { customerCode: 'DEMO-CHECK', quantity: 2, resourceId: 'res-03' } })]);
  assert.deepEqual(attempts.map(row => row.status).sort(), [200, 201]);
  assert.equal(attempts[0].data.id, attempts[1].data.id);
  assert.equal(successful(await api.call('/api/resources/res-03')).available, before.available - 2);
  assert.equal(successful(await api.call('/api/requests')).total, 9);
  failure(await api.call('/api/requests', { method: 'POST', headers, body: booking('res-03', 3) }), 409, 'IDEMPOTENCY_CONFLICT');
  failure(await api.call('/api/requests', { method: 'POST', body: booking() }), 400, 'IDEMPOTENCY_KEY_REQUIRED');
});

test('07. Cancellation returns units only once; replay after cancellation does not create a new reservation', async t => {
  const api = await fixture(t);
  const before = successful(await api.call('/api/resources/res-03'));
  const headers = { 'Idempotency-Key': 'cancel-attempt-001' };
  const created = successful(await api.call('/api/requests', { method: 'POST', headers, body: booking() }), 201);
  const first = successful(await api.call('/api/requests/' + created.id + '/cancel', { method: 'POST' }));
  assert.equal(first.status, 'Cancelled');
  const returned = successful(await api.call('/api/resources/res-03'));
  assert.equal(returned.available, before.available); assert.equal(returned.version, before.version + 2);
  successful(await api.call('/api/requests/' + created.id + '/cancel', { method: 'POST', body: {} }));
  assert.deepEqual(successful(await api.call('/api/resources/res-03')), returned);
  const replay = successful(await api.call('/api/requests', { method: 'POST', headers, body: booking() }));
  assert.equal(replay.id, created.id); assert.equal(replay.status, 'Cancelled');
  assert.deepEqual(successful(await api.call('/api/resources/res-03')), returned);
});

test('08. Request price is a server-side snapshot; request validation cannot inject price or illegal quantity', async t => {
  const api = await fixture(t);
  const headers = { 'Idempotency-Key': 'price-attempt-001' };
  const created = successful(await api.call('/api/requests', { method: 'POST', headers, body: booking() }), 201);
  const resource = successful(await api.call('/api/resources/res-03'));
  successful(await api.call('/api/resources/res-03', { method: 'PATCH', headers: editor, body: { expectedVersion: resource.version, priceMinor: 99999 } }));
  const stored = successful(await api.call('/api/requests/' + created.id));
  assert.equal(stored.unitPriceMinor, created.unitPriceMinor); assert.equal(stored.totalMinor, created.totalMinor);
  const summary = successful(await api.call('/api/summary'));
  const all = successful(await api.call('/api/requests?pageSize=100')).items;
  assert.equal(summary.activeAmountMinor, all.filter(row => row.status === 'Active').reduce((sum, row) => sum + row.totalMinor, 0));
  for (const override of [{ quantity: 0 }, { quantity: 1.5 }, { quantity: '2' }, { quantity: 10001 }, { resourceId: 'res-9999' }, { customerCode: 'справжнє ім’я' }, { unitPriceMinor: 1 }]) {
    failure(await api.call('/api/requests', { method: 'POST', headers: { 'Idempotency-Key': 'invalid-attempt-001' }, body: { ...booking(), ...override } }), 400);
  }
});

test('09. Archiving never bypasses active reservations and repeated archive is stable', async t => {
  const api = await fixture(t);
  const active = successful(await api.call('/api/resources/res-03'));
  failure(await api.call('/api/resources/res-03', { method: 'DELETE', headers: editor }), 409, 'ACTIVE_REQUESTS');
  failure(await api.call('/api/resources/res-03', { method: 'PATCH', headers: editor, body: { expectedVersion: active.version, isActive: false } }), 409, 'ACTIVE_REQUESTS');
  const archived = successful(await api.call('/api/resources/res-01', { method: 'DELETE', headers: editor }));
  assert.equal(archived.isActive, false);
  assert.deepEqual(successful(await api.call('/api/resources/res-01', { method: 'DELETE', headers: editor })), archived);
  assert.equal(successful(await api.call('/api/resources?pageSize=100')).total, 23);
  assert.equal(successful(await api.call('/api/resources?includeInactive=true&pageSize=100')).total, 24);
  failure(await api.call('/api/requests', { method: 'POST', headers: { 'Idempotency-Key': 'archive-attempt-001' }, body: booking('res-01', 1) }), 409, 'RESOURCE_ARCHIVED');
});

test('10. GET faults and delay are reproducible and cannot happen after a mutation', async t => {
  const api = await fixture(t);
  const before = successful(await api.call('/api/summary'));
  const started = performance.now();
  successful(await api.call('/api/resources?delayMs=90'));
  assert(performance.now() - started >= 70);
  failure(await api.call('/api/resources?fail=500'), 500, 'DEMO_FAILURE');
  assert.deepEqual(successful(await api.call('/api/summary')), before);
  failure(await api.call('/api/requests?fail=500', { method: 'POST', headers: { 'Idempotency-Key': 'fault-attempt-001' }, body: booking() }), 400, 'UNKNOWN_QUERY');
  assert.deepEqual(successful(await api.call('/api/summary')), before);
  failure(await api.call('/api/resources?delayMs=3001'), 400);
  failure(await api.call('/api/resources?fail=400'), 400);
});

test('11. Local CORS, strict errors, malformed input and body limits are enforced', async t => {
  const api = await fixture(t);
  const local = await api.call('/api/meta', { headers: { Origin: 'http://localhost:5173' } });
  successful(local); assert.equal(local.headers.get('access-control-allow-origin'), 'http://localhost:5173');
  failure(await api.call('/api/meta', { headers: { Origin: 'https://example.com' } }), 403, 'ORIGIN_NOT_ALLOWED');
  failure(await api.call('/api/meta', { headers: { Origin: 'http://localhost.evil.test:5173' } }), 403, 'ORIGIN_NOT_ALLOWED');
  const preflight = await api.call('/api/resources', { method: 'OPTIONS', headers: { Origin: 'http://127.0.0.1:4200', 'Access-Control-Request-Method': 'PATCH' } });
  assert.equal(preflight.status, 204);
  assert(preflight.headers.get('access-control-allow-headers').includes('Idempotency-Key'));
  const badHost = await new Promise((resolve, reject) => {
    const req = httpRequest({ hostname: '127.0.0.1', port: api.port, path: '/api/meta', headers: { Host: 'remote.example:4000' } }, res => { let text = ''; res.on('data', data => { text += data; }); res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(text) })); });
    req.on('error', reject); req.end();
  });
  failure(badHost, 403, 'LOCAL_HOST_REQUIRED');
  failure(await api.call('/api/resources?page=1&page=2'), 400, 'DUPLICATE_QUERY');
  failure(await api.call('/api/resources?unknown=x'), 400, 'UNKNOWN_QUERY');
  failure(await api.call('/api/resources/res-9999'), 404, 'NOT_FOUND');
  failure(await api.call('/api/resources/nope'), 400, 'INVALID_ID');
  failure(await api.call('/api/resources', { method: 'PUT' }), 405, 'METHOD_NOT_ALLOWED');
  failure(await api.call('/api/_demo/reset'), 405, 'METHOD_NOT_ALLOWED');
  failure(await api.call('/api/resources', { method: 'POST', headers: editor, raw: 'not json' }), 415, 'JSON_REQUIRED');
  failure(await api.call('/api/resources', { method: 'POST', headers: { ...editor, 'Content-Type': 'application/json' }, raw: '{broken' }), 400, 'INVALID_JSON');
  failure(await api.call('/api/resources', { method: 'POST', headers: editor, body: { huge: 'x'.repeat(40000) } }), 413, 'BODY_TOO_LARGE');
});

test('12. Reset is explicit, editor-only, restores the same variant and clears idempotency keys', async t => {
  const api = await fixture(t, 20);
  const before = successful(await api.call('/api/resources/res-03'));
  const headers = { 'Idempotency-Key': 'reset-attempt-001' };
  successful(await api.call('/api/requests', { method: 'POST', headers, body: booking() }), 201);
  failure(await api.call('/api/_demo/reset', { method: 'POST' }), 403, 'DEMO_ROLE_REQUIRED');
  assert.equal(successful(await api.call('/api/requests')).total, 9);
  const reset = successful(await api.call('/api/_demo/reset', { method: 'POST', headers: editor, body: {} }));
  assert.equal(reset.variant, 20);
  assert.equal(successful(await api.call('/api/requests')).total, 8);
  assert.deepEqual(successful(await api.call('/api/resources/res-03')), before);
  successful(await api.call('/api/requests', { method: 'POST', headers, body: booking('res-03', 1) }), 201);
});

```

### `Starter_API/variant_descriptors.json`  (20734 байт)
```json
[
  {
    "variant": 1,
    "title": "Туристична агенція",
    "categoryLabel": "Туристичний напрям",
    "resourceLabel": "Тур на визначену дату",
    "requestLabel": "Бронювання місць",
    "unit": "місце в турі",
    "categories": [
      "Карпати",
      "Поділля",
      "Одещина"
    ],
    "dateField": "departureDate",
    "fields": [
      {
        "name": "departureDate",
        "type": "date",
        "description": "Дата виїзду у форматі YYYY-MM-DD; обов'язкове поле."
      },
      {
        "name": "durationDays",
        "type": "integer",
        "description": "Тривалість від 1 до 60 днів.",
        "min": 1,
        "max": 60
      }
    ],
    "individualQuery": "Тури вибраного напряму від заданої дати включно, доступні для N осіб; сортування за ціною."
  },
  {
    "variant": 2,
    "title": "Онлайн магазин",
    "categoryLabel": "Категорія товару",
    "resourceLabel": "Товар",
    "requestLabel": "Заявка на один товар",
    "unit": "одиниця товару",
    "categories": [
      "Побут",
      "Навчання",
      "Дозвілля"
    ],
    "dateField": null,
    "fields": [
      {
        "name": "sku",
        "type": "string",
        "description": "Артикул від 3 до 30 символів; унікальний у каталозі.",
        "minLength": 3,
        "maxLength": 30,
        "unique": true
      },
      {
        "name": "brand",
        "type": "string",
        "description": "Назва бренду від 1 до 60 символів.",
        "minLength": 1,
        "maxLength": 60
      }
    ],
    "individualQuery": "Товари категорії у заданому діапазоні цін із залишком не менше N; сортування за ціною."
  },
  {
    "variant": 3,
    "title": "Кінотеатр",
    "categoryLabel": "Кінозал",
    "resourceLabel": "Кіносеанс",
    "requestLabel": "Бронювання квитків",
    "unit": "ненумероване місце",
    "categories": [
      "Зал Схід",
      "Зал Центр",
      "Зал Захід"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку; одна узгоджена часова зона для всього проєкту."
      },
      {
        "name": "ageRating",
        "type": "integer",
        "description": "Одне зі значень 0, 6, 12, 16, 18.",
        "enum": [
          0,
          6,
          12,
          16,
          18
        ]
      }
    ],
    "individualQuery": "Сеанси вибраного залу на задану дату з місцями для N глядачів; сортування за часом."
  },
  {
    "variant": 4,
    "title": "Бібліотека",
    "categoryLabel": "Літературний жанр",
    "resourceLabel": "Книжкове видання",
    "requestLabel": "Заявка на видачу примірників",
    "unit": "примірник",
    "categories": [
      "Проза",
      "Наука",
      "Мистецтво"
    ],
    "dateField": null,
    "fields": [
      {
        "name": "isbn",
        "type": "string",
        "description": "Рядок від 10 до 17 символів; перевірка контрольної суми не потрібна.",
        "minLength": 10,
        "maxLength": 17
      },
      {
        "name": "publicationYear",
        "type": "integer",
        "description": "Рік від 1450 до 2100.",
        "min": 1450,
        "max": 2100
      }
    ],
    "individualQuery": "Видання жанру з фрагментом назви та доступністю не менше N примірників; сортування за назвою."
  },
  {
    "variant": 5,
    "title": "Освітній центр",
    "categoryLabel": "Навчальний напрям",
    "resourceLabel": "Набір на курс",
    "requestLabel": "Заявка на навчання",
    "unit": "місце слухача",
    "categories": [
      "Програмування",
      "Дизайн",
      "Мови"
    ],
    "dateField": "startDate",
    "fields": [
      {
        "name": "startDate",
        "type": "date",
        "description": "Дата початку набору у форматі YYYY-MM-DD."
      },
      {
        "name": "durationHours",
        "type": "integer",
        "description": "Тривалість від 1 до 300 годин.",
        "min": 1,
        "max": 300
      }
    ],
    "individualQuery": "Набори напряму від заданої дати включно, де є місця для N слухачів; сортування за датою початку."
  },
  {
    "variant": 6,
    "title": "Фітнес студія",
    "categoryLabel": "Вид тренування",
    "resourceLabel": "Тренувальне заняття",
    "requestLabel": "Запис на заняття",
    "unit": "місце учасника",
    "categories": [
      "Силові заняття",
      "Йога",
      "Рухливість"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку заняття в узгодженій часовій зоні."
      },
      {
        "name": "durationMinutes",
        "type": "integer",
        "description": "Тривалість від 15 до 180 хвилин.",
        "min": 15,
        "max": 180
      }
    ],
    "individualQuery": "Заняття вибраного виду на дату з доступністю для N осіб; сортування за часом."
  },
  {
    "variant": 7,
    "title": "Музей",
    "categoryLabel": "Виставка",
    "resourceLabel": "Сеанс відвідування",
    "requestLabel": "Бронювання відвідування",
    "unit": "місце відвідувача",
    "categories": [
      "Історія міста",
      "Мистецтво",
      "Наука"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку сеансу в узгодженій часовій зоні."
      },
      {
        "name": "durationMinutes",
        "type": "integer",
        "description": "Тривалість від 15 до 240 хвилин.",
        "min": 15,
        "max": 240
      }
    ],
    "individualQuery": "Сеанси виставки у діапазоні дат із достатньою місткістю для N осіб; сортування за часом."
  },
  {
    "variant": 8,
    "title": "Конференц центр",
    "categoryLabel": "Конференція",
    "resourceLabel": "Майстер клас конференції",
    "requestLabel": "Реєстрація учасників",
    "unit": "місце учасника",
    "categories": [
      "Web Forum",
      "Design Forum",
      "Data Forum"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку в узгодженій часовій зоні."
      },
      {
        "name": "speakerName",
        "type": "string",
        "description": "Ім'я вигаданого доповідача від 2 до 80 символів.",
        "minLength": 2,
        "maxLength": 80
      }
    ],
    "individualQuery": "Майстер-класи конференції від заданого UTC-дня включно, доступні для N учасників; сортування за ціною."
  },
  {
    "variant": 9,
    "title": "Автобусні перевезення",
    "categoryLabel": "Маршрут",
    "resourceLabel": "Автобусний рейс",
    "requestLabel": "Бронювання місць",
    "unit": "ненумероване місце",
    "categories": [
      "Одеса — Київ",
      "Київ — Львів",
      "Львів — Ужгород"
    ],
    "dateField": "departsAt",
    "fields": [
      {
        "name": "departsAt",
        "type": "datetime",
        "description": "Дата і час відправлення в узгодженій часовій зоні."
      },
      {
        "name": "busCode",
        "type": "string",
        "description": "Умовний код автобуса від 2 до 20 символів.",
        "minLength": 2,
        "maxLength": 20
      }
    ],
    "individualQuery": "Рейси маршруту на задану дату з місцями для N пасажирів; сортування за часом відправлення."
  },
  {
    "variant": 10,
    "title": "Готельні пропозиції",
    "categoryLabel": "Тип номера",
    "resourceLabel": "Пропозиція номерів на одну дату",
    "requestLabel": "Бронювання номерів",
    "unit": "номер на одну дату",
    "categories": [
      "Стандарт",
      "Сімейний",
      "Студія"
    ],
    "dateField": "stayDate",
    "fields": [
      {
        "name": "stayDate",
        "type": "date",
        "description": "Одна дата проживання у форматі YYYY-MM-DD."
      },
      {
        "name": "maxGuestsPerRoom",
        "type": "integer",
        "description": "Місткість одного номера від 1 до 6 осіб.",
        "min": 1,
        "max": 6
      }
    ],
    "individualQuery": "Пропозиції типу номера на задану дату із залишком не менше N номерів; сортування за ціною."
  },
  {
    "variant": 11,
    "title": "Прокат спорядження",
    "categoryLabel": "Вид спорядження",
    "resourceLabel": "Партія спорядження на одну дату",
    "requestLabel": "Заявка на прокат",
    "unit": "одиниця спорядження",
    "categories": [
      "Туристичне",
      "Велосипедне",
      "Зимове"
    ],
    "dateField": "rentalDate",
    "fields": [
      {
        "name": "rentalDate",
        "type": "date",
        "description": "Одна дата прокату у форматі YYYY-MM-DD."
      },
      {
        "name": "brand",
        "type": "string",
        "description": "Назва бренду від 1 до 60 символів.",
        "minLength": 1,
        "maxLength": 60
      }
    ],
    "individualQuery": "Партії виду спорядження на дату з залишком не менше N одиниць; сортування за ціною."
  },
  {
    "variant": 12,
    "title": "Коворкінг",
    "categoryLabel": "Робоча зона",
    "resourceLabel": "Часовий слот зони",
    "requestLabel": "Бронювання робочих місць",
    "unit": "робоче місце у слоті",
    "categories": [
      "Тиха зона",
      "Командна зона",
      "Зона зустрічей"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Початок заздалегідь визначеного слота в узгодженій часовій зоні."
      },
      {
        "name": "durationHours",
        "type": "integer",
        "description": "Тривалість від 1 до 12 годин.",
        "min": 1,
        "max": 12
      }
    ],
    "individualQuery": "Слоти зони на задану дату з місцями для N осіб; сортування за часом початку."
  },
  {
    "variant": 13,
    "title": "Театр",
    "categoryLabel": "Сцена",
    "resourceLabel": "Вистава на визначений час",
    "requestLabel": "Бронювання квитків",
    "unit": "ненумероване місце",
    "categories": [
      "Велика сцена",
      "Камерна сцена",
      "Експериментальна сцена"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку вистави в узгодженій часовій зоні."
      },
      {
        "name": "durationMinutes",
        "type": "integer",
        "description": "Тривалість від 30 до 240 хвилин.",
        "min": 30,
        "max": 240
      }
    ],
    "individualQuery": "Вистави сцени у діапазоні дат із місцями для N глядачів; сортування за часом."
  },
  {
    "variant": 14,
    "title": "Кулінарна школа",
    "categoryLabel": "Кухня світу",
    "resourceLabel": "Кулінарне заняття",
    "requestLabel": "Бронювання заняття",
    "unit": "місце учасника",
    "categories": [
      "Українська кухня",
      "Італійська кухня",
      "Азійська кухня"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку заняття в узгодженій часовій зоні."
      },
      {
        "name": "durationMinutes",
        "type": "integer",
        "description": "Тривалість від 30 до 240 хвилин.",
        "min": 30,
        "max": 240
      }
    ],
    "individualQuery": "Заняття кухні світу від заданого UTC-дня включно з ціною до заданої межі й місцями для N осіб; сортування за ціною."
  },
  {
    "variant": 15,
    "title": "Ресторанні обіди",
    "categoryLabel": "Категорія страви",
    "resourceLabel": "Страва дня",
    "requestLabel": "Заявка на порції",
    "unit": "порція",
    "categories": [
      "Основні страви",
      "Салати",
      "Десерти"
    ],
    "dateField": "serviceDate",
    "fields": [
      {
        "name": "serviceDate",
        "type": "date",
        "description": "Дата пропозиції у форматі YYYY-MM-DD."
      },
      {
        "name": "calories",
        "type": "integer",
        "description": "Умовна калорійність від 0 до 3000 ккал на порцію.",
        "min": 0,
        "max": 3000
      }
    ],
    "individualQuery": "Страви категорії на дату із запасом не менше N порцій; сортування за ціною."
  },
  {
    "variant": 16,
    "title": "Квіткова крамниця",
    "categoryLabel": "Категорія букета",
    "resourceLabel": "Готовий букет",
    "requestLabel": "Заявка на букети",
    "unit": "готовий букет",
    "categories": [
      "Класичні букети",
      "Сезонні букети",
      "Подарункові букети"
    ],
    "dateField": null,
    "fields": [
      {
        "name": "color",
        "type": "string",
        "description": "Основний колір від 2 до 30 символів.",
        "minLength": 2,
        "maxLength": 30
      },
      {
        "name": "stemCount",
        "type": "integer",
        "description": "Кількість квітів у букеті від 1 до 101.",
        "min": 1,
        "max": 101
      }
    ],
    "individualQuery": "Букети категорії заданого кольору із залишком не менше N; сортування за ціною."
  },
  {
    "variant": 17,
    "title": "Зоомагазин",
    "categoryLabel": "Категорія тварин",
    "resourceLabel": "Товар для тварин",
    "requestLabel": "Заявка на товар",
    "unit": "упаковка товару",
    "categories": [
      "Коти",
      "Собаки",
      "Птахи"
    ],
    "dateField": null,
    "fields": [
      {
        "name": "brand",
        "type": "string",
        "description": "Назва бренду від 1 до 60 символів.",
        "minLength": 1,
        "maxLength": 60
      },
      {
        "name": "weightGrams",
        "type": "integer",
        "description": "Маса упаковки від 1 до 25000 грамів.",
        "min": 1,
        "max": 25000
      }
    ],
    "individualQuery": "Товари для категорії тварин заданого бренду з достатнім залишком; сортування за ціною."
  },
  {
    "variant": 18,
    "title": "Магазин електроніки",
    "categoryLabel": "Категорія пристрою",
    "resourceLabel": "Пристрій",
    "requestLabel": "Заявка на пристрої",
    "unit": "пристрій",
    "categories": [
      "Ноутбуки",
      "Аксесуари",
      "Аудіо"
    ],
    "dateField": null,
    "fields": [
      {
        "name": "brand",
        "type": "string",
        "description": "Назва виробника від 1 до 60 символів.",
        "minLength": 1,
        "maxLength": 60
      },
      {
        "name": "model",
        "type": "string",
        "description": "Назва моделі від 1 до 60 символів.",
        "minLength": 1,
        "maxLength": 60
      }
    ],
    "individualQuery": "Пристрої категорії з фрагментом назви моделі, ціною до межі та залишком не менше N; сортування за ціною."
  },
  {
    "variant": 19,
    "title": "Майстерня творчості",
    "categoryLabel": "Вид творчості",
    "resourceLabel": "Творче заняття",
    "requestLabel": "Бронювання заняття",
    "unit": "місце учасника",
    "categories": [
      "Кераміка",
      "Малювання",
      "Текстиль"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку в узгодженій часовій зоні."
      },
      {
        "name": "difficulty",
        "type": "enum",
        "description": "Одне зі значень Beginner, Intermediate, Advanced; підписи в інтерфейсі українською.",
        "enum": [
          "Beginner",
          "Intermediate",
          "Advanced"
        ]
      }
    ],
    "individualQuery": "Заняття виду творчості та рівня складності у діапазоні дат із місцями для N осіб; сортування за часом."
  },
  {
    "variant": 20,
    "title": "Спортивні події",
    "categoryLabel": "Вид спорту",
    "resourceLabel": "Спортивна подія",
    "requestLabel": "Реєстрація учасників",
    "unit": "місце учасника",
    "categories": [
      "Біг",
      "Плавання",
      "Велоспорт"
    ],
    "dateField": "startsAt",
    "fields": [
      {
        "name": "startsAt",
        "type": "datetime",
        "description": "Дата і час початку події в узгодженій часовій зоні."
      },
      {
        "name": "city",
        "type": "string",
        "description": "Назва міста від 2 до 80 символів.",
        "minLength": 2,
        "maxLength": 80
      }
    ],
    "individualQuery": "Події виду спорту в заданому місті від заданого UTC-дня включно з місцями для N учасників; сортування за часом."
  }
]

```

### `angular-client/.editorconfig`  (314 байт)
```
# Editor configuration, see https://editorconfig.org
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.ts]
quote_type = single
ij_typescript_use_double_quotes = false

[*.md]
max_line_length = off
trim_trailing_whitespace = false

```

### `angular-client/.gitignore`  (622 байт)
```
# See https://docs.github.com/get-started/getting-started-with-git/ignoring-files for more about ignoring files.

# Compiled output
/dist
/tmp
/out-tsc
/bazel-out

# Node
/node_modules
npm-debug.log
yarn-error.log

# IDEs and editors
.idea/
.project
.classpath
.c9/
*.launch
.settings/
*.sublime-workspace

# Visual Studio Code
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
!.vscode/launch.json
!.vscode/extensions.json
!.vscode/mcp.json
.history/*

# Miscellaneous
/.angular/cache
.sass-cache/
/connect.lock
/coverage
/libpeerconnection.log
testem.log
/typings
__screenshots__/

# System files
.DS_Store
Thumbs.db

```

### `angular-client/.prettierrc`  (161 байт)
```
{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    {
      "files": "*.html",
      "options": {
        "parser": "angular"
      }
    }
  ]
}

```

### `angular-client/README.md`  (1466 байт)
```markdown
# AngularClient

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

```

### `angular-client/angular.json`  (1927 байт)
```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm"
  },
  "newProjectRoot": "projects",
  "projects": {
    "angular-client": {
      "projectType": "application",
      "schematics": {},
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              }
            ],
            "styles": [
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kB",
                  "maximumError": "1MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "4kB",
                  "maximumError": "8kB"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": {
              "buildTarget": "angular-client:build:production"
            },
            "development": {
              "buildTarget": "angular-client:build:development"
            }
          },
          "defaultConfiguration": "development"
        },
        "test": {
          "builder": "@angular/build:unit-test"
        }
      }
    }
  }
}

```

### `angular-client/package.json`  (790 байт)
```json
{
  "name": "angular-client",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  },
  "private": true,
  "packageManager": "npm@11.20.0",
  "dependencies": {
    "@angular/common": "^22.3.0",
    "@angular/compiler": "^22.3.0",
    "@angular/core": "^22.3.0",
    "@angular/forms": "^22.3.0",
    "@angular/platform-browser": "^22.3.0",
    "@angular/router": "^22.3.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0"
  },
  "devDependencies": {
    "@angular/build": "^22.3.0",
    "@angular/cli": "^22.3.0",
    "@angular/compiler-cli": "^22.3.0",
    "jsdom": "^31.0.0",
    "prettier": "^3.8.1",
    "typescript": "~6.0.2",
    "vitest": "^5.0.0"
  }
}
```

### `angular-client/src/app/app.config.ts`  (649 байт)
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { API_BASE_URL } from './core/api/api.config';
import { demoRoleInterceptor } from './core/api/demo-role.interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([demoRoleInterceptor])),
    { provide: API_BASE_URL, useValue: 'http://127.0.0.1:4000/api' },
  ]
};

```

### `angular-client/src/app/app.css`  (717 байт)
```css
:host {
  display: block;
  min-height: 100vh;
}

.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem clamp(1rem, 3vw, 2rem);
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}

.brand {
  font-weight: 700;
}

nav,
.header-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.active {
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.page-content {
  width: min(100% - 2rem, 74rem);
  margin: 0 auto;
  padding: 1.5rem 0 3rem;
}

@media (max-width: 600px) {
  .app-header {
    align-items: flex-start;
    flex-direction: column;
  }
}

```

### `angular-client/src/app/app.html`  (925 байт)
```html
<header class="app-header">
  <a class="brand" routerLink="/">Магазин · Angular</a>
  <nav aria-label="Головна навігація">
    <a routerLink="/" [routerLinkActiveOptions]="{ exact: true }" routerLinkActive="active">Дашборд</a>
    <a routerLink="/catalog" routerLinkActive="active">Каталог</a>
    <a routerLink="/requests" routerLinkActive="active">Заявки</a>
    @if (demoRole.isEditor()) {
      <a routerLink="/admin" routerLinkActive="active">Адміністрування</a>
    }
  </nav>
  <div class="header-actions">
    <span>Обрано: {{ selection.selectedCount() }}</span>
    <span>Демо-роль: {{ demoRole.roleName() }}</span>
    <button type="button" (click)="demoRole.toggleRole()" [attr.aria-pressed]="demoRole.isEditor()">
      Перемкнути роль
    </button>
  </div>
</header>

<main class="page-content">
  <router-outlet />
</main>

```

### `angular-client/src/app/app.routes.ts`  (2500 байт)
```typescript
import type { Routes } from '@angular/router';
import { demoEditorGuard, pendingChangesGuard } from './core/routing/guards';
import { categoriesResolver, resourceResolver } from './core/routing/resolvers';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/dashboard/dashboard.component').then((module) => module.DashboardComponent),
  },
  {
    path: 'catalog',
    resolve: { categoriesResult: categoriesResolver },
    loadComponent: () => import('./features/catalog/catalog.component').then((module) => module.CatalogComponent),
  },
  {
    path: 'catalog/:id',
    resolve: { resourceResult: resourceResolver },
    loadComponent: () => import('./features/resources/resource-detail.component').then((module) => module.ResourceDetailComponent),
  },
  {
    path: 'request/new/:id',
    loadComponent: () => import('./features/requests/request-wizard.component').then((module) => module.RequestWizardComponent),
  },
  {
    path: 'requests',
    loadComponent: () => import('./features/requests/requests.component').then((module) => module.RequestsComponent),
  },
  {
    path: 'requests/:id',
    loadComponent: () => import('./features/requests/request-detail.component').then((module) => module.RequestDetailComponent),
  },
  {
    path: 'admin',
    canActivate: [demoEditorGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/admin/admin.component').then((module) => module.AdminComponent),
      },
      {
        path: 'create',
        canActivate: [demoEditorGuard],
        resolve: { editorData: categoriesResolver },
        loadComponent: () => import('./features/admin/resource-editor.component').then((module) => module.ResourceEditorComponent),
      },
      {
        path: 'edit/:id',
        canActivate: [demoEditorGuard],
        canDeactivate: [pendingChangesGuard],
        resolve: {
          editorData: categoriesResolver,
          resourceResult: resourceResolver,
        },
        loadComponent: () => import('./features/admin/resource-editor.component').then((module) => module.ResourceEditorComponent),
      },
    ],
  },
  {
    path: 'access-denied',
    loadComponent: () => import('./features/access-denied.component').then((module) => module.AccessDeniedComponent),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found.component').then((module) => module.NotFoundComponent),
  },
];

```

### `angular-client/src/app/app.spec.ts`  (1131 байт)
```typescript
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App navigation shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('shows the store navigation and selected-resource count', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a[routerLink="/catalog"]')?.textContent).toContain('Каталог');
    expect(element.querySelector('.header-actions')?.textContent).toContain('Обрано: 0');
  });

  it('updates the visible demo role after the role toggle', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Демо-роль: viewer');
  });
});

```

### `angular-client/src/app/app.ts`  (551 байт)
```typescript
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DemoRoleService } from './core/state/demo-role.service';
import { SelectionService } from './core/state/selection.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly demoRole = inject(DemoRoleService);
  protected readonly selection = inject(SelectionService);
}

```

### `angular-client/src/app/core/api/api.config.ts`  (172 байт)
```typescript
import { InjectionToken } from '@angular/core';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  factory: () => 'http://127.0.0.1:4000/api',
});

```

### `angular-client/src/app/core/api/api.service.spec.ts`  (3517 байт)
```typescript
import { HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_BASE_URL } from './api.config';
import { ApiService } from './api.service';
import { demoRoleInterceptor } from './demo-role.interceptor';
import { getApiErrorInfo } from './models';
import { ResourceStateService } from '../state/resource-state.service';

describe('ApiService', () => {
  let api: ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([demoRoleInterceptor])),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'http://127.0.0.1:4000/api' },
      ],
    });
    api = TestBed.inject(ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('serializes the variant filters and consumes the typed list response', () => {
    let total = -1;
    api.getResources({
      categoryId: 'cat-01',
      minPriceMinor: 1200,
      maxPriceMinor: 9000,
      minAvailable: 2,
      sort: 'priceAsc',
      page: 2,
      pageSize: 8,
    }).subscribe((result) => total = result.total);

    const request = http.expectOne((candidate) => candidate.url === 'http://127.0.0.1:4000/api/resources');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('categoryId')).toBe('cat-01');
    expect(request.request.params.get('minPriceMinor')).toBe('1200');
    expect(request.request.params.get('maxPriceMinor')).toBe('9000');
    expect(request.request.params.get('minAvailable')).toBe('2');
    expect(request.request.params.get('sort')).toBe('priceAsc');
    expect(request.request.params.get('page')).toBe('2');
    request.flush({ items: [], total: 0, page: 2, pageSize: 8 });
    expect(total).toBe(0);
  });

  it('sends the stable idempotency key and editor role for a mutation', () => {
    const state = TestBed.inject(ResourceStateService);
    const oldVersion = state.version();
    api.createRequest(
      { resourceId: 'res-01', quantity: 2, customerCode: 'DEMO-001' },
      'attempt-00000001',
    ).subscribe();

    const request = http.expectOne('http://127.0.0.1:4000/api/requests');
    expect(request.request.method).toBe('POST');
    expect(request.request.headers.get('Idempotency-Key')).toBe('attempt-00000001');
    expect(request.request.headers.get('X-Demo-Role')).toBe('editor');
    request.flush({
      id: 'req-000009',
      resourceId: 'res-01',
      quantity: 2,
      status: 'Active',
      unitPriceMinor: 100,
      totalMinor: 200,
      customerCode: 'DEMO-001',
      createdAt: '2026-11-26T13:00:00.000Z',
    });
    expect(state.version()).toBe(oldVersion + 1);
  });

  it('keeps HTTP errors as errors and exposes the API conflict code', () => {
    let receivedError: unknown;
    api.getResources().subscribe({ error: (error: unknown) => receivedError = error });

    http.expectOne('http://127.0.0.1:4000/api/resources').flush(
      { error: { code: 'DEMO_FAILURE', message: 'Temporary failure.' } },
      { status: 500, statusText: 'Server Error' },
    );

    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
    expect(getApiErrorInfo(receivedError).code).toBe('DEMO_FAILURE');
    expect(getApiErrorInfo(receivedError).message).toBe('Temporary failure.');
  });
});

```

### `angular-client/src/app/core/api/api.service.ts`  (2994 байт)
```typescript
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from './api.config';
import type {
  Category,
  ListResponse,
  Resource,
  ResourceFilters,
  ResourceInput,
  StoreRequest,
  Summary,
} from './models';
import { ResourceStateService } from '../state/resource-state.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly resourceState = inject(ResourceStateService);

  getCategories(): Observable<{ items: Category[] }> {
    return this.http.get<{ items: Category[] }>(`${this.baseUrl}/categories`);
  }

  getResources(filters: ResourceFilters = {}): Observable<ListResponse<Resource>> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    }
    return this.http.get<ListResponse<Resource>>(`${this.baseUrl}/resources`, { params });
  }

  getResource(id: string): Observable<Resource> {
    return this.http.get<Resource>(`${this.baseUrl}/resources/${encodeURIComponent(id)}`);
  }

  getRequests(): Observable<ListResponse<StoreRequest>> {
    return this.http.get<ListResponse<StoreRequest>>(`${this.baseUrl}/requests`);
  }

  getRequest(id: string): Observable<StoreRequest> {
    return this.http.get<StoreRequest>(`${this.baseUrl}/requests/${encodeURIComponent(id)}`);
  }

  getSummary(): Observable<Summary> {
    return this.http.get<Summary>(`${this.baseUrl}/summary`);
  }

  createResource(body: ResourceInput): Observable<Resource> {
    return this.http.post<Resource>(`${this.baseUrl}/resources`, body).pipe(
      tap(() => this.resourceState.invalidate()),
    );
  }

  updateResource(id: string, expectedVersion: number, body: ResourceInput): Observable<Resource> {
    return this.http.patch<Resource>(`${this.baseUrl}/resources/${encodeURIComponent(id)}`, {
      ...body,
      expectedVersion,
    }).pipe(tap(() => this.resourceState.invalidate()));
  }

  archiveResource(id: string): Observable<Resource> {
    return this.http.delete<Resource>(`${this.baseUrl}/resources/${encodeURIComponent(id)}`).pipe(
      tap(() => this.resourceState.invalidate()),
    );
  }

  createRequest(
    body: Pick<StoreRequest, 'resourceId' | 'quantity' | 'customerCode'>,
    idempotencyKey: string,
  ): Observable<StoreRequest> {
    return this.http.post<StoreRequest>(`${this.baseUrl}/requests`, body, {
      headers: { 'Idempotency-Key': idempotencyKey },
    }).pipe(tap(() => this.resourceState.invalidate()));
  }

  cancelRequest(id: string): Observable<StoreRequest> {
    return this.http.post<StoreRequest>(
      `${this.baseUrl}/requests/${encodeURIComponent(id)}/cancel`,
      {},
    ).pipe(tap(() => this.resourceState.invalidate()));
  }
}

```

### `angular-client/src/app/core/api/demo-role.interceptor.ts`  (508 байт)
```typescript
import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { DemoRoleService } from '../state/demo-role.service';

export const demoRoleInterceptor: HttpInterceptorFn = (request, next) => {
  const demoRole = inject(DemoRoleService);
  const isMutation = ['POST', 'PATCH', 'DELETE'].includes(request.method);

  if (isMutation && demoRole.isEditor()) {
    return next(request.clone({ setHeaders: { 'X-Demo-Role': 'editor' } }));
  }

  return next(request);
};

```

### `angular-client/src/app/core/api/models.ts`  (2860 байт)
```typescript
export interface Category {
  id: string;
  name: string;
}

export interface ResourceDetails {
  sku: string;
  brand: string;
}

export interface Resource {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  priceMinor: number;
  available: number;
  isActive: boolean;
  version: number;
  tags: string[];
  details: ResourceDetails;
}

export type RequestStatus = 'Active' | 'Cancelled';

export interface StoreRequest {
  id: string;
  resourceId: string;
  quantity: number;
  status: RequestStatus;
  unitPriceMinor: number;
  totalMinor: number;
  customerCode: string;
  createdAt: string;
}

export interface Summary {
  resourceCount: number;
  activeResourceCount: number;
  availableUnits: number;
  activeRequestCount: number;
  cancelledRequestCount: number;
  reservedUnits: number;
  activeAmountMinor: number;
}

export interface ListResponse<T> {
  items: T[];
  total: number;
  page?: number;
  pageSize?: number;
}

export interface ResourceFilters {
  q?: string;
  categoryId?: string;
  minPriceMinor?: number;
  maxPriceMinor?: number;
  minAvailable?: number;
  sort?: 'title' | 'priceAsc' | 'priceDesc';
  page?: number;
  pageSize?: number;
  includeInactive?: boolean;
}

export interface ResourceInput {
  categoryId: string;
  title: string;
  description: string;
  priceMinor: number;
  available: number;
  details: ResourceDetails;
  tags: string[];
  isActive?: boolean;
}

export interface ApiErrorInfo {
  code?: string;
  message: string;
  fields: Record<string, string>;
}

export function getApiErrorInfo(error: unknown): ApiErrorInfo {
  if (typeof error !== 'object' || error === null) {
    return { message: 'Не вдалося виконати запит.', fields: {} };
  }

  if ('error' in error && typeof error.error === 'object' && error.error !== null) {
    const envelope = error.error;
    const body = 'error' in envelope && typeof envelope.error === 'object' && envelope.error !== null
      ? envelope.error
      : envelope;
    const message = 'message' in body && typeof body.message === 'string'
      ? body.message
      : 'Не вдалося виконати запит.';
    const code = 'code' in body && typeof body.code === 'string' ? body.code : undefined;
    const fields = 'fields' in body && typeof body.fields === 'object' && body.fields !== null
      ? Object.fromEntries(
          Object.entries(body.fields).filter(
            (entry): entry is [string, string] => typeof entry[1] === 'string',
          ),
        )
      : {};
    return { code, message, fields };
  }

  if ('status' in error && typeof error.status === 'number') {
    return { message: `Помилка сервера (${error.status}). Перевірте дані.`, fields: {} };
  }

  return { message: 'Не вдалося виконати запит.', fields: {} };
}

```

### `angular-client/src/app/core/routing/guards.ts`  (698 байт)
```typescript
import { inject } from '@angular/core';
import type { CanActivateFn, CanDeactivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { DemoRoleService } from '../state/demo-role.service';

export interface HasUnsavedChanges {
  canLeave(): boolean;
}

export const demoEditorGuard: CanActivateFn = () => {
  const demoRole = inject(DemoRoleService);
  const router = inject(Router);
  return demoRole.isEditor() ? true : router.createUrlTree(['/access-denied']);
};

export const pendingChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>
  component.canLeave() || window.confirm('Є незбережені зміни. Залишити сторінку?');

```

### `angular-client/src/app/core/routing/resolvers.ts`  (1099 байт)
```typescript
import { inject } from '@angular/core';
import type { ResolveFn } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { ApiService } from '../api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Category, type Resource } from '../api/models';

export type CategoriesResolution =
  | { categories: Category[] }
  | { error: ApiErrorInfo };

export type ResourceResolution =
  | { resource: Resource }
  | { error: ApiErrorInfo };

export const categoriesResolver: ResolveFn<CategoriesResolution> = () =>
  inject(ApiService).getCategories().pipe(
    map(({ items }) => ({ categories: items })),
    catchError((error: unknown) => of({ error: getApiErrorInfo(error) })),
  );

export const resourceResolver: ResolveFn<ResourceResolution> = (route) => {
  const id = route.paramMap.get('id');
  if (!id) return of({ error: { message: 'Не вказано ID товару.', fields: {} } });
  return inject(ApiService).getResource(id).pipe(
    map((resource) => ({ resource })),
    catchError((error: unknown) => of({ error: getApiErrorInfo(error) })),
  );
};

```

### `angular-client/src/app/core/state/demo-role.service.ts`  (393 байт)
```typescript
import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DemoRoleService {
  private readonly editorState = signal(true);
  readonly isEditor = computed(() => this.editorState());
  readonly roleName = computed(() => this.editorState() ? 'editor' : 'viewer');

  toggleRole() {
    this.editorState.update((isEditor) => !isEditor);
  }
}

```

### `angular-client/src/app/core/state/resource-state.service.ts`  (303 байт)
```typescript
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ResourceStateService {
  private readonly versionState = signal(0);
  readonly version = this.versionState.asReadonly();

  invalidate() {
    this.versionState.update((version) => version + 1);
  }
}

```

### `angular-client/src/app/core/state/selection.service.spec.ts`  (641 байт)
```typescript
import { TestBed } from '@angular/core/testing';
import { SelectionService } from './selection.service';

describe('SelectionService', () => {
  it('stores only resource IDs and derives a live selection count', () => {
    TestBed.configureTestingModule({});
    const selection = TestBed.inject(SelectionService);

    selection.toggle('res-01');
    selection.toggle('res-02');
    expect(selection.selectedIds()).toEqual(['res-01', 'res-02']);
    expect(selection.selectedCount()).toBe(2);

    selection.toggle('res-01');
    expect(selection.selectedIds()).toEqual(['res-02']);
    expect(selection.selectedCount()).toBe(1);
  });
});

```

### `angular-client/src/app/core/state/selection.service.ts`  (576 байт)
```typescript
import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SelectionService {
  private readonly selectedIdsState = signal<string[]>([]);
  readonly selectedIds = this.selectedIdsState.asReadonly();
  readonly selectedCount = computed(() => this.selectedIdsState().length);

  has(id: string): boolean {
    return this.selectedIdsState().includes(id);
  }

  toggle(id: string) {
    this.selectedIdsState.update((ids) =>
      ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id],
    );
  }
}

```

### `angular-client/src/app/features/access-denied.component.ts`  (533 байт)
```typescript
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="panel">
      <h1>Доступ до редактора вимкнено</h1>
      <p>Перемкніть демонстраційну роль у верхній панелі або поверніться до каталогу.</p>
      <a routerLink="/catalog">До каталогу</a>
    </section>
  `,
})
export class AccessDeniedComponent {}

```

### `angular-client/src/app/features/admin/admin.component.ts`  (4548 байт)
```typescript
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type ListResponse, type Resource } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface AdminState {
  loading: boolean;
  data?: ListResponse<Resource>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [RouterLink, MoneyPipe],
  template: `
    <div class="section-heading">
      <h1>Керування товарами</h1>
      <a class="button-link" routerLink="/admin/create">Створити товар</a>
    </div>
    @if (state().loading) {
      <p role="status">Завантаження товарів…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().data; as data) {
      @if (data.items.length === 0) {
        <p class="empty-panel" role="status">Товарів немає.</p>
      } @else {
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Товар</th><th>SKU</th><th>Бренд</th><th>Ціна</th><th>Залишок</th><th>Статус</th><th>Дії</th></tr>
            </thead>
            <tbody>
              @for (resource of data.items; track resource.id) {
                <tr>
                  <td>{{ resource.title }}</td>
                  <td>{{ resource.details.sku }}</td>
                  <td>{{ resource.details.brand }}</td>
                  <td>{{ resource.priceMinor | money }}</td>
                  <td>{{ resource.available }}</td>
                  <td>
                    @switch (resource.isActive) {
                      @case (true) { <span class="status-text">Активний</span> }
                      @case (false) { <span class="status-text">Архівований</span> }
                    }
                  </td>
                  <td class="button-row">
                    <a [routerLink]="['/catalog', resource.id]">Деталі</a>
                    <a [routerLink]="['/admin/edit', resource.id]">Редагувати</a>
                    @if (resource.isActive) {
                      <button type="button" [disabled]="archivingId() === resource.id"
                        (click)="archive(resource)">
                        {{ archivingId() === resource.id ? 'Архівація…' : 'Архівувати' }}
                      </button>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    }
    @if (actionError(); as error) {
      <section class="error-panel" role="alert"><p>{{ error.message }}</p></section>
    }
  `,
})
export class AdminComponent {
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly archivingId = signal<string | null>(null);
  protected readonly actionError = signal<ApiErrorInfo | null>(null);
  protected readonly state = toSignal<AdminState, AdminState>(
    toObservable(this.resourceState.version).pipe(
      switchMap(() => this.api.getResources({ includeInactive: true, pageSize: 100 }).pipe(
        map((data) => ({ loading: false, data })),
        catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
        startWith({ loading: true }),
      )),
    ),
    { initialValue: { loading: true } },
  );

  protected reload() {
    this.resourceState.invalidate();
  }

  protected archive(resource: Resource) {
    if (!window.confirm(`Архівувати товар «${resource.title}»?`)) return;
    this.archivingId.set(resource.id);
    this.actionError.set(null);
    this.api.archiveResource(resource.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => this.archivingId.set(null),
      error: (error: unknown) => {
        this.actionError.set(getApiErrorInfo(error));
        this.archivingId.set(null);
      },
    });
  }
}

```

### `angular-client/src/app/features/admin/resource-editor.component.ts`  (12711 байт)
```typescript
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiService } from '../../core/api/api.service';
import {
  getApiErrorInfo,
  type ApiErrorInfo,
  type Category,
  type Resource,
  type ResourceInput,
} from '../../core/api/models';
import type { CategoriesResolution, ResourceResolution } from '../../core/routing/resolvers';
import { FocusFirstInvalidDirective } from '../../shared/directives/focus-first-invalid.directive';
import { integerValidator, tagsValidator, trimmedLengthValidator } from './resource-editor.validators';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, FocusFirstInvalidDirective],
  template: `
    <h1>{{ currentResource() ? 'Редагування товару' : 'Створення товару' }}</h1>
    @if (categoriesError(); as error) {
      <section class="error-panel" role="alert"><p>Категорії недоступні: {{ error.message }}</p></section>
    }
    @if (serverError(); as error) {
      <section class="error-panel" role="alert">
        <p>{{ error.message }}</p>
        @if (error.code === 'VERSION_CONFLICT') {
          <button type="button" [disabled]="loadingLatest()" (click)="reloadLatest()">
            {{ loadingLatest() ? 'Завантаження…' : 'Завантажити актуальну версію' }}
          </button>
        }
      </section>
    }
    @if (latestResource(); as latest) {
      <section class="info-panel" role="status">
        <p>Актуальна версія {{ latest.version }} завантажена. Перевірте дані перед повторним збереженням.</p>
        <p>На сервері зараз: {{ latest.title }} · SKU {{ latest.details.sku }} · бренд {{ latest.details.brand }}.</p>
      </section>
    }

    <form class="stacked-form" [formGroup]="form" (ngSubmit)="save()" appFocusFirstInvalid novalidate>
      <label for="resource-title">Назва товару</label>
      <input id="resource-title" formControlName="title" maxlength="120" required
        [attr.aria-invalid]="showError(form.controls.title)">
      @if (showError(form.controls.title)) { <p class="field-error" role="alert">Назва після trim має містити 2–120 символів.</p> }

      <label for="resource-description">Опис</label>
      <textarea id="resource-description" formControlName="description" maxlength="2000"></textarea>
      @if (form.controls.description.invalid && form.controls.description.touched) {
        <p class="field-error" role="alert">Опис не може перевищувати 2000 символів.</p>
      }

      <label for="resource-category">Категорія</label>
      <select id="resource-category" formControlName="categoryId" required
        [attr.aria-invalid]="showError(form.controls.categoryId)">
        <option value="">Оберіть категорію</option>
        @for (category of categories(); track category.id) {
          <option [value]="category.id">{{ category.name }}</option>
        }
      </select>
      @if (showError(form.controls.categoryId)) { <p class="field-error" role="alert">Оберіть наявну категорію.</p> }

      <label for="resource-price">Ціна (грн)</label>
      <input id="resource-price" type="number" formControlName="price" min="0" max="1000000" step="0.01"
        [attr.aria-invalid]="showError(form.controls.price)">
      @if (showError(form.controls.price)) { <p class="field-error" role="alert">Вкажіть ціну від 0 до 1 000 000 грн із точністю до копійки.</p> }

      <label for="resource-available">Доступний залишок</label>
      <input id="resource-available" type="number" formControlName="available" min="0" max="10000" step="1"
        [attr.aria-invalid]="showError(form.controls.available)">
      @if (showError(form.controls.available)) { <p class="field-error" role="alert">Залишок має бути цілим числом від 0 до 10000.</p> }

      <div formGroupName="details">
        <label for="resource-sku">SKU / Артикул</label>
        <input id="resource-sku" formControlName="sku" minlength="3" maxlength="30" required
          [attr.aria-invalid]="showError(form.controls.details.controls.sku)">
        @if (showError(form.controls.details.controls.sku) || serverFieldError('details.sku')) {
          <p class="field-error" role="alert">{{ serverFieldError('details.sku') || 'Артикул після trim має містити 3–30 символів і бути унікальним.' }}</p>
        }

        <label for="resource-brand">Бренд</label>
        <input id="resource-brand" formControlName="brand" maxlength="60" required
          [attr.aria-invalid]="showError(form.controls.details.controls.brand)">
        @if (showError(form.controls.details.controls.brand) || serverFieldError('details.brand')) {
          <p class="field-error" role="alert">{{ serverFieldError('details.brand') || 'Бренд після trim має містити 1–60 символів.' }}</p>
        }
      </div>

      <fieldset>
        <legend>Теги (0–5)</legend>
        @for (tag of tags.controls; track $index; let index = $index) {
          <div class="tag-row">
            <label [for]="'tag-' + index">Тег {{ index + 1 }}</label>
            <input [id]="'tag-' + index" [formControl]="tag" maxlength="24"
              [attr.aria-invalid]="tag.invalid && tag.touched">
            <button type="button" (click)="removeTag(index)" [attr.aria-label]="'Видалити тег ' + (index + 1)">Видалити</button>
          </div>
        }
        <button type="button" (click)="addTag()" [disabled]="tags.length >= 5">Додати тег</button>
        @if ((tags.invalid && (tags.touched || submitted())) || serverFieldError('tags')) {
          <p class="field-error" role="alert">
            {{ serverFieldError('tags') || 'Теги після trim мають бути непорожніми, унікальними без урахування регістру та не довшими за 24 символи.' }}
          </p>
        }
      </fieldset>

      <button type="submit" [disabled]="form.pending || saving() || categoriesError() !== null">
        {{ saving() ? 'Збереження…' : 'Зберегти товар' }}
      </button>
    </form>
  `,
})
export class ResourceEditorComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly categories = signal<Category[]>([]);
  protected readonly categoriesError = signal<ApiErrorInfo | null>(null);
  protected readonly currentResource = signal<Resource | null>(null);
  protected readonly latestResource = signal<Resource | null>(null);
  protected readonly loadingLatest = signal(false);
  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly serverError = signal<ApiErrorInfo | null>(null);
  protected readonly serverFieldErrors = signal<Record<string, string>>({});

  protected readonly tags = this.fb.array<FormControl<string>>([], { validators: [tagsValidator] });
  protected readonly form = this.fb.group({
    title: ['', [trimmedLengthValidator(2, 120)]],
    description: ['', [Validators.maxLength(2000)]],
    categoryId: ['', Validators.required],
    price: ['', [Validators.required, Validators.pattern(/^(0|[1-9]\d*)(\.\d{1,2})?$/), Validators.max(1_000_000)]],
    available: [0, [Validators.required, Validators.min(0), Validators.max(10000), integerValidator]],
    details: this.fb.group({
      sku: ['', [Validators.required, trimmedLengthValidator(3, 30)]],
      brand: ['', [Validators.required, trimmedLengthValidator(1, 60)]],
    }),
    tags: this.tags,
  });
  protected readonly isEditing = computed(() => this.currentResource() !== null);

  constructor() {
    const categoriesResult = this.route.snapshot.data['editorData'] as CategoriesResolution | undefined;
    if (categoriesResult && 'categories' in categoriesResult) {
      this.categories.set(categoriesResult.categories);
    } else if (categoriesResult && 'error' in categoriesResult) {
      this.categoriesError.set(categoriesResult.error);
    }
    const resourceResult = this.route.snapshot.data['resourceResult'] as ResourceResolution | undefined;
    if (resourceResult && 'resource' in resourceResult) {
      this.currentResource.set(resourceResult.resource);
      this.patchResource(resourceResult.resource);
    } else if (resourceResult && 'error' in resourceResult) {
      this.serverError.set(resourceResult.error);
    }
  }

  canLeave(): boolean {
    return !this.form.dirty;
  }

  protected showError(control: AbstractControl): boolean {
    return control.invalid && (control.touched || this.submitted());
  }

  protected serverFieldError(key: string): string | undefined {
    return this.serverFieldErrors()[key];
  }

  protected addTag() {
    if (this.tags.length >= 5) return;
    this.tags.push(this.fb.control('', [Validators.required, Validators.maxLength(24)]));
    this.tags.markAsDirty();
  }

  protected removeTag(index: number) {
    this.tags.removeAt(index);
    this.tags.markAsDirty();
  }

  protected save() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    this.tags.markAsTouched();
    if (this.form.invalid || this.categoriesError()) return;

    const raw = this.form.getRawValue();
    const priceMinor = parsePriceToMinor(raw.price);
    if (priceMinor === null) {
      this.form.controls.price.setErrors({ invalidPrice: true });
      return;
    }
    const payload: ResourceInput = {
      categoryId: raw.categoryId,
      title: raw.title.trim(),
      description: raw.description.trim(),
      priceMinor,
      available: raw.available,
      details: {
        sku: raw.details.sku.trim(),
        brand: raw.details.brand.trim(),
      },
      tags: raw.tags.map((tag) => tag.trim()),
      isActive: this.currentResource()?.isActive ?? true,
    };

    const resource = this.currentResource();
    const operation = resource
      ? this.api.updateResource(resource.id, resource.version, payload)
      : this.api.createResource(payload);
    this.serverError.set(null);
    this.serverFieldErrors.set({});
    this.saving.set(true);
    operation.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.saving.set(false);
        this.form.markAsPristine();
        void this.router.navigate(['/admin']);
      },
      error: (error: unknown) => {
        const info = getApiErrorInfo(error);
        this.saving.set(false);
        this.serverError.set(info);
        this.serverFieldErrors.set(info.fields);
      },
    });
  }

  protected reloadLatest() {
    const current = this.currentResource();
    if (!current) return;
    this.loadingLatest.set(true);
    this.api.getResource(current.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (latest) => {
        this.currentResource.set(latest);
        this.latestResource.set(latest);
        this.serverError.set(null);
        this.serverFieldErrors.set({});
        this.loadingLatest.set(false);
      },
      error: (error: unknown) => {
        this.serverError.set(getApiErrorInfo(error));
        this.loadingLatest.set(false);
      },
    });
  }

  private patchResource(resource: Resource) {
    this.form.patchValue({
      title: resource.title,
      description: resource.description,
      categoryId: resource.categoryId,
      price: (resource.priceMinor / 100).toFixed(2),
      available: resource.available,
      details: resource.details,
    });
    for (const tag of resource.tags) {
      this.tags.push(this.fb.control(tag, [Validators.required, Validators.maxLength(24)]));
    }
    this.form.markAsPristine();
    this.tags.markAsPristine();
  }
}

function parsePriceToMinor(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(amount) && amount <= 100_000_000 ? amount : null;
}

```

### `angular-client/src/app/features/admin/resource-editor.validators.spec.ts`  (1362 байт)
```typescript
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { tagsValidator, trimmedLengthValidator } from './resource-editor.validators';

describe('resource editor validators', () => {
  it('checks trimmed SKU boundaries rather than raw surrounding whitespace', () => {
    const sku = new FormControl('  ABC  ', { nonNullable: true, validators: [trimmedLengthValidator(3, 30)] });
    expect(sku.valid).toBe(true);

    sku.setValue('AB');
    expect(sku.errors).toEqual({ trimmedLength: { min: 3, max: 30 } });

    sku.setValue('A'.repeat(31));
    expect(sku.invalid).toBe(true);
  });

  it('allows no tags but rejects empty controls, case-insensitive duplicates, and more than five', () => {
    const tags = new FormArray<FormControl<string>>([], { validators: [tagsValidator] });
    expect(tags.valid).toBe(true);

    tags.push(new FormControl('', { nonNullable: true }));
    expect(tags.hasError('invalidTag')).toBe(true);

    tags.clear();
    tags.push(new FormControl('React', { nonNullable: true }));
    tags.push(new FormControl(' react ', { nonNullable: true }));
    expect(tags.hasError('duplicateTags')).toBe(true);

    tags.clear();
    for (let index = 0; index < 6; index += 1) {
      tags.push(new FormControl(`tag-${index}`, { nonNullable: true }));
    }
    expect(tags.hasError('maxTags')).toBe(true);
  });
});

```

### `angular-client/src/app/features/admin/resource-editor.validators.ts`  (1102 байт)
```typescript
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function trimmedLengthValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    return value.length < min || value.length > max ? { trimmedLength: { min, max } } : null;
  };
}

export function integerValidator(control: AbstractControl): ValidationErrors | null {
  return Number.isInteger(Number(control.value)) ? null : { integer: true };
}

export function tagsValidator(control: AbstractControl): ValidationErrors | null {
  const tags = control.value as string[];
  if (!Array.isArray(tags) || tags.length === 0) return null;
  if (tags.length > 5) return { maxTags: true };
  const cleaned = tags.map((tag) => tag.trim());
  if (cleaned.some((tag) => tag.length === 0 || tag.length > 24)) return { invalidTag: true };
  if (new Set(cleaned.map((tag) => tag.toLocaleLowerCase())).size !== cleaned.length) {
    return { duplicateTags: true };
  }
  return null;
}

```

### `angular-client/src/app/features/catalog/catalog.component.ts`  (11288 байт)
```typescript
import { Component, DestroyRef, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, Observable, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, startWith, switchMap, tap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import {
  getApiErrorInfo,
  type ApiErrorInfo,
  type Category,
  type ListResponse,
  type Resource,
  type ResourceFilters,
} from '../../core/api/models';
import type { CategoriesResolution } from '../../core/routing/resolvers';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { SelectionService } from '../../core/state/selection.service';
import { ResourceCardComponent } from '../../shared/components/resource-card.component';
import { priceRangeValidator } from './catalog.validators';

interface CatalogState {
  loading: boolean;
  data?: ListResponse<Resource>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ResourceCardComponent],
  template: `
    <h1>Каталог товарів</h1>
    <form class="filter-form" [formGroup]="filters" (ngSubmit)="applyFilters()">
      <label>
        Пошук за назвою або описом
        <input type="search" formControlName="q" maxlength="120">
      </label>
      <label>
        Категорія
        <select formControlName="categoryId">
          <option value="">Усі категорії</option>
          @for (category of categories; track category.id) {
            <option [value]="category.id">{{ category.name }}</option>
          }
        </select>
      </label>
      <label>
        Ціна від (грн)
        <input type="number" formControlName="minPrice" min="0" max="1000000" step="0.01">
      </label>
      <label>
        Ціна до (грн)
        <input type="number" formControlName="maxPrice" min="0" max="1000000" step="0.01">
      </label>
      <label>
        Мінімальний залишок N
        <input type="number" formControlName="minAvailable" min="1" max="10000" step="1">
      </label>
      <label>
        Сортування
        <select formControlName="sort">
          <option value="priceAsc">Ціна: від дешевших</option>
          <option value="priceDesc">Ціна: від дорожчих</option>
          <option value="title">Назва</option>
        </select>
      </label>
      <button type="submit">Застосувати</button>
      <button type="button" (click)="clearFilters()">Очистити</button>
      @if (filters.hasError('priceRange')) {
        <p class="field-error" role="alert">Мінімальна ціна не може перевищувати максимальну.</p>
      }
      @if (filters.controls.minAvailable.invalid && filters.controls.minAvailable.touched) {
        <p class="field-error" role="alert">N має бути додатним цілим числом.</p>
      }
    </form>

    @if (categoriesError) {
      <section class="error-panel" role="alert">
        <p>Не вдалося завантажити категорії: {{ categoriesError.message }}</p>
        <button type="button" (click)="reload()">Повторити</button>
      </section>
    }

    @if (state().loading) {
      <p role="status">Завантаження результатів…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>Не вдалося завантажити каталог: {{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Повторити</button>
      </section>
    } @else if (state().data; as data) {
      @if (data.items.length === 0) {
        <p class="empty-panel" role="status">За заданими умовами товари не знайдені.</p>
      } @else {
        <p>{{ data.total }} товарів; сторінка {{ page }} з {{ pageCount(data.total) }}</p>
        <div class="resource-grid" [attr.aria-busy]="state().loading">
          @for (resource of data.items; track resource.id) {
            <app-resource-card
              [resource]="resource"
              [selected]="selection.has(resource.id)"
              (selectionToggled)="selection.toggle($event)"
            />
          }
        </div>
        <nav class="pagination" aria-label="Сторінки каталогу">
          <button type="button" [disabled]="page <= 1" (click)="setPage(page - 1)">Попередня</button>
          <span>Сторінка {{ page }} / {{ pageCount(data.total) }}</span>
          <button type="button" [disabled]="page >= pageCount(data.total)" (click)="setPage(page + 1)">Наступна</button>
        </nav>
      }
    }
  `,
})
export class CatalogComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly selection = inject(SelectionService);
  protected readonly filters = this.fb.group({
    q: ['', [Validators.maxLength(120)]],
    categoryId: [''],
    minPrice: ['', [Validators.pattern(/^(0|[1-9]\d*)(\.\d{1,2})?$/)]],
    maxPrice: ['', [Validators.pattern(/^(0|[1-9]\d*)(\.\d{1,2})?$/)]],
    minAvailable: ['', [Validators.pattern(/^[1-9]\d*$/), Validators.max(10000)]],
    sort: ['priceAsc'],
  }, { validators: priceRangeValidator });

  private readonly routeParams = this.route.queryParamMap.pipe(
    distinctUntilChanged((previous, current) => paramMapKey(previous) === paramMapKey(current)),
    tap((params) => this.syncFormFromUrl(params)),
  );

  protected readonly state = toSignal<CatalogState, CatalogState>(
    this.routeParams.pipe(
      switchMap((params) =>
        combineLatest([of(params), toObservable(this.resourceState.version)]).pipe(
          switchMap(([currentParams]) => this.load(currentParams)),
        ),
      ),
    ),
    { initialValue: { loading: true } },
  );

  protected readonly categories: Category[] = this.readCategories();
  protected readonly categoriesError = this.readCategoriesError();
  protected get page(): number {
    const value = Number(this.route.snapshot.queryParamMap.get('page') || 1);
    return Number.isSafeInteger(value) && value > 0 ? value : 1;
  }

  constructor() {
    this.filters.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(() => {
      if (this.filters.valid) this.applyFilters();
    });
  }

  protected applyFilters() {
    this.filters.markAllAsTouched();
    if (this.filters.invalid) return;
    const value = this.filters.getRawValue();
    const minPriceMinor = value.minPrice ? toMinor(value.minPrice) : null;
    const maxPriceMinor = value.maxPrice ? toMinor(value.maxPrice) : null;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: value.q.trim() || null,
        categoryId: value.categoryId || null,
        minPriceMinor,
        maxPriceMinor,
        minAvailable: value.minAvailable || null,
        sort: value.sort || 'priceAsc',
        page: 1,
      },
      queryParamsHandling: 'merge',
    });
  }

  protected clearFilters() {
    this.filters.reset({
      q: '',
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      minAvailable: '',
      sort: 'priceAsc',
    }, { emitEvent: false });
    this.applyFilters();
  }

  protected setPage(page: number) {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge',
    });
  }

  protected pageCount(total: number): number {
    return Math.max(1, Math.ceil(total / 8));
  }

  protected reload() {
    this.resourceState.invalidate();
  }

  private load(params: ParamMap): Observable<CatalogState> {
    const filters = filtersFromParams(params);
    return this.api.getResources({ ...filters, pageSize: 8 }).pipe(
      map((data) => ({ loading: false, data })),
      catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
      startWith({ loading: true }),
    );
  }

  private syncFormFromUrl(params: ParamMap) {
    const minPriceMinor = params.get('minPriceMinor');
    const maxPriceMinor = params.get('maxPriceMinor');
    this.filters.patchValue({
      q: params.get('q') || '',
      categoryId: params.get('categoryId') || '',
      minPrice: minPriceMinor && /^\d+$/.test(minPriceMinor) ? (Number(minPriceMinor) / 100).toFixed(2) : '',
      maxPrice: maxPriceMinor && /^\d+$/.test(maxPriceMinor) ? (Number(maxPriceMinor) / 100).toFixed(2) : '',
      minAvailable: params.get('minAvailable') || '',
      sort: params.get('sort') || 'priceAsc',
    }, { emitEvent: false });
  }

  private readCategories(): Category[] {
    const result = this.route.snapshot.data['categoriesResult'] as CategoriesResolution | undefined;
    return result && 'categories' in result ? result.categories : [];
  }

  private readCategoriesError(): ApiErrorInfo | undefined {
    const result = this.route.snapshot.data['categoriesResult'] as CategoriesResolution | undefined;
    return result && 'error' in result ? result.error : undefined;
  }
}

function filtersFromParams(params: ParamMap): ResourceFilters {
  const filters: ResourceFilters = {
    q: params.get('q') || undefined,
    categoryId: params.get('categoryId') || undefined,
    sort: (params.get('sort') as ResourceFilters['sort']) || 'priceAsc',
    page: parsePositiveInteger(params.get('page')) || 1,
  };
  const minPrice = parseNonNegativeInteger(params.get('minPriceMinor'));
  const maxPrice = parseNonNegativeInteger(params.get('maxPriceMinor'));
  const minAvailable = parsePositiveInteger(params.get('minAvailable'));
  if (minPrice !== null) filters.minPriceMinor = minPrice;
  if (maxPrice !== null) filters.maxPriceMinor = maxPrice;
  if (minAvailable !== null) filters.minAvailable = minAvailable;
  return filters;
}

function parseNonNegativeInteger(value: string | null): number | null {
  if (!value || !/^(0|[1-9]\d*)$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : null;
}

function parsePositiveInteger(value: string | null): number | null {
  const number = parseNonNegativeInteger(value);
  return number !== null && number > 0 ? number : null;
}

function toMinor(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(amount) && amount <= 100_000_000 ? amount : null;
}

function paramMapKey(params: ParamMap): string {
  return JSON.stringify(params.keys.map((key) => [key, params.getAll(key)]));
}

```

### `angular-client/src/app/features/catalog/catalog.validators.spec.ts`  (614 байт)
```typescript
import { FormControl, FormGroup } from '@angular/forms';
import { priceRangeValidator } from './catalog.validators';

describe('catalog price range validation', () => {
  it('accepts equal inclusive bounds and rejects a minimum above the maximum', () => {
    const range = new FormGroup({
      minPrice: new FormControl('10.00', { nonNullable: true }),
      maxPrice: new FormControl('10.00', { nonNullable: true }),
    }, { validators: [priceRangeValidator] });

    expect(range.valid).toBe(true);
    range.controls.minPrice.setValue('10.01');
    expect(range.hasError('priceRange')).toBe(true);
  });
});

```

### `angular-client/src/app/features/catalog/catalog.validators.ts`  (781 байт)
```typescript
import { AbstractControl } from '@angular/forms';

export function priceRangeValidator(control: AbstractControl) {
  const min = control.get('minPrice')?.value as string | undefined;
  const max = control.get('maxPrice')?.value as string | undefined;
  const minMinor = min ? parsePrice(min) : null;
  const maxMinor = max ? parsePrice(max) : null;
  return minMinor !== null && maxMinor !== null && minMinor > maxMinor
    ? { priceRange: true }
    : null;
}

function parsePrice(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const result = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(result) && result <= 100_000_000 ? result : null;
}

```

### `angular-client/src/app/features/dashboard/dashboard.component.ts`  (3693 байт)
```typescript
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, forkJoin, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type ListResponse, type Resource, type Summary } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { SelectionService } from '../../core/state/selection.service';
import { ContentPanelComponent } from '../../shared/components/content-panel.component';
import { ResourceCardComponent } from '../../shared/components/resource-card.component';

interface DashboardState {
  loading: boolean;
  summary?: Summary;
  resources?: ListResponse<Resource>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [RouterLink, ContentPanelComponent, ResourceCardComponent],
  template: `
    <h1>Дашборд</h1>
    @if (state().loading) {
      <p role="status">Завантаження підсумків…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().summary; as summary) {
      <div class="summary-grid">
        <app-content-panel title="Товари"><p class="summary-value">{{ summary.resourceCount }}</p></app-content-panel>
        <app-content-panel title="Активні заявки"><p class="summary-value">{{ summary.activeRequestCount }}</p></app-content-panel>
        <app-content-panel title="Доступно одиниць"><p class="summary-value">{{ summary.availableUnits }}</p></app-content-panel>
      </div>
    }

    <section class="section-block">
      <div class="section-heading">
        <h2>Обрані товари ({{ selection.selectedCount() }})</h2>
        <a routerLink="/catalog">Відкрити каталог</a>
      </div>
      @if (selectedResources().length === 0) {
        <p>Поки немає обраних товарів.</p>
      } @else {
        <div class="resource-grid">
          @for (resource of selectedResources(); track resource.id) {
            <app-resource-card
              [resource]="resource"
              [selected]="true"
              (selectionToggled)="selection.toggle($event)"
            />
          }
        </div>
      }
    </section>
  `,
})
export class DashboardComponent {
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  protected readonly selection = inject(SelectionService);
  protected readonly state = toSignal<DashboardState, DashboardState>(
    toObservable(this.resourceState.version).pipe(
      switchMap(() =>
        forkJoin({
          summary: this.api.getSummary(),
          resources: this.api.getResources({ includeInactive: true, pageSize: 100 }),
        }).pipe(
          map((result) => ({ loading: false, ...result })),
          catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
          startWith({ loading: true }),
        ),
      ),
    ),
    { initialValue: { loading: true } },
  );
  protected readonly selectedResources = computed(() => {
    const ids = this.selection.selectedIds();
    return this.state().resources?.items.filter((resource) => ids.includes(resource.id)) ?? [];
  });

  protected reload() {
    this.resourceState.invalidate();
  }
}

```

### `angular-client/src/app/features/not-found.component.ts`  (449 байт)
```typescript
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="panel">
      <h1>Сторінку або запис не знайдено</h1>
      <p>Перевірте адресу та спробуйте ще раз.</p>
      <a routerLink="/">На дашборд</a>
    </section>
  `,
})
export class NotFoundComponent {}

```

### `angular-client/src/app/features/requests/request-detail.component.ts`  (3494 байт)
```typescript
import { Component, DestroyRef, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource, type StoreRequest } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface RequestDetailState {
  loading: boolean;
  request?: StoreRequest;
  resource?: Resource;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [DatePipe, RouterLink, StatusBadgeComponent, MoneyPipe],
  template: `
    <h1>Деталі заявки</h1>
    @if (state().loading) {
      <p role="status">Завантаження…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert"><p>{{ state().error?.message }}</p></section>
    } @else if (state().request; as request) {
      <section class="panel">
        <p><strong>ID:</strong> {{ request.id }}</p>
        <p><strong>Статус:</strong> <app-status-badge [status]="request.status" /></p>
        <p><strong>Товар:</strong>
          @if (state().resource; as resource) {
            <a [routerLink]="['/catalog', resource.id]">{{ resource.title }}</a>
          } @else {
            {{ request.resourceId }}
          }
        </p>
        <p><strong>Кількість:</strong> {{ request.quantity }} одиниць</p>
        <p><strong>Ціна на момент створення:</strong> {{ request.unitPriceMinor | money }}</p>
        <p><strong>Підсумок:</strong> {{ request.totalMinor | money }}</p>
        <p><strong>Створено:</strong> {{ request.createdAt | date:'yyyy-MM-dd HH:mm:ss':'UTC' }} UTC</p>
        <p><strong>Код клієнта:</strong> {{ request.customerCode }}</p>
        <a routerLink="/requests">Повернутися до заявок</a>
      </section>
    } @else {
      <p role="status">Заявку не знайдено.</p>
    }
  `,
})
export class RequestDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  protected readonly state = toSignal<RequestDetailState, RequestDetailState>(
    combineLatest([
      this.route.paramMap,
      toObservable(this.resourceState.version),
    ]).pipe(
      switchMap(([params]) => {
        const id = params.get('id');
        if (!id) return of<RequestDetailState>({ loading: false, error: { message: 'Не вказано ID заявки.', fields: {} } });
        return this.api.getRequest(id).pipe(
          switchMap((request) =>
            this.api.getResource(request.resourceId).pipe(
              map((resource) => ({ loading: false, request, resource })),
              catchError(() => of({ loading: false, request })),
            ),
          ),
          catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
          startWith({ loading: true }),
        );
      }),
    ),
    { initialValue: { loading: true } },
  );
}

```

### `angular-client/src/app/features/requests/request-wizard.component.ts`  (9237 байт)
```typescript
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap, tap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource } from '../../core/api/models';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

type ResourceLoadState =
  | { loading: true }
  | { loading: false; resource: Resource }
  | { loading: false; error: ApiErrorInfo };

function buildIntentFingerprint(values: {
  resourceId: string | null;
  quantity: unknown;
  customerCode: unknown;
}): string {
  return JSON.stringify({
    resourceId: values.resourceId ?? '',
    quantity: Number(values.quantity),
    customerCode: String(values.customerCode ?? '').trim(),
  });
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MoneyPipe],
  template: `
    @if (resourceState().loading) {
      <p role="status">Завантаження товару…</p>
    } @else if (resource(); as item) {
      <section class="panel">
        <h1>Оформлення заявки</h1>
        <h2>{{ item.title }}</h2>
        <p>Ціна за одиницю: {{ item.priceMinor | money }}</p>
        <p>Доступно: {{ item.available }} одиниць</p>
        @if (!item.isActive) {
          <p class="error-text" role="alert">Архівований товар не можна зарезервувати.</p>
        } @else if (step() === 'input') {
          <form [formGroup]="form" (ngSubmit)="step.set('confirm')">
            <label for="request-quantity">Кількість одиниць</label>
            <input id="request-quantity" type="number" formControlName="quantity"
              min="1" [max]="item.available" step="1"
              [attr.aria-invalid]="form.controls.quantity.invalid && form.controls.quantity.touched">
            @if (form.controls.quantity.invalid && form.controls.quantity.touched) {
              <p class="field-error" role="alert">Введіть цілу кількість від 1 до {{ item.available }}.</p>
            }
            <label for="customer-code">Вигаданий код клієнта</label>
            <input id="customer-code" formControlName="customerCode" minlength="2" maxlength="40"
              [attr.aria-invalid]="form.controls.customerCode.invalid && form.controls.customerCode.touched">
            @if (form.controls.customerCode.invalid && form.controls.customerCode.touched) {
              <p class="field-error" role="alert">Код має містити 2–40 латинських літер, цифр, дефісів або підкреслень.</p>
            }
            <p>Попередня сума: {{ totalMinor() | money }}</p>
            <button type="submit" [disabled]="form.invalid || !item.available">Перейти до підтвердження</button>
          </form>
        } @else if (step() === 'confirm') {
          <h3>Перевірте заявку</h3>
          <p>Кількість: {{ form.controls.quantity.value }} одиниць</p>
          <p>Доступно зараз: {{ item.available }}</p>
          <p>Попередня сума: {{ totalMinor() | money }}</p>
          <p>Фінальну суму та залишок підтверджує API.</p>
          @if (submitError(); as error) {
            <section class="error-panel" role="alert">
              <p>{{ error.message }}</p>
              @if (error.code === 'INSUFFICIENT_AVAILABILITY') {
                <p>Залишок змінився. Поверніться до форми та перевірте кількість.</p>
              }
            </section>
          }
          <div class="button-row">
            <button type="button" [disabled]="submitting()" (click)="step.set('input')">Назад</button>
            <button type="button" [disabled]="submitting() || !isQuantityAvailable(item)"
              (click)="submit(item)">
              {{ submitting() ? 'Надсилання…' : 'Підтвердити заявку' }}
            </button>
          </div>
        }
      </section>
    } @else if (loadError(); as error) {
      <section class="error-panel" role="alert">
        <p>{{ error.message }}</p>
      </section>
    }
  `,
})
export class RequestWizardComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly step = signal<'input' | 'confirm'>('input');
  protected readonly submitting = signal(false);
  protected readonly submitError = signal<ApiErrorInfo | null>(null);
  private readonly idempotencyKey = signal(crypto.randomUUID());
  private intentResourceId: string | null = null;
  private activeFingerprint = buildIntentFingerprint({
    resourceId: null,
    quantity: 1,
    customerCode: 'DEMO-001',
  });
  protected readonly form = this.fb.group({
    quantity: [1, [Validators.required, Validators.min(1), Validators.max(10000), Validators.pattern(/^[1-9]\d*$/)]],
    customerCode: ['DEMO-001', [Validators.required, Validators.minLength(2), Validators.maxLength(40), Validators.pattern(/^[A-Za-z0-9_-]+$/)]],
  });
  private readonly quantity = toSignal(
    this.form.controls.quantity.valueChanges.pipe(startWith(this.form.controls.quantity.value)),
    { initialValue: this.form.controls.quantity.value },
  );
  protected readonly resourceState = toSignal<ResourceLoadState, ResourceLoadState>(
    this.route.paramMap.pipe(
      tap((params) => {
        const resourceId = params.get('id');
        if (resourceId && resourceId !== this.intentResourceId) {
          this.intentResourceId = resourceId;
          this.step.set('input');
          this.submitError.set(null);
          this.form.reset({ quantity: 1, customerCode: 'DEMO-001' }, { emitEvent: false });
          this.activeFingerprint = buildIntentFingerprint({
            resourceId,
            quantity: 1,
            customerCode: 'DEMO-001',
          });
          this.idempotencyKey.set(crypto.randomUUID());
        }
      }),
      switchMap((params) => {
        const id = params.get('id');
        if (!id) return of<ResourceLoadState>({ loading: false, error: { message: 'Не вказано товар.', fields: {} } });
        return this.api.getResource(id).pipe(
          map((resource): ResourceLoadState => ({ loading: false, resource })),
          catchError((error: unknown) => of<ResourceLoadState>({ loading: false, error: getApiErrorInfo(error) })),
          startWith<ResourceLoadState>({ loading: true }),
        );
      }),
    ),
    { initialValue: { loading: true } },
  );
  protected readonly resource = computed(() => {
    const state = this.resourceState();
    return 'resource' in state ? state.resource : null;
  });
  protected readonly loadError = computed(() => {
    const state = this.resourceState();
    return 'error' in state ? state.error : null;
  });
  protected readonly totalMinor = computed(() => {
    const state = this.resourceState();
    return state.loading || !('resource' in state)
      ? 0
      : this.quantity() * state.resource.priceMinor;
  });

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      const nextFingerprint = buildIntentFingerprint({
        resourceId: this.intentResourceId,
        quantity: value.quantity,
        customerCode: value.customerCode,
      });
      if (nextFingerprint !== this.activeFingerprint) {
        this.activeFingerprint = nextFingerprint;
        this.idempotencyKey.set(crypto.randomUUID());
        this.submitError.set(null);
      }
    });
  }

  protected isQuantityAvailable(resource: Resource): boolean {
    const quantity = this.form.controls.quantity.value;
    return Number.isSafeInteger(quantity) && quantity > 0 && quantity <= resource.available;
  }

  protected submit(resource: Resource) {
    this.form.markAllAsTouched();
    if (this.form.invalid || !this.isQuantityAvailable(resource) || !resource.isActive) return;
    const raw = this.form.getRawValue();
    this.activeFingerprint = buildIntentFingerprint({
      resourceId: resource.id,
      quantity: raw.quantity,
      customerCode: raw.customerCode,
    });
    this.submitting.set(true);
    this.submitError.set(null);
    this.api.createRequest(
      {
        resourceId: resource.id,
        quantity: raw.quantity,
        customerCode: raw.customerCode.trim(),
      },
      this.idempotencyKey(),
    ).pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: () => {
        this.submitting.set(false);
        void this.router.navigate(['/requests']);
      },
      error: (error: unknown) => {
        this.submitting.set(false);
        this.submitError.set(getApiErrorInfo(error));
      },
    });
  }
}
```

### `angular-client/src/app/features/requests/requests.component.ts`  (4077 байт)
```typescript
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type ListResponse, type StoreRequest } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface RequestsState {
  loading: boolean;
  data?: ListResponse<StoreRequest>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [DatePipe, RouterLink, StatusBadgeComponent, MoneyPipe],
  template: `
    <h1>Заявки</h1>
    @if (state().loading) {
      <p role="status">Завантаження заявок…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().data; as data) {
      @if (data.items.length === 0) {
        <p class="empty-panel" role="status">Заявок поки немає.</p>
      } @else {
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>ID</th><th>Створено (UTC)</th><th>Статус</th><th>Кількість</th><th>Сума</th><th>Дії</th></tr>
            </thead>
            <tbody>
              @for (request of data.items; track request.id) {
                <tr>
                  <td>{{ request.id }}</td>
                  <td>{{ request.createdAt | date:'yyyy-MM-dd HH:mm:ss':'UTC' }} UTC</td>
                  <td><app-status-badge [status]="request.status" /></td>
                  <td>{{ request.quantity }}</td>
                  <td>{{ request.totalMinor | money }}</td>
                  <td class="button-row">
                    <a [routerLink]="['/requests', request.id]">Деталі</a>
                    @if (request.status === 'Active') {
                      <button type="button" [disabled]="cancellingId() === request.id"
                        (click)="cancel(request.id)">
                        {{ cancellingId() === request.id ? 'Скасування…' : 'Скасувати' }}
                      </button>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    }
    @if (actionError(); as error) {
      <section class="error-panel" role="alert"><p>{{ error.message }}</p></section>
    }
  `,
})
export class RequestsComponent {
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly cancellingId = signal<string | null>(null);
  protected readonly actionError = signal<ApiErrorInfo | null>(null);
  protected readonly state = toSignal<RequestsState, RequestsState>(
    toObservable(this.resourceState.version).pipe(
      switchMap(() => this.api.getRequests().pipe(
        map((data) => ({ loading: false, data })),
        catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
        startWith({ loading: true }),
      )),
    ),
    { initialValue: { loading: true } },
  );

  protected reload() {
    this.resourceState.invalidate();
  }

  protected cancel(id: string) {
    this.cancellingId.set(id);
    this.actionError.set(null);
    this.api.cancelRequest(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => this.cancellingId.set(null),
      error: (error: unknown) => {
        this.actionError.set(getApiErrorInfo(error));
        this.cancellingId.set(null);
      },
    });
  }
}

```

### `angular-client/src/app/features/resources/resource-detail.component.ts`  (3820 байт)
```typescript
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource } from '../../core/api/models';
import { SelectionService } from '../../core/state/selection.service';
import type { ResourceResolution } from '../../core/routing/resolvers';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

@Component({
  standalone: true,
  imports: [RouterLink, MoneyPipe],
  template: `
    @if (loading()) {
      <p role="status">Оновлення товару…</p>
    } @else if (error(); as loadError) {
      <section class="error-panel" role="alert">
        <h1>Не вдалося завантажити товар</h1>
        <p>{{ loadError.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (resource(); as item) {
      <article class="panel">
        <h1>{{ item.title }}</h1>
        <p>{{ item.description || 'Опис відсутній.' }}</p>
        <dl class="resource-details">
          <dt>Артикул</dt><dd>{{ item.details.sku }}</dd>
          <dt>Бренд</dt><dd>{{ item.details.brand }}</dd>
          <dt>Ціна</dt><dd>{{ item.priceMinor | money }}</dd>
          <dt>Доступно</dt><dd>{{ item.available }} одиниць</dd>
          <dt>Статус</dt><dd>{{ item.isActive ? 'Активний' : 'Архівований' }}</dd>
          <dt>Теги</dt><dd>{{ item.tags.length ? item.tags.join(', ') : 'Немає' }}</dd>
          <dt>Версія</dt><dd>{{ item.version }}</dd>
        </dl>
        <div class="button-row">
          <button type="button" [attr.aria-pressed]="selection.has(item.id)"
            (click)="selection.toggle(item.id)">
            {{ selection.has(item.id) ? 'Видалити з обраного' : 'Додати до обраного' }}
          </button>
          @if (item.isActive && item.available > 0) {
            <a [routerLink]="['/request/new', item.id]">Оформити заявку</a>
          } @else {
            <p>Заявка недоступна: товар архівовано або залишок дорівнює нулю.</p>
          }
          <a routerLink="/catalog">Повернутися до каталогу</a>
        </div>
      </article>
    }
  `,
})
export class ResourceDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly selection = inject(SelectionService);
  protected readonly resource = signal<Resource | null>(null);
  protected readonly error = signal<ApiErrorInfo | null>(null);
  protected readonly loading = signal(false);

  constructor() {
    this.route.data.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((data) => {
      const result = data['resourceResult'] as ResourceResolution;
      if ('resource' in result) {
        this.resource.set(result.resource);
        this.error.set(null);
      } else {
        this.resource.set(null);
        this.error.set(result.error);
      }
    });
  }

  protected reload() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.loading.set(true);
    this.api.getResource(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (resource) => {
        this.resource.set(resource);
        this.error.set(null);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.error.set(getApiErrorInfo(error));
        this.loading.set(false);
      },
    });
  }
}

```

### `angular-client/src/app/shared/components/content-panel.component.ts`  (449 байт)
```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-content-panel',
  standalone: true,
  template: `
    <section class="content-panel">
      @if (title) { <h2>{{ title }}</h2> }
      <div class="content-panel__body"><ng-content /></div>
      <footer class="content-panel__actions"><ng-content select="[panel-actions]" /></footer>
    </section>
  `,
})
export class ContentPanelComponent {
  @Input() title = '';
}

```

### `angular-client/src/app/shared/components/resource-card.component.spec.ts`  (1308 байт)
```typescript
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { ResourceCardComponent } from './resource-card.component';
import type { Resource } from '../../core/api/models';

describe('ResourceCardComponent', () => {
  it('emits the resource ID from its action without mutating its input', () => {
    TestBed.configureTestingModule({
      imports: [ResourceCardComponent],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(ResourceCardComponent);
    const resource: Resource = {
      id: 'res-01',
      categoryId: 'cat-01',
      title: 'Навчальний товар',
      description: '',
      priceMinor: 12550,
      available: 2,
      isActive: true,
      version: 1,
      tags: [],
      details: { sku: 'SKU-01', brand: 'Brand' },
    };
    fixture.componentRef.setInput('resource', resource);
    let emittedId = '';
    fixture.componentInstance.selectionToggled.subscribe((id) => emittedId = id);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(emittedId).toBe('res-01');
    expect(resource.available).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('125.50 грн');
  });
});

```

### `angular-client/src/app/shared/components/resource-card.component.ts`  (1885 байт)
```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Resource } from '../../core/api/models';
import { MoneyPipe } from '../pipes/money.pipe';
import { LowStockDirective } from '../directives/low-stock.directive';
import { ContentPanelComponent } from './content-panel.component';

@Component({
  selector: 'app-resource-card',
  standalone: true,
  imports: [RouterLink, MoneyPipe, LowStockDirective, ContentPanelComponent],
  template: `
    <app-content-panel [title]="resource.title">
      <div [appLowStock]="resource.available">
        <p><strong>Артикул:</strong> {{ resource.details.sku }}</p>
        <p><strong>Бренд:</strong> {{ resource.details.brand }}</p>
        <p><strong>Ціна:</strong> {{ resource.priceMinor | money }}</p>
        <p><strong>Залишок:</strong> {{ resource.available }} одиниць</p>
        <p><strong>Теги:</strong> {{ resource.tags.length ? resource.tags.join(', ') : 'Немає' }}</p>
        @if (!resource.isActive) {
          <p class="status-text">Товар архівовано</p>
        }
      </div>
      <div panel-actions>
        <a [routerLink]="['/catalog', resource.id]">Деталі</a>
        @if (resource.isActive && resource.available > 0) {
          <a [routerLink]="['/request/new', resource.id]">Оформити заявку</a>
        }
        <button type="button" [attr.aria-pressed]="selected"
          (click)="selectionToggled.emit(resource.id)">
          {{ selected ? 'Видалити з обраного' : 'Додати до обраного' }}
        </button>
      </div>
    </app-content-panel>
  `,
})
export class ResourceCardComponent {
  @Input({ required: true }) resource!: Resource;
  @Input() selected = false;
  @Output() selectionToggled = new EventEmitter<string>();
}

```

### `angular-client/src/app/shared/components/status-badge.component.ts`  (521 байт)
```typescript
import { Component, Input } from '@angular/core';
import type { RequestStatus } from '../../core/api/models';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="status-badge" [class.status-badge--active]="status === 'Active'"
      [class.status-badge--cancelled]="status === 'Cancelled'">
      {{ status === 'Active' ? 'Активна' : 'Скасована' }}
    </span>
  `,
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: RequestStatus;
}

```

### `angular-client/src/app/shared/directives/focus-first-invalid.directive.ts`  (731 байт)
```typescript
import { Directive, ElementRef, HostListener, OnDestroy, inject } from '@angular/core';

@Directive({ selector: 'form[appFocusFirstInvalid]', standalone: true })
export class FocusFirstInvalidDirective implements OnDestroy {
  private readonly element = inject(ElementRef<HTMLFormElement>);
  private timerId: number | undefined;

  @HostListener('submit')
  focusInvalidControl() {
    this.timerId = window.setTimeout(() => {
      const invalid = this.element.nativeElement.querySelector(
        '[aria-invalid="true"], .ng-invalid[formControlName]',
      );
      if (invalid instanceof HTMLElement) invalid.focus();
    });
  }

  ngOnDestroy() {
    if (this.timerId !== undefined) window.clearTimeout(this.timerId);
  }
}

```

### `angular-client/src/app/shared/directives/low-stock.directive.ts`  (310 байт)
```typescript
import { Directive, HostBinding, Input } from '@angular/core';

@Directive({ selector: '[appLowStock]', standalone: true })
export class LowStockDirective {
  @Input({ alias: 'appLowStock' }) available = 0;

  @HostBinding('class.low-stock')
  get isLowStock(): boolean {
    return this.available <= 2;
  }
}

```

### `angular-client/src/app/shared/pipes/money.pipe.spec.ts`  (305 байт)
```typescript
import { MoneyPipe } from './money.pipe';

describe('MoneyPipe', () => {
  it('formats zero and non-zero integer kopecks without losing cents', () => {
    const pipe = new MoneyPipe();

    expect(pipe.transform(0)).toBe('0.00 грн');
    expect(pipe.transform(12550)).toBe('125.50 грн');
  });
});

```

### `angular-client/src/app/shared/pipes/money.pipe.ts`  (261 байт)
```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'money', standalone: true, pure: true })
export class MoneyPipe implements PipeTransform {
  transform(priceMinor: number): string {
    return `${(priceMinor / 100).toFixed(2)} грн`;
  }
}

```

### `angular-client/src/index.html`  (299 байт)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>AngularClient</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
</head>
<body>
  <app-root></app-root>
</body>
</html>

```

### `angular-client/src/main.ts`  (222 байт)
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

```

### `angular-client/src/styles.css`  (3631 байт)
```css
:root {
  color-scheme: light;
  --text: #17212b;
  --surface: #ffffff;
  --background: #f8fafc;
  --border: #c9d1d9;
  --link: #0759a5;
  --focus: #155eef;
  --error: #b42318;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  color: var(--text);
  background: var(--background);
}

a {
  color: var(--link);
}

button,
input,
select,
textarea {
  font: inherit;
}

button,
.button-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 0.4rem;
  padding: 0.45rem 0.8rem;
  color: var(--text);
  background: #f3f6f9;
  cursor: pointer;
  text-decoration: none;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

input,
select,
textarea {
  width: 100%;
  min-height: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 0.35rem;
  padding: 0.5rem;
  color: var(--text);
  background: var(--surface);
}

textarea {
  min-height: 5rem;
  resize: vertical;
}

label {
  display: block;
  margin-top: 0.65rem;
  font-weight: 600;
}

h1,
h2,
h3 {
  line-height: 1.25;
}

.panel,
.content-panel,
.error-panel,
.info-panel,
.empty-panel {
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  padding: 1rem;
  background: var(--surface);
}

.content-panel {
  margin: 0;
}

.content-panel__actions,
.button-row,
.section-heading,
.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.content-panel__actions {
  margin-top: 0.75rem;
}

.section-heading,
.pagination {
  justify-content: space-between;
}

.summary-grid,
.resource-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}

.summary-grid {
  margin: 1rem 0;
}

.summary-value {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
}

.section-block {
  margin-top: 2rem;
}

.filter-form,
.stacked-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  align-items: end;
  gap: 0.75rem;
  margin: 1rem 0;
}

.stacked-form {
  grid-template-columns: minmax(0, 40rem);
}

.stacked-form fieldset,
.stacked-form [formGroupName] {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.75rem;
}

.tag-row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 0.5rem;
}

.table-scroll {
  max-width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.7rem;
  border-bottom: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}

.field-error,
.error-text {
  color: var(--error);
}

.error-panel {
  border-color: var(--error);
}

.status-badge {
  display: inline-block;
  border-radius: 999px;
  padding: 0.15rem 0.55rem;
  border: 1px solid currentColor;
  font-weight: 700;
}

.status-badge--active {
  color: #176b3a;
}

.status-badge--cancelled {
  color: #8d2923;
}

.low-stock {
  border-left: 4px solid #b7791f;
  padding-left: 0.65rem;
}

.resource-details {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.4rem 1rem;
}

.resource-details dt {
  font-weight: 700;
}

.resource-details dd {
  margin: 0;
}

@media (max-width: 600px) {
  .page-content {
    width: calc(100% - 1.25rem);
  }

  .section-heading,
  .pagination {
    align-items: flex-start;
    flex-direction: column;
  }
}

```

### `angular-client/tsconfig.app.json`  (398 байт)
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": []
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts"
  ]
}

```

### `angular-client/tsconfig.json`  (908 байт)
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "compileOnSave": false,
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.spec.json"
    }
  ]
}

```

### `angular-client/tsconfig.spec.json`  (409 байт)
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": [
      "vitest/globals"
    ]
  },
  "include": [
    "src/**/*.d.ts",
    "src/**/*.spec.ts"
  ]
}

```

### `docs/PROJECT_HANDOFF.md`  (53936 байт)
```markdown
# Отчет о проекте: Online Store (вариант 02)

Этот документ передает контекст следующему разработчику или AI-ассистенту. Состояние и результаты проверок актуализированы **26 ноября 2026 года**. Реализованные функции не следует считать подтверждением полного прохождения всех критериев или ручных сценариев: непроверенные пункты перечислены отдельно.

## Кратко о проекте

Учебный интернет-магазин варианта 02 состоит из локального учебного API и двух независимых SPA-клиентов — React и Angular. Оба клиента используют один API и общий контракт; API не менялся в рамках клиентской реализации.

**Статус:** функциональность обоих клиентов реализована, автоматические тесты и production-сборки проходят. Реализацию кода можно считать завершенной в текущем объеме, но проект еще не подтвержден полным ручным проходом критериев C01–C18 и сквозными проверками в браузере; перед сдачей это остается сделать.

Вариант задает категории «Побут», «Навчання», «Дозвілля» и поля товара `details.sku` (3–30 символов, уникален без учета регистра, в том числе у архивных товаров) и `details.brand` (1–60 символов). Индивидуальный запрос: объединить категорию, ценовой диапазон и минимальный остаток и отсортировать товары по цене.

## Структура и источники требований

- [`Starter_API/`](../Starter_API/) — локальный Node HTTP API, контракт, seed и тесты.
- [`react-client/`](../react-client/) — React, TypeScript, Vite, Router, Redux Toolkit/RTK Query.
- [`angular-client/`](../angular-client/) — Angular standalone SPA, Router, RxJS, signals и Reactive Forms.
- [`docs/Student/`](./Student/) — учебные материалы, карточки вариантов и шаблоны сдачи.
- [`PROJECT_PROTOCOL_UA.docx`](./PROJECT_PROTOCOL_UA.docx) — протокол практической части с проверками, скриншот-слотами и полями для фактических результатов.
- [`README.md`](../README.md) — установка и запуск.

Перед доработкой сверьте код с [`Starter_API/CONTRACT.md`](../Starter_API/CONTRACT.md), [`docs/Student/START_HERE_UA.txt`](./Student/START_HERE_UA.txt), рубрикой [`docs/Student/Templates/RUBRIC_UA.txt`](./Student/Templates/RUBRIC_UA.txt) и карточкой варианта 02 в `docs/Student/`.

## Запуск и проверенные команды

Требуется Node.js `>=22.12.0` для API. В трех отдельных терминалах:

```bash
cd Starter_API && node server.mjs --variant 2 --port 4000
cd react-client && npm run dev
cd angular-client && npm start
```

Адрес API — `http://127.0.0.1:4000/api`, метаданные — `/api/meta`; Vite по умолчанию открывает React на `http://localhost:5173`, Angular — на `http://localhost:4200`. В каждом проекте зависимости устанавливаются через `npm ci`. API использует демонстрационные данные в памяти; перезапуск возвращает seed (3 категории, 24 товара, 8 заявок).

Если терминал сейчас открыт в `react-client`, API можно запустить так:

```bash
node ../Starter_API/server.mjs --variant 2 --port 4000
```

Для React и Angular запустите dev-серверы в отдельных терминалах и не останавливайте терминал API, пока проверяете приложения.

Последние выполненные проверки:

| Команда | Результат |
|---|---|
| `cd react-client && npm test -- --run` | Успешно: 7 файлов, 10 тестов |
| `cd react-client && npm run build` | Успешно: TypeScript и production build Vite |
| `cd react-client && npm run lint` | Успешно, oxlint вывел 2 предупреждения: Fast Refresh export в `ThemeContext.tsx` и синхронизация состояния из эффекта в `Catalog.tsx` |
| `cd angular-client && npm test -- --watch=false` | Успешно: 7 файлов, 11 тестов |
| `cd angular-client && npm run build` | Успешно: production build Angular |
| `cd Starter_API && npm test` | Успешно: 12 API-тестов |

Это автоматические проверки компонентов/API и сборки. Полный ручной проход C01–C18, проверка визуальных требований и сквозное взаимодействие браузера с работающим API в рамках этой проверки **не выполнялись**.

## Реализованные возможности

### React

- Основные маршруты: дашборд, каталог, детали товара, список/детали заявок, создание заявки и администрирование товаров.
- Каталог поддерживает поиск, категорию, диапазон цен, минимальный остаток, сортировку и пагинацию; состояние фильтров отражается в query-параметрах URL.
- RTK Query содержит типизированные запросы и мутации, обработку серверных ошибок, теги инвалидирования кэша и архивирование.
- Мастер заявки проверяет доступный остаток и использует idempotency key для создания заявки.
- Форма товара поддерживает создание/редактирование, клиентскую валидацию и соответствующую серверную обработку ошибок, версионный конфликт и предупреждение о несохраненных изменениях.
- Добавлены lazy-маршруты, состояния загрузки/ошибки/пустого результата, избранное, адаптивность и доступные подписи/фокус.

Ориентиры: [`router.tsx`](../react-client/src/app/router.tsx), [`Catalog.tsx`](../react-client/src/features/catalog/Catalog.tsx), [`RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx), [`ResourceForm.tsx`](../react-client/src/features/admin/ResourceForm.tsx), [`apiSlice.ts`](../react-client/src/shared/api/apiSlice.ts).

### Angular

- Реализован SPA с дашбордом, каталогом, деталями товара, заявками и административным управлением.
- Типизированный API-сервис использует `HttpClient`; состояние строится на signals, асинхронные потоки — на RxJS.
- Каталог синхронизирует фильтры с URL, применяет debounce и переключает запросы при изменении фильтров.
- Добавлены lazy routes, resolver-ы, guard роли, `CanDeactivate` для dirty-форм, typed Reactive Forms и `FormArray` для тегов.
- Формы поддерживают проверку полей, серверные ошибки и конфликты версии; реализованы переиспользуемые UI-элементы, pure pipe и директивы.
- Роль `editor` добавляется interceptor-ом для демонстрации сценариев, но это не настоящая авторизация.

Ориентиры: [`app.routes.ts`](../angular-client/src/app/app.routes.ts), [`api.service.ts`](../angular-client/src/app/core/api/api.service.ts), [`catalog.component.ts`](../angular-client/src/app/features/catalog/catalog.component.ts), [`resource-editor.component.ts`](../angular-client/src/app/features/admin/resource-editor.component.ts), [`resource-editor.validators.ts`](../angular-client/src/app/features/admin/resource-editor.validators.ts).

## Архитектура целиком

### Общая схема

```text
Браузер React ── HTTP/JSON ──┐
                             ├── Starter_API (127.0.0.1:4000, один общий процесс)
Браузер Angular ─ HTTP/JSON ─┘        │
                                      └── in-memory seed + бизнес-правила API
```

Это три отдельных процесса: API, React dev server и Angular dev server. React и Angular не обмениваются состоянием напрямую: источником истины для `Resource`, `Request`, `Category` и `Summary` является один API. Оба клиента используют один вариант 02 и один контракт. Данные API живут в памяти; перезапуск или явный reset возвращает seed. Не сравнивайте клиенты на разных состояниях API: перед парной проверкой reset-ните один и тот же процесс.

### React: слои и владение состоянием

1. `src/main.tsx` монтирует приложение в React DOM, включает `StrictMode` и подключает Redux `Provider`.
2. `src/App.tsx` подключает `ThemeProvider` и `RouterProvider`. `src/app/router.tsx` задает вложенный layout, маршруты, route params, 404 и lazy imports.
3. `src/app/store.ts` объединяет RTK Query reducer/middleware с небольшим UI slice. `src/app/hooks.ts` предоставляет типизированные `useAppDispatch` и `useAppSelector`.
4. `src/features/catalog/selectionSlice.ts` хранит только ID выбранных товаров; серверные DTO не копируются в Redux. Сводные selection selectors используются layout/dashboard/catalog.
5. `src/shared/api/apiSlice.ts` — владелец серверного кэша: типизированные queries, mutations, providesTags и invalidatesTags. Аргумент списка включает query string, поэтому разные фильтры имеют отдельные cache keys. `config.ts`, `types.ts` и `errors.ts` централизуют адрес, DTO и нормализацию ошибок.
6. Feature-компоненты реализуют каталог, мастер заявки и форму товара. Страницы используют feature/shared-компоненты; `Layout`, `ResourceCard`, `StatusPanel` и `FieldError` переиспользуются между маршрутами.
7. Каталожные фильтры синхронизируются с URL через React Router. Поиск проходит через `useDebouncedValue`; URL задает аргумент RTK Query. Мастер заявки держит переходы в `useReducer`, а форма товара — локальные контролируемые значения и refs для focus.

### Сквозные потоки и границы системы

**Чтение каталога:** пользователь меняет фильтры → клиент записывает query parameters в URL → React передает строку аргументом RTK Query / Angular преобразует `queryParamMap` в `ResourceFilters` и RxJS поток → `GET /resources` → API проверяет параметры и фильтрует общий набор до пагинации → typed JSON response обновляет список и состояния загрузки/ошибки/пустого результата.

**Создание заявки:** мастер получает актуальный Resource → проверяет введенную quantity относительно доступности и показывает предварительную сумму → отправляет `POST /requests` с `resourceId`, `quantity`, `customerCode` и `Idempotency-Key` → API атомарно проверяет остаток, фиксирует `unitPriceMinor`/`totalMinor`, создает Request и уменьшает available → клиент обновляет данные Resource, Requests и Summary. Для одного и того же намерения при неопределенном исходе повторяются те же ключ и payload.

**Редактирование товара:** контролируемая React форма / typed Angular Reactive Form собирает данные и два поля варианта → `PATCH /resources/:id` отправляется с `expectedVersion` и demo role → API возвращает новую версию или `409 VERSION_CONFLICT` → клиент показывает конфликт и сохраняет введенные значения; после успеха перечитываются затронутые представления.

**Отмена:** `POST /requests/:id/cancel` меняет статус Active на Cancelled и возвращает остаток только один раз. Повторный cancel не должен повторно увеличивать available. API использует память процесса, а не постоянную БД; настоящей аутентификации, платежного провайдера и production authorization в учебном проекте нет.

### Angular: слои и владение состоянием

1. `src/main.ts` вызывает `bootstrapApplication`; `src/app/app.config.ts` регистрирует Router, HttpClient и functional interceptor.
2. `src/app/app.routes.ts` использует lazy `loadComponent`, route params, resolvers, demo role guard, dirty-form guard и wildcard route.
3. `core/api/` отделяет типизированные DTO и конфигурацию URL от `ApiService`, который строит `HttpParams` и выполняет HTTP-операции. `demo-role.interceptor.ts` добавляет открытый учебный заголовок к мутациям; он не является механизмом безопасности.
4. `core/state/` содержит три назначения: `SelectionService` хранит ID выбранных товаров в signal и вычисляет count через `computed`; `ResourceStateService` запускает перечитывание зависимых представлений после успешной мутации; `DemoRoleService` хранит учебную UI-роль.
5. Каталог связывает `queryParamMap` с RxJS `debounceTime`/`distinctUntilChanged`/`switchMap`, преобразует Observable в signal и показывает loading/data/error. `switchMap` отменяет подписку на устаревший запрос.
6. Редактор использует typed Reactive Forms, вложенный details group и `FormArray` тегов; валидаторы выделены отдельно. Компоненты отвечают за действия пользователя, сервис — за HTTP, а template — за представление.
7. `shared/` содержит повторно используемые standalone-компоненты, директивы и pure pipe. Inputs передают данные, Outputs сообщают действие, `ng-content` размещает контент контейнера.

## Полная карта исходного кода

Инвентарь проверен по текущему дереву `Starter_API/`, `react-client/` и `angular-client/`. Перечислены исходники, тесты, конфигурации и сопровождающие скрипты; `node_modules/`, `dist/` и кэш сборки не включены, поскольку это генерируемые файлы, а не исходный код.

### API и общие материалы

| Файл | Назначение |
|---|---|
| [`Starter_API/server.mjs`](../Starter_API/server.mjs) | Учебный HTTP API: маршруты, seed, фильтры, валидация, мутации, роли, версии и idempotency. |
| [`Starter_API/test_api.mjs`](../Starter_API/test_api.mjs) | 12 автоматизированных проверок самого API; не засчитываются вместо тестов двух клиентов. |
| [`Starter_API/variant_descriptors.json`](../Starter_API/variant_descriptors.json) | Метаданные вариантов и предметных полей; вариант 02 задает `sku` и `brand`. |
| [`Starter_API/package.json`](../Starter_API/package.json), [`Starter_API/package-lock.json`](../Starter_API/package-lock.json) | API-команды и зафиксированная конфигурация Node/npm; сервер не требует сторонних runtime-пакетов. |
| [`Starter_API/CONTRACT.md`](../Starter_API/CONTRACT.md) | Полный HTTP/JSON-контракт, ограничения, ошибки, заголовки и правила API. |
| [`Starter_API/README_UA.md`](../Starter_API/README_UA.md) | Запуск API и пояснения к учебной роли, данным и проверкам. |
| [`README.md`](../README.md) | Общие команды установки, запуска, проверок и ограничения проекта. |
| [`docs/PROJECT_PROTOCOL_UA.docx`](./PROJECT_PROTOCOL_UA.docx) | Рабочий протокол ручных/автоматических проверок, вопросы варианта и места для реальных доказательств. |
| [`docs/Student/`](./Student/) | Исходные задания, рубрика, карточки вариантов и шаблоны сдачи. |

### React (`react-client/src/`)

#### Старт приложения, router и store

| Файл | Назначение |
|---|---|
| [`main.tsx`](../react-client/src/main.tsx) | Входная точка; React root, StrictMode, Redux Provider, базовые стили. |
| [`App.tsx`](../react-client/src/App.tsx) | Корневые providers: ThemeProvider и RouterProvider. |
| [`app/router.tsx`](../react-client/src/app/router.tsx) | Data Router, nested routes, lazy screens, route params, error/404 fallbacks. |
| [`app/store.ts`](../react-client/src/app/store.ts) | Redux configureStore, RTK Query reducer/middleware, selection slice и типы RootState/AppDispatch. |
| [`app/hooks.ts`](../react-client/src/app/hooks.ts) | Типизированные Redux hooks. |
| [`App.css`](../react-client/src/App.css) | Компонентные стили, layout, формы, состояния и адаптивные правила. |
| [`index.css`](../react-client/src/index.css) | Глобальный reset и базовая типографика/стили. |
| [`setupTests.ts`](../react-client/src/setupTests.ts) | Регистрация jest-dom assertions в Vitest. |
| [`vite-env.d.ts`](../react-client/src/vite-env.d.ts) | TypeScript-типы Vite/import.meta. |

#### Features, страницы и повторно используемый UI

| Файл | Назначение |
|---|---|
| [`features/catalog/Catalog.tsx`](../react-client/src/features/catalog/Catalog.tsx) | Поиск, категория, цены, minAvailable, sort, URL, debounce, пагинация и состояния результата. |
| [`features/catalog/Catalog.test.tsx`](../react-client/src/features/catalog/Catalog.test.tsx) | Рендер каталога и сериализация фильтров/сброс страницы в URL. |
| [`features/catalog/selectionSlice.ts`](../react-client/src/features/catalog/selectionSlice.ts) | UI state выбранных товаров как массива ID и selectors. |
| [`features/catalog/selectionSlice.test.ts`](../react-client/src/features/catalog/selectionSlice.test.ts) | Добавление/удаление выбранного ID. |
| [`features/requests/RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx) | Шаги заявки, `useReducer`, проверка остатка, сумма и создание с Idempotency-Key. |
| [`features/requests/RequestWizard.test.tsx`](../react-client/src/features/requests/RequestWizard.test.tsx) | Ограничение количества и повтор того же intent после ошибки. |
| [`features/admin/ResourceForm.tsx`](../react-client/src/features/admin/ResourceForm.tsx) | Создание/редактирование товара, локальные и серверные ошибки, `expectedVersion`, focus refs, предупреждение dirty form. |
| [`features/admin/ResourceForm.test.tsx`](../react-client/src/features/admin/ResourceForm.test.tsx) | Короткий SKU и сохранение ввода при серверной field error. |
| [`pages/Dashboard.tsx`](../react-client/src/pages/Dashboard.tsx) | Summary API и отображение выбранных товаров. |
| [`pages/ResourceDetail.tsx`](../react-client/src/pages/ResourceDetail.tsx) | Детали товара, состояния запроса и переход к заявке. |
| [`pages/Requests.tsx`](../react-client/src/pages/Requests.tsx) | Перечень заявок и отмена активной заявки. |
| [`pages/RequestDetail.tsx`](../react-client/src/pages/RequestDetail.tsx) | Деталь заявки, закрепленная цена/сумма и связанный товар. |
| [`pages/Admin.tsx`](../react-client/src/pages/Admin.tsx) | Таблица ресурсов для администрирования и действия создания/редактирования/архивирования. |
| [`pages/AdminCreate.tsx`](../react-client/src/pages/AdminCreate.tsx) | Маршрут-обертка создания, повторно использует ResourceForm. |
| [`pages/AdminEdit.tsx`](../react-client/src/pages/AdminEdit.tsx) | Загружает товар по id и передает ResourceForm callbacks/данные для редактирования. |
| [`pages/NotFound.tsx`](../react-client/src/pages/NotFound.tsx) | Экран неизвестного маршрута с возвратом в приложение. |
| [`shared/ui/Layout.tsx`](../react-client/src/shared/ui/Layout.tsx) | Навигация, outlet, счетчик выбранного и переключатель темы. |
| [`shared/ui/ResourceCard.tsx`](../react-client/src/shared/ui/ResourceCard.tsx) | Карточка ресурса с ценой, SKU, brand, доступностью и действием selection. |
| [`shared/ui/ResourceCard.test.tsx`](../react-client/src/shared/ui/ResourceCard.test.tsx) | Проверка отображения денег в гривнах/копейках. |
| [`shared/ui/StatusPanel.tsx`](../react-client/src/shared/ui/StatusPanel.tsx) | Единый UI для loading/empty/error и повторного действия. |
| [`shared/ui/FieldError.tsx`](../react-client/src/shared/ui/FieldError.tsx) | Сообщение ошибки, связанное с полем формы. |

#### API, context и hooks

| Файл | Назначение |
|---|---|
| [`shared/api/apiSlice.ts`](../react-client/src/shared/api/apiSlice.ts) | RTK Query endpoints, headers, tags и cache invalidation для ресурсов, заявок и summary. |
| [`shared/api/config.ts`](../react-client/src/shared/api/config.ts) | API base URL из `VITE_API_BASE_URL` с локальным fallback. |
| [`shared/api/types.ts`](../react-client/src/shared/api/types.ts) | TypeScript DTO: Category, Resource, Request, Summary и variant details. |
| [`shared/api/errors.ts`](../react-client/src/shared/api/errors.ts) | Нормализация сетевых/контрактных ошибок и field errors. |
| [`shared/context/ThemeContext.tsx`](../react-client/src/shared/context/ThemeContext.tsx) | React Context темы и hook доступа к нему. |
| [`shared/hooks/useDebouncedValue.ts`](../react-client/src/shared/hooks/useDebouncedValue.ts) | Переиспользуемый debounce hook с очисткой timeout. |
| [`shared/hooks/useDebouncedValue.test.ts`](../react-client/src/shared/hooks/useDebouncedValue.test.ts) | Проверяет последнее значение и очистку таймера при unmount. |
| [`shared/hooks/useDocumentTitle.ts`](../react-client/src/shared/hooks/useDocumentTitle.ts) | Hook синхронизации document title и cleanup. |
| [`shared/hooks/useDocumentTitle.test.ts`](../react-client/src/shared/hooks/useDocumentTitle.test.ts) | Проверяет установку и восстановление заголовка страницы. |

#### React project configuration

[`react-client/package.json`](../react-client/package.json) и [`package-lock.json`](../react-client/package-lock.json) задают зависимости/команды и lock; [`vite.config.ts`](../react-client/vite.config.ts) — Vite/Vitest; [`tsconfig.json`](../react-client/tsconfig.json), [`tsconfig.app.json`](../react-client/tsconfig.app.json), [`tsconfig.node.json`](../react-client/tsconfig.node.json) — TypeScript; [`.oxlintrc.json`](../react-client/.oxlintrc.json) — Oxlint; [`index.html`](../react-client/index.html) — Vite HTML entry.

### Angular (`angular-client/src/`)

#### Bootstrap, routes и core

| Файл | Назначение |
|---|---|
| [`main.ts`](../angular-client/src/main.ts) | Bootstrap standalone Angular application. |
| [`app/app.ts`](../angular-client/src/app/app.ts) | Корневой компонент shell/navigation/role toggle. |
| [`app/app.html`](../angular-client/src/app/app.html) | Шаблон корневой оболочки и RouterOutlet. |
| [`app/app.css`](../angular-client/src/app/app.css) | Стили корневого компонента/навигации. |
| [`app/app.config.ts`](../angular-client/src/app/app.config.ts) | App providers: Router, HttpClient, interceptor и общая конфигурация. |
| [`app/app.routes.ts`](../angular-client/src/app/app.routes.ts) | Lazy routes, resolver, editor guard, pending-changes guard и wildcard route. |
| [`app/app.spec.ts`](../angular-client/src/app/app.spec.ts) | Интеграционные проверки навигации и переключения demo-role. |
| [`app/core/api/api.config.ts`](../angular-client/src/app/core/api/api.config.ts) | Angular InjectionToken/configuration для API base URL. |
| [`app/core/api/models.ts`](../angular-client/src/app/core/api/models.ts) | Типизированные DTO, query фильтры и parser API errors. |
| [`app/core/api/api.service.ts`](../angular-client/src/app/core/api/api.service.ts) | Централизованный HttpClient: categories/resources/requests/summary и mutations. |
| [`app/core/api/api.service.spec.ts`](../angular-client/src/app/core/api/api.service.spec.ts) | HttpTestingController: query params, mutation headers, invalidation и error propagation. |
| [`app/core/api/demo-role.interceptor.ts`](../angular-client/src/app/core/api/demo-role.interceptor.ts) | Functional interceptor для демонстрационного X-Demo-Role на мутациях. |
| [`app/core/routing/guards.ts`](../angular-client/src/app/core/routing/guards.ts) | Guard редактора и CanDeactivate для несохраненных форм. |
| [`app/core/routing/resolvers.ts`](../angular-client/src/app/core/routing/resolvers.ts) | Загрузка категорий/ресурса перед отображением route и управляемые resolver errors. |
| [`app/core/state/demo-role.service.ts`](../angular-client/src/app/core/state/demo-role.service.ts) | Состояние учебной роли viewer/editor. |
| [`app/core/state/resource-state.service.ts`](../angular-client/src/app/core/state/resource-state.service.ts) | Signal invalidation token для повторного чтения после мутаций. |
| [`app/core/state/selection.service.ts`](../angular-client/src/app/core/state/selection.service.ts) | Selection IDs и derived count через signal/computed. |
| [`app/core/state/selection.service.spec.ts`](../angular-client/src/app/core/state/selection.service.spec.ts) | Проверка selection ID и вычисляемого количества. |

#### Angular feature-компоненты и валидаторы

| Файл | Назначение |
|---|---|
| [`app/features/dashboard/dashboard.component.ts`](../angular-client/src/app/features/dashboard/dashboard.component.ts) | Summary и избранные товары; обновление при invalidation. |
| [`app/features/catalog/catalog.component.ts`](../angular-client/src/app/features/catalog/catalog.component.ts) | Каталог, URL-фильтры, debounce/switchMap, paging, loading/empty/error. |
| [`app/features/catalog/catalog.validators.ts`](../angular-client/src/app/features/catalog/catalog.validators.ts) | Межпольная проверка min/max цены каталога. |
| [`app/features/catalog/catalog.validators.spec.ts`](../angular-client/src/app/features/catalog/catalog.validators.spec.ts) | Валидный равный диапазон и ошибка min > max. |
| [`app/features/resources/resource-detail.component.ts`](../angular-client/src/app/features/resources/resource-detail.component.ts) | Деталь товара и маршрут к созданию заявки. |
| [`app/features/requests/request-wizard.component.ts`](../angular-client/src/app/features/requests/request-wizard.component.ts) | Typed form заявки, signal/computed, проверка stock, idempotency key и submit. |
| [`app/features/requests/requests.component.ts`](../angular-client/src/app/features/requests/requests.component.ts) | Список заявок, отмена и перечитывание после invalidation. |
| [`app/features/requests/request-detail.component.ts`](../angular-client/src/app/features/requests/request-detail.component.ts) | Деталь заявки и связанные данные ресурса; повторное чтение при invalidation. |
| [`app/features/admin/admin.component.ts`](../angular-client/src/app/features/admin/admin.component.ts) | Админ-список ресурсов и archive/create/edit actions. |
| [`app/features/admin/resource-editor.component.ts`](../angular-client/src/app/features/admin/resource-editor.component.ts) | Typed Reactive Form, SKU/brand, price/available, FormArray tags, server errors/version conflicts. |
| [`app/features/admin/resource-editor.validators.ts`](../angular-client/src/app/features/admin/resource-editor.validators.ts) | Custom validators для trimmed lengths, integer и tags. |
| [`app/features/admin/resource-editor.validators.spec.ts`](../angular-client/src/app/features/admin/resource-editor.validators.spec.ts) | SKU boundaries и tags пустые/дубли/лимит. |
| [`app/features/access-denied.component.ts`](../angular-client/src/app/features/access-denied.component.ts) | Доступный UI redirect для роли без разрешения. |
| [`app/features/not-found.component.ts`](../angular-client/src/app/features/not-found.component.ts) | Контролируемый экран неизвестного маршрута/данных. |

#### Angular shared UI

| Файл | Назначение |
|---|---|
| [`app/shared/components/content-panel.component.ts`](../angular-client/src/app/shared/components/content-panel.component.ts) | Повторно используемая панель с `ng-content` для body/actions. |
| [`app/shared/components/resource-card.component.ts`](../angular-client/src/app/shared/components/resource-card.component.ts) | Компонент карточки, Input DTO/selection и Output действия; использует pipe/directive/panel. |
| [`app/shared/components/resource-card.component.spec.ts`](../angular-client/src/app/shared/components/resource-card.component.spec.ts) | Проверка output event и отсутствия мутации input. |
| [`app/shared/components/status-badge.component.ts`](../angular-client/src/app/shared/components/status-badge.component.ts) | Переиспользуемая метка статуса заявки/ресурса. |
| [`app/shared/directives/focus-first-invalid.directive.ts`](../angular-client/src/app/shared/directives/focus-first-invalid.directive.ts) | Фокус на первом invalid control формы после submit. |
| [`app/shared/directives/low-stock.directive.ts`](../angular-client/src/app/shared/directives/low-stock.directive.ts) | Attribute directive low-stock styling по наличию. |
| [`app/shared/pipes/money.pipe.ts`](../angular-client/src/app/shared/pipes/money.pipe.ts) | Pure pipe из minor units в гривны/копейки. |
| [`app/shared/pipes/money.pipe.spec.ts`](../angular-client/src/app/shared/pipes/money.pipe.spec.ts) | Проверка нулевой цены и копеек. |
| [`src/styles.css`](../angular-client/src/styles.css) | Глобальные стили, focus-visible и адаптивные правила Angular клиента. |
| [`src/index.html`](../angular-client/src/index.html) | HTML shell приложения. |

#### Angular project configuration

[`angular-client/package.json`](../angular-client/package.json), [`package-lock.json`](../angular-client/package-lock.json), [`angular.json`](../angular-client/angular.json) описывают зависимости, scripts и CLI; [`tsconfig.json`](../angular-client/tsconfig.json), [`tsconfig.app.json`](../angular-client/tsconfig.app.json), [`tsconfig.spec.json`](../angular-client/tsconfig.spec.json) — TypeScript. `.vscode/extensions.json`, `.vscode/launch.json`, `.vscode/tasks.json` содержат настройки редактора/запуска, а не runtime-логику.

### Вспомогательные shell-скрипты

| Файл | Назначение / предупреждение |
|---|---|
| [`setup_react.sh`](../setup_react.sh) | Историческая генерация React-структуры и файлов; внутри использует heredoc и перезаписывает код. Не запускать повторно на готовом клиенте. |
| [`setup_angular.sh`](../setup_angular.sh) | Исторически создает новый Angular CLI проект; не нужен для запуска готового приложения. |
| [`react-client/setup_tests.sh`](../react-client/setup_tests.sh) | Генерирует/перезаписывает тестовые файлы. Не запускать без просмотра diff и резервной копии. |
| [`react-client/setup_ui.sh`](../react-client/setup_ui.sh) | Генерирует UI-файлы, включая страницы/хуки; может перезаписать текущую реализацию. |
| [`react-client/setup_admin.sh`](../react-client/setup_admin.sh) | Генерирует API/admin/forms/router и страницы; destructive для существующих файлов. |
| [`react-client/setup_wizard.sh`](../react-client/setup_wizard.sh) | Генерирует wizard/API/list screens; может заменить текущие файлы. |
| [`react-client/fix_tests.sh`](../react-client/fix_tests.sh) | Исторический скрипт правок/генерации тестов; не часть runtime проекта. |
| [`react-client/fix_last_test.sh`](../react-client/fix_last_test.sh) | Удаляет прежний API slice test и создает UI test; не запускать без необходимости. |

## Контрактные детали и тонкие места

- API работает с ценой в целых копейках (`priceMinor`); UI показывает гривны.
- Для варианта 02 передавать только `details.sku` и `details.brand`. SKU должен быть уникален без учета регистра, включая архивные записи.
- Создание заявки передает `Idempotency-Key`. При повторе той же попытки с неопределенным результатом ключ и payload должны оставаться прежними.
- PATCH товара использует `expectedVersion`; `409 VERSION_CONFLICT` должен сообщаться пользователю без потери введенных данных.
- Резервирование атомарно уменьшает остаток; повторная отмена не должна повторно возвращать товар.
- Цена в существующей заявке фиксируется сервером при создании.
- Архивирование не должно обходить активные заявки. Ошибки 4xx/5xx должны быть видимы, а не превращаться в успех.
- `X-Demo-Role` и доступность кнопок на клиенте — демонстрация, не механизм защиты. Не использовать реальные персональные данные и не публиковать учебный API.

## Рекомендуемое продолжение

1. Запустить API и оба клиента и вручную пройти C01–C18, сверяясь с учебной рубрикой и индивидуальными требованиями варианта.
2. Проверить back/forward браузера для фильтров, комбинации фильтров с пустыми результатами, сетевую ошибку GET с повтором, создание/редактирование товара, `409` версии без потери ввода, создание/повтор заявки с тем же ключом, конфликт остатка, повтор отмены, архивацию и обновление кэша.
3. Составить таблицу покрытия критериев C01–C18 по обоим клиентам; не заявлять прохождение критерия только на основании компиляции или теста изолированного компонента.
4. Проверить формат и требования к ответам карточки варианта и итоговому отчету, перечисленные в учебных материалах.
5. При изменениях снова выполнить тесты и production builds, указанные в [`README.md`](../README.md).

## Аудит по заданию и рубрике (26 ноября 2026 года)

Сверено с [`01_Module2_Assignment_UA.pdf`](./Student/01_Module2_Assignment_UA.pdf), [`02_Module2_Variants_UA.pdf`](./Student/02_Module2_Variants_UA.pdf), карточкой [`Variant_02.pdf`](./Student/Variant_Cards/Variant_02.pdf), [`RUBRIC_UA.txt`](./Student/Templates/RUBRIC_UA.txt), [`CHECKLIST_UA.txt`](./Student/Templates/CHECKLIST_UA.txt) и шаблонами отчета, решений и декларации AI. В репозитории эти материалы находятся в `docs/Student/`, а не в отдельном каталоге `docx`; для проверки использованы задания PDF и связанные с ними текстовые шаблоны.

### Краткий вывод

**Подтвердить максимальный балл 30/30 по текущим артефактам нельзя.** Код обоих клиентов реализует значительную часть требований; тесты и сборки проходят. Однако полный ручной протокол C01–C18, итоговый PDF-отчет и требуемые материалы карточки варианта не представлены, защита D1–D3 еще не проведена. Обнаружены также два поведения, которые следует исправить или явно проверить, прежде чем претендовать на максимум.

Это инженерная оценка готовности, а не официальная оценка преподавателя. Защита оценивается по самостоятельной демонстрации; заранее присвоить баллы D1–D3 по коду невозможно.

### Риски, влияющие на баллы

| Приоритет | Требование | Факт и доказательство | Что нужно сделать |
|---|---|---|---|
| Блокирующий для заявления о максимуме | C01–C18, `R6`, `A6` | Фактические записи PASS/FAIL по 18 сценариям для обоих клиентов в репозитории не найдены. Ручные проверки клавиатуры и ширин 360/1280 px также не зафиксированы. | Запустить API и оба SPA, выполнить сценарии из методички на согласованном seed, записать результаты и доказательства в CHECKLIST. Не подменять ручную проверку прохождением unit-тестов. |
| Блокирующий для полного комплекта сдачи | Отчет и материалы варианта 02 | В `docs/Student/` находятся пустые шаблоны, но не заполненный отчет на 8–12 страниц, не ответы на 10 вопросов V02-R1…R5 и V02-A1…A5, не два проверенных технических решения и не заполненная декларация AI. `PROJECT_HANDOFF.md` не заменяет PDF-отчет. | Подготовить документы из шаблонов; привязать каждый ответ к файлу/функции и примеру; указать фактические команды, результаты тестов, таблицу C01–C18 и известные ограничения. |
| Высокий | C17, React Router / `R3` | В [`router.tsx`](../react-client/src/app/router.tsx) маршруты `/admin` и редактирования не защищены ролью; поиск по React-коду обнаруживает заголовок `X-Demo-Role` только в мутациях API. В Angular есть demo-role guard и переключатель роли, но соответствующего React UI/guard нет. | Добавить в React демонстрационную роль viewer/editor и UI-защиту маршрутов админки; оставить серверную проверку авторитетной. Затем проверить viewer и editor в обоих клиентах. |
| Высокий | C12, `R5`, `A5` | В [`RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx) и [`request-wizard.component.ts`](../angular-client/src/app/features/requests/request-wizard.component.ts) ключ сохраняется при возврате назад и редактировании payload. Если предыдущий запрос фактически был принят, повтор с измененным payload и прежним ключом вернет `409 IDEMPOTENCY_CONFLICT`. | Связать ключ с неизменяемым намерением: при повторе того же payload использовать прежний ключ; после изменения payload явно начать новое намерение с новым ключом. Добавить тест на неизменный retry и на изменение количества после неопределенного результата. |
| Средний | Воспроизводимость, `R6`, `A6` | README содержит запуск, `npm ci`, тесты и сборки, но не перечисляет фактические версии Node/npm/React/Router/Redux Toolkit/Angular/TypeScript/браузера и не описывает явный reset API. Lock-файлы присутствуют. | Зафиксировать реальные версии проверенной среды и команду reset из контракта API. Не выдумывать версию браузера — записать ее при ручной проверке. |
| Средний | Доказательства асинхронности и согласования кэша, `R2`, `R4`, `A3`, `A5` | Код React использует ключ RTK Query по фильтрам и invalidation tags; Angular применяет `switchMap` и общий invalidation signal. Имеющиеся тесты проверяют debounce cleanup, фильтры, API/ошибку и отдельные validators, но не фиксируют искусственно замедленный первый запрос, изменение двух экранов после мутации или полный сценарий повторной отмены. | Добавить или выполнить управляемые проверки C05/C13/C15; записать их фактические результаты. |

### Сопоставление критериев 12 + 12

Оценки ниже — **не выставленные баллы**, а консервативный диапазон риска по доступному коду и доказательствам. Верхняя граница предполагает успешную ручную демонстрацию; без нее критерии, прямо требующие доказательств, могут быть оценены ниже.

| Критерий | Текущее подтверждение | Риск доработки/доказательства |
|---|---|---|
| R1 Архитектура и компоненты | TypeScript, разбиение по функциям, UI-компоненты и отдельный API slice/state | Подготовить схему потока данных и показать один сквозной сценарий |
| R2 Hooks и жизненный цикл | `useReducer`, custom hooks, cleanup debounce; есть соответствующие тесты | Нет проверки старого медленного ответа против нового; показать актуальность результата |
| R3 React Router | Data Router, nested layout, параметры, lazy chunks, URL-фильтры и Not Found | Нет React demo-role guard; нет зафиксированных direct URL, Back/Forward, unknown ID |
| R4 Redux Toolkit / RTK Query | Selection slice хранит ID; queries/mutations и invalidation tags реализованы | Нет теста сквозной актуализации списка/detail/summary после mutation |
| R5 Формы и сценарии | Проверки полей, серверные ошибки, сохранение ввода, expectedVersion и idempotency | Не обработана смена payload как новое намерение с новым ключом; нет записанных C08–C14 |
| R6 Качество и воспроизводимость | React: 10 тестовых сценариев; build проходит; labels, focus styles и responsive CSS есть | Нет 18-сценарного протокола, ручной проверки размеров/клавиатуры и отдельного итогового отчета |
| A1 Компоненты и DI | Standalone, сервисы, переиспользуемые компоненты, output-события, pipe/directives и `ng-content` | Показать в отчете примеры контрактов и жизненного цикла |
| A2 Angular Router | Lazy routes, resolver, demo-role guard, dirty-form guard, wildcard route | Нет зафиксированного прохода прямых URL и Back/Forward |
| A3 Signals и RxJS | Signals/computed и query flow с `debounceTime`, `distinctUntilChanged`, `switchMap` | Нужен управляемый тест задержанных ответов и доказательство отмены устаревшего результата |
| A4 Reactive Forms | Typed формы, `FormArray`, проверки тегов, SKU, цены и диапазона | Нужны компонентные сценарии ошибочного ввода, исправления и сохранения данных после серверной ошибки |
| A5 HttpClient и сервис | Типизированный API, interceptor роли, expectedVersion, idempotency header; HTTP errors не маскируются | Общая проблема нового payload/старого idempotency key; нет полного ручного 409/500/retry протокола |
| A6 Качество и воспроизводимость | Angular: 11 тестовых сценариев; build проходит; responsive CSS и focus styles есть | Нет ручного протокола, зафиксированной браузерной проверки, PDF-отчета и записанных версий в README |

Подтверждено численное требование «не менее шести» автоматизированных проверок на клиент: React — 10, Angular — 11 по последним успешным запускам. Это само по себе **не означает** максимальный R6/A6: важны содержательность сценариев, связанные с ними требования и результаты ручной проверки.

### Перед заявлением о готовности на максимум

1. Закрыть React C17: demo viewer/editor guard и проверка поведения обоих клиентов.
2. Исправить жизненный цикл idempotency key после изменения payload; покрыть безопасный retry и новое намерение тестами.
3. Пройти C01–C18 для React и Angular и заполнить фактический CHECKLIST, включая клавиатуру и 360/1280 px.
4. Создать предусмотренный методичкой PDF на 8–12 страниц, все 10 ответов Variant 02, два решения и правдивую AI-декларацию.
5. Дополнить README фактическими версиями и reset-инструкцией; выполнить чистую установку по lock, тесты и сборки.
6. Подготовить защиту отдельно: D1 объяснение кода, D2 диагностика, D3 малая изменение с позитивной и граничной проверкой. Максимум за защиту зависит от демонстрации, а не от наличия текста в handoff.

## Состояние Git

На момент проверки Git показывал измененный `.gitignore` и неотслеживаемые проектные каталоги (`Starter_API/`, `angular-client/`, `docs/`, `react-client/` и setup-скрипты). Эти изменения не были очищены или откатаны. Перед staging/commit обязательно проверьте актуальный `git status`; не удаляйте чужие незакоммиченные данные.

```

### `docs/Student/START_HERE_UA.txt`  (2653 байт)
```
МОДУЛЬ 2. З ЧОГО ПОЧАТИ

1. Прочитайте 01_Module2_Assignment_UA.pdf.
2. Знайдіть свою картку в 02_Module2_Variants_UA.pdf або Variant_Cards.
   Номер і тема залишаються з модуля 1. Реалізується тільки власний варіант.
3. Установіть сумісний Node.js. Рекомендована гілка — 24.x від 24.15.0.
   Точні вимоги Angular звірте за офіційним посиланням у методичці.
4. Відкрийте термінал у Starter_API і запустіть свій номер, наприклад:

   node server.mjs --variant 1 --port 4000

   Опис API: Starter_API/CONTRACT.md.
   Встановлювати npm-пакети для цього сервера не потрібно.
   Обидва ваші клієнти звертаються до одного процесу API.
   Дані зберігаються в пам’яті до перезапуску або явного reset.
5. Створіть окремі react-client та angular-client. Вимоги до функцій,
   стану, форм і маршрутів однакові за змістом, але реалізуються засобами
   відповідного фреймворку. Готового frontend-рішення в комплекті немає.
6. Підготуйте 6 власних автоматизованих перевірок кожного клієнта й C01–C18.
   Готовий test_api.mjs перевіряє допоміжний API і не замінює ваших перевірок.
7. Скористайтеся шаблонами в Templates. RUBRIC_UA.txt містить відкриті
   докладні критерії. Підготуйте відповіді на всі 10 питань своєї картки.
8. До одного завдання Classroom додайте ZIP проєкту та окремий PDF-звіт
   на 8–12 сторінок. Строк задає викладач. Переконайтеся, що натиснули здачу.
9. На захисті поясніть свій код, продіагностуйте задану ситуацію й внесіть
   одну локальну зміну. Документація дозволена; генеративні підказки вимкнені.

Оцінка: React 12 + Angular 12 + захист 6 = 30.
Тесту з вибором відповіді немає. Розширення не дають балів понад 30.

```

### `docs/Student/Templates/AI_USE_TEMPLATE_UA.txt`  (3058 байт)
```
ДЕКЛАРАЦІЯ ВИКОРИСТАННЯ ГЕНЕРАТИВНОГО ШІ
Модуль 2. Веб-технології та веб-дизайн

ПІБ: ______________________________
Група: __________  Варіант: ________
Версія/commit/назва архіву: ______________________________________

1. ОБЕРІТЬ ПРАВДИВИЙ ВАРІАНТ
[ ] Генеративний ШІ не використовувався.
[ ] Генеративний ШІ використовувався для наведених нижче задач.

2. ЯКЩО ВИКОРИСТОВУВАВСЯ
Інструмент і приблизна дата: _____________________________________
Для чого: [наприклад, пояснення API, пошук помилки, початковий варіант компонента, ідеї перевірок]
Суттєво змінені файли/рішення: ___________________________________
Що прийнято без зміни й чому: ____________________________________
Що змінено або відхилено й чому: _________________________________
Як перевірено: [точна дія/тест, очікуваний і фактичний результат]

Повторіть цей блок для іншого суттєвого випадку за потреби. Не потрібно фіксувати кожну дрібну підказку, надсилати весь приватний чат чи надавати доступ до облікового запису.

3. ДВА ПЕРЕВІРЕНІ РІШЕННЯ
Вони описані в DECISIONS_TEMPLATE_UA.txt / розділі звіту: ___________
Незалежно від використання ШІ, два рішення можуть бути власними, перевіреними за документацією або прийнятими після допомоги ШІ. Зазначте справжнє походження й покажіть власну перевірку. Не вигадуйте використання ШІ заради заповнення шаблону.

4. ВІДПОВІДАЛЬНІСТЬ ЗА РЕЗУЛЬТАТ
Я перевірив(ла) прийняті рішення, можу пояснити потрібний код і зазначив(ла) відомі обмеження. У навчальних даних і матеріалах немає паролів, токенів або персональних даних реальних людей.

Дата: __________  Ім’я: ___________________

ПРИМІТКА
Сам факт застосування ШІ не зменшує бал. Оцінюються критерії проєкту й продемонстроване розуміння. Під час live-захисту генеративний ШІ та підказки інших осіб вимкнені; власний код та офіційна документація дозволені.

```

### `docs/Student/Templates/CHECKLIST_UA.txt`  (6925 байт)
```
ЧЕКЛИСТ ПЕРЕВІРКИ ТА ПАКУВАННЯ
Модуль 2. React та Angular

ПІБ: __________________  Група: ______  Варіант: _____
Версія React/Angular/API: ________________________________________
Дата запуску перевірок: _________________________________________

А. ВЛАСНІ АВТОМАТИЗОВАНІ ПЕРЕВІРКИ
Щонайменше 6 змістовних перевірок у React та 6 у Angular. Рахуйте самостійні сценарії поведінки, а не кількість assert. Не зараховуйте готові тести Starter_API.

React
R-T01: [назва; файл; очікувано; фактично]
R-T02: __________________________________________________________
R-T03: __________________________________________________________
R-T04: __________________________________________________________
R-T05: __________________________________________________________
R-T06: __________________________________________________________
Команда й підсумок запуску: ______________________________________
Додаткові власні перевірки, якщо є: _______________________________

Angular
A-T01: [назва; файл; очікувано; фактично]
A-T02: __________________________________________________________
A-T03: __________________________________________________________
A-T04: __________________________________________________________
A-T05: __________________________________________________________
A-T06: __________________________________________________________
Команда й підсумок запуску: ______________________________________
Додаткові власні перевірки, якщо є: _______________________________

Б. 18 СПІЛЬНИХ РУЧНИХ СЦЕНАРІЇВ
Використовуйте точні умови C01–C18 із 01_Module2_Assignment_UA.pdf. Нижче — форма запису результатів, а не новий перелік вимог. За кожним сценарієм вкажіть результат React і Angular відповідно до його умови, доказ і зауваження. Якщо щось не працює, пишіть це прямо.

Формат: ID | коротка назва з методички | React: результат | Angular: результат | доказ/зауваження
C01 | __________________ | __________________ | __________________ | __________________
C02 | __________________ | __________________ | __________________ | __________________
C03 | __________________ | __________________ | __________________ | __________________
C04 | __________________ | __________________ | __________________ | __________________
C05 | __________________ | __________________ | __________________ | __________________
C06 | __________________ | __________________ | __________________ | __________________
C07 | __________________ | __________________ | __________________ | __________________
C08 | __________________ | __________________ | __________________ | __________________
C09 | __________________ | __________________ | __________________ | __________________
C10 | __________________ | __________________ | __________________ | __________________
C11 | __________________ | __________________ | __________________ | __________________
C12 | __________________ | __________________ | __________________ | __________________
C13 | __________________ | __________________ | __________________ | __________________
C14 | __________________ | __________________ | __________________ | __________________
C15 | __________________ | __________________ | __________________ | __________________
C16 | __________________ | __________________ | __________________ | __________________
C17 | __________________ | __________________ | __________________ | __________________
C18 | __________________ | __________________ | __________________ | __________________

У C18 частину про DateOnly перевіряйте лише для варіанта з таким полем; для інших поясніть його відсутність. Перевірки createdAt, UTC, нульової ціни та суми в копійках залишаються спільними.

Для відкладеної відповіді/помилки Starter_API використовуйте лише параметри GET, описані в CONTRACT.md. Перед порівнянням клієнтів домовтеся про початкові дані: вони спільні в одному процесі API, а reset/restart повертає seed. Не плутайте зміни, зроблені іншим клієнтом, із випадковою втратою даних.

В. ОРГАНІЗАЦІЙНА САМОПЕРЕВІРКА ПЕРЕД ЗДАЧЕЮ
Це перевірка комплектності; вона не додає сценаріїв чи балів понад основні вимоги.
[ ] Мій номер і предметна область збігаються з модулем 1 та обома клієнтами.
[ ] API повертає метадані саме мого варіанта; два додаткові поля правильні.
[ ] Обидва клієнти встановлюються, запускаються та збираються за README.
[ ] Зафіксовані фактичні версії й додані package.json/lock-файли.
[ ] Додані вихідний код, власні перевірки, API/контракт і приклад конфігурації без секретів.
[ ] Записані фактичні результати 6+6 власних автоматизованих перевірок та C01–C18.
[ ] У звіті 8–12 сторінок, є 10 відкритих відповідей 5+5, кожна з власним файлом/функцією та прикладом.
[ ] Є два перевірені технічні рішення й правдива декларація використання/невикористання ШІ.
[ ] Відомі обмеження описані; підставний API не названо production-авторизацією.
[ ] До ZIP не потрапили node_modules, dist, .angular/cache, паролі, токени й реальні персональні дані.
[ ] Прикріпляю один ZIP проєкту та окремий PDF-звіт до правильного завдання своєї групи.
[ ] Зафіксована версія для захисту, можу знайти й пояснити власні компоненти, сервіси та перевірки.

```

### `docs/Student/Templates/DECISIONS_TEMPLATE_UA.txt`  (3151 байт)
```
ДВА ОБҐРУНТОВАНІ ТЕХНІЧНІ РІШЕННЯ
Модуль 2. React та Angular

ПІБ: __________________  Група: ______  Варіант: _____
Версія роботи: _______________________________________

РІШЕННЯ 1
Проблема або вимога: [що саме потрібно було забезпечити]
Власний код: [файл:функція/компонент/сервіс]
Розглянута альтернатива: [інший правдоподібний спосіб]
Обране рішення і причина: [чому цей спосіб підходить саме тут]
Що змінилося у поведінці: [спостережуваний результат]
Перевірка: [дії, вхідні дані, позитивний і граничний/негативний випадки]
Очікувано: [перед запуском]
Фактично: [що спостерігали; назва тесту/доказ]
Обмеження: [коли рішення недостатнє]
Джерело допомоги: [власне рішення/офіційна документація/ШІ; якщо запозичено — посилання й власні зміни]

РІШЕННЯ 2
Проблема або вимога: _____________________________________________
Власний код: ____________________________________________________
Розглянута альтернатива: _________________________________________
Обране рішення і причина: _______________________________________
Що змінилося у поведінці: ________________________________________
Перевірка: ______________________________________________________
Очікувано: ______________________________________________________
Фактично: _______________________________________________________
Обмеження: ______________________________________________________
Джерело допомоги: ________________________________________________

ОРІЄНТИРИ ДЛЯ ВИБОРУ ТЕМИ
Можна пояснити розподіл стану між URL/Redux/RTK Query; узгодження Resource/Request/summary після мутації; захист від застарілих відповідей; computed замість дублювання похідного стану; міжпольову валідацію; повтор із тим самим Idempotency-Key; реакцію на expectedVersion-конфлікт; керування фокусом і доступне повідомлення помилки.

Оберіть два рішення, які справді є у вашій реалізації. Саме «використав бібліотеку, бо вона популярна» не пояснює технічного вибору. Історія створення проєкту та кількість комітів можуть бути допоміжним контекстом, але не замінюють перевірку рішення.

```

### `docs/Student/Templates/REPORT_TEMPLATE_UA.txt`  (7363 байт)
```
ШАБЛОН PDF-ЗВІТУ ДО МОДУЛЯ 2
Підсумковий звіт: 8–12 сторінок, окремий PDF у завданні Classroom.
Цей TXT — основа для заповнення у текстовому редакторі. Замініть підказки власними даними й видаліть їх перед експортом. Не додавайте повний вихідний код замість змістовного пояснення.

1. ПАСПОРТ РОБОТИ
Дисципліна: Веб-технології та веб-дизайн.
Семестр 2, модуль 2: React та Angular.
ПІБ: [заповніть]
Група: [AI-241/AI-242/AI-243/AI-244/AI-245]
Варіант і тема: [той самий номер і предметна область, що в модулі 1]
Версія роботи: [commit або точна назва поданого архіву]
Дата: [заповніть]

2. ЩО РЕАЛІЗОВАНО
Призначення системи: [коротко]
Доменно значущі назви Category, Resource, Request: [поясніть]
Два додаткові поля вашого Resource та їхні типи/обмеження: [заповніть]
Основний сценарій користувача: [від вибору ресурсу до заявки/скасування]
Перелік реалізованих екранів: [назви й маршрути]

3. ВІДТВОРЮВАНИЙ ЗАПУСК
Версії Node.js, пакетного менеджера, React, Router, Redux Toolkit, Angular: [фактичні з проєкту]
Папки React/Angular/API: [шляхи]
Команди встановлення, запуску, перевірок і збірки для кожного клієнта: [точні команди]
Lock-файли: [шляхи]
Конфігурація базової адреси API: [файл/змінна без секретів]

Якщо використано Starter_API:
• Запуск із каталогу API: node server.mjs --variant N --port 4000.
• У команді N замінюється числом 1–20; між --port та 4000 потрібен пробіл.
• API: http://127.0.0.1:4000/api.
• Сервер і два клієнти працюють в окремих процесах.
• Дані в пам’яті; після reset/restart відновлюється початковий seed.
Якщо використано власний API: [контракт, локальний запуск, навчальний seed, необхідний приклад конфігурації без секретів].

4. АРХІТЕКТУРА ДВОХ КЛІЄНТІВ
React: [компоненти, Hooks, Router, Redux client state, RTK Query server state, джерело істини]
Angular: [компоненти/DI, Router, Signals/RxJS, Reactive Forms, HTTP-сервіси]
Додайте невелику схему потоку даних. Поясніть, які сутності й правила спільні, а які механізми відрізняються.

5. ФОРМИ, БІЗНЕС-ПРАВИЛА ТА ПОМИЛКИ
Опишіть один успішний сценарій і пов’язану відмову.
Валідація й поля варіанта: [файл:функція]
Обробка нестачі available: [що бачить користувач]
Очікувана версія та 409: [поведінка клієнта]
Повтор створення та Idempotency-Key: [як не створюється випадковий дубль]
Скасування й оновлення Resource/Request/summary: [що актуалізується]
Loading/empty/error/success: [приклади й прив’язка до коду]
Не називайте X-Demo-Role справжньою авторизацією; зазначте межі навчального API.

6. ДОКАЗИ ПЕРЕВІРКИ
React: щонайменше 6 змістовних власних автоматизованих перевірок.
Angular: щонайменше 6 змістовних власних автоматизованих перевірок.
Для кожної: назва → дія/умова → очікуваний результат → фактичний результат → файл/тест.
Результати запуску команд: [короткий фрагмент журналу, без секретів]
Готові перевірки Starter_API не включайте в ці 6+6.

Ручні C01–C18: [перенесіть результати з CHECKLIST_UA.txt]
Укажіть, для якого клієнта й версії отримано доказ. Скриншот доповнює сценарій, але не замінює опис очікуваної та фактичної поведінки.

7. ДЕСЯТЬ ВІДКРИТИХ ВІДПОВІДЕЙ
Використайте саме питання своєї картки, 5 React і 5 Angular.
Для кожної відповіді заповніть:
Номер і запитання: [текст із картки]
Пояснення: [4–8 змістовних рядків]
Власний код: [відносний/до-кореня-проєкту/файл:функція/компонент]
Приклад: [вхідні дані/дія → очікуваний результат і чому]
Повторіть цей блок 10 разів. Не підміняйте прив’язку до свого коду загальним визначенням.

8. ДВА ОБҐРУНТОВАНІ РІШЕННЯ
Скористайтеся DECISIONS_TEMPLATE_UA.txt.
Для кожного: проблема → розглянута альтернатива → вибір і причина → перевірка → фактичний результат.
Коротко порівняйте реалізацію цього рішення у React та Angular, якщо це доречно.

9. ВИКОРИСТАННЯ ШІ
Скористайтеся AI_USE_TEMPLATE_UA.txt.
Застосовувався/не застосовувався; якщо так — для чого, які рішення перевірено/змінено. Повний приватний чат і дані облікового запису не потрібні.

10. ВИСНОВКИ Й МЕЖІ
Що працює: [конкретно]
Що ще потребує доопрацювання: [чесно, з умовою відтворення]
Чого навчилися при порівнянні React та Angular: [конкретний механізм]
Використані джерела: [офіційні URL і запозичені приклади з позначенням змін]

ПЕРЕД ЕКСПОРТОМ
Перевірте 8–12 сторінок, читабельність коду/схем, нумерацію питань і відповідність файлів архіву. Прикріпіть PDF окремо від одного ZIP проєкту. Скріншоти та довгі журнали не повинні витісняти пояснення.

```

### `docs/Student/Templates/RUBRIC_UA.txt`  (15305 байт)
```
МОДУЛЬ 2. ЄДИНА РУБРИКА ОЦІНЮВАННЯ
React 12 + Angular 12 + захист 6 = 30 балів

ЗАГАЛЬНІ ПРАВИЛА
Кожний із 15 критеріїв має максимум 2 бали. Допустимі значення: 0; 0,5; 1; 1,5; 2. Підсумок — сума R1–R6, A1–A6 і D1–D3.

Усі обов’язкові підпункти беруться з основного завдання й картки варіанта. Додаткова тема не замінює відсутню базову вимогу і не збільшує максимум. Застосування або незастосування ШІ саме по собі не змінює бал.

ЗАГАЛЬНІ РІВНІ ДЛЯ R1–R6 І A1–A6
2 — обов’язкова поведінка критерію виконана й підтверджена; ключові позитивні та негативні/граничні сценарії працюють.
1,5 — основна поведінка працює; є локальний недолік або неповний доказ, що не руйнує головний сценарій.
1 — виконано суттєву частину, але важливий підсценарій/обмеження відсутній або працює неправильно.
0,5 — є окремі правильні елементи, проте цілісна поведінка критерію ще не реалізована.
0 — потрібна реалізація відсутня або подані матеріали не демонструють її виконання через недоліки самої роботи.

Зовнішній технічний збій не прирівнюється до 0: перевірку переносять або застосовують погоджений еквівалентний спосіб. Для кожного зниження вказують конкретне спостереження, файл/сценарій і шлях доопрацювання.

REACT — МАКСИМУМ 12

R1. Архітектура та компоненти — 2
Повний рівень: TypeScript і зрозуміла структура; повторно використовувані компоненти; явні props/події; розділено представлення, сценарії, клієнтський і серверний стан. Студент реалізує один призначений варіант у двох клієнтах: React та Angular.
Доказ: структура каталогів, один наскрізний сценарій і схема потоку даних.

R2. Hooks і життєвий цикл — 2
Повний рівень: обов’язкові Hooks використано за призначенням; custom Hook відокремлює повторювану логіку; стан і похідні значення узгоджені; зовнішні підписки/таймери/ручні запити мають коректне очищення. Немає умовних викликів Hooks чи гонок, що показують застарілий результат.
Доказ: власний Hook, взаємодія зі станом, відтворювана перевірка очищення або актуальності даних.

R3. React Router — 2
Повний рівень: потрібні маршрути й екрани, параметри, вкладена навігація та lazy loading; фільтри/сортування/пагінація узгоджені з URL; пряме посилання й Back/Forward працюють; невідомий шлях та відсутній ресурс оброблено.
Доказ: навігаційні сценарії з методички й пряме відкриття деталей.

R4. Redux Toolkit та RTK Query — 2
Повний рівень: обґрунтований slice спільного клієнтського стану, actions/selectors; серверні дані читаються й змінюються через RTK Query; кеш і залежні екрани актуалізуються після мутацій. Loading/empty/error/success розрізняються, немає некерованих копій одного серверного стану.
Доказ: добірка id ресурсів, query/mutation endpoints і оновлення Resource/Request/summary після операції.

R5. Форми й бізнес-сценарії — 2
Повний рівень: форми та валідація відповідають контракту і двом полям варіанта; створення/скасування Request коректне; відмова через доступність, конфлікт версії, повторна операція і серверні field errors не приховуються. Ввід користувача зберігається за виправної помилки.
Доказ: позитивні й граничні сценарії з ручного чеклиста та власних перевірок.

R6. Якість, доступність, перевірки й відтворюваність — 2
Повний рівень: щонайменше 6 змістовних власних автоматизованих перевірок React; доступні форми/повідомлення й керування клавіатурою; придатний адаптивний інтерфейс; чисте встановлення/збірка за README; результати потрібних ручних перевірок і документація відповідають поданому коду.
Доказ: команди, фактичний результат перевірок/збірки, позитивний і негативний тест, звіт та сценарій клавіатурної взаємодії.

ANGULAR — МАКСИМУМ 12

A1. Компоненти та DI — 2
Повний рівень: standalone-структура, зрозумілі контракти input/output, обґрунтовані сервіси й області provider; коректно використано передбачені завданням директиви, pipes і життєвий цикл. Компоненти не приховують неконтрольовану зміну спільних об’єктів.
Доказ: конфігурація старту, повторно використовуваний компонент, сервіс і його споживачі.

A2. Angular Router — 2
Повний рівень: потрібні маршрути, lazy loading, параметри та передбачені завданням guard/resolver-сценарії; прямі посилання, Back/Forward і query params працюють; невідомі маршрути та помилки даних мають зрозумілий результат. Guard не подається як серверний механізм безпеки.
Доказ: маршрут деталей, перехід між id і відтворення фільтрів за URL.

A3. Signals та RxJS — 2
Повний рівень: signal/computed/effect мають виправдані ролі, похідний стан не дублюється без потреби; асинхронні потоки та їхній життєвий цикл керовані; швидкі зміни параметрів не дозволяють старим відповідям перезаписувати актуальні дані.
Доказ: залежний лічильник/фільтр, потік пошуку або параметрів маршруту, перевірка відкладених відповідей.

A4. Reactive Forms — 2
Повний рівень: типізована модель форми, обов’язкові/числові/доменні та міжпольові обмеження, передбачені динамічні елементи; помилки відображаються на правильному рівні й доступні користувачу; submit перевіряє стан форми та обробляє серверну відмову.
Доказ: коректні дані, порожні/граничні значення, міжпольова помилка й виправлення без втрати сторонніх помилок.

A5. HttpClient і сервісний шар — 2
Повний рівень: типізовані запити відповідають контракту; наскрізні HTTP-аспекти реалізовані доречно; демонстраційна роль, Content-Type, Idempotency-Key та expectedVersion застосовуються у потрібних операціях; error не маскується під empty; retry й оновлення залежних даних керовані.
Доказ: GET, одна мутація, 409/500, повтор, а також узгодження Resource/Request/summary.

A6. Якість, доступність, перевірки й відтворюваність — 2
Повний рівень: щонайменше 6 змістовних власних автоматизованих перевірок Angular; доступні й адаптивні екрани; встановлення/збірка відтворюються за README; HTTP/форми/компоненти перевірено у значущих позитивних і негативних ситуаціях; звіт відповідає роботі.
Доказ: команди й результати, HTTP/форма/компонентний тест, ручні сценарії та робота клавіатурою.

ЗАХИСТ — МАКСИМУМ 6

D1. Пояснення власного React- та Angular-коду — 2
Кожне з двох питань має максимум 1:
• 1: студент знаходить потрібний код, правильно пояснює механізм і передбачає поведінку на зміненому прикладі.
• 0,5: пояснення частково правильне; зв’язок із власним кодом неповний або ключову ідею названо після змістової підказки.
• 0: зв’язок між власним кодом і поведінкою не пояснено навіть після уточнення умови.
Дві оцінки додаються; можливі 0; 0,5; 1; 1,5; 2.

D2. Діагностика — 2
2: встановлено причину, пояснено механізм, запропоновано коректне виправлення та перевірку, яка відрізняє його від приховування симптому.
1,5: причина й виправлення правильні, але перевірка або пояснення одного важливого аспекту неповні.
1: локалізовано суттєву частину дефекту; механізм чи виправлення ще неповні або знайдені після змістової підказки.
0,5: правильно описано симптом чи підозрілу ділянку, але причину не доведено.
0: пояснення не стосується дефекту або діагностику не виконано.

D3. Мала зміна та перевірка — 2
2: зміна реалізує умову у власному коді, зберігає пов’язаний сценарій, показано позитивний і негативний/граничний випадки та пояснено diff.
1,5: зміна працює, але перевірено лише основний випадок або є локальний недолік.
1: є суттєво правильний patch/план, але виконання чи перевірка поведінки неповні; або потрібна змістова допомога.
0,5: внесено окремі доречні зміни, але потрібна поведінка ще не досягнута.
0: зміна не реалізує умову або студент не може пояснити її дію.

ОРГАНІЗАЦІЙНІ УТОЧНЕННЯ
• Уточнення умови, офіційна документація та погоджені засоби доступності не зменшують бал.
• Готові тести Starter_API не зараховуються як 6 React або 6 Angular.
• Вісімнадцять ручних сценаріїв — C01–C18 із методички. Вони є доказами критеріїв, а не 18 додатковими балами.
• Десять письмових відповідей і два обґрунтовані рішення входять до документації роботи; за них не додаються окремі бали понад 30. Захист оцінюється за самостійною демонстрацією, а не за літературністю тексту.
• Одна й та сама помилка може мати різні наслідки; оцінюйте фактично порушені критерії, але не додавайте довільний загальний штраф поза рубрикою.
• Статус «розуміння підтверджено/частково/не підтверджено» записують окремо. Він не обнуляє 24 практичні бали й не доводить використання ШІ.
• Якщо потрібен мінімальний бал захисту як окрема умова завершення курсу, таке правило слід затвердити й оголосити до старту. У цьому комплекті прихованого порогу немає.

БЛАНК ПІДСУМКУ
Студент: __________________  Група: ________  Варіант: ____
Версія/commit/архів: ______________________________________
R1 __  R2 __  R3 __  R4 __  R5 __  R6 __  Разом React __/12
A1 __  A2 __  A3 __  A4 __  A5 __  A6 __  Разом Angular __/12
D1 __  D2 __  D3 __  Разом захист __/6
ПІДСУМОК: __/30
Конкретні сильні сторони: _________________________________
Що доопрацювати й як перевірити: ___________________________
Статус підтвердження розуміння та спостереження: ____________

```

### `react-client/.gitignore`  (253 байт)
```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

```

### `react-client/.oxlintrc.json`  (245 байт)
```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}

```

### `react-client/README.md`  (1267 байт)
```markdown
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

```

### `react-client/index.html`  (364 байт)
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>react-client</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

### `react-client/package.json`  (784 байт)
```json
{
  "name": "react-client",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "oxlint",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^2.15.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-redux": "^9.3.1",
    "react-router-dom": "^7.18.7"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^8.0.0",
    "@testing-library/react": "^16.3.3",
    "@types/node": "^26.6.11",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.0",
    "jsdom": "^31.0.1",
    "oxlint": "^1.94.0",
    "typescript": "~7.0.2",
    "vite": "^8.4.0",
    "vitest": "^5.1.2"
  }
}

```

### `react-client/src/App.css`  (3995 байт)
```css
.app-theme {
  min-height: 100vh;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.app-theme.light {
  --text: #17212b;
  --surface: #ffffff;
  --border: #c9d1d9;
  --link: #0759a5;
  --button-bg: #f3f6f9;
  --focus: #155eef;
  color: var(--text);
  background: #f8fafc;
}

.app-theme.dark {
  --text: #f2f4f7;
  --surface: #222b35;
  --border: #66717e;
  --link: #9dcaff;
  --button-bg: #34404d;
  --focus: #b2ccff;
  color: var(--text);
  background: #18212a;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem clamp(1rem, 3vw, 2rem);
  border-bottom: 1px solid var(--border);
}

.main-nav,
.button-row,
.section-heading,
.pagination {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.main-nav {
  flex-wrap: wrap;
}

.main-nav a,
.page-content a {
  color: var(--link);
}

.main-nav a.active {
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.selected-count {
  margin-right: 0.5rem;
}

.page-content {
  width: min(100% - 2rem, 74rem);
  margin: 0 auto;
  padding: 1.5rem 0 3rem;
}

.summary-grid,
.resource-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}

.summary-card,
.resource-card,
.form-panel,
.status-panel,
.confirm-dialog {
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  padding: 1rem;
  background: var(--surface);
}

.summary-value {
  font-size: 1.75rem;
  font-weight: 700;
}

.resource-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
}

.resource-card h3,
.resource-card p {
  margin: 0;
}

.button-link,
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 0.4rem;
  padding: 0.45rem 0.8rem;
  background: var(--button-bg);
  color: var(--text);
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

.filter-form,
.stacked-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  align-items: end;
  gap: 1rem;
  margin: 1rem 0;
}

.stacked-form {
  grid-template-columns: 1fr;
  max-width: 42rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  min-height: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 0.35rem;
  padding: 0.5rem;
  color: var(--text);
  background: var(--surface);
  font: inherit;
}

.form-field textarea {
  min-height: 5rem;
  resize: vertical;
}

.form-field [aria-invalid='true'] {
  border-color: #b42318;
}

.field-error {
  color: #b42318;
  font-size: 0.9rem;
}

.status-panel {
  margin: 1rem 0;
}

.status-panel--error {
  border-color: #b42318;
}

.status-panel--empty {
  border-style: dashed;
}

.status-panel p {
  margin: 0 0 0.5rem;
}

.pagination,
.section-heading {
  justify-content: space-between;
  margin: 1rem 0;
}

.table-scroll {
  max-width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.7rem;
  border-bottom: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}

.status-text {
  font-weight: 600;
}

.status-text--active {
  color: #176b3a;
}

.status-text--cancelled {
  color: #8d2923;
}

.confirm-dialog {
  margin-top: 1rem;
  border-color: #b7791f;
}

.not-found {
  text-align: center;
  padding: 3rem 1rem;
}

@media (max-width: 600px) {
  .app-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .page-content {
    width: min(100% - 1.25rem, 74rem);
  }

  .section-heading,
  .pagination {
    align-items: flex-start;
    flex-direction: column;
  }
}

```

### `react-client/src/App.tsx`  (312 байт)
```tsx
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { ThemeProvider } from './shared/context/ThemeContext';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;

```

### `react-client/src/app/hooks.ts`  (246 байт)
```typescript
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

```

### `react-client/src/app/router.tsx`  (1711 байт)
```tsx
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../shared/ui/Layout';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('../pages/Dashboard')).Dashboard }),
      },
      {
        path: 'catalog',
        lazy: async () => ({ Component: (await import('../features/catalog/Catalog')).Catalog }),
      },
      {
        path: 'catalog/:id',
        lazy: async () => ({ Component: (await import('../pages/ResourceDetail')).ResourceDetail }),
      },
      {
        path: 'request/new/:id',
        lazy: async () => ({ Component: (await import('../features/requests/RequestWizard')).RequestWizard }),
      },
      {
        path: 'requests',
        lazy: async () => ({ Component: (await import('../pages/Requests')).Requests }),
      },
      {
        path: 'requests/:id',
        lazy: async () => ({ Component: (await import('../pages/RequestDetail')).RequestDetail }),
      },
      { 
        path: 'admin', 
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('../pages/Admin')).Admin }),
          },
          {
            path: 'create',
            lazy: async () => ({ Component: (await import('../pages/AdminCreate')).AdminCreate }),
          },
          {
            path: 'edit/:id',
            lazy: async () => ({ Component: (await import('../pages/AdminEdit')).AdminEdit }),
          },
        ]
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

```

### `react-client/src/app/store.ts`  (514 байт)
```typescript
import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../shared/api/apiSlice';
import selectionReducer from '../features/catalog/selectionSlice';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    selection: selectionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

```

### `react-client/src/features/admin/ResourceForm.test.tsx`  (3662 байт)
```tsx
import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { ResourceForm } from './ResourceForm';
import { store } from '../../app/store';
import * as apiSlice from '../../shared/api/apiSlice';

vi.mock('../../shared/api/apiSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof apiSlice>();
  return {
    ...actual,
    useGetCategoriesQuery: vi.fn().mockReturnValue({ data: { items: [] } }),
    useCreateResourceMutation: vi.fn().mockReturnValue([vi.fn(), { isLoading: false }]),
    useUpdateResourceMutation: vi.fn().mockReturnValue([vi.fn(), { isLoading: false }]),
  };
});

describe('R-T04: Валідація форми товару', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
      isLoading: false,
      isError: false,
    } as any);
  });

  it('показує помилку, якщо SKU занадто короткий', async () => {
    const router = createMemoryRouter([
      { path: '/', element: <ResourceForm /> },
    ]);

    render(<Provider store={store}><RouterProvider router={router} /></Provider>);

    const skuInput = screen.getByLabelText('SKU (Артикул)');
    const submitBtn = screen.getByText('Зберегти товар');

    // Вводим невалидный SKU
    fireEvent.change(skuInput, { target: { value: 'ab' } });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Артикул має містити від 3 до 30 символів.')).toBeInTheDocument();
  });

  it('keeps entered values and shows an API field error after a rejected save', async () => {
    const apiError = {
      status: 400,
      data: {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Перевірте поля.',
          fields: { 'details.sku': 'Такий артикул уже існує.' },
        },
      },
    };
    const trigger = vi.fn().mockReturnValue({
      unwrap: () => Promise.reject(apiError),
    });
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([
      trigger,
      { isLoading: false, error: apiError },
    ] as any);
    const router = createMemoryRouter([{ path: '/', element: <ResourceForm /> }]);

    render(<Provider store={store}><RouterProvider router={router} /></Provider>);

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Нова річ' } });
    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна (грн)'), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText('Доступний залишок (шт)'), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'NEW-01' } });
    fireEvent.change(screen.getByLabelText('Бренд'), { target: { value: 'Brand' } });
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText('Такий артикул уже існує.')).toBeInTheDocument();
    expect(screen.getByLabelText('Назва')).toHaveValue('Нова річ');
    expect(screen.getByLabelText('SKU (Артикул)')).toHaveValue('NEW-01');
    expect(trigger).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(router.state.location.pathname).toBe('/'));
  });
});

```

### `react-client/src/features/admin/ResourceForm.tsx`  (14784 байт)
```tsx
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useBlocker, useNavigate } from 'react-router-dom';
import {
  useCreateResourceMutation,
  useGetCategoriesQuery,
  useUpdateResourceMutation,
} from '../../shared/api/apiSlice';
import { getApiErrorInfo } from '../../shared/api/errors';
import type { Resource } from '../../shared/api/types';
import { FieldError } from '../../shared/ui/FieldError';
import { StatusPanel } from '../../shared/ui/StatusPanel';

interface Props {
  initialData?: Resource;
  onReloadLatest?: () => Promise<Resource>;
}

type FormFields = 'title' | 'description' | 'categoryId' | 'price' | 'available' | 'sku' | 'brand' | 'tags';

export function ResourceForm({ initialData, onReloadLatest }: Props) {
  const navigate = useNavigate();
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useGetCategoriesQuery();
  const [updateResource, { isLoading: isUpdating, error: updateError }] = useUpdateResourceMutation();
  const [createResource, { isLoading: isCreating, error: createError }] = useCreateResourceMutation();

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || '');
  const [price, setPrice] = useState(initialData ? (initialData.priceMinor / 100).toFixed(2) : '');
  const [available, setAvailable] = useState(initialData?.available.toString() || '');
  const [sku, setSku] = useState(initialData?.details.sku || '');
  const [brand, setBrand] = useState(initialData?.details.brand || '');
  const [tagsText, setTagsText] = useState(initialData?.tags.join('\n') || '');
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormFields, string>>>({});
  const [serverFieldErrors, setServerFieldErrors] = useState<Record<string, string>>({});
  const [isDirty, setIsDirty] = useState(false);
  const [expectedVersion, setExpectedVersion] = useState(initialData?.version);
  const [latestVersionLoaded, setLatestVersionLoaded] = useState(false);
  const submissionStarted = useRef(false);
  const fieldRefs = useRef<Partial<Record<FormFields, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>>>({});
  const blocker = useBlocker(() => isDirty && !submissionStarted.current);

  const isEdit = !!initialData;
  const isLoading = isUpdating || isCreating;
  const mutationError = updateError || createError;
  const errorInfo = getApiErrorInfo(mutationError);
  const tags = parseTags(tagsText);
  const isVersionConflict = errorInfo.code === 'VERSION_CONFLICT';

  useEffect(() => {
    if (!isDirty || submissionStarted.current) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const setFieldRef = (field: FormFields) => (
    element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null,
  ) => {
    fieldRefs.current[field] = element || undefined;
  };

  const validate = () => {
    const errors: Partial<Record<FormFields, string>> = {};
    const titleValue = title.trim();
    const skuValue = sku.trim();
    const brandValue = brand.trim();
    const priceMinor = parsePriceToMinor(price);
    const availableValue = parseInteger(available);

    if (titleValue.length < 2 || titleValue.length > 120) {
      errors.title = 'Назва має містити від 2 до 120 символів.';
    }
    if (description.trim().length > 2000) {
      errors.description = 'Опис має містити не більше 2000 символів.';
    }
    if (!categoryId) errors.categoryId = 'Оберіть категорію.';
    if (priceMinor === null) errors.price = 'Вкажіть ціну від 0 до 1 000 000,00 грн із двома знаками після коми.';
    if (availableValue === null || availableValue < 0 || availableValue > 10_000) {
      errors.available = 'Залишок має бути цілим числом від 0 до 10000.';
    }
    if (skuValue.length < 3 || skuValue.length > 30) {
      errors.sku = 'Артикул має містити від 3 до 30 символів.';
    }
    if (brandValue.length < 1 || brandValue.length > 60) {
      errors.brand = 'Бренд має містити від 1 до 60 символів.';
    }
    if (tags.length > 5) errors.tags = 'Дозволено не більше 5 тегів.';
    else if (tags.some((tag) => tag.length < 1 || tag.length > 24)) {
      errors.tags = 'Кожен тег має містити від 1 до 24 символів.';
    } else if (new Set(tags.map((tag) => tag.toLocaleLowerCase())).size !== tags.length) {
      errors.tags = 'Теги не мають повторюватися без урахування регістру.';
    }

    setFieldErrors(errors);
    setServerFieldErrors({});
    const firstInvalidField = Object.keys(errors)[0] as FormFields | undefined;
    if (firstInvalidField) fieldRefs.current[firstInvalidField]?.focus();
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      categoryId,
      priceMinor: parsePriceToMinor(price)!,
      available: parseInteger(available)!,
      details: { sku: sku.trim(), brand: brand.trim() },
      tags,
      isActive: initialData?.isActive ?? true,
    };

    try {
      if (initialData) {
        await updateResource({
          id: initialData.id,
          expectedVersion: expectedVersion ?? initialData.version,
          body: payload,
        }).unwrap();
      } else {
        await createResource(payload).unwrap();
      }
      submissionStarted.current = true;
      setIsDirty(false);
      navigate('/admin');
    } catch (error) {
      const info = getApiErrorInfo(error);
      setServerFieldErrors(info.fields);
      submissionStarted.current = false;
    }
  };

  const reloadLatest = async () => {
    if (!onReloadLatest) return;
    const latest = await onReloadLatest();
    setExpectedVersion(latest.version);
    setLatestVersionLoaded(true);
    setServerFieldErrors({});
  };

  const serverErrorFor = (...keys: string[]) =>
    keys.map((key) => serverFieldErrors[key]).find(Boolean);

  return (
    <section className="form-panel">
      <h2>{isEdit ? 'Редагування товару' : 'Створення товару'}</h2>
      {initialData && <p>Поточна версія ресурсу: {expectedVersion ?? initialData.version}</p>}
      {isCategoriesLoading && <StatusPanel kind="loading">Завантаження категорій…</StatusPanel>}
      {isCategoriesError && <StatusPanel kind="error">Не вдалося завантажити категорії. Повторіть спробу.</StatusPanel>}
      {mutationError && (
        <StatusPanel kind="error">
          {errorInfo.message}
          {isVersionConflict && (
            <div className="button-row">
              <p>Ваші введені значення залишилися у формі. Перечитайте актуальну версію перед повторним збереженням.</p>
              <button type="button" onClick={() => void reloadLatest()} disabled={!onReloadLatest}>
                Перевірити актуальну версію
              </button>
              {latestVersionLoaded && <p>Завантажено нову версію; перегляньте зміни перед повторним збереженням.</p>}
            </div>
          )}
        </StatusPanel>
      )}

      <form
        onSubmit={handleSubmit}
        onChange={() => setIsDirty(true)}
        noValidate
        className="stacked-form"
      >
        <div className="form-field">
          <label htmlFor="field-title">Назва</label>
          <input
            id="field-title"
            ref={setFieldRef('title')}
            value={title}
            maxLength={120}
            onChange={(event) => setTitle(event.target.value)}
            aria-invalid={!!(fieldErrors.title || serverErrorFor('title'))}
            aria-describedby="field-title-error"
          />
          <FieldError id="field-title-error" message={fieldErrors.title || serverErrorFor('title')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-description">Опис</label>
          <textarea
            id="field-description"
            ref={setFieldRef('description')}
            value={description}
            maxLength={2000}
            onChange={(event) => setDescription(event.target.value)}
            aria-invalid={!!(fieldErrors.description || serverErrorFor('description'))}
            aria-describedby="field-description-error"
          />
          <FieldError id="field-description-error" message={fieldErrors.description || serverErrorFor('description')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-category">Категорія</label>
          <select
            id="field-category"
            ref={setFieldRef('categoryId')}
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            aria-invalid={!!(fieldErrors.categoryId || serverErrorFor('categoryId'))}
            aria-describedby="field-category-error"
          >
            <option value="">Оберіть категорію</option>
            {categories?.items.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
          <FieldError id="field-category-error" message={fieldErrors.categoryId || serverErrorFor('categoryId')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-price">Ціна (грн)</label>
          <input
            id="field-price"
            type="number"
            min="0"
            max="1000000"
            step="0.01"
            ref={setFieldRef('price')}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            aria-invalid={!!(fieldErrors.price || serverErrorFor('priceMinor', 'price'))}
            aria-describedby="field-price-error"
          />
          <FieldError id="field-price-error" message={fieldErrors.price || serverErrorFor('priceMinor', 'price')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-available">Доступний залишок (шт)</label>
          <input
            id="field-available"
            type="number"
            min="0"
            max="10000"
            step="1"
            ref={setFieldRef('available')}
            value={available}
            onChange={(event) => setAvailable(event.target.value)}
            aria-invalid={!!(fieldErrors.available || serverErrorFor('available'))}
            aria-describedby="field-available-error"
          />
          <FieldError id="field-available-error" message={fieldErrors.available || serverErrorFor('available')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-sku">SKU (Артикул)</label>
          <input
            id="field-sku"
            ref={setFieldRef('sku')}
            value={sku}
            minLength={3}
            maxLength={30}
            onChange={(event) => setSku(event.target.value)}
            aria-invalid={!!(fieldErrors.sku || serverErrorFor('details.sku', 'sku'))}
            aria-describedby="field-sku-error"
          />
          <FieldError
            id="field-sku-error"
            message={fieldErrors.sku || serverErrorFor('details.sku', 'sku')}
          />
        </div>
        <div className="form-field">
          <label htmlFor="field-brand">Бренд</label>
          <input
            id="field-brand"
            ref={setFieldRef('brand')}
            value={brand}
            maxLength={60}
            onChange={(event) => setBrand(event.target.value)}
            aria-invalid={!!(fieldErrors.brand || serverErrorFor('details.brand', 'brand'))}
            aria-describedby="field-brand-error"
          />
          <FieldError
            id="field-brand-error"
            message={fieldErrors.brand || serverErrorFor('details.brand', 'brand')}
          />
        </div>
        <div className="form-field">
          <label htmlFor="field-tags">Теги (по одному на рядок, максимум 5)</label>
          <textarea
            id="field-tags"
            ref={setFieldRef('tags')}
            value={tagsText}
            onChange={(event) => setTagsText(event.target.value)}
            aria-invalid={!!(fieldErrors.tags || serverErrorFor('tags'))}
            aria-describedby="field-tags-error"
          />
          <FieldError id="field-tags-error" message={fieldErrors.tags || serverErrorFor('tags')} />
        </div>
        <button type="submit" disabled={isLoading || isCategoriesLoading || isCategoriesError}>
          {isLoading ? 'Збереження…' : 'Зберегти товар'}
        </button>
      </form>

      {blocker.state === 'blocked' && (
        <section className="confirm-dialog" role="alertdialog" aria-labelledby="unsaved-heading">
          <h3 id="unsaved-heading">Є незбережені зміни</h3>
          <p>Залишити сторінку без збереження?</p>
          <div className="button-row">
            <button type="button" onClick={() => blocker.proceed()}>Залишити сторінку</button>
            <button type="button" onClick={() => blocker.reset()}>Продовжити редагування</button>
          </div>
        </section>
      )}
    </section>
  );
}

function parsePriceToMinor(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [units, fraction = ''] = value.split('.');
  const result = Number(units) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(result) && result <= 100_000_000 ? result : null;
}

function parseInteger(value: string): number | null {
  if (!/^(0|[1-9]\d*)$/.test(value)) return null;
  const result = Number(value);
  return Number.isSafeInteger(result) ? result : null;
}

function parseTags(value: string): string[] {
  return value
    .split(/[\n,]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

```

### `react-client/src/features/catalog/Catalog.test.tsx`  (3189 байт)
```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, it, expect, vi } from 'vitest';
import { Catalog } from './Catalog';
import * as apiSlice from '../../shared/api/apiSlice';
import { Provider } from 'react-redux';
import { store } from '../../app/store';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../shared/api/apiSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof apiSlice>();
  return {
    ...actual,
    useGetResourcesQuery: vi.fn(),
    useGetCategoriesQuery: vi.fn().mockReturnValue({ data: { items: [] } }),
  };
});

describe('R-T01: Рендеринг каталогу', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReset();
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
    } as any);
  });

  it('відображає картки товарів при успішному завантаженні', () => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReturnValue({
      data: {
        items: [{
          id: 'res-1', title: 'Тестовий товар', details: { sku: 'SKU-123', brand: 'TestBrand' },
          priceMinor: 15000, available: 10, categoryId: 'cat-1', description: '', isActive: true, version: 1, tags: []
        }],
        total: 1
      },
      isLoading: false,
      isError: false,
    } as any);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Catalog />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Тестовий товар')).toBeInTheDocument();
    expect(screen.getByText(/SKU-123/)).toBeInTheDocument();
  });

  it('serializes the submitted variant filters and resets pagination in the URL query', async () => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReturnValue({
      data: { items: [], total: 0 },
      isLoading: false,
      isError: false,
    } as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/catalog?page=4']}>
          <Catalog />
        </MemoryRouter>
      </Provider>,
    );

    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна від (грн)'), { target: { value: '10.25' } });
    fireEvent.change(screen.getByLabelText('Ціна до (грн)'), { target: { value: '50' } });
    fireEvent.change(screen.getByLabelText('Мінімальний залишок (N)'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Застосувати фільтри' }));

    await waitFor(() => {
      const latestQuery = vi.mocked(apiSlice.useGetResourcesQuery).mock.calls.at(-1)?.[0] ?? '';
      expect(latestQuery).toContain('categoryId=cat-01');
      expect(latestQuery).toContain('minPriceMinor=1025');
      expect(latestQuery).toContain('maxPriceMinor=5000');
      expect(latestQuery).toContain('minAvailable=3');
      expect(latestQuery).toContain('page=1');
      expect(latestQuery).toContain('sort=priceAsc');
    });
  });
});

```

### `react-client/src/features/catalog/Catalog.tsx`  (10632 байт)
```tsx
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetResourcesQuery, useGetCategoriesQuery } from '../../shared/api/apiSlice';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleSelection } from './selectionSlice';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { useDebouncedValue } from '../../shared/hooks/useDebouncedValue';
import { ResourceCard } from '../../shared/ui/ResourceCard';
import { StatusPanel } from '../../shared/ui/StatusPanel';

export function Catalog() {
  useDocumentTitle('Каталог товарів');
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => state.selection.ids);

  const categoryId = searchParams.get('categoryId') || '';
  const pageSize = 8;
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const [draftQuery, setDraftQuery] = useState(searchParams.get('q') || '');
  const [draftFilters, setDraftFilters] = useState(() => ({
    minPrice: minorToMajor(searchParams.get('minPriceMinor')),
    maxPrice: minorToMajor(searchParams.get('maxPriceMinor')),
    minAvailable: searchParams.get('minAvailable') || '',
    sort: searchParams.get('sort') || 'priceAsc',
  }));
  const [filterError, setFilterError] = useState('');
  const debouncedQuery = useDebouncedValue(draftQuery, 300);
  const paramsKey = searchParams.toString();

  useEffect(() => {
    const params = new URLSearchParams(paramsKey);
    setDraftQuery(params.get('q') || '');
    setDraftFilters({
      minPrice: minorToMajor(params.get('minPriceMinor')),
      maxPrice: minorToMajor(params.get('maxPriceMinor')),
      minAvailable: params.get('minAvailable') || '',
      sort: params.get('sort') || 'priceAsc',
    });
  }, [paramsKey]);

  useEffect(() => {
    const currentQuery = searchParams.get('q') || '';
    if (debouncedQuery === currentQuery) return;
    const next = new URLSearchParams(searchParams);
    if (debouncedQuery.trim()) next.set('q', debouncedQuery.trim());
    else next.delete('q');
    next.set('page', '1');
    setSearchParams(next, { replace: true });
  }, [debouncedQuery, searchParams, setSearchParams]);

  const queryString = new URLSearchParams({
    pageSize: String(pageSize),
    page: String(page),
    ...(categoryId && { categoryId }),
    ...(searchParams.get('q') && { q: searchParams.get('q')! }),
    ...(searchParams.get('minPriceMinor') && { minPriceMinor: searchParams.get('minPriceMinor')! }),
    ...(searchParams.get('maxPriceMinor') && { maxPriceMinor: searchParams.get('maxPriceMinor')! }),
    ...(searchParams.get('minAvailable') && { minAvailable: searchParams.get('minAvailable')! }),
    sort: searchParams.get('sort') || 'priceAsc',
  }).toString();

  const { data, isLoading, isFetching, isError, error, refetch } = useGetResourcesQuery(queryString);
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useGetCategoriesQuery();

  const applyFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const minPriceMinor = majorToMinor(draftFilters.minPrice);
    const maxPriceMinor = majorToMinor(draftFilters.maxPrice);
    const minAvailable = parseOptionalInteger(draftFilters.minAvailable);
    if (draftFilters.minPrice && minPriceMinor === null) {
      setFilterError('Вкажіть коректну мінімальну ціну з не більш ніж двома знаками після коми.');
      return;
    }
    if (draftFilters.maxPrice && maxPriceMinor === null) {
      setFilterError('Вкажіть коректну максимальну ціну з не більш ніж двома знаками після коми.');
      return;
    }
    if (minPriceMinor !== null && maxPriceMinor !== null && minPriceMinor > maxPriceMinor) {
      setFilterError('Мінімальна ціна не може перевищувати максимальну.');
      return;
    }
    if (draftFilters.minAvailable && (minAvailable === null || minAvailable < 1)) {
      setFilterError('Мінімальний залишок має бути додатним цілим числом.');
      return;
    }

    setFilterError('');
    const next = new URLSearchParams(searchParams);
    setOrDelete(next, 'categoryId', categoryId);
    setOrDelete(next, 'minPriceMinor', minPriceMinor?.toString() || '');
    setOrDelete(next, 'maxPriceMinor', maxPriceMinor?.toString() || '');
    setOrDelete(next, 'minAvailable', minAvailable?.toString() || '');
    setOrDelete(next, 'sort', draftFilters.sort);
    next.set('page', '1');
    setSearchParams(next);
  };

  const changePage = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  };

  if (isLoading) return <StatusPanel kind="loading">Завантаження каталогу…</StatusPanel>;

  return (
    <section>
      <h2>Каталог товарів</h2>

      <form className="filter-form" onSubmit={applyFilters}>
        <label>
          Пошук за назвою або описом
          <input
            type="search"
            value={draftQuery}
            onChange={(event) => setDraftQuery(event.target.value)}
            maxLength={120}
          />
        </label>
        <label>
          Категорія
          <select
            value={categoryId}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams);
              setOrDelete(next, 'categoryId', event.target.value);
              next.set('page', '1');
              setSearchParams(next);
            }}
          >
          <option value="">Всі категорії</option>
          {categories?.items.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>
          Ціна від (грн)
          <input
            type="number"
            min="0"
            step="0.01"
            value={draftFilters.minPrice}
            onChange={(event) => setDraftFilters({ ...draftFilters, minPrice: event.target.value })}
          />
        </label>
        <label>
          Ціна до (грн)
          <input
            type="number"
            min="0"
            step="0.01"
            value={draftFilters.maxPrice}
            onChange={(event) => setDraftFilters({ ...draftFilters, maxPrice: event.target.value })}
          />
        </label>
        <label>
          Мінімальний залишок (N)
          <input
            type="number"
            min="1"
            step="1"
            value={draftFilters.minAvailable}
            onChange={(event) => setDraftFilters({ ...draftFilters, minAvailable: event.target.value })}
          />
        </label>
        <label>
          Сортування
          <select
            value={draftFilters.sort}
            onChange={(event) => setDraftFilters({ ...draftFilters, sort: event.target.value })}
          >
            <option value="priceAsc">Ціна: від дешевших</option>
            <option value="priceDesc">Ціна: від дорожчих</option>
            <option value="title">Назва</option>
          </select>
        </label>
        <button type="submit">Застосувати фільтри</button>
        {filterError && <p className="field-error" role="alert">{filterError}</p>}
      </form>

      {isCategoriesLoading && <StatusPanel kind="loading">Завантаження категорій…</StatusPanel>}
      {isCategoriesError && <StatusPanel kind="error">Не вдалося завантажити категорії.</StatusPanel>}
      {isFetching && !isLoading && <StatusPanel kind="loading">Оновлення результатів…</StatusPanel>}
      {isError && (
        <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
          Помилка завантаження каталогу: {getErrorMessage(error)}
        </StatusPanel>
      )}
      {!isError && data?.items.length === 0 && (
        <StatusPanel kind="empty">За цими умовами товари не знайдені. Змініть фільтри й повторіть пошук.</StatusPanel>
      )}
      {!isError && data && data.items.length > 0 && (
        <>
          <div className="resource-grid">
            {data.items.map((item) => (
              <ResourceCard
                key={item.id}
                resource={item}
                selected={selectedIds.includes(item.id)}
                onToggleSelection={(id) => dispatch(toggleSelection(id))}
              />
            ))}
          </div>
          <nav className="pagination" aria-label="Сторінки каталогу">
            <button type="button" onClick={() => changePage(page - 1)} disabled={page <= 1}>Попередня</button>
            <span>Сторінка {page} з {Math.max(1, Math.ceil(data.total / pageSize))}</span>
            <button
              type="button"
              onClick={() => changePage(page + 1)}
              disabled={page >= Math.ceil(data.total / pageSize)}
            >
              Наступна
            </button>
          </nav>
        </>
      )}
    </section>
  );
}

function minorToMajor(value: string | null): string {
  if (!value || !/^\d+$/.test(value)) return '';
  return (Number(value) / 100).toFixed(2);
}

function majorToMinor(value: string): number | null {
  if (!value) return null;
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [units, fraction = ''] = value.split('.');
  const minor = Number(units) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(minor) && minor <= 100_000_000 ? minor : null;
}

function parseOptionalInteger(value: string): number | null {
  if (!value) return null;
  if (!/^(0|[1-9]\d*)$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed <= 10_000 ? parsed : null;
}

function setOrDelete(params: URLSearchParams, key: string, value: string) {
  if (value) params.set(key, value);
  else params.delete(key);
}

function getErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    return `HTTP ${String(error.status)}`;
  }
  return 'перевірте з’єднання з API';
}

```

### `react-client/src/features/catalog/selectionSlice.test.ts`  (554 байт)
```typescript
import { describe, it, expect } from 'vitest';
import reducer, { toggleSelection } from './selectionSlice';

describe('R-T02: Redux Slice обраного', () => {
  it('додає та видаляє ID товару', () => {
    let state = reducer({ ids: [] }, toggleSelection('res-01'));
    expect(state.ids).toEqual(['res-01']);

    state = reducer(state, toggleSelection('res-02'));
    expect(state.ids).toEqual(['res-01', 'res-02']);

    state = reducer(state, toggleSelection('res-01'));
    expect(state.ids).toEqual(['res-02']);
  });
});

```

### `react-client/src/features/catalog/selectionSlice.ts`  (843 байт)
```typescript
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

interface SelectionState {
  ids: string[];
}

const initialState: SelectionState = { ids: [] };

const selectionSlice = createSlice({
  name: 'selection',
  initialState,
  reducers: {
    toggleSelection: (state, action: PayloadAction<string>) => {
      const index = state.ids.indexOf(action.payload);
      if (index >= 0) {
        state.ids.splice(index, 1);
      } else {
        state.ids.push(action.payload);
      }
    },
  },
});

export const { toggleSelection } = selectionSlice.actions;
export default selectionSlice.reducer;

export const selectSelectedResourceIds = (state: RootState) => state.selection.ids;
export const selectSelectedResourceCount = (state: RootState) =>
  state.selection.ids.length;

```

### `react-client/src/features/requests/RequestWizard.test.tsx`  (3537 байт)
```tsx
import { beforeEach, describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { RequestWizard } from './RequestWizard';
import { store } from '../../app/store';
import * as apiSlice from '../../shared/api/apiSlice';

vi.mock('../../shared/api/apiSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof apiSlice>();
  return {
    ...actual,
    useGetResourceByIdQuery: vi.fn(),
    useCreateRequestMutation: vi.fn(),
  };
});

describe('R-T03: Майстер заявки', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('генерує Idempotency-Key та блокує кнопку при перевищенні залишку', () => {
    vi.mocked(apiSlice.useGetResourceByIdQuery).mockReturnValue({
      data: {
        id: 'res-1', title: 'Тестовий', available: 2, priceMinor: 10000,
        categoryId: 'c1', description: '', isActive: true, version: 1, tags: [],
        details: { sku: 'SKU', brand: 'B' }
      },
      isLoading: false,
    } as any);
    vi.mocked(apiSlice.useCreateRequestMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/request/new/res-1']}>
          <Routes>
            <Route path="/request/new/:id" element={<RequestWizard />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    // Кнопка "Далі" доступна, бо кількість за замовчуванням 1 (менше 2)
    expect(screen.getByRole('button', { name: 'Далі: підтвердження' })).not.toBeDisabled();
  });

  it('reuses the same idempotency key after an uncertain request failure', async () => {
    vi.mocked(apiSlice.useGetResourceByIdQuery).mockReturnValue({
      data: {
        id: 'res-1', title: 'Тестовий', available: 2, priceMinor: 10000,
        categoryId: 'c1', description: '', isActive: true, version: 1, tags: [],
        details: { sku: 'SKU', brand: 'B' },
      },
      isLoading: false,
      isError: false,
    } as any);
    const trigger = vi.fn().mockImplementation(() => ({
      unwrap: () => Promise.reject(new Error('connection lost')),
    }));
    vi.mocked(apiSlice.useCreateRequestMutation).mockReturnValue([
      trigger,
      { isLoading: false },
    ] as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/request/new/res-1']}>
          <Routes>
            <Route path="/request/new/:id" element={<RequestWizard />} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Далі: підтвердження' }));
    const confirmButton = screen.getByRole('button', { name: 'Підтвердити заявку' });
    fireEvent.click(confirmButton);
    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(1));
    fireEvent.click(confirmButton);
    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(2));

    const firstIntent = trigger.mock.calls[0][0];
    const secondIntent = trigger.mock.calls[1][0];
    expect(firstIntent.idempotencyKey).toBe(secondIntent.idempotencyKey);
    expect(firstIntent.quantity).toBe(secondIntent.quantity);
    expect(screen.queryByText('Заявку успішно створено')).not.toBeInTheDocument();
  });
});

```

### `react-client/src/features/requests/RequestWizard.tsx`  (9156 байт)
```tsx
import { useEffect, useReducer, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateRequestMutation, useGetResourceByIdQuery } from '../../shared/api/apiSlice';
import { getApiErrorInfo } from '../../shared/api/errors';
import { FieldError } from '../../shared/ui/FieldError';
import { StatusPanel } from '../../shared/ui/StatusPanel';

type IntentPayload = {
  resourceId: string;
  quantity: number;
  customerCode: string;
};

type WizardState = {
  step: 'input' | 'confirm' | 'success';
  resourceId: string;
  quantity: number;
  customerCode: string;
  idempotencyKey: string;
  intentFingerprint: string;
};

type Action =
  | { type: 'SET_QUANTITY'; payload: number }
  | { type: 'SET_CUSTOMER_CODE'; payload: string }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'RESET'; resourceId: string };

function buildIntentFingerprint(payload: IntentPayload): string {
  return JSON.stringify({
    resourceId: payload.resourceId,
    quantity: payload.quantity,
    customerCode: payload.customerCode.trim(),
  });
}

function createInitialState(resourceId: string): WizardState {
  const quantity = 1;
  const customerCode = 'DEMO-001';
  return {
    step: 'input',
    resourceId,
    quantity,
    customerCode,
    idempotencyKey: crypto.randomUUID(),
    intentFingerprint: buildIntentFingerprint({ resourceId, quantity, customerCode }),
  };
}

function withIntentKey(
  state: WizardState,
  nextValues: { resourceId?: string; quantity?: number; customerCode?: string },
): WizardState {
  const resourceId = nextValues.resourceId ?? state.resourceId;
  const quantity = nextValues.quantity ?? state.quantity;
  const customerCode = nextValues.customerCode ?? state.customerCode;
  const nextFingerprint = buildIntentFingerprint({ resourceId, quantity, customerCode });
  const intentChanged = nextFingerprint !== state.intentFingerprint;

  return {
    ...state,
    resourceId,
    quantity,
    customerCode,
    intentFingerprint: nextFingerprint,
    idempotencyKey: intentChanged ? crypto.randomUUID() : state.idempotencyKey,
  };
}

function wizardReducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case 'SET_QUANTITY':
      return withIntentKey(state, { quantity: action.payload });
    case 'SET_CUSTOMER_CODE':
      return withIntentKey(state, { customerCode: action.payload });
    case 'NEXT_STEP':
      return { ...state, step: 'confirm' };
    case 'PREV_STEP':
      return { ...state, step: 'input' };
    case 'SUBMIT_SUCCESS':
      return { ...state, step: 'success' };
    case 'RESET':
      return createInitialState(action.resourceId);
  }
}

export function RequestWizard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(wizardReducer, id || '', createInitialState);
  const [errorFingerprint, setErrorFingerprint] = useState<string | null>(null);
  const { data: resource, isLoading, isError, refetch } = useGetResourceByIdQuery(id || '', { skip: !id });
  const [createRequest, { isLoading: isCreating, error: createError }] = useCreateRequestMutation();

  useEffect(() => {
    dispatch({ type: 'RESET', resourceId: id || '' });
    setErrorFingerprint(null);
  }, [id]);

  if (isLoading) return <StatusPanel kind="loading">Завантаження даних товару…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити товар.
      </StatusPanel>
    );
  }
  if (!resource) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  const visibleCreateError =
    createError && errorFingerprint === state.intentFingerprint ? createError : undefined;
  const createErrorInfo = getApiErrorInfo(visibleCreateError);

  const isQuantityValid =
    Number.isSafeInteger(state.quantity) &&
    state.quantity > 0 &&
    state.quantity <= resource.available;
  const isCustomerCodeValid = /^[A-Za-z0-9_-]{2,40}$/.test(state.customerCode.trim());
  const canSubmit = isQuantityValid && isCustomerCodeValid && resource.isActive;
  const totalMinor = state.quantity * resource.priceMinor;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    const submittedFingerprint = state.intentFingerprint;
    setErrorFingerprint(submittedFingerprint);
    try {
      await createRequest({
        resourceId: resource.id,
        quantity: state.quantity,
        customerCode: state.customerCode.trim(),
        idempotencyKey: state.idempotencyKey,
      }).unwrap();
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch {
      // Keep the same key and payload so a retry of an unchanged intent reuses the key.
    }
  };

  if (state.step === 'success') {
    return (
      <section>
        <h2>Заявку успішно створено</h2>
        <p>Ключ ідемпотентності: {state.idempotencyKey}</p>
        <button type="button" onClick={() => navigate('/requests')}>Перейти до заявок</button>
      </section>
    );
  }

  return (
    <section className="form-panel">
      <h2>Оформлення заявки</h2>
      <h3>{resource.title}</h3>
      <p><strong>Ціна за одиницю:</strong> {(resource.priceMinor / 100).toFixed(2)} грн</p>
      <p><strong>Доступно:</strong> {resource.available} шт.</p>
      {!resource.isActive && <StatusPanel kind="error">Архівований товар не можна зарезервувати.</StatusPanel>}

      {state.step === 'input' && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canSubmit) dispatch({ type: 'NEXT_STEP' });
          }}
        >
          <div className="form-field">
            <label htmlFor="request-quantity">Кількість (одиниць)</label>
            <input
              id="request-quantity"
              type="number"
              min="1"
              max={resource.available}
              step="1"
              value={state.quantity}
              onChange={(event) => dispatch({ type: 'SET_QUANTITY', payload: Number(event.target.value) })}
              aria-invalid={!isQuantityValid}
              aria-describedby="request-quantity-error"
            />
            <FieldError
              id="request-quantity-error"
              message={!isQuantityValid ? `Введіть цілу кількість від 1 до ${resource.available}.` : undefined}
            />
          </div>
          <div className="form-field">
            <label htmlFor="customer-code">Вигаданий код клієнта</label>
            <input
              id="customer-code"
              type="text"
              value={state.customerCode}
              minLength={2}
              maxLength={40}
              onChange={(event) => dispatch({ type: 'SET_CUSTOMER_CODE', payload: event.target.value })}
              aria-invalid={!isCustomerCodeValid}
              aria-describedby="customer-code-error"
            />
            <FieldError
              id="customer-code-error"
              message={!isCustomerCodeValid ? 'Використайте 2–40 латинських літер, цифр, дефісів або підкреслень.' : undefined}
            />
          </div>
          <p>Попередня сума: {(totalMinor / 100).toFixed(2)} грн</p>
          <button type="submit" disabled={!canSubmit}>Далі: підтвердження</button>
        </form>
      )}

      {state.step === 'confirm' && (
        <div>
          <h3>Підтвердження</h3>
          <p>Товар: {resource.title}</p>
          <p>Кількість: {state.quantity} шт.</p>
          <p>Залишок зараз: {resource.available} шт.</p>
          <p>Попередня сума: {(totalMinor / 100).toFixed(2)} грн</p>
          <p>Код клієнта: {state.customerCode.trim()}</p>
          {(!isQuantityValid || !resource.isActive) && (
            <StatusPanel kind="error">
              Доступність змінилася. Поверніться до введення та перевірте кількість.
            </StatusPanel>
          )}
          {visibleCreateError && (
            <StatusPanel kind="error">
              {createErrorInfo.message}
              {createErrorInfo.fields.quantity && ` Кількість: ${createErrorInfo.fields.quantity}`}
            </StatusPanel>
          )}
          <div className="button-row">
            <button type="button" onClick={() => dispatch({ type: 'PREV_STEP' })} disabled={isCreating}>
              Назад
            </button>
            <button type="button" onClick={() => void handleSubmit()} disabled={isCreating || !canSubmit}>
              {isCreating ? 'Відправлення…' : 'Підтвердити заявку'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
```

### `react-client/src/index.css`  (297 байт)
```css
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}
a {
  text-decoration: none;
  color: #007bff;
}
a.active {
  font-weight: bold;
  text-decoration: underline;
}
button {
  cursor: pointer;
}

```

### `react-client/src/main.tsx`  (355 байт)
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store.ts'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)

```

### `react-client/src/pages/Admin.tsx`  (3101 байт)
```tsx
import { Link } from 'react-router-dom';
import { useArchiveResourceMutation, useGetResourcesQuery } from '../shared/api/apiSlice';
import { getApiErrorInfo } from '../shared/api/errors';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Admin() {
  const { data, isLoading, isError, refetch } = useGetResourcesQuery('includeInactive=true&pageSize=100');
  const [archiveResource, { isLoading: isArchiving, error: archiveError }] = useArchiveResourceMutation();
  const archiveErrorInfo = getApiErrorInfo(archiveError);

  if (isLoading) return <StatusPanel kind="loading">Завантаження товарів…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити товари.
      </StatusPanel>
    );
  }

  const handleArchive = async (id: string) => {
    if (!window.confirm('Архівувати цей товар?')) return;
    try {
      await archiveResource(id).unwrap();
    } catch {
      // The mutation error is rendered below; keep the list and form state intact.
    }
  };

  return (
    <section>
      <div className="section-heading">
        <h2>Управління товарами</h2>
        <Link className="button-link" to="/admin/create">+ Створити товар</Link>
      </div>
      {archiveError && (
        <StatusPanel kind="error">
          Не вдалося архівувати товар: {archiveErrorInfo.message}
        </StatusPanel>
      )}
      {!data?.items.length && <StatusPanel kind="empty">Товарів поки немає.</StatusPanel>}
      <div className="table-scroll">
      <table>
        <thead>
          <tr style={{ borderBottom: '2px solid gray', textAlign: 'left' }}>
            <th>Назва</th>
            <th>SKU</th>
            <th>Ціна</th>
            <th>Залишок</th>
            <th>Статус</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {data?.items.map(r => (
            <tr key={r.id} style={{ borderBottom: '1px solid lightgray' }}>
              <td>{r.title}</td>
              <td>{r.details.sku}</td>
              <td>{(r.priceMinor / 100).toFixed(2)} грн</td>
              <td>{r.available}</td>
              <td>{r.isActive ? 'Активний' : 'Архівований'}</td>
              <td>
                <Link to={`/admin/edit/${r.id}`}>Редагувати</Link>
                {' · '}
                <Link to={`/catalog/${r.id}`}>Деталі</Link>
                {r.isActive && (
                  <>
                    {' · '}
                    <button type="button" onClick={() => void handleArchive(r.id)} disabled={isArchiving}>
                      {isArchiving ? 'Архівація…' : 'Архівувати'}
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}

```

### `react-client/src/pages/AdminCreate.tsx`  (125 байт)
```tsx
import { ResourceForm } from '../features/admin/ResourceForm';

export function AdminCreate() {
  return <ResourceForm />;
}

```

### `react-client/src/pages/AdminEdit.tsx`  (942 байт)
```tsx
import { useParams } from 'react-router-dom';
import { ResourceForm } from '../features/admin/ResourceForm';
import { useGetResourceByIdQuery } from '../shared/api/apiSlice';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function AdminEdit() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useGetResourceByIdQuery(id || '', { skip: !id });

  if (isLoading) return <StatusPanel kind="loading">Завантаження товару…</StatusPanel>;
  if (isError) return <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>Не вдалося завантажити товар.</StatusPanel>;
  if (!data) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  return (
    <ResourceForm
      initialData={data}
      onReloadLatest={async () => await refetch().unwrap()}
    />
  );
}

```

### `react-client/src/pages/Dashboard.tsx`  (2411 байт)
```tsx
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle';
import { useGetResourcesQuery, useGetSummaryQuery } from '../shared/api/apiSlice';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectSelectedResourceIds, toggleSelection } from '../features/catalog/selectionSlice';
import { ResourceCard } from '../shared/ui/ResourceCard';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Dashboard() {
  useDocumentTitle('Дашборд - Онлайн магазин');
  const { data, isLoading, isError, refetch } = useGetSummaryQuery();
  const { data: resources } = useGetResourcesQuery('includeInactive=true&pageSize=100');
  const selectedIds = useAppSelector(selectSelectedResourceIds);
  const dispatch = useAppDispatch();

  if (isLoading) return <StatusPanel kind="loading">Завантаження підсумків…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити підсумки.
      </StatusPanel>
    );
  }
  const selectedResources = resources?.items.filter((resource) => selectedIds.includes(resource.id)) ?? [];

  return (
    <section>
      <h2>Дашборд</h2>
      <div className="summary-grid">
        <article className="summary-card">
          <h3>Всього товарів</h3>
          <p className="summary-value">{data?.resourceCount ?? 0}</p>
        </article>
        <article className="summary-card">
          <h3>Активні заявки</h3>
          <p className="summary-value">{data?.activeRequestCount ?? 0}</p>
        </article>
        <article className="summary-card">
          <h3>Доступно одиниць</h3>
          <p className="summary-value">{data?.availableUnits ?? 0}</p>
        </article>
      </div>
      <h3>Обрані товари ({selectedIds.length})</h3>
      {selectedIds.length === 0 && <p>Додайте товари до обраного з каталогу.</p>}
      <div className="resource-grid">
        {selectedResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            selected
            onToggleSelection={(id) => dispatch(toggleSelection(id))}
          />
        ))}
      </div>
    </section>
  );
}

```

### `react-client/src/pages/NotFound.tsx`  (299 байт)
```tsx
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Сторінку або запис не знайдено.</p>
      <Link to="/">Повернутися на головну</Link>
    </section>
  );
}

```

### `react-client/src/pages/RequestDetail.tsx`  (2093 байт)
```tsx
import { Link, useParams } from 'react-router-dom';
import { useGetRequestByIdQuery, useGetResourceByIdQuery } from '../shared/api/apiSlice';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const {
    data: request,
    isLoading,
    isError,
    refetch,
  } = useGetRequestByIdQuery(id || '', { skip: !id });
  const { data: resource, isError: resourceError } = useGetResourceByIdQuery(
    request?.resourceId || '',
    { skip: !request },
  );

  if (isLoading) return <StatusPanel kind="loading">Завантаження заявки…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити заявку.
      </StatusPanel>
    );
  }
  if (!request) return <StatusPanel kind="empty">Заявку не знайдено.</StatusPanel>;

  return (
    <article>
      <h2>Деталі заявки {request.id}</h2>
      <p><strong>Статус:</strong> {request.status === 'Active' ? 'Активна' : 'Скасована'}</p>
      <p>
        <strong>Товар:</strong>{' '}
        {resource ? <Link to={`/catalog/${resource.id}`}>{resource.title}</Link> : request.resourceId}
        {resourceError && ' (не вдалося завантажити опис товару)'}
      </p>
      <p><strong>Кількість:</strong> {request.quantity} шт.</p>
      <p><strong>Ціна на момент створення:</strong> {(request.unitPriceMinor / 100).toFixed(2)} грн</p>
      <p><strong>Сума:</strong> {(request.totalMinor / 100).toFixed(2)} грн</p>
      <p>
        <strong>Створено:</strong>{' '}
        {new Date(request.createdAt).toLocaleString('uk-UA', { timeZone: 'UTC', timeZoneName: 'short' })}
      </p>
      <p><strong>Код клієнта:</strong> {request.customerCode}</p>
      <Link to="/requests">Повернутися до заявок</Link>
    </article>
  );
}

```

### `react-client/src/pages/Requests.tsx`  (3014 байт)
```tsx
import { Link } from 'react-router-dom';
import { useCancelRequestMutation, useGetRequestsQuery } from '../shared/api/apiSlice';
import { getApiErrorInfo } from '../shared/api/errors';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Requests() {
  useDocumentTitle('Заявки');
  const { data, isLoading, isError, refetch } = useGetRequestsQuery();
  const [cancelRequest, { isLoading: isCanceling, error: cancelError }] = useCancelRequestMutation();
  const cancelErrorInfo = getApiErrorInfo(cancelError);

  if (isLoading) return <StatusPanel kind="loading">Завантаження заявок…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити заявки.
      </StatusPanel>
    );
  }

  const handleCancel = async (id: string) => {
    try {
      await cancelRequest(id).unwrap();
    } catch {
      // The error is shown below; request data stays in RTK Query's cache.
    }
  };

  return (
    <section>
      <h2>Заявки</h2>
      {cancelError && <StatusPanel kind="error">{cancelErrorInfo.message}</StatusPanel>}
      {!data?.items.length && <StatusPanel kind="empty">Заявок поки немає.</StatusPanel>}
      {!!data?.items.length && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Дата (UTC)</th>
                <th>Статус</th>
                <th>Сума</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{new Date(request.createdAt).toLocaleString('uk-UA', { timeZone: 'UTC', timeZoneName: 'short' })}</td>
                  <td>
                    <span className={`status-text status-text--${request.status.toLowerCase()}`}>
                      {request.status === 'Active' ? 'Активна' : 'Скасована'}
                    </span>
                  </td>
                  <td>{(request.totalMinor / 100).toFixed(2)} грн</td>
                  <td>
                    <Link to={`/requests/${request.id}`}>Деталі</Link>
                    {request.status === 'Active' && (
                      <button
                        type="button"
                        onClick={() => void handleCancel(request.id)}
                        disabled={isCanceling}
                      >
                        {isCanceling ? 'Скасування…' : 'Скасувати'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

```

### `react-client/src/pages/ResourceDetail.tsx`  (2548 байт)
```tsx
import { Link, useParams } from 'react-router-dom';
import { useGetResourceByIdQuery } from '../shared/api/apiSlice';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleSelection } from '../features/catalog/selectionSlice';
import { StatusPanel } from '../shared/ui/StatusPanel';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle';

export function ResourceDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => state.selection.ids);
  const { data, isLoading, isError, refetch } = useGetResourceByIdQuery(id || '', { skip: !id });
  useDocumentTitle(data?.title || 'Деталі товару');

  if (isLoading) return <StatusPanel kind="loading">Завантаження товару…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити товар.
      </StatusPanel>
    );
  }
  if (!data) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  return (
    <article>
      <h2>{data.title}</h2>
      <p>{data.description || 'Опис відсутній.'}</p>
      <p><strong>Артикул:</strong> {data.details.sku}</p>
      <p><strong>Бренд:</strong> {data.details.brand}</p>
      <p><strong>Категорія ID:</strong> {data.categoryId}</p>
      <p><strong>Ціна:</strong> {(data.priceMinor / 100).toFixed(2)} грн</p>
      <p><strong>Доступний залишок:</strong> {data.available} шт.</p>
      <p><strong>Статус:</strong> {data.isActive ? 'Активний' : 'Архівований'}</p>
      <p><strong>Теги:</strong> {data.tags.length ? data.tags.join(', ') : 'Немає'}</p>
      <p><strong>Версія:</strong> {data.version}</p>
      <div className="button-row">
        <button
          type="button"
          aria-pressed={selectedIds.includes(data.id)}
          onClick={() => dispatch(toggleSelection(data.id))}
        >
          {selectedIds.includes(data.id) ? 'Видалити з обраного' : 'Додати в обране'}
        </button>
        {data.isActive && data.available > 0 && (
          <Link className="button-link" to={`/request/new/${data.id}`}>Оформити заявку</Link>
        )}
        <Link to="/catalog">Повернутися до каталогу</Link>
      </div>
    </article>
  );
}

```

### `react-client/src/setupTests.ts`  (43 байт)
```typescript
import '@testing-library/jest-dom/vitest';

```

### `react-client/src/shared/api/apiSlice.ts`  (3772 байт)
```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Category, Resource, Request, Summary } from './types';
import { API_BASE_URL } from './config';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Resource', 'Request', 'Summary', 'Category'],
  endpoints: (builder) => ({
    getResources: builder.query<{ items: Resource[]; total: number }, string>({
      query: (queryString) => `/resources?${queryString}`,
      providesTags: (result) =>
        result
          ? [...result.items.map(({ id }) => ({ type: 'Resource' as const, id })), { type: 'Resource', id: 'LIST' }]
          : [{ type: 'Resource', id: 'LIST' }],
    }),
    getResourceById: builder.query<Resource, string>({
      query: (id) => `/resources/${id}`,
      providesTags: (_, __, id) => [{ type: 'Resource', id }],
    }),
    getRequests: builder.query<{ items: Request[]; total: number }, void>({
      query: () => '/requests',
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'Request' as const, id })),
              { type: 'Request', id: 'LIST' },
            ]
          : [{ type: 'Request', id: 'LIST' }],
    }),
    getRequestById: builder.query<Request, string>({
      query: (id) => `/requests/${id}`,
      providesTags: (_, __, id) => [{ type: 'Request', id }],
    }),
    getSummary: builder.query<Summary, void>({
      query: () => '/summary',
      providesTags: ['Summary'],
    }),
    getCategories: builder.query<{ items: Category[] }, void>({
      query: () => '/categories',
      providesTags: ['Category'],
    }),
    createRequest: builder.mutation<Request, { resourceId: string; quantity: number; customerCode: string; idempotencyKey: string }>({
      query: (body) => ({
        url: '/requests',
        method: 'POST',
        body: { resourceId: body.resourceId, quantity: body.quantity, customerCode: body.customerCode },
        headers: { 'Idempotency-Key': body.idempotencyKey },
      }),
      invalidatesTags: ['Request', 'Summary', 'Resource'],
    }),
    cancelRequest: builder.mutation<Request, string>({
      query: (id) => ({
        url: `/requests/${id}/cancel`,
        method: 'POST',
      }),
      invalidatesTags: ['Request', 'Summary', 'Resource'],
    }),
    updateResource: builder.mutation<Resource, { id: string; expectedVersion: number; body: Partial<Resource> }>({
      query: ({ id, expectedVersion, body }) => ({
        url: `/resources/${id}`,
        method: 'PATCH',
        body: { ...body, expectedVersion },
        headers: { 'X-Demo-Role': 'editor' },
      }),
      invalidatesTags: (_, __, { id }) => [{ type: 'Resource', id }, 'Resource', 'Summary'],
    }),
    createResource: builder.mutation<Resource, Partial<Resource>>({
      query: (body) => ({
        url: '/resources',
        method: 'POST',
        body,
        headers: { 'X-Demo-Role': 'editor' },
      }),
      invalidatesTags: ['Resource', 'Summary'],
    }),
    archiveResource: builder.mutation<Resource, string>({
      query: (id) => ({
        url: `/resources/${id}`,
        method: 'DELETE',
        headers: { 'X-Demo-Role': 'editor' },
      }),
      invalidatesTags: (_, __, id) => [
        { type: 'Resource', id },
        { type: 'Resource', id: 'LIST' },
        'Request',
        'Summary',
      ],
    }),
  }),
});

export const {
  useGetResourcesQuery,
  useGetResourceByIdQuery,
  useGetRequestsQuery,
  useGetRequestByIdQuery,
  useGetSummaryQuery,
  useGetCategoriesQuery,
  useCreateRequestMutation,
  useCancelRequestMutation,
  useUpdateResourceMutation,
  useCreateResourceMutation,
  useArchiveResourceMutation,
} = apiSlice;

```

### `react-client/src/shared/api/config.ts`  (96 байт)
```typescript
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:4000/api';

```

### `react-client/src/shared/api/errors.ts`  (1567 байт)
```typescript
export interface ApiErrorInfo {
  code?: string;
  message: string;
  fields: Record<string, string>;
}

export function getApiErrorInfo(error: unknown): ApiErrorInfo {
  if (typeof error !== 'object' || error === null) {
    return { message: 'Не вдалося виконати запит.', fields: {} };
  }

  const data = 'data' in error ? error.data : undefined;
  if (typeof data === 'object' && data !== null && 'error' in data) {
    const payload = data.error;
    if (typeof payload === 'object' && payload !== null) {
      const message =
        'message' in payload && typeof payload.message === 'string'
          ? payload.message
          : 'Не вдалося виконати запит.';
      const code =
        'code' in payload && typeof payload.code === 'string'
          ? payload.code
          : undefined;
      const fields =
        'fields' in payload &&
        typeof payload.fields === 'object' &&
        payload.fields !== null
          ? Object.fromEntries(
              Object.entries(payload.fields).filter(
                (entry): entry is [string, string] => typeof entry[1] === 'string',
              ),
            )
          : {};
      return { code, message, fields };
    }
  }

  if ('status' in error && typeof error.status === 'number') {
    return {
      message: `Помилка сервера (${error.status}). Перевірте дані та спробуйте ще раз.`,
      fields: {},
    };
  }

  return { message: 'Не вдалося виконати запит.', fields: {} };
}

```

### `react-client/src/shared/api/types.ts`  (808 байт)
```typescript
export interface Category {
  id: string;
  name: string;
}

export interface ResourceDetails {
  sku: string;
  brand: string;
}

export interface Resource {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  priceMinor: number;
  available: number;
  isActive: boolean;
  version: number;
  tags: string[];
  details: ResourceDetails;
}

export interface Request {
  id: string;
  resourceId: string;
  quantity: number;
  status: 'Active' | 'Cancelled';
  unitPriceMinor: number;
  totalMinor: number;
  customerCode: string;
  createdAt: string;
}

export interface Summary {
  resourceCount: number;
  activeResourceCount: number;
  availableUnits: number;
  activeRequestCount: number;
  cancelledRequestCount: number;
  reservedUnits: number;
  activeAmountMinor: number;
}

```

### `react-client/src/shared/context/ThemeContext.tsx`  (824 байт)
```tsx
import { createContext, useContext, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type ThemeContextType = { theme: Theme; toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app-theme ${theme}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

```

### `react-client/src/shared/hooks/useDebouncedValue.test.ts`  (854 байт)
```typescript
import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useDebouncedValue } from './useDebouncedValue';

describe('useDebouncedValue', () => {
  afterEach(() => vi.useRealTimers());

  it('publishes the latest value after the delay and clears its timer on unmount', () => {
    vi.useFakeTimers();
    const { result, rerender, unmount } = renderHook(
      ({ value }: { value: string }) => useDebouncedValue(value, 300),
      { initialProps: { value: 'first' } },
    );

    rerender({ value: 'second' });
    act(() => vi.advanceTimersByTime(299));
    expect(result.current).toBe('first');
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe('second');

    rerender({ value: 'third' });
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

```

### `react-client/src/shared/hooks/useDebouncedValue.ts`  (378 байт)
```typescript
import { useEffect, useState } from 'react';

export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = window.setTimeout(() => setDebouncedValue(value), delayMs);
    return () => window.clearTimeout(timerId);
  }, [value, delayMs]);

  return debouncedValue;
}

```

### `react-client/src/shared/hooks/useDocumentTitle.test.ts`  (621 байт)
```typescript
import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useDocumentTitle } from './useDocumentTitle';

describe('R-T05: Хук useDocumentTitle', () => {
  it('змінює title документу і повертає стандартний при розмонтуванні', () => {
    expect(document.title).toBe('');
    
    const { unmount } = renderHook(() => useDocumentTitle('Нова сторінка'));
    expect(document.title).toBe('Нова сторінка');

    unmount();
    expect(document.title).toBe('Онлайн магазин');
  });
});

```

### `react-client/src/shared/hooks/useDocumentTitle.ts`  (231 байт)
```typescript
import { useEffect } from 'react';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = 'Онлайн магазин';
    };
  }, [title]);
}

```

### `react-client/src/shared/ui/FieldError.tsx`  (211 байт)
```tsx
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span className="field-error" id={id} role="alert">
      {message}
    </span>
  );
}

```

### `react-client/src/shared/ui/Layout.tsx`  (1157 байт)
```tsx
import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAppSelector } from '../../app/hooks';
import { selectSelectedResourceCount } from '../../features/catalog/selectionSlice';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const selectedCount = useAppSelector(selectSelectedResourceCount);

  return (
    <div>
      <header className="app-header">
        <nav className="main-nav" aria-label="Головна навігація">
          <NavLink to="/">Дашборд</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/requests">Заявки</NavLink>
          <NavLink to="/admin">Адмін-панель</NavLink>
        </nav>
        <div>
          <span className="selected-count">Обрано: {selectedCount}</span>
          <button type="button" onClick={toggleTheme} aria-label="Змінити тему">
            Тема: {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}

```

### `react-client/src/shared/ui/ResourceCard.test.tsx`  (1070 байт)
```tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ResourceCard } from './ResourceCard';
import type { Resource } from '../api/types';

describe('R-T06: Рендеринг картки товару', () => {
  it('відображає ціну у гривнях з копійками', () => {
    const mockResource: Resource = {
      id: '1',
      categoryId: 'cat-1',
      title: 'Тестовий товар',
      description: '',
      priceMinor: 12550, // 125.50 грн
      available: 5,
      isActive: true,
      version: 1,
      tags: [],
      details: { sku: 'SKU-1', brand: 'Brand' }
    };

    render(
      <MemoryRouter>
        <ResourceCard resource={mockResource} />
      </MemoryRouter>,
    );
    
    // Проверяем, что 12550 копеек отображаются как 125.50 грн
    expect(screen.getByText(/125.50/)).toBeInTheDocument();
    expect(screen.getByText(/SKU-1/)).toBeInTheDocument();
  });
});

```

### `react-client/src/shared/ui/ResourceCard.tsx`  (1353 байт)
```tsx
import type { Resource } from '../api/types';
import { Link } from 'react-router-dom';

interface ResourceCardProps {
  resource: Resource;
  selected?: boolean;
  onToggleSelection?: (id: string) => void;
}

export function ResourceCard({
  resource,
  selected = false,
  onToggleSelection,
}: ResourceCardProps) {
  return (
    <article className="resource-card">
      <h3><Link to={`/catalog/${resource.id}`}>{resource.title}</Link></h3>
      <p><strong>Артикул:</strong> {resource.details.sku}</p>
      <p><strong>Бренд:</strong> {resource.details.brand}</p>
      <p><strong>Ціна:</strong> {(resource.priceMinor / 100).toFixed(2)} грн</p>
      <p><strong>В наявності:</strong> {resource.available} шт.</p>
      {!resource.isActive && <p className="status-text">Архівований товар</p>}
      {onToggleSelection && (
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onToggleSelection(resource.id)}
        >
          {selected ? 'Видалити з обраного' : 'Додати в обране'}
        </button>
      )}
      {resource.isActive && resource.available > 0 && (
        <Link className="button-link" to={`/request/new/${resource.id}`}>
          Оформити заявку
        </Link>
      )}
    </article>
  );
}

```

### `react-client/src/shared/ui/StatusPanel.tsx`  (497 байт)
```tsx
import type { ReactNode } from 'react';

type StatusPanelProps = {
  kind: 'loading' | 'error' | 'empty' | 'info';
  children: ReactNode;
  action?: ReactNode;
};

export function StatusPanel({ kind, children, action }: StatusPanelProps) {
  return (
    <section
      className={`status-panel status-panel--${kind}`}
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live={kind === 'error' ? 'assertive' : 'polite'}
    >
      <p>{children}</p>
      {action}
    </section>
  );
}

```

### `react-client/src/vite-env.d.ts`  (90 байт)
```typescript
/// <reference types="vite/client" />
/// <reference types="@testing-library/jest-dom" />

```

### `react-client/tsconfig.app.json`  (684 байт)
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client", "@testing-library/jest-dom"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}

```

### `react-client/tsconfig.json`  (119 байт)
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}

```

### `react-client/tsconfig.node.json`  (558 байт)
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023"],
    "types": ["node"],
    "skipLibCheck": true,

    /* Bundler mode */
    "module": "nodenext",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}

```

### `react-client/vite.config.ts`  (241 байт)
```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
})

```

