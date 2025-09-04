import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "./pages/home-page";
import { AwardsPage } from "./pages/awards-page";
import { AwardCategoryPage } from "./pages/award-category-page";
import { NominatePage } from "./pages/nominate-page";
import { AdminPage } from "./pages/admin-page";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/awards",
    element: <AwardsPage />,
  },
  {
    path: "/awards/:category",
    element: <AwardCategoryPage />,
  },
  {
    path: "/nominate",
    element: <NominatePage />,
  },
  {
    path: "/admin",
    element: <AdminPage />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
