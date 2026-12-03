import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  selectDemoRole,
  setDemoRole,
} from "../features/auth/demoRoleSlice";

export function AccessDeniedPage() {
  const dispatch = useDispatch();
  const role = useSelector(selectDemoRole);

  return (
    <section aria-labelledby="access-denied-title" className="access-denied">
      <h1 id="access-denied-title">Доступ ограничен</h1>
      <p>
        Поточна навчальна роль: <strong>{role}</strong>. Адміністративний розділ
        і редактор товарів доступні лише для ролі <strong>editor</strong>.
      </p>
      <p className="access-denied__note">
        Учебная демонстрация:         Перемикання ролі на клієнті та заголовок{" "}
        <code>X-Demo-Role: editor</code> не являются настоящей авторизацией.
        Сервер самостоятельно проверяет права и возвращает{" "}
        <code>403</code> (<code>DEMO_ROLE_REQUIRED</code>) під час спроби виконати мутацію
        без роли <code>editor</code>.
      </p>

      <div className="access-denied__actions">
        <button
          type="button"
          onClick={() => dispatch(setDemoRole("editor"))}
        >
          Увімкнути роль editor
        </button>
        <Link to="/catalog">Повернутися до каталогу</Link>
      </div>
    </section>
  );
}
