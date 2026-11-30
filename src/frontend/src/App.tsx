import { Layout } from "@/components/Layout";
import FlavorPage from "@/pages/FlavorPage";
import HomePage from "@/pages/HomePage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const flavorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sabores/$slug",
  component: FlavorPage,
});

const routeTree = rootRoute.addChildren([homeRoute, flavorRoute]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
