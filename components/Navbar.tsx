/*
 * Julian Knight-Alvarez | December 3, 2026
 * This component provides the site's main navigation.
 * It takes no props.
 * It uses fixed paths for the movie list and login pages.
 * It renders the company name, a Movies link and the AuthButton (Log in or Log out).
 */
import Link from "next/link";
import AuthButton from "./AuthButton";

export default function Navbar() {  
  return (
    <header className="border-b border-zinc-800 bg-zinc-950 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link href="/" className="text-lg font-semibold">
          IMR Movies
        </Link>

        <div className="flex items-center gap-5 text-sm">
          <Link href="/" className="hover:underline">Movies</Link>
          <AuthButton />
        </div>
      </nav>
    </header>
  );
}
