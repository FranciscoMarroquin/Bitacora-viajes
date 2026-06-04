import client from '../api/axiosClient';

export interface Travel {
  _id: string;
  destination?: string;
  destino?: string;
  titulo?: string;
  title?: string;
  description?: string;
  descripcion?: string;
  body?: string;
  ubicacion?: string;
  date?: string;
  fechaVisita?: string;
  createdAt?: string;
  image?: string;
  imageUrl?: string;
  author?: { name?: string; email?: string };
}

export const travelService = {
  getAll: async (): Promise<Travel[]> => {
    const { data } = await client.get('/viajes');
    return Array.isArray(data) ? data : data.viajes ?? [];
  },

  getById: async (id: string): Promise<Travel> => {
    const { data } = await client.get<Travel>(`/viajes/${id}`);
    return data;
  },

  create: async (formData: FormData): Promise<Travel> => {
    const { data } = await client.post<Travel>('/viajes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  update: async (id: string, formData: FormData): Promise<Travel> => {
    const { data } = await client.put<Travel>(`/viajes/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await client.delete(`/viajes/${id}`);
  },
};
