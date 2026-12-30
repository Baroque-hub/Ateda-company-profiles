import { Link } from "react-router-dom";
import { company, services, products, news, usps, clients, testimonials } from "../data/companyData";
import { Section, Card, Grid } from "../components/ui";
import ShowcaseSlider from "../components/ShowcaseSlider";

export default function Home() {
  return (<>
    <section className="border-b-8 border-hijau bg-green-50 py-10 sm:py-16 md:py-24">
      <div className="wrap">
        <p className="mb-2 text-lg font-bold italic text-merah sm:mb-3 sm:text-2xl">{company.motto}</p>
        <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{company.headline}</h1>
        <p className="my-4 max-w-xl text-base text-slate-700 sm:my-6 sm:text-lg">{company.sub}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link to="/kontak" className="btn">Hubungi Kami</Link><Link to="/layanan" className="btn-alt">Lihat Layanan</Link><Link to="/produk" className="btn-alt">Lihat Produk</Link></div>
      </div>
    </section>
    <Section title="Sorotan Layanan & Produk">
      <ShowcaseSlider />
    </Section>
    <Section title="Layanan utama" tint><Grid>{services.map(s => <Card key={s.name} title={s.name}><p>{s.desc}</p></Card>)}</Grid></Section>
    <Section title="Produk unggulan">
      <Grid>{products.slice(0, 6).map(p => <Card key={p.name} title={p.name} image={p.image}><p>{p.desc}</p></Card>)}</Grid>
      <div className="mt-8 text-center">
        <Link to="/produk" className="btn">Lihat Semua Produk ({products.length})</Link>
      </div>
    </Section>
    <Section title="Berita & Kegiatan Terbaru" tint>
      <Grid>
        {news.map(item => (
          <Card key={item.title} title={item.title}>
            <p className="text-xs font-semibold uppercase tracking-wide text-hijau">{item.category} • {item.date}</p>
            <p>{item.summary}</p>
          </Card>
        ))}
      </Grid>
    </Section>
    <Section title="Mengapa memilih kami"><Grid>{usps.map(u => <Card key={u.title} title={u.title}><p>{u.text}</p></Card>)}</Grid></Section>
    <Section title="Klien dan mitra" tint>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">{clients.map(c => <li key={c} className="rounded-lg border border-dashed border-slate-400 bg-white p-6 text-center font-semibold text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-hijau hover:shadow-sm">{c}</li>)}</ul>
      <div className="mt-8 grid gap-6 md:grid-cols-2">{testimonials.map(t => (
        <figure key={t.by} className="border-l-4 border-merah pl-4"><blockquote className="text-lg">“{t.quote}”</blockquote><figcaption className="mt-2 text-slate-600">{t.by}</figcaption></figure>
      ))}</div>
    </Section>
  </>);
}
