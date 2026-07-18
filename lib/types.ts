import { z } from 'zod';

export type UserRole = 'admin' | 'designer' | 'client';

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  companyId: string;
  photoURL?: string;
  createdAt: Date;
}

// Client Schema
export const ClientSchema = z.object({
  id: z.string(),
  name: z.string().min(2),
  phone: z.string(),
  whatsapp: z.string().optional(),
  email: z.string().email(),
  address: z.string().optional(),
  city: z.string(),
  notes: z.string().optional(),
  status: z.enum(['lead', 'active', 'inactive']),
  createdAt: z.date(),
  companyId: z.string(),
});

export type Client = z.infer<typeof ClientSchema>;

// Project Schema
export const ProjectSchema = z.object({
  id: z.string(),
  clientId: z.string(),
  name: z.string(),
  type: z.enum(['living', 'kitchen', 'bedroom', 'bathroom', 'office', 'full_house']),
  areaM2: z.number(),
  selectedStyle: z.string(),
  budget: z.number(),
  startDate: z.date(),
  endDate: z.date().optional(),
  status: z.enum(['planning', 'in_progress', 'review', 'completed', 'cancelled']),
  companyId: z.string(),
});

export type Project = z.infer<typeof ProjectSchema>;
