import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import ErrorPage from "../pages/error-page/index.tsx";
import { FeedPage } from "../pages/feed/index.ts";
import { ROUTES } from "../shared/router/consts.ts";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path={ROUTES.HOME} element={<App />} errorElement={<ErrorPage />}>
      <Route index element={<FeedPage />} />
      <Route path={ROUTES.CLOTHES} />
      <Route path={ROUTES.FOOD} />
      <Route path={ROUTES.ELECTRONICS} />
    </Route>
  )
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
