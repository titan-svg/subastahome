'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { HomeIcon, EmailIcon, UserIcon, PhoneIcon, CheckCircleIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<'comprador' | 'inversor' | 'profesional'>('comprador');

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
            <HomeIcon className="w-7 h-7 text-primary" />
          </div>
          <span className="text-2xl font-bold text-white">
            SUBASTA<span className="text-secondary">HOME</span>
          </span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Tabs */}
          <div className="flex rounded-xl bg-slate-100 p-1 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                isLogin ? 'bg-white text-primary shadow-sm' : 'text-slate-500'
              }`}
            >
              Iniciar Sesion
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                !isLogin ? 'bg-white text-primary shadow-sm' : 'text-slate-500'
              }`}
            >
              Registrarse
            </button>
          </div>

          {isLogin ? (
            /* Login Form */
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <EmailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contrasena
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input-field"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary" />
                  <span className="text-slate-600">Recordarme</span>
                </label>
                <a href="#" className="text-primary hover:underline">
                  Olvidaste la contrasena?
                </a>
              </div>

              <Button type="submit" className="w-full">
                Iniciar Sesion
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">o continua con</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </button>
              </div>
            </form>
          ) : (
            /* Register Form */
            <form className="space-y-5">
              {/* User Type Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Soy...
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'comprador', label: 'Comprador', desc: 'Busco vivienda' },
                    { value: 'inversor', label: 'Inversor', desc: 'Busco rentabilidad' },
                    { value: 'profesional', label: 'Profesional', desc: 'API/Abogado' },
                  ].map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setUserType(type.value as typeof userType)}
                      className={`p-3 rounded-xl border-2 transition-all text-center ${
                        userType === type.value
                          ? 'border-primary bg-primary/5'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`text-sm font-semibold ${
                        userType === type.value ? 'text-primary' : 'text-slate-700'
                      }`}>
                        {type.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nombre completo
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Juan Garcia"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <EmailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Telefono
                </label>
                <div className="relative">
                  <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    placeholder="+34 612 345 678"
                    className="input-field pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contrasena
                </label>
                <input
                  type="password"
                  placeholder="Minimo 8 caracteres"
                  className="input-field"
                />
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <label htmlFor="terms" className="text-sm text-slate-600">
                  Acepto los{' '}
                  <a href="#" className="text-primary hover:underline">terminos de uso</a>
                  {' '}y la{' '}
                  <a href="#" className="text-primary hover:underline">politica de privacidad</a>
                </label>
              </div>

              <Button type="submit" className="w-full">
                Crear cuenta
              </Button>
            </form>
          )}
        </div>

        {/* Benefits */}
        <div className="mt-8 text-white/80 text-sm">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <span className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-secondary" />
              Registro gratuito
            </span>
            <span className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-secondary" />
              Sin compromiso
            </span>
            <span className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-secondary" />
              Alertas personalizadas
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
