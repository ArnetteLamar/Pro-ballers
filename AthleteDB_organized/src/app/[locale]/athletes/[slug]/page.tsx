"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { athletes } from "@/lib/data";
import { useLocale } from "@/app/[locale]/I18nProvider";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function AthleteProfile({
  params,
}: {
  params: { slug: string };
}) {
  const locale = useLocale();
  const athlete = useMemo(
    () => athletes.find((a) => a.slug === params.slug),
    [params.slug],
  );

  const [tab, setTab] = useState<"bio" | "stats" | "career" | "media">("bio");

  if (!athlete) {
    return (
      <>
        <Navbar />
        <main className="container section">
          <h1 className="h4 fw-bold mb-3">
            {locale === "es" ? "Atleta no encontrado" : "Athlete not found"}
          </h1>
          <Link className="btn btn-outline-dark" href={`/${locale}/athletes`}>
            {locale === "es" ? "Volver" : "Back"}
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="section section--soft">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row gap-4 align-items-start">
            <div
              className="card shadow-soft"
              style={{ width: "100%", maxWidth: 420 }}
            >
              <div
                className="ratio ratio-4x3"
                style={{ background: "linear-gradient(135deg,#111,#444)" }}
              />
              <div className="card-body">
                <h1 className="h4 fw-bold mb-1">{athlete.name}</h1>
                <div className="small-muted">
                  {athlete.position} • {athlete.nationality}
                </div>
                <div className="mt-2">
                  <span
                    className={`badge ${athlete.available ? "text-bg-success" : "text-bg-secondary"}`}
                  >
                    {athlete.available
                      ? locale === "es"
                        ? "Disponible"
                        : "Available"
                      : locale === "es"
                        ? "No disponible"
                        : "Not available"}
                  </span>
                </div>

                <div className="mt-3 small-muted">
                  <div>
                    <strong>Team:</strong> {athlete.team || "-"}
                  </div>
                </div>

                <Link
                  className="btn btn-outline-dark btn-sm w-100 mt-3"
                  href={`/${locale}/athletes`}
                >
                  {locale === "es" ? "Volver a clientes" : "Back to clients"}
                </Link>
              </div>
            </div>

            <div className="flex-grow-1 w-100">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <button
                  className={`pill ${tab === "bio" ? "active" : ""}`}
                  onClick={() => setTab("bio")}
                >
                  Bio
                </button>
                <button
                  className={`pill ${tab === "stats" ? "active" : ""}`}
                  onClick={() => setTab("stats")}
                >
                  Stats
                </button>
                <button
                  className={`pill ${tab === "career" ? "active" : ""}`}
                  onClick={() => setTab("career")}
                >
                  Career
                </button>
                <button
                  className={`pill ${tab === "media" ? "active" : ""}`}
                  onClick={() => setTab("media")}
                >
                  Media
                </button>
              </div>

              <div className="card shadow-soft">
                <div className="card-body p-4">
                  {tab === "bio" && (
                    <>
                      <h2 className="h5 fw-bold">Bio</h2>
                      <p className="text-muted mb-0">
                        {locale === "es"
                          ? "Aquí pondremos una biografía del atleta (altura, edad, estilo de juego, puntos fuertes)."
                          : "Here we’ll place the athlete bio (height, age, play style, strengths)."}
                      </p>
                    </>
                  )}

                  {tab === "stats" && (
                    <>
                      <h2 className="h5 fw-bold">Stats</h2>
                      <p className="text-muted">
                        {locale === "es"
                          ? "En el futuro: estadísticas por partido y por temporada."
                          : "Later: game-by-game and season stats."}
                      </p>

                      <div className="row g-3">
                        {[
                          ["PTS", "—"],
                          ["REB", "—"],
                          ["AST", "—"],
                          ["FG%", "—"],
                        ].map(([k, v]) => (
                          <div className="col-6 col-lg-3" key={k}>
                            <div className="card">
                              <div className="card-body">
                                <div className="small-muted">{k}</div>
                                <div className="h5 fw-bold mb-0">{v}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {tab === "career" && (
                    <>
                      <h2 className="h5 fw-bold">Career</h2>
                      <p className="text-muted">
                        {locale === "es"
                          ? "Más adelante: historial de equipos y temporadas."
                          : "Later: teams and seasons history."}
                      </p>
                      <div className="small-muted">
                        • 2025/26 — {athlete.team || "—"}
                      </div>
                      <div className="small-muted">• 2024/25 — —</div>
                      <div className="small-muted">• 2023/24 — —</div>
                    </>
                  )}

                  {tab === "media" && (
                    <>
                      <h2 className="h5 fw-bold">Media</h2>
                      <p className="text-muted">
                        {locale === "es"
                          ? "Más adelante: vídeos, fotos y entrevistas."
                          : "Later: videos, photos and interviews."}
                      </p>
                      <div className="row g-3">
                        {[1, 2, 3].map((i) => (
                          <div className="col-md-4" key={i}>
                            <div className="card">
                              <div className="ratio ratio-16x9 bg-dark" />
                              <div className="card-body">
                                <div className="fw-semibold">Clip #{i}</div>
                                <div className="small-muted">Highlights</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
