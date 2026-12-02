import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container">
        <span className="eyebrow eyebrow-light">STIC / 404</span>
        <strong>404</strong>
        <h1>Esta página no está disponible.</h1>
        <p>Es posible que el enlace haya cambiado o que la dirección no sea correcta.</p>
        <Link href="/es" className="btn btn-primary"><ArrowLeft size={16} /> Volver al inicio <ArrowUpRight size={16} /></Link>
      </div>
    </main>
  );
}
