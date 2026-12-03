import { configureStore } from '@reduxjs/toolkit';
import { demoRoleReducer } from '../features/auth/demoRoleSlice';
import selectionReducer from '../features/catalog/selectionSlice';
import { apiSlice } from '../shared/api/apiSlice';

export const store = configureStore({
  reducer: {
    selection: selectionReducer,
    demoRole: demoRoleReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
