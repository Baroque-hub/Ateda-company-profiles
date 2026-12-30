import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { company, services, products, waLink } from "../data/companyData";
import { Section } from "../components/ui";

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
const labels = { nama: "Nama", email: "Email", telepon: "Nomor Telepon/WhatsApp", layanan: "Pilihan Layanan / Produk", pesan: "Pesan" };
type Key = keyof typeof labels;

function validate(v: Record<Key, string>) {
  const e: Partial<Record<Key, string>> = {};
  if (v.nama.trim().length < 3) e.nama = "Isi nama minimal 3 karakter.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Isi email yang valid, misalnya nama@perusahaan.com.";
  if (!/^(\+?62|0)\d{8,13}$/.test(v.telepon.replace(/[\s-]/g, ""))) e.telepon = "Isi nomor yang diawali 0 atau +62.";
  if (!v.layanan) e.layanan = "Pilih salah satu layanan.";
  if (v.pesan.trim().length < 10) e.pesan = "Tulis pesan minimal 10 karakter.";
  return e;
}

export default function Contact() {
  const [params] = useSearchParams();
  const empty = { nama: "", email: "", telepon: "", layanan: "", pesan: "" };
  const [values, setValues] = useState({ ...empty, layanan: params.get("layanan") ?? "" });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    setStatus("");
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!endpoint) {
      const text = (Object.keys(labels) as Key[]).map(k => `${labels[k]}: ${values[k]}`).join("\n");
      window.open(waLink(text), "_blank", "noopener");
      setStatus("Berhasil disiapkan. Tekan kirim di WhatsApp untuk menyampaikan pesan Anda. Jika tidak terbuka, gunakan tombol WhatsApp di kanan bawah.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(values) });
      if (!res.ok) throw new Error();
      setValues(empty);
      setStatus("Pesan terkirim. Tim kami akan menghubungi Anda.");
    } catch {
      setStatus("Pesan gagal terkirim. Coba lagi atau hubungi kami lewat WhatsApp.");
    } finally { setSending(false); }
  }

  const field = (k: Key) => {
    const props = { id: k, className: "input", value: values[k], "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined,
      onChange: (e: { target: { value: string } }) => setValues({ ...values, [k]: e.target.value }) };
    return (
      <div key={k}>
        <label htmlFor={k} className="font-medium">{labels[k]}</label>
        {k === "layanan" ? (
          <select {...props}>
            <option value="">Pilih layanan atau produk</option>
            <optgroup label="Layanan">{services.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}</optgroup>
            <optgroup label="Produk">{products.map(p => <option key={p.name} value={`Produk: ${p.name}`}>{p.name}</option>)}</optgroup>
          </select>
        )
          : k === "pesan" ? <textarea {...props} rows={4} />
          : <input {...props} type={k === "email" ? "email" : k === "telepon" ? "tel" : "text"} />}
        {errors[k] && <p id={`${k}-error`} className="mt-1 text-merah">{errors[k]}</p>}
      </div>
    );
  };

  return (
    <Section title="Kontak">
      <div className="grid gap-10 md:grid-cols-2">
        <form onSubmit={submit} noValidate className="space-y-4">
          {(Object.keys(labels) as Key[]).map(field)}
          <button className="btn w-full sm:w-auto" disabled={sending}>{sending ? "Mengirim…" : "Kirim pesan"}</button>
          <p role="status" className="font-semibold text-hijau">{status}</p>
        </form>
        <div className="space-y-3">
          <iframe title="Peta lokasi kantor" loading="lazy" className="h-64 w-full rounded-xl border-0 sm:h-80" src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`} />
          <p><b>Alamat:</b> {company.address}</p><p><b>Jam operasional:</b> {company.hours}</p>
        </div>
      </div>
    </Section>
  );
}
