'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-3xl p-8 border border-white/10">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center">
            <span className="text-black font-bold text-2xl">IA</span>
          </div>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">Bienvenido de nuevo</h1>
        <p className="text-zinc-400 mt-2">Inicia sesión en Interior AI Studio</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2 text-zinc-300">Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-zinc-900 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30"
            placeholder="tu@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-zinc-300">Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-zinc-900 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30"
            placeholder="••••••••"
            required
          />
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-black font-semibold py-3.5 rounded-2xl hover:bg-white/90 transition disabled:opacity-50"
        >
          {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
        </button>
      </form>

      <div className="mt-6 text-center text-sm">
        <Link href="/forgot-password" className="text-zinc-400 hover:text-white">
          ¿Olvidaste tu contraseña?
        </Link>
        <div className="mt-3 text-zinc-400">
          ¿No tienes cuenta?{' '}
          <Link href="/register" className="text-white font-medium hover:underline">
            Regístrate gratis
          </Link>
        </div>
      </div>
    </div>
  );
}
