import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/recettes/collations")({ component: () => <Outlet /> });
