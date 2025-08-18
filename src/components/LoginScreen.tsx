import React, { useState } from 'react';
import { Mail, Lock, Recycle, Leaf } from 'lucide-react';
import axios from 'axios'; // Importar axios para las peticiones HTTP

// La URL base de tu API. Asegúrate de que esta URL sea correcta.
// Por ejemplo, si estás usando Laravel Valet o XAMPP, podría ser 'http://reciconnect.test/api'
const API_BASE_URL = 'http://localhost:8000/api';

interface LoginScreenProps {
  //onLogin: (email: string, password: string) => void;
  onSwitchToRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // Estado para mensajes de éxito o error
  const [isLoading, setIsLoading] = useState(false); // Estado para controlar el botón de carga


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(''); // Limpiar mensajes anteriores
    setIsLoading(true); // Activar el estado de carga

    try {
      // Petición POST a la ruta de login de tu API en Laravel
      // El backend espera 'Usu_Correo' y 'Usu_Contraseña'
      const response = await axios.post(`${API_BASE_URL}/login`, {
        Usu_Correo: email,
        Usu_Contraseña: password,
      });

      // Si la petición es exitosa, la API retorna un código de estado 200
      if (response.status === 200) {
        const { token, usuario } = response.data;
        setMessage('¡Login exitoso! Redirigiendo...');
        console.log('Token de autenticación:', token);
        console.log('Datos del usuario:', usuario);

      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        // El servidor respondió con un error (ej. 401, 422)
        const errorMessage = error.response.data.message || 'Error desconocido al iniciar sesión.';
        setMessage(`Error: ${errorMessage}`);
        console.error('Detalles del error:', error.response.data);
      } else {
        // Error de red, el servidor no está corriendo, etc.
        setMessage('Error de conexión. Asegúrate de que el servidor está funcionando.');
        console.error('Error de red o desconocido:', error);
      }
    } finally {
      setIsLoading(false); // Desactivar el estado de carga al terminar
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Lado izquierdo - Imagen de fondo */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="mb-8">
            <Recycle size={80} className="text-white animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold text-center mb-4">ReciConnect</h1>
          <p className="text-xl text-center text-emerald-100">
            Gestión inteligente de residuos reciclables para un futuro sostenible
          </p>
          <div className="mt-12 flex space-x-8">
            <Leaf size={32} className="text-emerald-200 animate-bounce" style={{ animationDelay: '0s' }} />
            <Recycle size={32} className="text-emerald-200 animate-bounce" style={{ animationDelay: '0.2s' }} />
            <Leaf size={32} className="text-emerald-200 animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>

      {/* Lado derecho - Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full space-y-8">
          {/* Logo móvil */}
          <div className="text-center lg:hidden">
            <div className="mx-auto w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mb-4">
              <Recycle size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">ReciConnect</h2>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 text-center lg:text-left">
              Iniciar Sesión
            </h2>
            <p className="mt-2 text-gray-600 text-center lg:text-left">
              Accede a tu cuenta para gestionar tus recolecciones
            </p>
          </div>

          {/* Mensaje de estado */}
          {message && (
            <div className={`p-4 rounded-lg text-center font-semibold ${
              message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}>
              {message}
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Recordarme
                </label>
              </div>

              <div className="text-sm">
                <button type="button" className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading} // Desactivar el botón si está cargando
                className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white ${
                  isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500'
                } transition-colors duration-200`}
              >
                {isLoading ? 'Cargando...' : 'Iniciar sesión'}
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                ¿No tienes cuenta?{' '}
                <button
                  type="button"
                  onClick={onSwitchToRegister}
                  className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                >
                  Regístrate aquí
                </button>
              </p>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                Prueba con: admin@reciconnect.com (Admin), usuario@email.com (Usuario) o empresa@recolectora.com (Empresa)
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;