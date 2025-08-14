import Link from "next/link";
export default function NavBarbook() {
  return (
    <div className='flex justify-center gap-4 bg-slate-400 py-5'>
        <Link className="hover:font-bold" href="/book1/ComicManga">COMICMANGA</Link>
        <Link className="hover:font-bold" href="/book1/Education">EDUCATION</Link>
        <Link className="hover:font-bold" href="/book1/Fiction">FICTION</Link>
        <Link className="hover:font-bold" href="/book1/nonFiction">NONFICTION</Link>
        <Link className="hover:font-bold" href="/book1/Self-Help">SELF-HELP</Link>
    </div>
  )
}