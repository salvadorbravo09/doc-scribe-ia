"use client";

import Link from "next/link";
import { SignInButton, Show, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-slate-800 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-16 bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl shadow-sm border border-blue-100">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl shadow-inner">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-blue-900 tracking-tight">
              DocScribe IA
            </h1>
          </div>
          <div>
            <Show when={"signed-out"}>
              <SignInButton mode="modal">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg">
                  Iniciar sesión
                </button>
              </SignInButton>
            </Show>
            <Show when={"signed-in"}>
              <div className="flex items-center gap-4">
                <Link
                  href="/product"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
                >
                  Ir al panel
                </Link>
                <div className="bg-white p-1 rounded-full shadow-sm border border-slate-100">
                  <UserButton showName={true} />
                </div>
              </div>
            </Show>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="text-center py-12 md:py-20">
          <h2 className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-6 tracking-tight leading-tight">
            Transforma tus <br className="hidden md:block" />
            <span className="text-blue-600">Notas de Consulta</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
            Asistente impulsado por IA que genera resúmenes profesionales,
            próximas acciones y comunicaciones claras para tus pacientes a
            partir de tus notas médicas.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16 text-left">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-blue-50 hover:shadow-md transition-all hover:-translate-y-1">
              <div className="text-4xl mb-6 bg-blue-50 w-16 h-16 flex items-center justify-center rounded-2xl text-blue-600">
                📋
              </div>
              <h3 className="text-xl font-bold mb-3 text-blue-900">
                Resúmenes Profesionales
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Genera historiales médicos estructurados y completos a partir de
                tus notas rápidas de consulta.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-blue-50 hover:shadow-md transition-all hover:-translate-y-1">
              <div className="text-4xl mb-6 bg-emerald-50 w-16 h-16 flex items-center justify-center rounded-2xl text-emerald-600">
                ✅
              </div>
              <h3 className="text-xl font-bold mb-3 text-blue-900">
                Próximas Acciones
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Extrae de forma automática los siguientes pasos, estudios y
                seguimiento para cada paciente.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-blue-50 hover:shadow-md transition-all hover:-translate-y-1">
              <div className="text-4xl mb-6 bg-indigo-50 w-16 h-16 flex items-center justify-center rounded-2xl text-indigo-600">
                ✉️
              </div>
              <h3 className="text-xl font-bold mb-3 text-blue-900">
                Correos para Pacientes
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Redacta correos claros y amigables para comunicar indicaciones y
                recetas a tus pacientes.
              </p>
            </div>
          </div>

          <Show when={"signed-out"}>
            <SignInButton mode="modal">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30">
                Comenzar Prueba Gratuita
              </button>
            </SignInButton>
          </Show>
          <Show when={"signed-in"}>
            <Link href="/product">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30">
                Acceder al Panel Clínico
              </button>
            </Link>
          </Show>
        </div>
      </div>
    </main>
  );
}
