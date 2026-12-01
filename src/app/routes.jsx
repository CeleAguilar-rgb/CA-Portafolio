import RootLayout from "./RootLayout.jsx";
import Magazine from "../pages/Magazine.jsx";
import NotFound from "../pages/NotFound.jsx";

export const routes = [
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Magazine /> },
      {
        path: "proyectos/:slug",
        lazy: () =>
          import("../pages/ProjectPage/ProjectPage.jsx").then((m) => ({
            Component: m.default,
          })),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];
