import React, { useState } from 'react';
import { User, Mail, Lock, MapPin, Phone, Recycle, TreePine, Leaf } from 'lucide-react';
import axios from 'axios'; // Importar axios para las peticiones HTTP

const API_BASE_URL = 'http://localhost:8000/api';

interface RegisterScreenProps {
  onSwitchToLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: '',
    phone: '',
    locality: '',
    role: 'user' as 'user' | 'collector'
  });

  const [message, setMessage] = useState(''); // Estado para mensajes de éxito o error
  const [isLoading, setIsLoading] = useState(false); // Estado para controlar el botón de carga

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(''); // Limpiar mensajes anteriores
    setIsLoading(true); // Activar el estado de carga
    
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    try {
      // Mapear el rol a la ID de tu base de datos
      const rolId = formData.role === 'user' ? 2 : 3;
      // Nota: Aquí se asume que las localidades tienen una ID. Si tu API espera
      // un string para la localidad, deberás ajustar el payload.
      // Por ahora, el Rol_Id es 2 para Usuario y 3 para Colector, y Loc_Id es 1.
      const payload = {
        Usu_Nombre: formData.fullName,
        Usu_Correo: formData.email,
        Usu_Contraseña: formData.password,
        Usu_Direccion: formData.address,
        Usu_Telefono: formData.phone,
        Loc_Id: 1, // Asume una ID de localidad por ahora, debes ajustarlo si es dinámico
        Rol_Id: rolId,
      };

      const response = await axios.post(`${API_BASE_URL}/registrar`, payload);

      if (response.status === 201) {
        const { message, usuario } = response.data;
        setMessage(message);
        console.log('Usuario registrado:', usuario);
        
        // Opcional: Limpiar el formulario o redirigir al login
        // setFormData({ ... });
        // onSwitchToLogin();
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const errorMessage = error.response.data.message || 'Error desconocido al registrarse.';
        setMessage(`Error: ${errorMessage}`);
        console.error('Detalles del error:', error.response.data);
      } else {
        setMessage('Error de conexión. Asegúrate de que el servidor está funcionando.');
        console.error('Error de red o desconocido:', error);
      }
    } finally {
      setIsLoading(false); // Desactivar el estado de carga al terminar
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Lado izquierdo - Ilustración */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="mb-8 relative">
            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6">
              <TreePine size={60} className="text-white" />
            </div>
            <div className="absolute -top-4 -right-4">
              <Leaf size={24} className="text-emerald-200 animate-pulse" />
            </div>
            <div className="absolute -bottom-2 -left-6">
              <Recycle size={32} className="text-emerald-200 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-center mb-4">Únete a ReciConnect</h1>
          <p className="text-xl text-center text-emerald-100 max-w-md leading-relaxed">
            Forma parte de la comunidad que está transformando la gestión de residuos para un planeta más limpio
          </p>
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Recycle size={24} className="text-white" />
              </div>
              <p className="text-sm text-emerald-100">Recicla</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                <TreePine size={24} className="text-white" />
              </div>
              <p className="text-sm text-emerald-100">Conserva</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Leaf size={24} className="text-white" />
              </div>
              <p className="text-sm text-emerald-100">Protege</p>
            </div>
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
              Crear Cuenta
            </h2>
            <p className="mt-2 text-gray-600 text-center lg:text-left">
              Regístrate para empezar a gestionar tus recolecciones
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

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  placeholder="Juan Pérez"
                />
              </div>
            </div>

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
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    value={formData.password}
                    onChange={handleChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  Confirmar contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="locality" className="block text-sm font-medium text-gray-700 mb-1">
                Localidad
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="locality"
                  name="locality"
                  type="text"
                  required
                  value={formData.locality}
                  onChange={handleChange}
                  className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  placeholder="Tu localidad"
                />
              </div>
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                Dirección
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  placeholder="Calle 123, Ciudad"
                />
              </div>
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de cuenta
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value as 'user' | 'collector'})}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              >
                <option value="user">Usuario</option>
                <option value="collector">Empresa Recolectora</option>
              </select>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  placeholder="+52 555 123 4567"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                Acepto los{' '}
                <button type="button" className="text-emerald-600 hover:text-emerald-500 underline">
                  términos y condiciones
                </button>
              </label>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading} // Desactivar el botón si está cargando
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200"
              >
                {isLoading ? 'Cargando...' : 'Registrarse'}
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                ¿Ya tienes cuenta?{' '}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                >
                  Inicia sesión aquí
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;