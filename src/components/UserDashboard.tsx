import React, { useState } from 'react';
import { Calendar, MapPin, History, Award, Recycle, LogOut, Menu, X, Clock, CheckCircle, Bell, Gift, FileText, Trash2 } from 'lucide-react';
import type { WasteType, OrganicSubtype } from '../types';

interface UserDashboardProps {
  user: { name: string; role: string } | null;
  onLogout: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const menuItems = [
    { id: 'overview', label: 'Resumen', icon: Award },
    { id: 'schedule', label: 'Programar recolección', icon: Calendar },
    { id: 'points', label: 'Consultar puntos', icon: Gift },
    { id: 'history', label: 'Ver historial', icon: History },
    { id: 'reports', label: 'Mis reportes', icon: FileText },
    { id: 'subscription', label: 'Mi suscripción', icon: Bell },
  ];

  const upcomingCollections = [
    { id: 1, date: '2025-01-15', type: 'Papel y cartón', status: 'programada' },
    { id: 2, date: '2025-01-18', type: 'Plásticos', status: 'programada' },
    { id: 3, date: '2025-01-22', type: 'Vidrio', status: 'programada' },
  ];

  const collectionHistory = [
    { id: 1, date: '2025-01-08', type: 'Papel y cartón', weight: '15 kg', points: 150, status: 'completada' },
    { id: 2, date: '2025-01-05', type: 'Plásticos', weight: '8 kg', points: 80, status: 'completada' },
    { id: 3, date: '2025-01-02', type: 'Metales', weight: '12 kg', points: 240, status: 'completada' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Puntos totales</p>
                    <p className="text-3xl font-bold text-emerald-600">1,250</p>
                  </div>
                  <div className="p-3 bg-emerald-100 rounded-full">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Recolecciones</p>
                    <p className="text-3xl font-bold text-emerald-600">24</p>
                  </div>
                  <div className="p-3 bg-emerald-100 rounded-full">
                    <Recycle className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Material reciclado</p>
                    <p className="text-3xl font-bold text-emerald-600">156 kg</p>
                  </div>
                  <div className="p-3 bg-emerald-100 rounded-full">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximas recolecciones</h3>
                <div className="space-y-3">
                  {upcomingCollections.map((collection) => (
                    <div key={collection.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">{collection.type}</p>
                          <p className="text-sm text-gray-500">{collection.date}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        Programada
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Historial reciente</h3>
                <div className="space-y-3">
                  {collectionHistory.slice(0, 3).map((collection) => (
                    <div key={collection.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <div>
                          <p className="font-medium text-gray-900">{collection.type}</p>
                          <p className="text-sm text-gray-500">{collection.date} • {collection.weight}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        +{collection.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'schedule':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Programar nueva recolección</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de residuo
                  </label>
                  <select 
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    onChange={(e) => {
                      const wasteType = e.target.value as WasteType;
                      // Handle waste type change
                    }}
                  >
                    <option value="">Seleccionar tipo</option>
                    <option value="organicos">Residuos Orgánicos</option>
                    <option value="inorganicos">Residuos Inorgánicos Reciclables</option>
                    <option value="peligrosos">Residuos Peligrosos</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subtipo (si aplica)
                  </label>
                  <select className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                    <option value="">Seleccionar subtipo</option>
                    <option value="fraccion_organica">Fracción Orgánica (FO)</option>
                    <option value="fraccion_vegetal">Fracción Vegetal (FV)</option>
                    <option value="residuos_poda">Residuos de Poda</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Frecuencia (Inorgánicos)
                  </label>
                  <select className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                    <option value="programada">Programada</option>
                    <option value="demanda">Por demanda</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha preferida
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Peso estimado (kg) - Solo inorgánicos
                </label>
                <input
                  type="number"
                  placeholder="Ej: 15"
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notas sobre separación
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe cómo has separado los residuos..."
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                ></textarea>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <h4 className="font-medium text-emerald-800 mb-2">Información importante:</h4>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Residuos orgánicos: Recolección según calendario de tu localidad</li>
                  <li>• Residuos inorgánicos: 1-2 veces por semana</li>
                  <li>• Residuos peligrosos: Una vez al mes máximo</li>
                  <li>• Recibirás notificaciones por WhatsApp</li>
                </ul>
              </div>
              
              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-3 px-4 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors"
              >
                Programar recolección
              </button>
            </form>
          </div>
        );

      case 'points':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Mis puntos ReciConnect</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
                <Award className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-emerald-600 mb-1">1,250</p>
                <p className="text-gray-600">Puntos disponibles</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
                <Recycle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-600 mb-1">450</p>
                <p className="text-gray-600">Puntos canjeados</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Canjear puntos</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h5 className="font-medium text-gray-900 mb-2">Descuento 10%</h5>
                  <p className="text-sm text-gray-600 mb-3">En productos ecológicos</p>
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-600 font-medium">500 puntos</span>
                    <button className="bg-emerald-600 text-white px-3 py-1 rounded text-sm hover:bg-emerald-700">
                      Canjear
                    </button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h5 className="font-medium text-gray-900 mb-2">Bolsa reutilizable</h5>
                  <p className="text-sm text-gray-600 mb-3">Bolsa ecológica premium</p>
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-600 font-medium">300 puntos</span>
                    <button className="bg-emerald-600 text-white px-3 py-1 rounded text-sm hover:bg-emerald-700">
                      Canjear
                    </button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h5 className="font-medium text-gray-900 mb-2">Donación</h5>
                  <p className="text-sm text-gray-600 mb-3">A organizaciones ambientales</p>
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-600 font-medium">200 puntos</span>
                    <button className="bg-emerald-600 text-white px-3 py-1 rounded text-sm hover:bg-emerald-700">
                      Canjear
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'history':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Historial de recolecciones</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tipo de material
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Peso
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Puntos
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {collectionHistory.map((collection) => (
                    <tr key={collection.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {collection.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {collection.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {collection.weight}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-emerald-600">
                        +{collection.points}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          {collection.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
        
      case 'reports':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Mis reportes</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha desde</label>
                  <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha hasta</label>
                  <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de residuo</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option value="">Todos</option>
                    <option value="organicos">Orgánicos</option>
                    <option value="inorganicos">Inorgánicos</option>
                    <option value="peligrosos">Peligrosos</option>
                  </select>
                </div>
              </div>
              
              <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 mb-6">
                Generar reporte
              </button>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Resumen del período</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">24</p>
                    <p className="text-sm text-gray-600">Total recolecciones</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">156 kg</p>
                    <p className="text-sm text-gray-600">Peso total</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">1,250</p>
                    <p className="text-sm text-gray-600">Puntos ganados</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">95%</p>
                    <p className="text-sm text-gray-600">Separación correcta</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'subscription':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Mi suscripción</h3>
            
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-emerald-800">Suscripción Gratuita</h4>
                  <p className="text-emerald-600">Servicio voluntario de recolección de residuos</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
                    Activa
                  </span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Configuración de notificaciones</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Notificaciones WhatsApp</label>
                    <p className="text-xs text-gray-500">Recibir recordatorios de recolección</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600">
                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Recordatorio día anterior</label>
                    <p className="text-xs text-gray-500">Notificación 24h antes</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600">
                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Número de turno en ruta</label>
                    <p className="text-xs text-gray-500">Recibir posición en la ruta de recolección</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600">
                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                  </button>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-2">Teléfono registrado</h5>
                <p className="text-gray-600">+52 555 123 4567</p>
                <button className="mt-2 text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                  Cambiar número
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
              <Recycle size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">ReciConnect</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-8 px-4">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Cerrar sesión</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-400 hover:text-gray-600"
              >
                <Menu size={24} />
              </button>
              <h1 className="text-xl font-semibold text-gray-900">
                Panel de Usuario
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">
                Bienvenido, {user?.name}
              </span>
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {renderContent()}
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default UserDashboard;