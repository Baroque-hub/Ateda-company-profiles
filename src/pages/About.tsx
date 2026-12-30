import { company, vision, missions, values, team } from "../data/companyData";
import { Section, Card, Grid } from "../components/ui";

export default function About() {
  return (<>
    <Section title="Tentang Kami"><p className="max-w-2xl text-lg">{company.about}</p></Section>
    <Section title="Visi dan Misi" tint><p className="mb-4 max-w-2xl text-xl font-semibold">{vision}</p><ul className="list-disc pl-5">{missions.map(m => <li key={m}>{m}</li>)}</ul></Section>
    <Section title="Nilai Perusahaan"><ul className="flex flex-wrap gap-3">{values.map(v => <li key={v} className="rounded border-2 border-hijau px-4 py-2 font-semibold">{v}</li>)}</ul></Section>
    <Section title="Tim Inti" tint><Grid>{team.map(t => <Card key={t.role} title={t.role}><p>{t.text}</p></Card>)}</Grid></Section>
  </>);
}
