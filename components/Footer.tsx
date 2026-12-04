/*
 * Julian Knight-Alvarez | December 3, 2026
 * This component displays the company's information.
 * It takes no props.
 * It uses a fixed company name and a demo contact address.
 * It renders the contact information at the bottom of each page.
 */
export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-5xl px-6 py-6 text-sm">
        <p className="font-semibold text-white">Internet Movies Rental Company</p>
        <p className="mt-1">Demo contact: info@imr.example</p>
      </div>
    </footer>
  );
}
