import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import './App.css';

const ClienteSchema = z.object({
  primer_nombre: z.string().min(1, 'El primer nombre es obligatorio'),
  segundo_nombre: z.string().optional(),
  primer_apellido: z.string().min(1, 'El primer apellido es obligatorio'),
  segundo_apellido: z.string().optional(),
  email: z.string().email('Correo no válido'),
  telefono: z.string().min(7, 'Debe tener al menos 7 dígitos'),
  direccion: z.string().min(1, 'La dirección es obligatoria'),
});

type ClienteType = z.infer<typeof ClienteSchema>;

function App() {
  const [clientes, setClientes] = useState<ClienteType[]>([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ClienteType>({
    resolver: zodResolver(ClienteSchema),
  });

  const guardarCliente = async (data: ClienteType) => {
    setClientes([...clientes, data]);
    reset();
    setMostrarFormulario(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Lista de Clientes</h1>

      {!mostrarFormulario && (
        <>
          {clientes.length === 0 ? (
            <p className="text-gray-600 mb-4">No hay clientes registrados.</p>
          ) : (
            <ul className="border border-gray-300 rounded-md mb-4">
              {clientes.map((c, i) => (
                <li key={i} className="border-b border-gray-200 p-2">
                  <strong>{c.primer_nombre} {c.primer_apellido}</strong> - {c.email}
                </li>
              ))}
            </ul>
          )}
          <button
            onClick={() => setMostrarFormulario(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Cliente
          </button>
        </>
      )}

      {mostrarFormulario && (
        <form onSubmit={handleSubmit(guardarCliente)} className="flex flex-col gap-3 mt-4">
          <input
            className="border p-2 rounded"
            {...register('primer_nombre')}
            placeholder="Primer nombre"
          />
          {errors.primer_nombre && <span className="text-red-500 text-sm">{errors.primer_nombre.message}</span>}

          <input
            className="border p-2 rounded"
            {...register('segundo_nombre')}
            placeholder="Segundo nombre"
          />

          <input
            className="border p-2 rounded"
            {...register('primer_apellido')}
            placeholder="Primer apellido"
          />
          {errors.primer_apellido && <span className="text-red-500 text-sm">{errors.primer_apellido.message}</span>}

          <input
            className="border p-2 rounded"
            {...register('segundo_apellido')}
            placeholder="Segundo apellido"
          />

          <input
            className="border p-2 rounded"
            {...register('email')}
            placeholder="Correo electrónico"
          />
          {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}

          <input
            className="border p-2 rounded"
            {...register('telefono')}
            placeholder="Teléfono"
          />
          {errors.telefono && <span className="text-red-500 text-sm">{errors.telefono.message}</span>}

          <input
            className="border p-2 rounded"
            {...register('direccion')}
            placeholder="Dirección"
          />
          {errors.direccion && <span className="text-red-500 text-sm">{errors.direccion.message}</span>}

          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={() => setMostrarFormulario(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 rounded text-white ${isSubmitting ? 'bg-blue-300' : 'bg-blue-500 hover:bg-blue-600'}`}
            >
              {isSubmitting ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default App;