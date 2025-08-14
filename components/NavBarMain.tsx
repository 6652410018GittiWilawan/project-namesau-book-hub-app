import Link from "next/link";
export default function NavBarMain() {
  return (
    <div className='flex justify-center gap-4 bg-slate-400 py-5'>
        <Link className="hover:font-bold" href="/">HOME</Link>
        <Link className="hover:font-bold" href="/about">ABOUT</Link>
        <Link className="hover:font-bold" href="/community">COMMUNITY</Link>
        <Link className="hover:font-bold" href="/review1">REVIEW</Link>
        <Link className="hover:font-bold" href="/book1/ComicManga">ComicManga</Link>
         <Link className="hover:font-bold" href="/members">MEMBERS</Link>
          <Link className="hover:font-bold" href="/admin1">ADMIN</Link>
    </div>
  )
}