'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  HomeIcon,
  HeartIcon,
  EyeIcon,
  DocumentIcon,
  SettingsIcon,
  UserIcon,
  LocationIcon,
  BedIcon,
  AreaIcon,
  CalendarIcon,
  XIcon,
} from '@/components/ui/Icons';
import { properties, users, transactions } from '@/data/mockData';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('guardadas');
  const user = users[0]; // Mock logged-in user

  const savedProperties = properties.filter((p) => user.savedProperties.includes(p.id));
  const viewedProperties = properties.filter((p) => user.viewedProperties.includes(p.id));
  const userTransactions = transactions.filter((t) => t.userId === user.id);

  const tabs = [
    { id: 'guardadas', label: 'Propiedades Guardadas', icon: HeartIcon, count: savedProperties.length },
    { id: 'vistas', label: 'Vistas Recientemente', icon: EyeIcon, count: viewedProperties.length },
    { id: 'consultas', label: 'Mis Consultas', icon: DocumentIcon, count: userTransactions.length },
    { id: 'perfil', label: 'Mi Perfil', icon: UserIcon },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
                <HomeIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-primary">SUBASTA</span>
                <span className="text-secondary">HOME</span>
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/propiedades" className="text-slate-600 hover:text-primary transition-colors hidden md:block">
                Propiedades
              </Link>
              <div className="flex items-center gap-3">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="hidden md:block">
                  <div className="text-sm font-semibold text-slate-900">{user.name}</div>
                  <div className="text-xs text-slate-500 capitalize">{user.type}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Mi Panel</h1>
          <p className="text-slate-600">Gestiona tus propiedades favoritas y consultas</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-4 sticky top-24">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{tab.label}</span>
                      </div>
                      {tab.count !== undefined && (
                        <span className={`text-sm px-2 py-0.5 rounded-full ${
                          activeTab === tab.id ? 'bg-white/20' : 'bg-slate-100'
                        }`}>
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <Link href="/" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                  <SettingsIcon className="w-5 h-5" />
                  <span>Configuracion</span>
                </Link>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  <XIcon className="w-5 h-5" />
                  <span>Cerrar sesion</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'guardadas' && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Propiedades Guardadas</h2>
                {savedProperties.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {savedProperties.map((property) => (
                      <Link href={`/propiedad/${property.id}`} key={property.id}>
                        <div className="property-card group">
                          <div className="relative h-48 overflow-hidden">
                            <Image
                              src={property.image}
                              alt={property.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                              -{property.discount}%
                            </div>
                          </div>
                          <div className="p-4">
                            <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                              <LocationIcon className="w-4 h-4" />
                              {property.city}, {property.province}
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{property.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                              {property.bedrooms > 0 && (
                                <span className="flex items-center gap-1">
                                  <BedIcon className="w-4 h-4" /> {property.bedrooms}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <AreaIcon className="w-4 h-4" /> {property.area}m2
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="text-xl font-bold text-primary">
                                {property.currentPrice.toLocaleString()}€
                              </div>
                              <button className="text-red-500">
                                <HeartIcon className="w-5 h-5 fill-current" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <HeartIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No tienes propiedades guardadas</h3>
                    <p className="text-slate-600 mb-6">Guarda propiedades que te interesen para revisarlas mas tarde</p>
                    <Link href="/propiedades">
                      <Button>Explorar propiedades</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'vistas' && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Vistas Recientemente</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {viewedProperties.map((property) => (
                    <Link href={`/propiedad/${property.id}`} key={property.id}>
                      <div className="property-card group">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={property.image}
                            alt={property.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                            -{property.discount}%
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                            <LocationIcon className="w-4 h-4" />
                            {property.city}, {property.province}
                          </div>
                          <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{property.title}</h3>
                          <div className="text-xl font-bold text-primary">
                            {property.currentPrice.toLocaleString()}€
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'consultas' && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Mis Consultas</h2>
                {userTransactions.length > 0 ? (
                  <div className="space-y-4">
                    {userTransactions.map((transaction) => {
                      const property = properties.find((p) => p.id === transaction.propertyId);
                      if (!property) return null;

                      return (
                        <div key={transaction.id} className="bg-white rounded-2xl shadow-sm p-6">
                          <div className="flex items-start gap-4">
                            <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                              <Image
                                src={property.image}
                                alt={property.title}
                                fill
                                className="object-cover"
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
                                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                                </span>
                              </div>
                              <div className="mt-4 flex items-center gap-4 text-sm text-slate-600">
                                <span className="flex items-center gap-1">
                                  <CalendarIcon className="w-4 h-4" />
                                  {new Date(transaction.date).toLocaleDateString('es-ES')}
                                </span>
                                <span className="capitalize">
                                  {transaction.type}
                                </span>
                              </div>
                              {transaction.notes && (
                                <p className="mt-2 text-sm text-slate-600">{transaction.notes}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <DocumentIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No tienes consultas</h3>
                    <p className="text-slate-600 mb-6">Cuando solicites informacion sobre una propiedad, aparecera aqui</p>
                    <Link href="/propiedades">
                      <Button>Ver propiedades</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'perfil' && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Mi Perfil</h2>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center gap-6 mb-8">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={96}
                      height={96}
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{user.name}</h3>
                      <p className="text-slate-500 capitalize">{user.type}</p>
                    </div>
                  </div>

                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Nombre completo
                        </label>
                        <input type="text" className="input-field" defaultValue={user.name} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Email
                        </label>
                        <input type="email" className="input-field" defaultValue={user.email} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Telefono
                        </label>
                        <input type="tel" className="input-field" defaultValue={user.phone} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Tipo de perfil
                        </label>
                        <select className="input-field" defaultValue={user.type}>
                          <option value="comprador">Comprador</option>
                          <option value="inversor">Inversor</option>
                          <option value="profesional">Profesional</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
                      <Button variant="outline">Cancelar</Button>
                      <Button>Guardar cambios</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
