import { NavLink, Outlet } from "react-router";

import { cn } from "../lib/cn.ts";

const links = [{ to: "/", label: "Home" }];

export const Layout = () => (
  <div className="flex min-h-dvh flex-col">
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-4">
        <NavLink to="/" className="text-lg font-semibold tracking-tight">
          Cafe Project
        </NavLink>
        <nav className="flex gap-2">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900",
                  isActive && "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100",
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <Outlet />
    </main>
  </div>
);
