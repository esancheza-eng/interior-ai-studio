import { redirect } from 'next/navigation';

export default function Home() {
  // TODO: Reemplazar con lógica real de autenticación
  // Por ahora redirige al dashboard (simulado)
  redirect('/dashboard');
}
