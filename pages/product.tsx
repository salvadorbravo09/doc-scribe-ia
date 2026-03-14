"use client";

import { FormEvent, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { useAuth, UserButton, PricingTable } from "@clerk/nextjs";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import Link from "next/link";
import DatePicker from "react-datepicker";

function ConsultationForm() {
  const { getToken } = useAuth();

  // Estados del formulario
  const [patientName, setPatientName] = useState("");
  const [visitDate, setVisitDate] = useState<Date | null>(new Date());
  const [notes, setNotes] = useState("");

  // Streaming state
  const [output, setOutput] = useState(""); // Respuesta generada por IA
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setOutput("");
    setLoading(true);

    const jwt = await getToken();
    if (!jwt) {
      setOutput("Autenticación requerida");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let buffer = "";

    await fetchEventSource("/api/consultation", {
      signal: controller.signal,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify({
        patient_name: patientName,
        date_of_visit: visitDate?.toISOString().slice(0, 10),
        notes,
      }),
      onmessage(event) {
        buffer += event.data;
        setOutput(buffer);
      },
      onclose() {
        setLoading(false);
      },
      onerror(err) {
        console.error("SSR error:", err);
        controller.abort();
        setLoading(false);
      },
    });
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-blue-50">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="bg-blue-50 text-blue-600 p-2.5 rounded-xl hover:bg-blue-100 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-blue-900 tracking-tight">
            Panel Clínico
          </h1>
        </div>
        <div className="bg-white p-1 rounded-full shadow-sm border border-slate-100">
          <UserButton showName={true} />
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-sm border border-blue-50 p-8 h-fit space-y-7"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-blue-950">
              Detalles de la Consulta
            </h2>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="patient"
              className="block text-sm font-semibold text-slate-700"
            >
              Nombre del paciente
            </label>
            <input
              id="patient"
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 transition-all placeholder:text-slate-400"
              placeholder="Ej. Juan Pérez"
            />
          </div>

          <div className="space-y-2 flex flex-col">
            <label
              htmlFor="date"
              className="block text-sm font-semibold text-slate-700"
            >
              Fecha de visita
            </label>
            <DatePicker
              id="date"
              selected={visitDate}
              onChange={(d: Date | null) => setVisitDate(d)}
              dateFormat="yyyy-MM-dd"
              placeholderText="Seleccione una fecha"
              required
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="notes"
              className="block text-sm font-semibold text-slate-700"
            >
              Notas de la consulta
            </label>
            <textarea
              id="notes"
              required
              rows={6}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 resize-none transition-all placeholder:text-slate-400"
              placeholder="Escriba los síntomas, diagnóstico y recomendaciones..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Procesando...
              </>
            ) : (
              "Generar Resumen Inteligente"
            )}
          </button>
        </form>

        <section
          className={`bg-white rounded-3xl shadow-sm border border-blue-50 p-8 flex flex-col min-h-[500px] ${!output && !loading ? "items-center justify-center text-center text-slate-400 bg-slate-50/50" : ""}`}
        >
          {output ? (
            <div className="markdown-content prose prose-blue max-w-none prose-headings:text-blue-900 prose-a:text-blue-600 w-full prose-p:text-slate-700 prose-li:text-slate-700">
              <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
                {output}
              </ReactMarkdown>
            </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center text-slate-500 h-full gap-5">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-100 rounded-full animate-pulse"></div>
                <svg
                  className="absolute top-0 animate-spin h-16 w-16 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
              <p className="font-medium animate-pulse text-blue-900">
                Analizando notas clínicas...
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-4 opacity-60">
              <div className="bg-white p-4 rounded-full shadow-sm mb-2">
                <svg
                  className="w-12 h-12 text-blue-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <p className="font-medium">
                El resumen de la consulta aparecerá aquí
              </p>
              <p className="text-sm px-8">
                Complete los detalles del paciente en el formulario para generar
                un informe estructurado.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function Product() {
  const { has, isLoaded } = useAuth();
  const hasPremium = isLoaded && has?.({ plan: "premium_subscription" });

  if (!isLoaded)
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="animate-pulse w-12 h-12 bg-blue-200 rounded-full"></div>
      </div>
    );

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-slate-800 font-sans">
      {hasPremium ? (
        <ConsultationForm />
      ) : (
        <div className="container mx-auto px-4 py-8 flex flex-col items-center">
          <div className="w-full max-w-5xl mb-12 flex justify-between items-center">
            <Link
              href="/"
              className="bg-white text-blue-600 p-2.5 rounded-xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </Link>
            <div className="bg-white p-1 rounded-full shadow-sm border border-slate-100">
              <UserButton showName={true} />
            </div>
          </div>
          <header className="text-center mb-16 max-w-3xl">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              Actualizar a Premium
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6 tracking-tight">
              Plan Profesional de Atención Médica
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light">
              Optimice las consultas de sus pacientes con resúmenes clínicos
              impulsados por Inteligencia Artificial.
            </p>
          </header>
          <div className="w-full max-w-4xl bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-blue-50">
            <PricingTable />
          </div>
        </div>
      )}
    </main>
  );
}
