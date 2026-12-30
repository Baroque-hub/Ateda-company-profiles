import { Link } from "react-router-dom";
import { services } from "../data/companyData";
import { Section, Card, Grid } from "../components/ui";

export default function Services() {
  return (
    <Section title="Katalog Layanan"><Grid>{services.map(s => (
      <Card
        key={s.name}
        title={s.name}
        footer={
          <Link
            to={`/kontak?layanan=${encodeURIComponent(s.name)}`}
            className="btn-alt flex min-h-[3.5rem] w-full items-center justify-center text-center text-sm"
          >
            Tanyakan {s.name}
          </Link>
        }
      >
        <p>{s.desc}</p><ul className="list-disc pl-5">{s.scope.map(x => <li key={x}>{x}</li>)}</ul>
      </Card>
    ))}</Grid></Section>
  );
}
