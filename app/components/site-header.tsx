import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:gap-4 sm:px-8"
      >
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#123984]"
        >
          SkillLink
        </Link>
        <div className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 sm:w-auto sm:justify-end sm:gap-x-5 sm:text-sm">
          <Link className="transition hover:text-[#123984]" href="/services">
            Browse services
          </Link>
          <Link className="transition hover:text-[#123984]" href="/dashboard">
            Dashboard
          </Link>
          <Link className="transition hover:text-[#123984]" href="/profile">
            Profile
          </Link>
        </div>
      </nav>
    </header>
  );
}
