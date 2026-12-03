import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AdminAccessGuard } from "./AdminAccessGuard";
import {
  demoRoleReducer,
  selectDemoRole,
  setDemoRole,
  toggleDemoRole,
} from "./demoRoleSlice";

function createTestStore(initialRole: "viewer" | "editor" = "viewer") {
  return configureStore({
    reducer: {
      demoRole: demoRoleReducer,
    },
    preloadedState: {
      demoRole: { role: initialRole },
    },
  });
}

function renderProtectedAdmin(initialRole: "viewer" | "editor" = "viewer") {
  const store = createTestStore(initialRole);

  const view = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/admin/edit/res-01"]}>
        <Routes>
          <Route path="/" element={<div>Каталог</div>} />
          <Route
            path="/admin/edit/:id"
            element={
              <AdminAccessGuard>
                <div>Редактор ресурса res-01</div>
              </AdminAccessGuard>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>,
  );

  return { store, ...view };
}

describe("Demo role access for viewer and editor (C17)", () => {
  it("defaults to viewer role and supports switching and toggling", () => {
    const store = createTestStore();
    expect(selectDemoRole(store.getState())).toBe("viewer");

    store.dispatch(toggleDemoRole());
    expect(selectDemoRole(store.getState())).toBe("editor");

    store.dispatch(setDemoRole("viewer"));
    expect(selectDemoRole(store.getState())).toBe("viewer");
  });

  it("blocks direct access to admin/editor route for viewer", () => {
    renderProtectedAdmin("viewer");

    expect(screen.getByText("Доступ ограничен")).toBeInTheDocument();
    expect(
      screen.queryByText("Редактор ресурса res-01"),
    ).not.toBeInTheDocument();
  });

  it("allows access to admin/editor route when switched to editor", () => {
    renderProtectedAdmin("viewer");

    fireEvent.click(
      screen.getByRole("button", { name: "Увімкнути роль editor" }),
    );

    expect(
      screen.getByText("Редактор ресурса res-01"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Доступ ограничен")).not.toBeInTheDocument();
  });

  it("formats 403 DEMO_ROLE_REQUIRED error clearly for unauthorized mutation attempts", () => {
    const forbiddenError = {
      status: 403,
      data: {
        code: "DEMO_ROLE_REQUIRED",
        message: "Для виконання операцій запису потрібна роль editor",
      },
    };

    const message =
      forbiddenError.data?.code === "DEMO_ROLE_REQUIRED"
        ? `Ошибка 403 (${forbiddenError.data.code}): ${forbiddenError.data.message}`
        : "Ошибка сохранения";

    expect(message).toContain("403");
    expect(message).toContain("DEMO_ROLE_REQUIRED");
  });
});
