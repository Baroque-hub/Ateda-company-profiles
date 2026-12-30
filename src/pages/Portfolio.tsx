import { useState } from "react";
import { projects } from "../data/companyData";
import { Section, Card, Grid } from "../components/ui";

export default function Portfolio() {
  const [filter, setFilter] = useState("Semua");
  const categories = ["Semua", ...new Set(projects.map(p => p.category))];
  const shown = projects.filter(p => filter === "Semua" || p.category === filter);
  return (
    <Section title="Portofolio">
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">{categories.map(c => (
        <button key={c} aria-pressed={c === filter} onClick={() => setFilter(c)} className={`shrink-0 min-h-[42px] rounded-lg border border-hijau px-4 py-2 text-sm font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-95 sm:text-base ${c === filter ? "bg-hijau text-white shadow-sm" : "text-hijau hover:bg-green-50"}`}>{c}</button>
      ))}</div>
      <Grid>{shown.map(p => <Card key={p.title} title={p.title}><p className="font-semibold text-hijau">{p.category}</p><p>{p.result}</p></Card>)}</Grid>
    </Section>
  );
}
