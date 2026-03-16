'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  SearchIcon,
  HomeIcon,
  ShieldIcon,
  ChartIcon,
  PercentIcon,
  ArrowRightIcon,
  LocationIcon,
  BedIcon,
  AreaIcon,
  CheckCircleIcon,
  StarIcon,
  MenuIcon,
  XIcon,
} from '@/components/ui/Icons';
import { properties, stats, auctionTypes } from '@/data/mockData';
import { useState } from 'react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const featuredProperties = properties.slice(0, 6);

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
              <Link href="/propiedades" className="text-slate-600 hover:text-primary transition-colors">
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <Link href="/propiedades" className="block text-slate-600 hover:text-primary">
              Propiedades
            </Link>
            <Link href="/como-funciona" className="block text-slate-600 hover:text-primary">
              Como Funciona
            </Link>
            <Link href="/login" className="block">
              <Button variant="outline" className="w-full">Iniciar Sesion</Button>
            </Link>
            <Link href="/login" className="block">
              <Button className="w-full">Registrarse</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-800 to-slate-900 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920"
            alt="Real estate background"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Tu vivienda a precios de{' '}
              <span className="text-secondary">subasta</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Accede a cesiones de remate, propiedades REO y oportunidades inmobiliarias
              con descuentos de hasta el 50% sobre valor de mercado.
            </p>

            {/* Search Box */}
            <div className="bg-white rounded-2xl p-4 shadow-2xl">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar por ciudad, zona o tipo..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-slate-800"
                  />
                </div>
                <Link href="/propiedades">
                  <Button className="w-full md:w-auto whitespace-nowrap">
                    Buscar Propiedades
                  </Button>
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{stats.totalProperties}+</div>
                <div className="text-slate-300 text-sm">Propiedades</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{stats.averageDiscount}%</div>
                <div className="text-slate-300 text-sm">Descuento Medio</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{stats.successfulSales}+</div>
                <div className="text-slate-300 text-sm">Ventas Exitosas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{stats.registeredUsers.toLocaleString()}</div>
                <div className="text-slate-300 text-sm">Usuarios</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Tipos de <span className="gradient-text">Oportunidades</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Descubre las diferentes formas de acceder a propiedades por debajo del valor de mercado
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {auctionTypes.map((type, index) => (
              <div key={type.value} className="card p-8 text-center hover:shadow-xl transition-all group">
                <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6 ${
                  index === 0 ? 'bg-primary/10 text-primary' :
                  index === 1 ? 'bg-secondary/10 text-secondary' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {index === 0 && <PercentIcon className="w-8 h-8" />}
                  {index === 1 && <ChartIcon className="w-8 h-8" />}
                  {index === 2 && <HomeIcon className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{type.label}</h3>
                <p className="text-slate-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Propiedades <span className="gradient-text-gold">Destacadas</span>
              </h2>
              <p className="text-slate-600">Las mejores oportunidades seleccionadas para ti</p>
            </div>
            <Link href="/propiedades" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Ver todas <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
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

          <div className="mt-8 text-center md:hidden">
            <Link href="/propiedades">
              <Button>Ver todas las propiedades</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Como <span className="gradient-text">Funciona</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Proceso simple y transparente para acceder a las mejores oportunidades inmobiliarias
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Explora', desc: 'Busca entre cientos de propiedades con descuentos reales' },
              { step: 2, title: 'Analiza', desc: 'Revisa documentacion, tasaciones y estado legal' },
              { step: 3, title: 'Contacta', desc: 'Solicita mas informacion o programa una visita' },
              { step: 4, title: 'Adquiere', desc: 'Te acompanamos en todo el proceso de compra' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/como-funciona">
              <Button variant="outline">Mas informacion</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Seguridad y <span className="text-secondary">Transparencia</span> en cada operacion
              </h2>
              <p className="text-slate-300 mb-8">
                Trabajamos con los mejores profesionales del sector para garantizar
                operaciones seguras y libres de sorpresas.
              </p>
              <div className="space-y-4">
                {[
                  'Verificacion legal de todas las propiedades',
                  'Asesoramiento juridico especializado',
                  'Tasaciones oficiales actualizadas',
                  'Financiacion adaptada a cada caso',
                  'Acompanamiento durante todo el proceso',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <ShieldIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">Operaciones Seguras</h3>
                <p className="text-slate-300 text-sm">100% verificadas</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <StarIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">Clientes Satisfechos</h3>
                <p className="text-slate-300 text-sm">4.9/5 valoracion</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <ChartIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">Ahorro Garantizado</h3>
                <p className="text-slate-300 text-sm">Media 38% descuento</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <HomeIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">+{stats.successfulSales} Ventas</h3>
                <p className="text-slate-300 text-sm">Operaciones exitosas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Empieza a ahorrar en tu proxima propiedad
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Registrate gratis y accede a las mejores oportunidades inmobiliarias.
            Recibe alertas personalizadas cuando aparezcan propiedades que te interesen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg">
                Crear cuenta gratis
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/propiedades">
              <Button variant="outline" size="lg">Ver propiedades</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
                  <HomeIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">
                  <span className="text-white">SUBASTA</span>
                  <span className="text-secondary">HOME</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm">
                Plataforma lider en venta de cesiones de remate y oportunidades inmobiliarias en Espana.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Propiedades</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/propiedades" className="hover:text-white transition-colors">Cesiones de remate</Link></li>
                <li><Link href="/propiedades" className="hover:text-white transition-colors">Subastas judiciales</Link></li>
                <li><Link href="/propiedades" className="hover:text-white transition-colors">REO bancarios</Link></li>
                <li><Link href="/propiedades" className="hover:text-white transition-colors">Todas las propiedades</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Informacion</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/como-funciona" className="hover:text-white transition-colors">Como funciona</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Preguntas frecuentes</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contacto</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Aviso legal</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Politica de privacidad</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terminos de uso</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Cookies</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 SubastaHome. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
