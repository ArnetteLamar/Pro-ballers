import Link from "next/link";
import { useLocale } from "@/app/[locale]/I18nProvider";
import Image from "next/image";


export type Athlete = {
  slug: string;
  name: string;
  position: string;
  nationality: string;
  team?: string;
  available: boolean;
  gender: "men" | "women";
  photo?: string;

};

export default function AthleteCard({ athlete }: { athlete: Athlete }) {
  return (
    <div className="card h-100 shadow-soft hover-lift premium-card">
      {/* FOTO */}
      <div className="ratio ratio-4x3 athlete-media">
        <img
          src={athlete.photo || "/athletes/placeholder.jpg"}
          alt={athlete.name}
          className="athlete-img"
        />

        <div className="athlete-label">
          <div>
            <div className="name">{athlete.name}</div>
            <div className="meta">
              {athlete.position} • {athlete.nationality}
            </div>
          </div>

          <span
            className={`badge ${athlete.available ? "text-bg-success" : "text-bg-secondary"} badge-accent`}
          >
            {athlete.available ? "Available" : "—"}
          </span>
        </div>
      </div>

      <div className="card-body">
        {athlete.team ? (
          <div className="small text-muted">Team: {athlete.team}</div>
        ) : (
          <div className="small text-muted">Team: —</div>
        )}

        <div className="athlete-panel mt-3">
          <div className="small text-muted">
            This panel opens on hover. Later: height, age, stats, agent notes.
          </div>
        </div>
      </div>

      <div className="card-footer bg-white border-top-0">
        <Link
          className="btn btn-outline-dark btn-sm w-100"
          href={`/athletes/${athlete.slug}`}
        >
          View profile
        </Link>
      </div>
    </div>
  );
}
