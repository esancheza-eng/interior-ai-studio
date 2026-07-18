'use client';

import { motion } from 'framer-motion';
import { Users, FolderOpen, TrendingUp, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data - Reemplazar con datos reales de Firestore
export default function Dashboard() {
  const stats = [
    { title: 'Clientes Activos', value: '47', icon: Users, change: '+12%', color: 'text-emerald-500' },
    { title: 'Proyectos en Curso', value: '18', icon: FolderOpen, change: '+5', color: 'text-blue-500' },
    { title: 'Cotizaciones Pendientes', value: '9', icon: Clock, change: '-2', color: 'text-amber-500' },
    { title: 'Ingresos del Mes', value: '$24,850', icon: DollarSign, change: '+18%', color: 'text-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Dashboard</h1>
            <p className="text-zinc-400 mt-1">Bienvenido de nuevo, Elhy</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-full bg-zinc-900 border border-white/10 text-sm">
              Plan Pro • 47/50 proyectos
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-zinc-400">{stat.title}</p>
                    <p className="text-4xl font-semibold mt-2 tracking-tighter">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className={`text-xs mt-4 ${stat.color}`}>{stat.change} vs mes anterior</div>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-3xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-6">Actividad Reciente</h2>
            <div className="space-y-4">
              {[1,2,3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Proyecto "Casa Moderna Ambato" actualizado</p>
                    <p className="text-sm text-zinc-400">Hace 2 horas • por María Torres</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-6">Acciones Rápidas</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-white text-black font-medium py-3 rounded-2xl hover:bg-white/90 transition-colors">
                Nuevo Proyecto
              </button>
              <button className="w-full flex items-center justify-center gap-2 border border-white/20 py-3 rounded-2xl hover:bg-white/5 transition-colors">
                Abrir Interior AI
              </button>
              <button className="w-full flex items-center justify-center gap-2 border border-white/20 py-3 rounded-2xl hover:bg-white/5 transition-colors">
                Generar Cotización
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
