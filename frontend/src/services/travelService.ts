import client from '../api/axiosClient';

export interface Travel {
  _id: string;
  title?: string;
  destination?: string;
  description?: string;
  imageUrl?: string;
  createdAt?: string;
}

export const travelService = {
  getAll: async (): Promise<Travel[]> => {
    const { data } = await client.get('/viajes');
    return Array.isArray(data) ? data : data.viajes ?? [];
  },

  create: async (formData: FormData): Promise<Travel> => {
    const { data } = await client.post('/viajes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return data;
  },
};