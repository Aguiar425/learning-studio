import type { ReactNode } from "react";

function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-stone-900 text-stone-100">
      <header>Learning Studio</header>
      <div className="flex flex-col md:flex-row gap-4 p-4">
        <nav
          aria-label="Main"
          className="md:w-56 flex flex-col gap-2 *:hover:text-violet-400 *:focus-visible:outline-violet-400 *:focus-visible:outline-2"
        >
          <a href="#">Dashboard</a>
          <a href="#">Entries</a>
          <a href="#">Skills</a>
        </nav>
        <main className="flex-1">{children}</main>
      </div>
      <footer>This is a footer</footer>
    </div>
  );
}

export default AppShell;
