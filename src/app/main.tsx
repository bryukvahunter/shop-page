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
import { ROUTES } from "../shared/router/consts.ts";
import ClothesPage from "../pages/clothes/ui/clothes-page.tsx";
import { getData } from "../shared/api/index.ts";
import FeedPage from "../pages/feed/index.tsx";
import { Provider } from "react-redux";
import { store } from "./redux/store.ts";
import ElectronicsPage from "../pages/electronics/ui/electronics-page.tsx";
import FoodPage from "../pages/food/ui/food-page.tsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path={ROUTES.HOME} element={<App />} errorElement={<ErrorPage />}>
      <Route index element={<FeedPage />} loader={getData} />
      <Route path={ROUTES.CLOTHES} element={<ClothesPage />} />
      <Route path={ROUTES.FOOD} element={<FoodPage />} />
      <Route path={ROUTES.ELECTRONICS} element={<ElectronicsPage />} />
    </Route>
  )
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
