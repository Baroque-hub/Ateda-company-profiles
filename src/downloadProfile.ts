import { company, vision, missions, services } from "./data/companyData";

// PDF dibuat dari companyData sehingga selalu sinkron dengan website.
export async function downloadProfile() {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  let y = 20;
  const add = (text: string, size = 11, bold = false) => {
    doc.setFontSize(size).setFont("helvetica", bold ? "bold" : "normal");
    for (const line of doc.splitTextToSize(text, 170) as string[]) {
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(line, 20, y); y += size * 0.5;
    }
    y += 3;
  };
  add(company.name, 20, true); add(company.about);
  add("Visi", 14, true); add(vision);
  add("Misi", 14, true); missions.forEach(m => add(`- ${m}`));
  add("Layanan", 14, true); services.forEach(s => add(`${s.name}: ${s.desc}`));
  add("Kontak", 14, true); add(`${company.address}\n${company.phone}\n${company.email}`);
  doc.save("Company-Profile-Mitra-Atedaselaras.pdf");
}
