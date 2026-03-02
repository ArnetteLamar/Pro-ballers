import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminPage() {
  return (
    <>
      <Navbar />
      <main className="container py-5">
        <h1 className="fw-bold">Admin</h1>
        <p className="text-muted">
          (Placeholder) Aqui vai o login e depois um painel para criares atletas, jogos e notícias.
        </p>
      </main>
      <Footer />
    </>
  );
}
