"use client";

import Link from "next/link";
import { useLocale } from "@/app/[locale]/I18nProvider";
import Image from "next/image";


export default function Navbar() {
  const locale = useLocale();


  return (
    <nav className="navbar navbar-expand-lg navbar-agency sticky-top">
      <div className="container py-2">
        {/* Brand */}
        <Link
          className="navbar-brand brand-wrap d-flex align-items-center"
          href={`/${locale}`}
        >
          <Image
            src="/img/logo.png"
            alt="Orange Ball Dreams"
            width={160}
            height={60}
            priority
            style={{ height: "250px", width: "auto" }}
          />
        </Link>

        <Link className="navbar-brand fw-bold" href={`/${locale}`}>
          <span style={{ color: "var(--accent)" }}> ORANGE BALL</span> DREAMS
        </Link>

        {/* Right icons (desktop) */}
        <div className="d-flex align-items-center gap-2 order-lg-3 ms-auto ms-lg-0">
          <a
            className="btn btn-outline-dark icon-btn"
            href="https://www.instagram.com/orange_ball_dreams/?hl=en"
            aria-label="Instagram"
          >
            <i className="bi bi-instagram" />
          </a>
          <a
            className="btn btn-outline-dark icon-btn"
            href="#"
            aria-label="YouTube"
          >
            <i className="bi bi-youtube" />
          </a>

          <div className="d-flex align-items-center gap-1 ms-2">
            <Link
              className={`lang-pill ${locale === "en" ? "active" : ""}`}
              href="/en"
            >
              EN
            </Link>
            <Link
              className={`lang-pill ${locale === "es" ? "active" : ""}`}
              href="/es"
            >
              ES
            </Link>
          </div>

          <button
            className="navbar-toggler ms-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
            aria-controls="nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>

        {/* Menu */}
        <div className="collapse navbar-collapse order-lg-2" id="nav">
          <ul className="navbar-nav ms-lg-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <Link className="nav-link" href={`/${locale}/athletes`}>
                Clients
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href={`/${locale}/news`}>
                Agency/News
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href={`/${locale}/media`}>
                Media
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href={`/${locale}/about`}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href={`/${locale}/contact`}>
                Contact
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="btn btn-dark btn-sm ms-lg-2"
                href={`/${locale}/admin`}
              >
                Admin
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
