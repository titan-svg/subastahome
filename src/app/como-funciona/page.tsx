'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  HomeIcon,
  SearchIcon,
  DocumentIcon,
  ShieldIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  MenuIcon,
  XIcon,
  ChartIcon,
  UserIcon,
  PhoneIcon,
  EmailIcon,
} from '@/components/ui/Icons';

export default function ComoFuncionaPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const steps = [
    {
      number: 1,
      title: 'Registrate gratis',
      description: 'Crea tu cuenta en menos de 2 minutos. Accede a todas las propiedades y guarda tus favoritas.',
      icon: UserIcon,
    },
    {
      number: 2,
      title: 'Explora oportunidades',
      description: 'Busca entre cientos de propiedades con descuentos reales. Filtra por tipo, ubicacion y precio.',
      icon: SearchIcon,
    },
    {
      number: 3,
      title: 'Analiza la documentacion',
      description: 'Cada propiedad incluye informacion legal completa: tasaciones, cargas y estado del proceso.',
      icon: DocumentIcon,
    },
    {
      number: 4,
      title: 'Solicita asesoramiento',
      description: 'Nuestros expertos te guian en cada paso. Resuelve todas tus dudas antes de decidir.',
      icon: PhoneIcon,
    },
    {
      number: 5,
      title: 'Adquiere tu propiedad',
      description: 'Te acompanamos en todo el proceso de compra hasta la entrega de llaves.',
      icon: HomeIcon,
    },
  ];

  const auctionTypes = [
    {
      title: 'Cesion de Remate',
      description: 'Adquieres los derechos de un adjudicatario que ha ganado una subasta pero no puede o no desea completar la compra.',
      benefits: [
        'Proceso mas rapido que una subasta tradicional',
        'Precio ya fijado, sin pujas',
        'Menos competencia',
        'Documentacion verificada',
      ],
      color: 'bg-primary',
    },
    {
      title: 'Subasta Judicial',
      description: 'Participa directamente en subastas judiciales organizadas por los juzgados. Maximos descuentos disponibles.',
      benefits: [
        'Mayores descuentos (hasta 50%)',
        'Proceso oficial y seguro',
        'Amplia oferta de propiedades',
        'Posibilidad de visita previa',
      ],
      color: 'bg-secondary',
    },
    {
      title: 'REO Bancario',
      description: 'Propiedades que los bancos han adquirido y necesitan vender. Proceso simplificado y financiacion facilita.',
      benefits: [
        'Proceso de compra simplificado',
        'Financiacion bancaria facilitada',
        'Propiedades revisadas y listas',
        'Negociacion directa',
      ],
      color: 'bg-slate-700',
    },
  ];

  const faqs = [
    {
      question: 'Que es una cesion de remate?',
      answer: 'Una cesion de remate es la transferencia de los derechos de adjudicacion de una subasta. Cuando alguien gana una subasta pero no puede completar la compra, puede ceder sus derechos a un tercero. Esto permite adquirir propiedades a precios de subasta sin participar directamente en el proceso.',
    },
    {
      question: 'Es seguro comprar propiedades en subasta?',
      answer: 'Si, siempre que se cuente con el asesoramiento adecuado. En SubastaHome verificamos legalmente todas las propiedades, comprobamos cargas, gravamenes y situacion ocupacional. Ademas, te acompanamos con abogados especializados durante todo el proceso.',
    },
    {
      question: 'Que descuentos puedo obtener?',
      answer: 'Los descuentos varian segun el tipo de propiedad y proceso. En promedio, nuestros clientes ahorran un 38% sobre el valor de mercado. En algunos casos, los descuentos pueden llegar hasta el 50%, especialmente en subastas judiciales.',
    },
    {
      question: 'Puedo financiar la compra?',
      answer: 'Si, trabajamos con entidades financieras especializadas en este tipo de operaciones. Dependiendo del tipo de adquisicion (cesion, subasta o REO), podemos ayudarte a obtener financiacion en condiciones favorables.',
    },
    {
      question: 'Cuanto tiempo tarda el proceso?',
      answer: 'El tiempo varia segun el tipo de adquisicion. Las cesiones de remate suelen completarse en 2-4 meses. Las subastas judiciales dependen del calendario del juzgado. Los REO bancarios son los mas rapidos, normalmente 1-2 meses.',
    },
    {
      question: 'Que pasa si la propiedad esta ocupada?',
      answer: 'Verificamos siempre la situacion ocupacional antes de publicar una propiedad. Si esta ocupada, te informamos claramente. Tambien ofrecemos asesoramiento legal para gestionar la recuperacion de la posesion de forma correcta.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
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
              <Link href="/como-funciona" className="text-primary font-semibold">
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
            <Link href="/como-funciona" className="block text-primary font-semibold">
              Como Funciona
            </Link>
            <Link href="/login" className="block">
              <Button variant="outline" className="w-full">Iniciar Sesion</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Como funciona <span className="text-secondary">SubastaHome</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Accede a propiedades por debajo del valor de mercado de forma segura y transparente.
            Te acompanamos en todo el proceso.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Proceso <span className="gradient-text">paso a paso</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Desde el registro hasta la entrega de llaves, te guiamos en cada etapa
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-slate-200" />

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative text-center">
                    <div className="relative z-10">
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                        {step.number}
                      </div>
                      <div className="w-12 h-12 mx-auto -mt-14 mb-8 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-slate-600 text-sm">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Auction Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Tipos de <span className="gradient-text-gold">oportunidades</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Conoce las diferentes formas de acceder a propiedades con descuento
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {auctionTypes.map((type) => (
              <div key={type.title} className="card p-8 hover:shadow-xl transition-all">
                <div className={`w-16 h-16 ${type.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <ChartIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{type.title}</h3>
                <p className="text-slate-600 mb-6">{type.description}</p>
                <ul className="space-y-3">
                  {type.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Tu seguridad es nuestra <span className="text-secondary">prioridad</span>
              </h2>
              <p className="text-slate-300 mb-8">
                Cada propiedad pasa por un exhaustivo proceso de verificacion antes de ser publicada.
                Trabajamos con los mejores profesionales del sector.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: 'Verificacion Legal', desc: 'Comprobamos todas las cargas y gravamenes' },
                  { title: 'Tasacion Oficial', desc: 'Valoracion actualizada por tasadores certificados' },
                  { title: 'Abogados Expertos', desc: 'Asesoramiento juridico especializado incluido' },
                  { title: 'Financiacion', desc: 'Te ayudamos a conseguir las mejores condiciones' },
                ].map((item) => (
                  <div key={item.title} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldIcon className="w-6 h-6 text-secondary" />
                      <h3 className="font-bold">{item.title}</h3>
                    </div>
                    <p className="text-slate-300 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 text-slate-900">
                <h3 className="text-2xl font-bold mb-6">Nuestras garantias</h3>
                <ul className="space-y-4">
                  {[
                    'Documentacion 100% verificada',
                    'Sin sorpresas ni costes ocultos',
                    'Acompanamiento hasta la escritura',
                    'Satisfaccion garantizada',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircleIcon className="w-6 h-6 text-green-500" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-primary">98%</div>
                    <div className="text-slate-600">de clientes satisfechos con nuestro servicio</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Preguntas <span className="gradient-text">frecuentes</span>
            </h2>
            <p className="text-slate-600">
              Resolvemos las dudas mas comunes sobre el proceso
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-slate-900">{faq.question}</span>
                  <span className={`ml-4 flex-shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Listo para encontrar tu oportunidad?
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Registrate gratis y empieza a explorar propiedades con descuentos exclusivos.
            Sin compromiso, sin costes.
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

          <div className="mt-12 flex items-center justify-center gap-8 text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
              <span>Registro gratuito</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
              <span>Sin compromiso</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
              <span>Soporte incluido</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <PhoneIcon className="w-8 h-8 mx-auto mb-4 text-secondary" />
              <h3 className="font-bold text-lg mb-2">Llamanos</h3>
              <p className="text-slate-300">+34 900 123 456</p>
              <p className="text-slate-400 text-sm">Lunes a Viernes, 9:00 - 20:00</p>
            </div>
            <div>
              <EmailIcon className="w-8 h-8 mx-auto mb-4 text-secondary" />
              <h3 className="font-bold text-lg mb-2">Escribenos</h3>
              <p className="text-slate-300">info@subastahome.es</p>
              <p className="text-slate-400 text-sm">Respuesta en 24 horas</p>
            </div>
            <div>
              <HomeIcon className="w-8 h-8 mx-auto mb-4 text-secondary" />
              <h3 className="font-bold text-lg mb-2">Visitanos</h3>
              <p className="text-slate-300">C/ Gran Via 45, Madrid</p>
              <p className="text-slate-400 text-sm">Cita previa recomendada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">
            &copy; 2026 SubastaHome. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
