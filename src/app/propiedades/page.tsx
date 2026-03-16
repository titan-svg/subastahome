'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  HomeIcon,
  SearchIcon,
  FilterIcon,
  LocationIcon,
  BedIcon,
  AreaIcon,
  XIcon,
  MenuIcon,
} from '@/components/ui/Icons';
import { properties, provinces, propertyTypes, auctionTypes } from '@/data/mockData';

export default function PropiedadesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('');
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [sortBy, setSortBy] = useState('newest');

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.province.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || property.type === selectedType;
    const matchesPropertyType = !selectedPropertyType || property.propertyType === selectedPropertyType;
    const matchesProvince = !selectedProvince || property.province === selectedProvince;
    const matchesPrice = property.currentPrice >= priceRange[0] && property.currentPrice <= priceRange[1];

    return matchesSearch && matchesType && matchesPropertyType && matchesProvince && matchesPrice;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.currentPrice - b.currentPrice;
      case 'price-desc':
        return b.currentPrice - a.currentPrice;
      case 'discount':
        return b.discount - a.discount;
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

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

            <div className="hidden md:flex items-center gap-8">
              <Link href="/propiedades" className="text-primary font-semibold">
                Propiedades
              </Link>
              <Link href="/como-funciona" className="text-slate-600 hover:text-primary transition-colors">
                Como Funciona
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm">Iniciar Sesion</Button>
              </Link>
              <Link href="/login">
                <Button size="sm">Registrarse</Button>
              </Link>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <Link href="/propiedades" className="block text-primary font-semibold">
              Propiedades
            </Link>
            <Link href="/como-funciona" className="block text-slate-600">
              Como Funciona
            </Link>
            <Link href="/login" className="block">
              <Button variant="outline" className="w-full">Iniciar Sesion</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">Propiedades Disponibles</h1>
          <p className="text-slate-200">Encuentra tu proxima oportunidad inmobiliaria</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por ciudad, zona o titulo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors lg:w-auto"
            >
              <FilterIcon className="w-5 h-5" />
              Filtros
              {(selectedType || selectedPropertyType || selectedProvince) && (
                <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                  {[selectedType, selectedPropertyType, selectedProvince].filter(Boolean).length}
                </span>
              )}
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-xl focus:border-primary outline-none"
            >
              <option value="newest">Mas recientes</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="discount">Mayor descuento</option>
            </select>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-slate-200 grid md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tipo de oportunidad
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-primary outline-none"
                >
                  <option value="">Todos</option>
                  {auctionTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tipo de propiedad
                </label>
                <select
                  value={selectedPropertyType}
                  onChange={(e) => setSelectedPropertyType(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-primary outline-none"
                >
                  <option value="">Todos</option>
                  {propertyTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Provincia
                </label>
                <select
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-primary outline-none"
                >
                  <option value="">Todas</option>
                  {provinces.map((province) => (
                    <option key={province} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Precio maximo
                </label>
                <select
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-primary outline-none"
                >
                  <option value={100000}>Hasta 100.000€</option>
                  <option value={200000}>Hasta 200.000€</option>
                  <option value={300000}>Hasta 300.000€</option>
                  <option value={500000}>Hasta 500.000€</option>
                  <option value={1000000}>Sin limite</option>
                </select>
              </div>
              <div className="md:col-span-4 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedType('');
                    setSelectedPropertyType('');
                    setSelectedProvince('');
                    setPriceRange([0, 1000000]);
                  }}
                  className="text-sm text-primary hover:underline"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-slate-600">
            <span className="font-semibold text-slate-900">{sortedProperties.length}</span> propiedades encontradas
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProperties.map((property) => (
            <Link href={`/propiedad/${property.id}`} key={property.id}>
              <div className="property-card group">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`property-badge ${
                    property.type === 'cesion' ? 'bg-primary text-white' :
                    property.type === 'remate' ? 'bg-secondary text-white' :
                    'bg-slate-800 text-white'
                  }`}>
                    {property.type === 'cesion' ? 'Cesion' :
                     property.type === 'remate' ? 'Subasta' : 'REO'}
                  </div>
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                    -{property.discount}%
                  </div>
                  {property.status === 'reservado' && (
                    <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
                      <span className="bg-secondary text-white px-4 py-2 rounded-lg font-bold">RESERVADO</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                    <LocationIcon className="w-4 h-4" />
                    {property.city}, {property.province}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-3 line-clamp-2">{property.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    {property.bedrooms > 0 && (
                      <span className="flex items-center gap-1">
                        <BedIcon className="w-4 h-4" /> {property.bedrooms}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <AreaIcon className="w-4 h-4" /> {property.area}m2
                    </span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-sm text-slate-400 line-through">
                        {property.originalPrice.toLocaleString()}€
                      </div>
                      <div className="price-tag">
                        {property.currentPrice.toLocaleString()}€
                      </div>
                    </div>
                    <span className="text-primary font-semibold text-sm">Ver detalles</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {sortedProperties.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <SearchIcon className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No se encontraron propiedades</h3>
            <p className="text-slate-600 mb-6">Intenta ajustar los filtros de busqueda</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('');
                setSelectedPropertyType('');
                setSelectedProvince('');
                setPriceRange([0, 1000000]);
              }}
              className="text-primary font-semibold hover:underline"
            >
              Limpiar todos los filtros
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">
            &copy; 2026 SubastaHome. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
