import type { ReactNode } from "react";
export const Section = ({ title, children, tint }: { title: string; children: ReactNode; tint?: boolean }) => (
  <section className={tint ? "bg-green-50 py-10 sm:py-14" : "py-10 sm:py-14"}>
    <div className="wrap"><h2 className="mb-6 text-2xl font-bold text-slate-900 sm:mb-8 sm:text-3xl">{title}</h2>{children}</div>
  </section>
);
export const Card = ({ title, image, imageAlt, footer, children }: { title: string; image?: string; imageAlt?: string; footer?: ReactNode; children?: ReactNode }) => {
  const imgSrc = image?.startsWith("/") ? image.slice(1) : image;
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border-t-4 border-hijau bg-white shadow-sm ring-1 ring-slate-200 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
      <div>
        {imgSrc && (
          <div className="h-44 w-full overflow-hidden border-b border-slate-100 bg-white p-3 sm:h-52">
            <img
              src={imgSrc}
              alt={imageAlt ?? title}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        )}
        <div className="p-4 sm:p-6">
          <h3 className="mb-2 text-lg font-bold">{title}</h3>
          <div className="space-y-3 text-sm text-slate-700 sm:text-base">{children}</div>
        </div>
      </div>
      {footer && <div className="px-4 pb-4 pt-0 sm:px-6 sm:pb-6">{footer}</div>}
    </article>
  );
};
export const Grid = ({ children }: { children: ReactNode }) => <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">{children}</div>;
