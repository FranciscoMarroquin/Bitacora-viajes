import { useQuery } from '@tanstack/react-query';
import { travelService } from '../services/travelService';

export default function Dashboard() {
  const { 
    data: viajes = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['viajes'],
    queryFn: travelService.getAll,
  });

  if (isLoading)
  {
    return <main>Cargando viajes...</main>
  }

  if (isError)
  {
    return(
        <main>
            <h1>Mis viajes</h1>
            <p>No se pudieron cargar tus viajes.</p>
            <button type="button" onClick= {() => refetch()}>
                Reintentar
            </button>
        </main>
    )
  };

   return (
    <main>
      <h1>Mis viajes</h1>

      {viajes.length === 0 ? (
        <p>Aun no tienes viajes registrados.</p>
      ) : (
        <ul>
          {viajes.map((viaje) => (
            <li key={viaje._id}>
              <strong>{viaje.title ?? viaje.destination ?? 'Viaje sin titulo'}</strong>
              {viaje.description && <p>{viaje.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}