'use client';

import { useState } from 'react';
import { Plus, Search, Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

interface Client {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  status: 'active' | 'inactive' | 'lead';
  projectsCount: number;
}

const mockClients: Client[] = [
  { id: '1', name: 'Carlos Mendoza', phone: '0991234567', whatsapp: '0991234567', email: 'carlos.mendoza@email.com', city: 'Guayaquil', status: 'active', projectsCount: 3 },
  { id: '2', name: 'María Fernanda Ruiz', phone: '0987654321', whatsapp: '0987654321', email: 'maria.ruiz@email.com', city: 'Ambato', status: 'active', projectsCount: 1 },
  { id: '3', name: 'Roberto Almeida', phone: '0971122334', whatsapp: '0971122334', email: 'roberto.almeida@email.com', city: 'Quito', status: 'lead', projectsCount: 0 },
];

export default function ClientsPage() {
  const [clients] = useState(mockClients);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Clientes</h1>
          <p className="text-zinc-400 mt-1">Gestiona tu cartera de clientes</p>
        </div>
        <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-2xl font-medium hover:bg-white/90 transition-colors">
          <Plus className="w-4 h-4" /> Nuevo Cliente
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-4 top-4 text-zinc-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Buscar por nombre o ciudad..."
          className="w-full bg-zinc-900 border border-white/10 pl-11 py-3 rounded-2xl focus:outline-none focus:border-white/30"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client, index) => (
          <motion.div
            key={client.id}
            whileHover={{ y: -4 }}
            className="glass rounded-3xl p-6 border border-white/10 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-xl tracking-tight">{client.name}</h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-zinc-400">
                  <MapPin className="w-4 h-4" /> {client.city}
                </div>
              </div>
              <span className={`px-3 py-1 text-xs rounded-full ${client.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                {client.status === 'active' ? 'Activo' : 'Lead'}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3 text-zinc-300">
                <Phone className="w-4 h-4 text-zinc-500" /> {client.phone}
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <Mail className="w-4 h-4 text-zinc-500" /> {client.email}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm">
              <div>
                <span className="text-emerald-400 font-medium">{client.projectsCount}</span> proyectos
              </div>
              <button className="text-xs px-4 py-1.5 rounded-xl border border-white/20 hover:bg-white/5 transition-colors">
                Ver detalles
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
