import React, { useState } from 'react';
import { Users, BarChart3, Settings, Search, Plus, Edit, Trash2, LogOut, Menu, X, Recycle, TrendingUp, Calendar, Award, Building2, Calculator, MapPin, Download, Filter } from 'lucide-react';

interface AdminDashboardProps {
  user: { name: string; role: string } | null;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [reportFilters, setReportFilters] = useState({
    type: 'general',
    dateFrom: '',
    dateTo: '',
    wasteType: '',
    locality: '',
    userId: '',
    collectorId: ''
  });
  const [generatedReport, setGeneratedReport] = useState<any>(null);

  const menuItems = [
    { id: 'overview', label: 'Resumen', icon: BarChart3 },
    { id: 'users', label: 'Gestionar usuarios', icon: Users },
    { id: 'collectors', label: 'Empresas recolectoras', icon: Building2 },
    { id: 'reports', label: 'Ver reportes', icon: BarChart3 },
    { id: 'points', label: 'Fórmula de puntos', icon: Calculator },
    { id: 'settings', label: 'Configuraciones', icon: Settings },
  ];

  const mockUsers = [
    { id: 1, name: 'Juan Pérez', email: 'juan@email.com', phone: '+52 555 1234', locality: 'Centro', collections: 15, points: 1250, status: 'Activo', subscribed: true },
    { id: 2, name: 'María García', email: 'maria@email.com', phone: '+52 555 5678', locality: 'Norte', collections: 22, points: 1850, status: 'Activo', subscribed: true },
    { id: 3, name: 'Carlos López', email: 'carlos@email.com', phone: '+52 555 9012', locality: 'Sur', collections: 8, points: 650, status: 'Inactivo', subscribed: false },
    { id: 4, name: 'Ana Rodríguez', email: 'ana@email.com', phone: '+52 555 3456', locality: 'Este', collections: 31, points: 2100, status: 'Activo', subscribed: true },
    { id: 5, name: 'Luis Martínez', email: 'luis@email.com', phone: '+52 555 7890', locality: 'Oeste', collections: 12, points: 980, status: 'Activo', subscribed: true },
  ];

  const mockCollectors = [
    { id: 1, name: 'EcoRecolecta SA', email: 'contacto@ecorecolecta.com', phone: '+52 555 0001', serviceAreas: ['Centro', 'Norte'], wasteTypes: ['organicos', 'inorganicos'] },
    { id: 2, name: 'Verde Limpio', email: 'info@verdelimpio.com', phone: '+52 555 0002', serviceAreas: ['Sur', 'Este'], wasteTypes: ['inorganicos', 'peligrosos'] },
    { id: 3, name: 'Recicladores Unidos', email: 'admin@recicladoresunidos.com', phone: '+52 555 0003', serviceAreas: ['Oeste'], wasteTypes: ['organicos', 'inorganicos', 'peligrosos'] },
  ];

  const mockReportData = {
    general: {
      totalCollections: 1245,
      totalWeight: 15800, // kg
      totalUsers: 1234,
      activeUsers: 987,
      totalPoints: 45670,
      averageSeparation: 94.2,
      byWasteType: {
        organicos: { collections: 623, weight: 0, percentage: 50 },
        inorganicos: { collections: 498, weight: 12640, percentage: 40 },
        peligrosos: { collections: 124, weight: 3160, percentage: 10 }
      },
      byLocality: {
        Centro: { collections: 312, users: 247, weight: 3950 },
        Norte: { collections: 298, users: 234, weight: 3790 },
        Sur: { collections: 267, users: 198, weight: 3380 },
        Este: { collections: 201, users: 156, weight: 2550 },
        Oeste: { collections: 167, users: 134, weight: 2130 }
      },
      monthlyTrend: [
        { month: 'Enero 2025', collections: 1245, weight: 15800 },
        { month: 'Diciembre 2024', collections: 1156, weight: 14650 },
        { month: 'Noviembre 2024', collections: 1089, weight: 13780 },
        { month: 'Octubre 2024', collections: 967, weight: 12240 }
      ]
    }
  };
  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateReport = () => {
    // Simular generación de reporte
    setGeneratedReport(mockReportData.general);
  };

  const handleFilterChange = (field: string, value: string) => {
    setReportFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const stats = [
    { label: 'Total usuarios', value: '1,234', change: '+12%', icon: Users, color: 'emerald' },
    { label: 'Usuarios suscritos', value: '987', change: '+8%', icon: Users, color: 'blue' },
    { label: 'Recolecciones hoy', value: '89', change: '+8%', icon: Recycle, color: 'blue' },
    { label: 'Empresas activas', value: '12', change: '+2%', icon: Building2, color: 'purple' },
    { label: 'Puntos otorgados', value: '45,670', change: '+20%', icon: Award, color: 'purple' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-emerald-600 font-medium">{stat.change} vs mes anterior</p>
                      </div>
                      <div className={`p-3 bg-${stat.color}-100 rounded-full`}>
                        <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recolecciones por tipo</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Residuos Orgánicos</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Inorgánicos Reciclables</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">60%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Residuos Peligrosos</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">15%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad reciente</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Nueva recolección programada</p>
                      <p className="text-xs text-gray-500">María García - Hace 5 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Usuario registrado</p>
                      <p className="text-xs text-gray-500">Carlos Mendoza - Hace 15 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Recolección completada</p>
                      <p className="text-xs text-gray-500">Juan Pérez - Hace 1 hora</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Puntos canjeados</p>
                      <p className="text-xs text-gray-500">Ana Rodríguez - Hace 2 horas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Gestión de usuarios</h3>
                <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                  <Plus size={20} />
                  <span>Agregar usuario</span>
                </button>
              </div>

              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Buscar por nombre o email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Usuario
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contacto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Localidad
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Recolecciones
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Puntos
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Suscripción
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Estado
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                {user.name.charAt(0)}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">ID: {user.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{user.email}</div>
                          <div className="text-sm text-gray-500">{user.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.locality}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.collections}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-emerald-600">
                          {user.points}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.subscribed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-800'
                            }`}>
                            {user.subscribed ? 'Suscrito' : 'No suscrito'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Activo'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-800'
                            }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-emerald-600 hover:text-emerald-900 p-1">
                              <Edit size={16} />
                            </button>
                            <button className="text-red-600 hover:text-red-900 p-1">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'collectors':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Empresas recolectoras</h3>
                <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                  <Plus size={20} />
                  <span>Agregar empresa</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Empresa
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contacto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Áreas de servicio
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tipos de residuo
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockCollectors.map((collector) => (
                      <tr key={collector.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                              <Building2 size={20} className="text-white" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{collector.name}</div>
                              <div className="text-sm text-gray-500">ID: {collector.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{collector.email}</div>
                          <div className="text-sm text-gray-500">{collector.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-wrap gap-1">
                            {collector.serviceAreas.map((area, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {area}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-wrap gap-1">
                            {collector.wasteTypes.map((type, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                {type}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-emerald-600 hover:text-emerald-900 p-1">
                              <Edit size={16} />
                            </button>
                            <button className="text-red-600 hover:text-red-900 p-1">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Generador de Reportes</h3>
                <div className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">Filtros avanzados</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de reporte</label>
                  <select
                    value={reportFilters.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="general">Reporte general</option>
                    <option value="user">Por usuario</option>
                    <option value="collector">Por empresa recolectora</option>
                    <option value="locality">Por localidad</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha desde</label>
                  <input
                    type="date"
                    value={reportFilters.dateFrom}
                    onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha hasta</label>
                  <input
                    type="date"
                    value={reportFilters.dateTo}
                    onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de residuo</label>
                  <select
                    value={reportFilters.wasteType}
                    onChange={(e) => handleFilterChange('wasteType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Todos</option>
                    <option value="organicos">Orgánicos</option>
                    <option value="inorganicos">Inorgánicos</option>
                    <option value="peligrosos">Peligrosos</option>
                  </select>
                </div>
              </div>

              {reportFilters.type === 'locality' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Localidad</label>
                    <select
                      value={reportFilters.locality}
                      onChange={(e) => handleFilterChange('locality', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="">Todas las localidades</option>
                      <option value="Centro">Centro</option>
                      <option value="Norte">Norte</option>
                      <option value="Sur">Sur</option>
                      <option value="Este">Este</option>
                      <option value="Oeste">Oeste</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-4 mb-6">
                <button
                  onClick={handleGenerateReport}
                  className="flex items-center space-x-2 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Generar reporte</span>
                </button>
                {generatedReport && (
                  <button className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Exportar PDF</span>
                  </button>
                )}
              </div>
            </div>

            {generatedReport && (
              <div className="space-y-6">
                {/* Métricas principales */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Recolecciones</p>
                        <p className="text-3xl font-bold text-emerald-600">{generatedReport.totalCollections.toLocaleString()}</p>
                      </div>
                      <Calendar className="w-8 h-8 text-emerald-600" />
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Peso Total</p>
                        <p className="text-3xl font-bold text-blue-600">{(generatedReport.totalWeight / 1000).toFixed(1)} ton</p>
                      </div>
                      <Recycle className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Usuarios Activos</p>
                        <p className="text-3xl font-bold text-purple-600">{generatedReport.activeUsers}</p>
                      </div>
                      <Users className="w-8 h-8 text-purple-600" />
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Separación Correcta</p>
                        <p className="text-3xl font-bold text-green-600">{generatedReport.averageSeparation}%</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                </div>

                {/* Análisis por tipo de residuo */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Distribución por Tipo de Residuo</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(generatedReport.byWasteType).map(([type, data]: [string, any]) => (
                      <div key={type} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-gray-900 capitalize">{type}</h5>
                          <span className="text-sm font-bold text-emerald-600">{data.percentage}%</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Recolecciones:</span>
                            <span className="font-medium">{data.collections}</span>
                          </div>
                          {data.weight > 0 && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Peso:</span>
                              <span className="font-medium">{(data.weight / 1000).toFixed(1)} ton</span>
                            </div>
                          )}
                        </div>
                        <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${type === 'organicos' ? 'bg-green-500' :
                                type === 'inorganicos' ? 'bg-blue-500' : 'bg-red-500'
                              }`}
                            style={{ width: `${data.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Análisis por localidad */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Recolecciones por Localidad</h4>
                    <div className="space-y-3">
                      {Object.entries(generatedReport.byLocality).map(([locality, data]: [string, any]) => (
                        <div key={locality} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium bg-emerald-500">
                              <MapPin size={16} />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{locality}</p>
                              <p className="text-sm text-gray-500">{data.users} usuarios</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-emerald-600">{data.collections}</p>
                            <p className="text-xs text-gray-500">{(data.weight / 1000).toFixed(1)} ton</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Tendencia Mensual</h4>
                    <div className="space-y-4">
                      {generatedReport.monthlyTrend.map((month: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <span className="text-sm font-medium text-gray-900">{month.month}</span>
                            <p className="text-xs text-gray-500">{(month.weight / 1000).toFixed(1)} toneladas</p>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-bold text-emerald-600">{month.collections}</span>
                            <p className="text-xs text-gray-500">recolecciones</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'points':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Configuración de fórmula de puntos</h3>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-blue-800 mb-2">Información importante</h4>
              <p className="text-sm text-blue-700">
                Los puntos se otorgan únicamente por recolecciones que cumplan con la separación adecuada de residuos.
                Los residuos orgánicos no generan puntos por peso, solo por participación.
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puntos por kg - Residuos Inorgánicos Reciclables
                  </label>
                  <input
                    type="number"
                    defaultValue="10"
                    min="1"
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Puntos otorgados por cada kilogramo de material inorgánico reciclable</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puntos por kg - Residuos Peligrosos
                  </label>
                  <input
                    type="number"
                    defaultValue="50"
                    min="1"
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Puntos otorgados por cada kilogramo de residuos peligrosos</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puntos por participación - Residuos Orgánicos
                  </label>
                  <input
                    type="number"
                    defaultValue="25"
                    min="1"
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Puntos fijos por cada recolección de orgánicos con separación correcta</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bonus por separación correcta
                  </label>
                  <input
                    type="number"
                    defaultValue="20"
                    min="0"
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Puntos adicionales cuando la separación es ejemplar</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Vista previa del cálculo</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>5 kg de inorgánicos reciclables:</span>
                    <span className="font-medium">50 puntos</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1 recolección de orgánicos:</span>
                    <span className="font-medium">25 puntos</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bonus separación correcta:</span>
                    <span className="font-medium">20 puntos</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-bold text-emerald-600">
                    <span>Total:</span>
                    <span>95 puntos</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors"
                >
                  Guardar fórmula
                </button>
                <button
                  type="button"
                  className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                >
                  Restablecer valores por defecto
                </button>
              </div>
            </form>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Configuraciones generales</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Notificaciones WhatsApp</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Notificaciones automáticas</label>
                        <p className="text-xs text-gray-500">Enviar notificaciones cuando se registra una recolección</p>
                      </div>
                      <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                        <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Recordatorio día anterior</label>
                        <p className="text-xs text-gray-500">Enviar recordatorios 24h antes de la recolección</p>
                      </div>
                      <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                        <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Número de turno en ruta</label>
                        <p className="text-xs text-gray-500">Incluir posición en la ruta de recolección</p>
                      </div>
                      <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                        <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Calendario de recolección orgánica</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Localidad Centro
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                        <option>Lunes y Jueves</option>
                        <option>Martes y Viernes</option>
                        <option>Miércoles y Sábado</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Localidad Norte
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                        <option>Martes y Viernes</option>
                        <option>Lunes y Jueves</option>
                        <option>Miércoles y Sábado</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Localidad Sur
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                        <option>Miércoles y Sábado</option>
                        <option>Lunes y Jueves</option>
                        <option>Martes y Viernes</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Límites de recolección</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Inorgánicos por semana (máximo)
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                        <option value="1">1 vez por semana</option>
                        <option value="2" selected>2 veces por semana</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Peligrosos por mes (máximo)
                      </label>
                      <input
                        type="number"
                        defaultValue="1"
                        min="1"
                        max="4"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors">
                    Guardar configuraciones
                  </button>
                </div>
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
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${activeSection === item.id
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
                Panel de Administración
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">
                {user?.name}
              </span>
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.name?.charAt(0) || 'A'}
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

export default AdminDashboard;