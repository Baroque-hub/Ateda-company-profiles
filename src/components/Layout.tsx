import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { company, waLink } from "../data/companyData";
import { downloadProfile } from "../downloadProfile";

const links = [["/", "Home"], ["/tentang", "Tentang Kami"], ["/layanan", "Layanan"], ["/produk", "Produk"], ["/portofolio", "Portofolio"], ["/kontak", "Kontak"]];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen text-slate-900">
      <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur-sm">
        <div className="wrap flex flex-wrap items-center justify-between py-2">
          <Link to="/" className="transition-transform duration-300 hover:scale-[1.02]"><img src="logo.jpg" alt={company.name} className="h-16" /></Link>
          <button className="rounded-lg border px-3 py-2 transition-all duration-200 hover:border-hijau hover:bg-green-50 active:scale-95 md:hidden" aria-expanded={open} aria-label="Buka menu" onClick={() => setOpen(!open)}>☰</button>
          <nav className={`${open ? "flex" : "hidden"} w-full flex-col md:flex md:w-auto md:flex-row md:gap-6`}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `py-2 font-medium transition-colors duration-200 ${isActive ? "text-merah underline underline-offset-8" : "hover:text-hijau"}`}>{label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="bg-slate-900 pb-24 pt-12 text-slate-200">
        <div className="wrap grid gap-8 md:grid-cols-3">
          <div><p className="font-bold text-white">{company.name}</p><p className="mt-2">{company.about}</p></div>
          <div className="flex flex-col items-start gap-1">
            {links.map(([to, label]) => <Link key={to} to={to} className="transition-colors duration-200 hover:text-white hover:underline">{label}</Link>)}
            <button onClick={downloadProfile} className="underline transition-all duration-200 hover:text-white active:scale-95">Unduh Company Profile (PDF)</button>
          </div>
          <address className="space-y-1 not-italic">
            <p>{company.address}</p><p>{company.phone}</p>
            <p><a href={`mailto:${company.email}`} className="transition-colors duration-200 hover:text-white">{company.email}</a></p>
            <p className="flex gap-4">{company.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="underline transition-colors duration-200 hover:text-white">{s.label}</a>)}</p>
          </address>
        </div>
        <p className="wrap mt-8 text-sm">© {new Date().getFullYear()} {company.name}</p>
      </footer>
      <a href={waLink()} target="_blank" rel="noreferrer" className="fixed bottom-4 right-4 z-30 rounded-full bg-[#0b6b3a] px-5 py-3 font-bold text-white shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-green-900 hover:shadow-xl active:translate-y-0 active:scale-95">WhatsApp</a>
    </div>
  );
}
