'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import {
  HomeIcon,
  LocationIcon,
  BedIcon,
  BathIcon,
  AreaIcon,
  CalendarIcon,
  DocumentIcon,
  HeartIcon,
  PhoneIcon,
  EmailIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  EyeIcon,
  XIcon,
  MenuIcon,
} from '@/components/ui/Icons';
import { properties } from '@/data/mockData';

export default function PropiedadDetailPage() {
  const params = useParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const property = properties.find((p) => p.id === params.id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Propiedad no encontrada</h1>
          <Link href="/propiedades">
            <Button>Ver todas las propiedades</Button>
          </Link>
        </div>
      </div>
    );
  }

  const savings = property.originalPrice - property.currentPrice;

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

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <Link href="/propiedades" className="block text-slate-600">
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

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-slate-500 hover:text-primary">Inicio</Link>
            <span className="text-slate-300">/</span>
            <Link href="/propiedades" className="text-slate-500 hover:text-primary">Propiedades</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-medium truncate">{property.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="relative h-96">
                <Image
                  src={property.images[selectedImage]}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
                <div className={`absolute top-4 left-4 px-4 py-2 rounded-lg text-sm font-bold ${
                  property.type === 'cesion' ? 'bg-primary text-white' :
                  property.type === 'remate' ? 'bg-secondary text-white' :
                  'bg-slate-800 text-white'
                }`}>
                  {property.type === 'cesion' ? 'Cesion de Remate' :
                   property.type === 'remate' ? 'Subasta Judicial' : 'REO Bancario'}
                </div>
                <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
                  -{property.discount}% DESCUENTO
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-slate-600 hover:bg-white'
                  }`}
                >
                  <HeartIcon className="w-6 h-6" />
                </button>
              </div>
              {property.images.length > 1 && (
                <div className="p-4 flex gap-2 overflow-x-auto">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`Vista ${index + 1}`}
                        width={80}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Property Info */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-2 text-slate-500">
                    <LocationIcon className="w-5 h-5" />
                    {property.location}, {property.city}, {property.province}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 py-6 border-y border-slate-100">
                {property.bedrooms > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BedIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">{property.bedrooms}</div>
                      <div className="text-sm text-slate-500">Habitaciones</div>
                    </div>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BathIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">{property.bathrooms}</div>
                      <div className="text-sm text-slate-500">Banos</div>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <AreaIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-900">{property.area}</div>
                    <div className="text-sm text-slate-500">m2</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <EyeIcon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-900">{property.views}</div>
                    <div className="text-sm text-slate-500">Visitas</div>
                  </div>
                </div>
              </div>

              <div className="py-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Descripcion</h2>
                <p className="text-slate-600 leading-relaxed">{property.description}</p>
              </div>

              <div className="py-6 border-t border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Caracteristicas</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-slate-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {property.auctionDate && (
                <div className="py-6 border-t border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">Informacion Legal</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <CalendarIcon className="w-6 h-6 text-primary" />
                      <div>
                        <div className="text-sm text-slate-500">Fecha de subasta</div>
                        <div className="font-semibold text-slate-900">
                          {new Date(property.auctionDate).toLocaleDateString('es-ES', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </div>
                      </div>
                    </div>
                    {property.courtName && (
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <DocumentIcon className="w-6 h-6 text-primary" />
                        <div>
                          <div className="text-sm text-slate-500">Juzgado</div>
                          <div className="font-semibold text-slate-900">{property.courtName}</div>
                        </div>
                      </div>
                    )}
                    {property.expediente && (
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <DocumentIcon className="w-6 h-6 text-primary" />
                        <div>
                          <div className="text-sm text-slate-500">N Expediente</div>
                          <div className="font-semibold text-slate-900">{property.expediente}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <div className="mb-6">
                <div className="text-slate-400 line-through text-lg">
                  {property.originalPrice.toLocaleString()}€
                </div>
                <div className="text-4xl font-bold text-primary">
                  {property.currentPrice.toLocaleString()}€
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="badge badge-success">
                    Ahorras {savings.toLocaleString()}€
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <Button className="w-full" onClick={() => setShowContactForm(true)}>
                  Solicitar informacion
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
                <Button variant="outline" className="w-full">
                  <PhoneIcon className="w-5 h-5" />
                  Llamar ahora
                </Button>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    SH
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">SubastaHome</div>
                    <div className="text-sm text-slate-500">Asesor inmobiliario</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <PhoneIcon className="w-4 h-4" />
                    +34 900 123 456
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <EmailIcon className="w-4 h-4" />
                    info@subastahome.es
                  </div>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="bg-gradient-to-br from-primary to-primary-700 rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-3">Operacion Segura</h3>
              <ul className="space-y-2 text-sm text-white/90">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-secondary" />
                  Verificacion legal completa
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-secondary" />
                  Asesoramiento juridico incluido
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-secondary" />
                  Tasacion oficial actualizada
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-secondary" />
                  Financiacion disponible
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900">Solicitar informacion</h2>
              <button
                onClick={() => setShowContactForm(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nombre completo
                </label>
                <input type="text" className="input-field" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input type="email" className="input-field" placeholder="tu@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Telefono
                </label>
                <input type="tel" className="input-field" placeholder="+34 600 000 000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mensaje
                </label>
                <textarea
                  className="input-field h-24 resize-none"
                  placeholder="Me interesa esta propiedad..."
                  defaultValue={`Me interesa obtener mas informacion sobre: ${property.title}`}
                />
              </div>
              <Button type="submit" className="w-full">
                Enviar solicitud
              </Button>
            </form>
          </div>
        </div>
      )}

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
