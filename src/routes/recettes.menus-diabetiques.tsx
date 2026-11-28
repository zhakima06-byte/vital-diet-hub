import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/recettes/menus-diabetiques")({ component: () => <Outlet /> });
