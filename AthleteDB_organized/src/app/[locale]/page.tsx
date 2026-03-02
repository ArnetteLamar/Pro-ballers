"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLocale, useT } from "./I18nProvider";
import { athletes } from "@/lib/data";

export default function Home() {
  const t = useT();
  const locale = useLocale();

  const previewAthletes = athletes.slice(0, 6);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="section section--soft">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <div className="d-inline-flex align-items-center gap-2 mb-3">
                <span className="badge text-bg-dark">Orange Ball Dreams</span>
                <span
                  className="badge"
                  style={{
                    background: "var(--accent-soft)",
                    border: "1px solid rgba(255,122,24,.35)",
                    color: "#111",
                  }}
                >
                  {t("home.tag")}
                </span>
              </div>

              <h1 className="display-6 fw-bold lh-1">{t("home.title")}</h1>
              <p className="text-muted fs-5 mt-3 col-lg-10">
                {t("home.subtitle")}
              </p>

              <div className="d-flex gap-2 mt-3">
                <Link className="btn btn-dark" href={`/${locale}/athletes`}>
                  {t("home.ctaClients")}
                </Link>
                <Link className="btn btn-accent" href={`/${locale}/news`}>
                  {t("home.ctaNews")}
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card shadow-soft " style={{ overflow: "hidden" }}>
                <div style={{ height: 4, background: "var(--accent)" }} />
                <div className="card-body p-4">
                  <div className="fw-bold mb-1">Orange Ball Dreams</div>
                  <div className="small-muted mb-3">
                    Database • Agency News • Media
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="d-flex justify-content-between">
                      <span className="small-muted">Clients</span>
                      <span className="fw-semibold">{athletes.length}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="small-muted">Languages</span>
                      <span className="fw-semibold">EN / ES</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="small-muted">Status</span>
                      <span className="fw-semibold">In progress</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR CLIENTS + AGENCY NEWS */}
      <section className="section">
        <div className="container">
          <div className="row g-4">
            {/* OUR CLIENTS */}
            <div className="col-lg-8">
              <div className="d-flex justify-content-between align-items-end mb-3">
                <div>
                  <h2 className="h4 fw-bold mb-1 title-accent">Our Clients</h2>
                  <div className="small-muted">Preview</div>
                </div>
                <Link
                  className="btn btn-outline-dark btn-sm"
                  href={`/${locale}/athletes`}
                >
                  View all
                </Link>
              </div>

              <div className="row g-3">
                {previewAthletes.map((a) => (
                  <div className="col-sm-6 col-lg-4" key={a.slug}>
                    <div className="card shadow-soft hover-lift h-100">
                      <div
                        className="ratio ratio-4x3"
                        style={{
                          background: "linear-gradient(135deg,#111,#444)",
                        }}
                      />
                      <div className="card-body">
                        <div className="fw-bold mb-1">{a.name}</div>
                        <div className="small-muted">
                          {a.position} • {a.nationality}
                        </div>
                      </div>
                      <div className="card-footer bg-white border-top-0">
                        <Link
                          className="btn btn-outline-dark btn-sm w-100"
                          href={`/${locale}/athletes`}
                        >
                          View profile
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AGENCY NEWS */}
            <div className="col-lg-4">
              <div className="d-flex justify-content-between align-items-end mb-3">
                <div>
                  <h2 className="h4 fw-bold mb-1 title-accent">Agency News</h2>
                  <div className="small-muted">Latest updates</div>
                </div>
                <Link
                  className="btn btn-outline-dark btn-sm"
                  href={`/${locale}/news`}
                >
                  More
                </Link>
              </div>

              <div className="card shadow-soft hover-lift">
                <div className="list-group list-group-flush">
                  {[
                    { d: "17|02|2026", t: "Orange Ball Dreams is live (beta)" },
                    { d: "10|02|2026", t: "New client added to the database" },
                    { d: "01|02|2026", t: "Interview section planned (soon)" },
                    {
                      d: "15|01|2026",
                      t: "Performance stats structure created",
                    },
                  ].map((n, idx) => (
                    <div className="list-group-item" key={idx}>
                      <div className="small-muted">{n.d}</div>
                      <div className="fw-semibold">{n.t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO GALLERY (placeholder) */}
      <section className="section section--soft">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-3">
            <div>
              <h2 className="h4 fw-bold mb-1 title-accent">Video Gallery</h2>
              <div className="small-muted">Highlights & interviews</div>
            </div>
            <a className="btn btn-outline-dark btn-sm" href="#">
              View channel
            </a>
          </div>

          <div className="row g-3">
            {[1, 2, 3, 4].map((i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className="card shadow-soft hover-lift h-100">
                  <div className="ratio ratio-16x9 bg-dark" />
                  <div className="card-body">
                    <div className="fw-semibold">Video #{i}</div>
                    <div className="small-muted">Highlights • Season</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
