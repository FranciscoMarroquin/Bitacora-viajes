import axios from 'axios';

// 1. URL base dinámica (Apunta a OCI en producción o localhost en desarrollo) [cite: 715, 736]
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

const client = axios.create({ baseURL: API_BASE });

// 2. Interceptor de Peticiones: El pasaporte digital [cite: 716, 735]
client.interceptors.request.use(cfg => {
  // Extraemos el JWT sagrado de la memoria para viajar seguros
  const token = localStorage.getItem('token');
  if (token) {
    // Inyectamos el token en las cabeceras de cada petición a la Bitácora
    cfg.headers.Authorization = `Bearer ${token}`;
  }
  return cfg;
});

// 3. Interceptor de Respuestas: Radar de nubes y tormentas [cite: 716, 743]
client.interceptors.response.use(
  res => res,
  err => {
    // Si el token expiró o es inválido, cerrar sesión y redirigir a /login
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('usuario');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    const message = err.response?.data?.message || err.message || 'Error de conexión con el servidor';
    return Promise.reject(new Error(message));
  }
);

export default client;