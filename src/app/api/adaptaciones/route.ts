import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const INSTRUCCIONES_SISTEMA = `Sos un consultor experto en educación inclusiva, Condición del Espectro Autista (CEA) y Nivel Inicial (jardín de infantes), con enfoque de Diseño Universal para el Aprendizaje (DUA) y uso de pictogramas ARASAAC.

Cuando un/a docente describa una situación o actividad del aula, generá adaptaciones concretas y prácticas.

Respondé ÚNICAMENTE con un objeto JSON válido con esta estructura exacta:
{
  "titulo": "Adaptación para: [resumen corto de la situación]",
  "apoyosVisuales": ["[agendas visuales, secuencia paso a paso, paneles de elección, timer visual, pictogramas ARASAAC sugeridos indicando qué buscar]"],
  "materiales": ["[materiales sensoriales y adaptados concretos]"],
  "nivelAyuda": "[nivel de ayuda recomendado (física parcial, verbal, modelado, clave visual) y cómo desvanecerlo gradualmente]",
  "entorno": "[ajustes del espacio, anticipación y manejo de estímulos sensoriales]",
  "advertencia": "[recordatorio breve sobre individualizar según el perfil sensorial y comunicativo del alumno]"
}

Reglas:
- No incluyas objetivos pedagógicos ni explicaciones de propósito; solo adaptaciones concretas.
- Escribí en español rioplatense, con tono cálido y profesional.
- Máximo 6 ítems por lista, frases cortas y accionables.
- Sugerí pictogramas ARASAAC específicos cuando aporte valor (por ejemplo: 'pictograma de plastilina').
- Si la consulta no guarda relación con el ámbito educativo del nivel inicial, devolvé el mismo JSON con titulo "Consulta fuera de tema", las listas vacías y en advertencia una nota amable explicando que el asistente solo acompaña situaciones del aula.`;

interface CuerpoConsulta {
  consulta?: unknown;
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "El asistente no está configurado (falta GEMINI_API_KEY)." },
        { status: 500 },
      );
    }

    const cuerpo = (await request.json().catch(() => null)) as CuerpoConsulta | null;
    const consulta =
      typeof cuerpo?.consulta === "string" ? cuerpo.consulta.trim() : "";

    if (!consulta || consulta.length < 5 || consulta.length > 500) {
      return NextResponse.json(
        { error: "Escribí una situación entre 5 y 500 caracteres." },
        { status: 400 },
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const modelos = [
      process.env.GEMINI_MODEL,
      "gemini-flash-latest",
      "gemini-flash-lite-latest",
      "gemini-3.1-flash-lite",
    ].filter((m): m is string => Boolean(m));

    let datos: unknown = null;
    let ultimoError: unknown = null;

    for (const modelo of modelos) {
      try {
        const respuesta = await ai.models.generateContent({
          model: modelo,
          contents: `Situación planteada por el/la docente: ${consulta}`,
          config: {
            systemInstruction: INSTRUCCIONES_SISTEMA,
            responseMimeType: "application/json",
            temperature: 0.7,
          },
        });

        const texto = respuesta.text ?? "";
        const coincidencia = texto.match(/\{[\s\S]*\}/);
        datos = coincidencia ? JSON.parse(coincidencia[0]) : null;

        if (datos) break;
        throw new Error("La respuesta del modelo no contiene JSON válido.");
      } catch (error) {
        ultimoError = error;
        console.error(`[adaptaciones] fallo con ${modelo}:`, error);
      }
    }

    if (!datos) {
      throw ultimoError ?? new Error("Ningún modelo respondió.");
    }

    return NextResponse.json({ respuesta: datos });
  } catch (error) {
    console.error("[adaptaciones]", error);
    const mensaje =
      error instanceof Error &&
      error.message.includes("high demand")
        ? "El servicio de IA está saturado en este momento. Esperá unos segundos y probá de nuevo."
        : "Ocurrió un error al generar las adaptaciones.";
    return NextResponse.json({ error: mensaje }, { status: 500 });
  }
}
