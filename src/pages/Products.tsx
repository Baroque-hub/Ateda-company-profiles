import { Link } from "react-router-dom";
import { products } from "../data/companyData";
import { Section, Card, Grid } from "../components/ui";

export default function Products() {
  return (
    <Section title="Katalog Produk">
      <Grid>
        {products.map(p => (
          <Card
            key={p.name}
            title={p.name}
            image={p.image}
            footer={
              <Link
                to={`/kontak?layanan=${encodeURIComponent(`Produk: ${p.name}`)}`}
                className="btn-alt flex min-h-[3.5rem] w-full items-center justify-center text-center text-sm"
              >
                Tanyakan {p.name}
              </Link>
            }
          >
            <p>{p.desc}</p>
            <ul className="list-disc pl-5">
              {p.variants.map(v => <li key={v}>{v}</li>)}
            </ul>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
