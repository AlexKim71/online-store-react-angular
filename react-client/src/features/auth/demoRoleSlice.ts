import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type DemoRole = "viewer" | "editor";

export interface DemoRoleState {
  role: DemoRole;
}

const initialState: DemoRoleState = {
  role: "viewer",
};

export const demoRoleSlice = createSlice({
  name: "demoRole",
  initialState,
  reducers: {
    setDemoRole(state, action: PayloadAction<DemoRole>) {
      state.role = action.payload;
    },
    toggleDemoRole(state) {
      state.role = state.role === "viewer" ? "editor" : "viewer";
    },
  },
});

export const { setDemoRole, toggleDemoRole } = demoRoleSlice.actions;

export const selectDemoRole = (state: { demoRole: DemoRoleState }): DemoRole =>
  state.demoRole.role;

export const selectIsEditor = (state: { demoRole: DemoRoleState }): boolean =>
  state.demoRole.role === "editor";

export const demoRoleReducer = demoRoleSlice.reducer;
