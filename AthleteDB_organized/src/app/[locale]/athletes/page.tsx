"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AthleteCard from "@/components/AthleteCard";
import { athletes } from "@/lib/data";
import { useMemo, useState } from "react";
import { useLocale } from "@/app/[locale]/I18nProvider";

const EUROPE = new Set([
  "Portugal",
  "Spain",
  "France",
  "Italy",
  "Germany",
  "United Kingdom",
  "Netherlands",
  "Belgium",
]);

type Filter =
  | "all"
  | "pg"
  | "sg"
  | "sf"
  | "pf"
  | "c"
  | "european"
  | "non-european"
  | "available";

export default function AthletesPage() {
  const locale = useLocale();
  const isES = locale === "es";

  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();

    return athletes.filter((a) => {
      // search
      if (s && !a.name.toLowerCase().includes(s)) return false;

      // available
      if (filter === "available" && !a.available) return false;

      // european / non-european
      const isEuro = EUROPE.has(a.nationality);
      if (filter === "european" && !isEuro) return false;
      if (filter === "non-european" && isEuro) return false;

      // positions
      const pos = a.position || "";
      if (filter === "pg" && !pos.includes("PG")) return false;
      if (filter === "sg" && !pos.includes("SG")) return false;
      if (filter === "sf" && !pos.includes("SF")) return false;
      if (filter === "pf" && !pos.includes("PF")) return false;
      if (filter === "c" && !pos.includes("C")) return false;

      return true;
    });
  }, [filter, search]);

  const men = useMemo(
    () => filtered.filter((a) => a.gender === "men"),
    [filtered],
  );
  const women = useMemo(
    () => filtered.filter((a) => a.gender === "women"),
    [filtered],
  );

  const Pill = ({ id, label }: { id: Filter; label: string }) => (
    <button
      type="button"
      className={`pill ${filter === id ? "active" : ""}`}
      onClick={() => setFilter(id)}
    >
      {label}
    </button>
  );

  const placeholder = isES ? "Buscar atleta…" : "Search athlete…";

  return (
    <>
      <Navbar />

      {/* Header + filters */}
      <section className="section section--soft">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
            <div>
              <h1 className="h3 fw-bold mb-1 title-accent">
                {isES ? "Nuestros Clientes" : "Our Clients"}
              </h1>
              <div className="small-muted">
                {filtered.length} {isES ? "atletas" : "athletes"}
              </div>
            </div>

            <div className="col-md-5 col-lg-4">
              <input
                className="form-control"
                placeholder={placeholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 mt-3">
            <Pill id="all" label={isES ? "Todos" : "All clients"} />
            <Pill id="pg" label="1 Point Guards" />
            <Pill id="sg" label="2 Shooting Guards" />
            <Pill id="sf" label="3 Small Forwards" />
            <Pill id="pf" label="4 Power Forwards" />
            <Pill id="c" label="5 Centers" />
            <Pill id="european" label="European" />
            <Pill id="non-european" label="Non European" />
            <Pill id="available" label={isES ? "Disponible" : "Available"} />
          </div>
        </div>
      </section>

      {/* Results */}
      <main className="container section">
        {/* MEN */}
        <div className="d-flex justify-content-between align-items-end mb-3">
          <div>
            <h2 className="h4 fw-bold mb-1">{isES ? "Hombres" : "Men"}</h2>
            <div className="small-muted">
              {men.length} {isES ? "atletas" : "athletes"}
            </div>
          </div>
        </div>

        <div className="row g-4">
          {men.map((athlete) => (
            <div className="col-sm-6 col-lg-4" key={athlete.slug}>
              <AthleteCard athlete={athlete} />
            </div>
          ))}
        </div>

        {/* WOMEN */}
        <div className="mt-5 pt-4 border-top">
          <div className="d-flex justify-content-between align-items-end mb-3">
            <div>
              <h2 className="h4 fw-bold mb-1">{isES ? "Mujeres" : "Women"}</h2>
              <div className="small-muted">
                {women.length} {isES ? "atletas" : "athletes"}
              </div>
            </div>
          </div>

          <div className="row g-4">
            {women.map((athlete) => (
              <div className="col-sm-6 col-lg-4" key={athlete.slug}>
                <AthleteCard athlete={athlete} />
              </div>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center text-muted mt-5">
            {isES ? "No se encontraron atletas." : "No athletes found."}
          </div>
        ) : null}
      </main>

      <Footer />
    </>
  );
}
