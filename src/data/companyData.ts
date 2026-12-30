import siteContent from "./siteContent.json";

export const {
  company,
  vision,
  missions,
  values,
  usps,
  team,
  services,
  products,
  projects,
  clients,
  testimonials,
  showcaseSlides,
  news,
} = siteContent;

export const waLink = (msg = company.waMessage) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;
