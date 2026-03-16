'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  HomeIcon,
  ChartIcon,
  BuildingIcon,
  UserIcon,
  DocumentIcon,
  SettingsIcon,
  EyeIcon,
  HeartIcon,
  TrendingUpIcon,
  CalendarIcon,
  LocationIcon,
  XIcon,
} from '@/components/ui/Icons';
import { properties, stats, transactions } from '@/data/mockData';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Panel General', icon: ChartIcon },
    { id: 'properties', label: 'Propiedades', icon: BuildingIcon },
    { id: 'leads', label: 'Consultas', icon: DocumentIcon },
    { id: 'analytics', label: 'Analiticas', icon: TrendingUpIcon },
  ];

  const dashboardStats = [
    { label: 'Total Propiedades', value: properties.length, icon: BuildingIcon, color: 'bg-primary/10 text-primary' },
    { label: 'Visitas Totales', value: properties.reduce((acc, p) => acc + p.views, 0).toLocaleString(), icon: EyeIcon, color: 'bg-green-100 text-green-600' },
    { label: 'Favoritos', value: properties.reduce((acc, p) => acc + p.favorites, 0), icon: HeartIcon, color: 'bg-red-100 text-red-500' },
    { label: 'Consultas', value: transactions.length, icon: DocumentIcon, color: 'bg-secondary/10 text-secondary' },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white z-40 hidden lg:block">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <HomeIcon className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold">
              SUBASTA<span className="text-secondary">HOME</span>
            </span>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white/10 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold">Administrador</div>
              <div className="text-xs text-slate-400">admin@subastahome.es</div>
            </div>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
            <SettingsIcon className="w-5 h-5" />
            <span>Configuracion</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="lg:hidden">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <HomeIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-primary">SUBASTAHOME</span>
              </Link>
            </div>
            <h1 className="text-xl font-bold text-slate-900 hidden lg:block">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
            <div className="flex items-center gap-4">
              <Link href="/propiedades">
                <Button variant="outline" size="sm">Ver sitio</Button>
              </Link>
              <Button size="sm">Nueva propiedad</Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-sm p-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                          <div className="text-sm text-slate-500">{stat.label}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Top Properties */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">Propiedades mas vistas</h2>
                  <div className="space-y-4">
                    {[...properties].sort((a, b) => b.views - a.views).slice(0, 5).map((property, index) => (
                      <div key={property.id} className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm font-bold text-slate-600">
                          {index + 1}
                        </div>
                        <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={property.image}
                            alt={property.title}
                            width={64}
                            height={48}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-900 truncate">{property.title}</div>
                          <div className="text-sm text-slate-500">{property.city}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-slate-900">{property.views}</div>
                          <div className="text-xs text-slate-500">visitas</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">Consultas recientes</h2>
                  <div className="space-y-4">
                    {transactions.map((transaction) => {
                      const property = properties.find((p) => p.id === transaction.propertyId);
                      if (!property) return null;

                      return (
                        <div key={transaction.id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
                          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={property.image}
                              alt={property.title}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-slate-900 truncate">{property.title}</div>
                            <div className="text-sm text-slate-500 capitalize">{transaction.type}</div>
                          </div>
                          <span className={`badge ${
                            transaction.status === 'completada' ? 'badge-success' :
                            transaction.status === 'confirmada' ? 'badge-info' :
                            transaction.status === 'pendiente' ? 'badge-warning' :
                            'badge-danger'
                          }`}>
                            {transaction.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Performance Summary */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Resumen de rendimiento</h2>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-gradient-to-br from-primary to-primary-700 rounded-2xl text-white">
                    <div className="text-3xl font-bold mb-1">{stats.averageDiscount}%</div>
                    <div className="text-sm text-white/80">Descuento medio</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-secondary to-secondary-600 rounded-2xl text-white">
                    <div className="text-3xl font-bold mb-1">{stats.successfulSales}</div>
                    <div className="text-sm text-white/80">Ventas totales</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl text-white">
                    <div className="text-3xl font-bold mb-1">{stats.registeredUsers.toLocaleString()}</div>
                    <div className="text-sm text-white/80">Usuarios registrados</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl text-white">
                    <div className="text-3xl font-bold mb-1">{stats.trustedPartners}</div>
                    <div className="text-sm text-white/80">Partners de confianza</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'properties' && (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Todas las propiedades</h2>
                <Button size="sm">Anadir propiedad</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="table-header">
                      <th className="text-left px-6 py-4">Propiedad</th>
                      <th className="text-left px-6 py-4">Tipo</th>
                      <th className="text-left px-6 py-4">Precio</th>
                      <th className="text-left px-6 py-4">Estado</th>
                      <th className="text-left px-6 py-4">Visitas</th>
                      <th className="text-left px-6 py-4">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map((property) => (
                      <tr key={property.id} className="table-row">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={property.image}
                                alt={property.title}
                                width={64}
                                height={48}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-medium text-slate-900 line-clamp-1">{property.title}</div>
                              <div className="text-sm text-slate-500 flex items-center gap-1">
                                <LocationIcon className="w-3 h-3" />
                                {property.city}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`badge ${
                            property.type === 'cesion' ? 'badge-info' :
                            property.type === 'remate' ? 'badge-warning' :
                            'badge-secondary'
                          }`}>
                            {property.type === 'cesion' ? 'Cesion' :
                             property.type === 'remate' ? 'Subasta' : 'REO'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-primary">{property.currentPrice.toLocaleString()}€</div>
                          <div className="text-sm text-red-500">-{property.discount}%</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`badge ${
                            property.status === 'disponible' ? 'badge-success' :
                            property.status === 'reservado' ? 'badge-warning' :
                            'badge-secondary'
                          }`}>
                            {property.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <EyeIcon className="w-4 h-4 text-slate-400" />
                            <span className="text-slate-600">{property.views}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                              <EyeIcon className="w-4 h-4 text-slate-500" />
                            </button>
                            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                              <SettingsIcon className="w-4 h-4 text-slate-500" />
                            </button>
                            <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                              <XIcon className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Consultas de clientes</h2>
              <div className="space-y-4">
                {transactions.map((transaction) => {
                  const property = properties.find((p) => p.id === transaction.propertyId);
                  if (!property) return null;

                  return (
                    <div key={transaction.id} className="border border-slate-200 rounded-xl p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={property.image}
                            alt={property.title}
                            width={80}
                            height={64}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-bold text-slate-900">{property.title}</h3>
                              <p className="text-sm text-slate-500">{property.city}, {property.province}</p>
                            </div>
                            <span className={`badge ${
                              transaction.status === 'completada' ? 'badge-success' :
                              transaction.status === 'confirmada' ? 'badge-info' :
                              transaction.status === 'pendiente' ? 'badge-warning' :
                              'badge-danger'
                            }`}>
                              {transaction.status}
                            </span>
                          </div>
                          <div className="mt-3 flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1 text-slate-600">
                              <CalendarIcon className="w-4 h-4" />
                              {new Date(transaction.date).toLocaleDateString('es-ES')}
                            </span>
                            <span className="px-2 py-1 bg-slate-100 rounded text-slate-600 capitalize">
                              {transaction.type}
                            </span>
                          </div>
                          {transaction.notes && (
                            <p className="mt-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{transaction.notes}</p>
                          )}
                          <div className="mt-4 flex gap-2">
                            <Button size="sm">Contactar</Button>
                            <Button size="sm" variant="outline">Ver detalles</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Visitas esta semana</h3>
                  <div className="text-3xl font-bold text-slate-900">2,847</div>
                  <div className="flex items-center gap-1 mt-2 text-green-500 text-sm">
                    <TrendingUpIcon className="w-4 h-4" />
                    +12.5% vs semana anterior
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Consultas este mes</h3>
                  <div className="text-3xl font-bold text-slate-900">156</div>
                  <div className="flex items-center gap-1 mt-2 text-green-500 text-sm">
                    <TrendingUpIcon className="w-4 h-4" />
                    +8.2% vs mes anterior
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Tasa de conversion</h3>
                  <div className="text-3xl font-bold text-slate-900">5.4%</div>
                  <div className="flex items-center gap-1 mt-2 text-green-500 text-sm">
                    <TrendingUpIcon className="w-4 h-4" />
                    +0.8% vs mes anterior
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Propiedades por tipo</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { type: 'Cesiones', count: properties.filter(p => p.type === 'cesion').length, color: 'bg-primary' },
                    { type: 'Subastas', count: properties.filter(p => p.type === 'remate').length, color: 'bg-secondary' },
                    { type: 'REO', count: properties.filter(p => p.type === 'reo').length, color: 'bg-slate-600' },
                  ].map((item) => (
                    <div key={item.type} className="text-center">
                      <div className={`w-24 h-24 mx-auto rounded-full ${item.color} flex items-center justify-center text-white text-2xl font-bold mb-4`}>
                        {item.count}
                      </div>
                      <div className="font-semibold text-slate-900">{item.type}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Propiedades por ubicacion</h2>
                <div className="space-y-4">
                  {['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Malaga'].map((city) => {
                    const count = properties.filter(p => p.province === city).length;
                    const percentage = (count / properties.length) * 100;
                    return (
                      <div key={city}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">{city}</span>
                          <span className="font-semibold text-slate-900">{count} propiedades</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-primary-600 rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
