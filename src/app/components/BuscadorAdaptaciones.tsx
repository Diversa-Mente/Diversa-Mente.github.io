"use client";

import { useEffect, useState } from "react";

interface ResultadoAdaptacion {
  titulo?: string;
  apoyosVisuales?: string[];
  materiales?: string[];
  nivelAyuda?: string;
  entorno?: string;
  advertencia?: string;
}

function TituloSeccion({ texto }: { texto: string }) {
  return (
    <h4 className="font-bold text-sm text-accent-blue mt-3 first:mt-0">
      {texto}
    </h4>
  );
}

export default function BuscadorAdaptaciones() {
  const [consulta, setConsulta] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultado, setResultado] = useState<ResultadoAdaptacion | null>(null);

  function cerrarVentana() {
    setResultado(null);
  }

  useEffect(() => {
    if (!resultado) return;
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrarVentana();
    };
    window.addEventListener("keydown", manejarTecla);
    return () => {
      document.body.style.overflow = overflowPrevio;
      window.removeEventListener("keydown", manejarTecla);
    };
  }, [resultado]);

  async function buscar(texto: string) {
    const q = texto.trim();
    if (!q || cargando) return;
    setCargando(true);
    setError(null);
    setResultado(null);
    try {
      const res = await fetch("/api/adaptaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consulta: q }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Error desconocido");
      }
      setResultado(data.respuesta as ResultadoAdaptacion);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al generar las adaptaciones.",
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="w-full">
      <label
        htmlFor="consulta-adaptaciones"
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        ¿Qué actividad o situación necesitás adaptar?
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          id="consulta-adaptaciones"
          type="text"
          value={consulta}
          maxLength={500}
          onChange={(e) => setConsulta(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") buscar(consulta);
          }}
          placeholder="Ej. Dibujar la figura humana"
          className="flex-1 border border-card-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue bg-white"
        />
        {cargando ? (
          <div
            className="px-6 py-3 shrink-0 flex items-center justify-center"
            role="status"
            aria-label="Generando adaptaciones"
          >
            <div className="animate-spin rounded-full h-6 w-6 border-4 border-accent-blue border-t-transparent"></div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => buscar(consulta)}
            className="bg-accent-blue hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-200 text-sm shrink-0"
          >
            Buscar
          </button>
        )}
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-300 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {resultado && !cargando && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Propuesta de adaptación"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={cerrarVentana}
          />
          <div className="relative bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-xl border-2 border-accent-blue">
            <div className="sticky top-0 bg-blue-50 px-5 py-3 border-b border-card-border flex items-center justify-between gap-4">
              <p className="font-bold text-accent-blue text-sm leading-snug">
                {resultado.titulo}
              </p>
              <button
                type="button"
                onClick={cerrarVentana}
                aria-label="Cerrar ventana"
                className="text-gray-500 hover:text-accent-blue text-xl font-bold leading-none px-1 shrink-0"
              >
                {"\u00D7"}
              </button>
            </div>
            <div className="p-5 space-y-1 text-sm text-[#333333] leading-relaxed">
              {resultado.apoyosVisuales &&
                resultado.apoyosVisuales.length > 0 && (
                  <>
                    <TituloSeccion texto="Apoyos visuales y comunicación" />
                    <ul className="list-disc pl-5 space-y-1">
                      {resultado.apoyosVisuales.map((apoyo, i) => (
                        <li key={i}>{apoyo}</li>
                      ))}
                    </ul>
                  </>
                )}
              {resultado.materiales && resultado.materiales.length > 0 && (
                <>
                  <TituloSeccion texto="Materiales adaptados" />
                  <ul className="list-disc pl-5 space-y-1">
                    {resultado.materiales.map((material, i) => (
                      <li key={i}>{material}</li>
                    ))}
                  </ul>
                </>
              )}
              {resultado.nivelAyuda && (
                <>
                  <TituloSeccion texto="Nivel de ayuda recomendado" />
                  <p>{resultado.nivelAyuda}</p>
                </>
              )}
              {resultado.entorno && (
                <>
                  <TituloSeccion texto="Entorno y estrategia de aula" />
                  <p>{resultado.entorno}</p>
                </>
              )}
              {resultado.advertencia && (
                <div className="bg-green-50 border-l-4 border-green-600 rounded-r-lg p-3 mt-4">
                  <p className="text-sm text-[#333333] italic">
                    {resultado.advertencia}
                  </p>
                </div>
              )}
            </div>
            <div className="px-5 pb-4 pt-1 flex justify-end">
              <button
                type="button"
                onClick={cerrarVentana}
                className="bg-accent-blue hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg text-sm transition duration-200"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
