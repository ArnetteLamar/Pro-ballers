"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { media } from "@/lib/data";
import { useLocale } from "@/app/[locale]/I18nProvider";
import { useMemo, useState } from "react";

type Filter = "all" | "highlight" | "interview" | "training";

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}|${mm}|${yyyy}`;
}

export default function MediaPage() {
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return media;
    return media.filter((m) => m.type === filter);
  }, [filter]);

  const Pill = ({ id, label }: { id: Filter; label: string }) => (
    <button
      type="button"
      className={`pill ${filter === id ? "active" : ""}`}
      onClick={() => setFilter(id)}
    >
      {label}
    </button>
  );

  return (
    <>
      <Navbar />

      <section className="section section--soft">
        <div className="container">
          <h1 className="h3 fw-bold mb-1 title-accent">
            {locale === "es" ? "Galería" : "Video Gallery"}
          </h1>
          <div className="small-muted">
            {locale === "es"
              ? "Highlights, entrevistas y contenido."
              : "Highlights, interviews and content."}
          </div>

          <div className="d-flex flex-wrap gap-2 mt-3">
            <Pill id="all" label={locale === "es" ? "Todo" : "All"} />
            <Pill id="highlight" label="Highlights" />
            <Pill id="interview" label="Interviews" />
            <Pill
              id="training"
              label={locale === "es" ? "Entrenos" : "Training"}
            />
          </div>
        </div>
      </section>

      <main className="container section">
        <div className="row g-4">
          {filtered.map((m) => (
            <div className="col-sm-6 col-lg-3" key={m.slug}>
              <div className="card shadow-soft hover-lift h-100">
                <div className="ratio ratio-16x9 bg-dark position-relative">
                  <div
                    className="position-absolute top-0 start-0 m-2 badge"
                    style={{
                      background: "var(--accent-soft)",
                      border: "1px solid rgba(255,122,24,.35)",
                      color: "#111",
                    }}
                  >
                    {m.type.toUpperCase()}
                  </div>
                </div>

                <div className="card-body">
                  <div className="small-muted">
                    {formatDate(m.date)} • {m.platform}
                  </div>
                  <div className="fw-semibold mt-1">{m.title}</div>
                </div>

                <div className="card-footer bg-white border-top-0">
                  <button
                    className="btn btn-outline-dark btn-sm w-100"
                    type="button"
                  >
                    {locale === "es" ? "Ver (pronto)" : "Watch (soon)"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
