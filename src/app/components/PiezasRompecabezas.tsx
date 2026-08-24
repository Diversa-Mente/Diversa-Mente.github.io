"use client";

const COLORES = ["#FACC15", "#22C55E", "#3B82F6", "#EF4444"];

const TAM = 64;
const TAM_LATERAL = 70;
const SEPARACION = 22;

type Borde = "plano" | "pestana" | "hueco";

interface Bordes {
  arriba: Borde;
  derecha: Borde;
  abajo: Borde;
  izquierda: Borde;
}

function caminoPieza({ arriba, derecha, abajo, izquierda }: Bordes): string {
  const arco = (b: Borde, x: number, y: number) => {
    if (b === "plano") return `L${x} ${y} `;
    const sweep = b === "pestana" ? 1 : 0;
    return `A11 11 0 1 ${sweep} ${x} ${y} `;
  };

  let d = "M20 20 H35 ";
  d += arco(arriba, 55, 20);
  d += "H80 V35 ";
  d += arco(derecha, 80, 55);
  d += "V80 H65 ";
  d += arco(abajo, 45, 80);
  d += "H20 V65 ";
  d += arco(izquierda, 20, 45);
  d += "V20 Z";

  return d;
}

const VARIANTES: Bordes[] = [
  { arriba: "pestana", derecha: "pestana", abajo: "hueco", izquierda: "pestana" },
  { arriba: "hueco", derecha: "pestana", abajo: "hueco", izquierda: "pestana" },
  { arriba: "pestana", derecha: "hueco", abajo: "hueco", izquierda: "hueco" },
];

export function Pieza({
  variante,
  color,
  rotacion = 0,
  indice = 0,
  tam = TAM,
}: {
  variante: number;
  color: number;
  rotacion?: number;
  indice?: number;
  tam?: number;
}) {
  const duracion = 9 + (indice % 5);
  const demora = (indice % 6) * 1.6;
  return (
    <svg
      width={tam}
      height={tam}
      viewBox="0 0 100 100"
      className="pieza-decorativa"
      style={{
        transform: `rotate(${rotacion}deg)`,
        animation: `pieza-esfumar ${duracion}s ease-in-out ${demora}s infinite`,
      }}
    >
      <path
        d={caminoPieza(VARIANTES[variante % VARIANTES.length])}
        fill={COLORES[color % COLORES.length]}
      />
    </svg>
  );
}

function FilaHorizontal({
  cantidad,
  invertida = false,
}: {
  cantidad: number;
  invertida?: boolean;
}) {
  return (
    <div
      className="absolute left-0 right-0 flex justify-center"
      style={{
        top: invertida ? undefined : 0,
        bottom: invertida ? 0 : undefined,
        transform: invertida ? "rotate(180deg)" : undefined,
        gap: SEPARACION,
      }}
    >
      {Array.from({ length: cantidad }, (_, i) => (
        <Pieza
          key={i}
          variante={invertida ? cantidad - 1 - i : i}
          color={i}
          indice={i}
        />
      ))}
    </div>
  );
}

function ColumnaVertical({
  cantidad,
  lado,
}: {
  cantidad: number;
  lado: "izquierda" | "derecha";
}) {
  const rotacion = lado === "izquierda" ? -90 : 90;
  const desplazado = lado === "derecha" ? 2 : 0;
  return (
    <div
      className="absolute top-0 bottom-0 hidden flex-col items-center xl:flex"
      style={{
        left: lado === "izquierda" ? 0 : undefined,
        right: lado === "derecha" ? 0 : undefined,
        gap: SEPARACION,
      }}
    >
      {Array.from({ length: cantidad }, (_, i) => (
        <Pieza
          key={i}
          variante={i + desplazado}
          color={i + 2 + desplazado}
          rotacion={rotacion}
          indice={i}
          tam={TAM_LATERAL}
        />
      ))}
    </div>
  );
}

function aleatorio(semilla: number) {
  let s = semilla;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

interface ExtraConfig {
  lado: "izquierda" | "derecha";
  offsetBorde: number;
  offsetVertical: number;
  rotacion: number;
  variante: number;
  color: number;
  tam: number;
}

const ROTACIONES = [0, 90, 180, 270];

function generarExtrasHorizontales(
  cantidad: number,
  semilla: number,
): ExtraConfig[] {
  const rnd = aleatorio(semilla);
  return Array.from({ length: cantidad }, () => ({
    lado: rnd() < 0.5 ? "izquierda" : "derecha",
    offsetBorde: 4 + rnd() * 40,
    offsetVertical: 58 + rnd() * 52,
    rotacion: ROTACIONES[Math.floor(rnd() * ROTACIONES.length)],
    variante: Math.floor(rnd() * VARIANTES.length),
    color: Math.floor(rnd() * COLORES.length),
    tam: TAM,
  }));
}

function generarExtrasLaterales(
  cantidad: number,
  semilla: number,
): ExtraConfig[] {
  const rnd = aleatorio(semilla);
  return Array.from({ length: cantidad }, () => ({
    lado: rnd() < 0.5 ? "izquierda" : "derecha",
    offsetBorde: 8 + rnd() * 16,
    offsetVertical: rnd() * 94,
    rotacion: ROTACIONES[Math.floor(rnd() * ROTACIONES.length)],
    variante: Math.floor(rnd() * VARIANTES.length),
    color: Math.floor(rnd() * COLORES.length),
    tam: TAM_LATERAL,
  }));
}

function generarExtrasZonaInferior(
  cantidad: number,
  semilla: number,
): ExtraConfig[] {
  const rnd = aleatorio(semilla);
  return Array.from({ length: cantidad }, () => ({
    lado: rnd() < 0.5 ? "izquierda" : "derecha",
    offsetBorde: 8 + rnd() * 16,
    offsetVertical: 46 + rnd() * 48,
    rotacion: ROTACIONES[Math.floor(rnd() * ROTACIONES.length)],
    variante: Math.floor(rnd() * VARIANTES.length),
    color: Math.floor(rnd() * COLORES.length),
    tam: TAM_LATERAL,
  }));
}

const EXTRAS_SUPERIORES = generarExtrasHorizontales(8, 20260821);
const EXTRAS_INFERIORES = generarExtrasHorizontales(8, 19730114);
const EXTRAS_LATERALES_A = generarExtrasLaterales(9, 31415926);
const EXTRAS_LATERALES_B = generarExtrasLaterales(9, 27182818);
const EXTRAS_ZONA_INFERIOR = generarExtrasZonaInferior(18, 60221408);

export default function PiezasRompecabezas({
  extrasLaterales = true,
  extrasZonaInferior = false,
}: {
  extrasLaterales?: boolean;
  extrasZonaInferior?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <FilaHorizontal cantidad={16} />
      <FilaHorizontal cantidad={16} invertida />
      <ColumnaVertical cantidad={38} lado="izquierda" />
      <ColumnaVertical cantidad={38} lado="derecha" />

      <div className="hidden xl:block">
        {EXTRAS_SUPERIORES.map((extra, i) => (
          <div
            key={`es-${i}`}
            className="absolute"
            style={{
              top: extra.offsetVertical,
              left: extra.lado === "izquierda" ? extra.offsetBorde : undefined,
              right: extra.lado === "derecha" ? extra.offsetBorde : undefined,
            }}
          >
            <Pieza
              variante={extra.variante}
              color={extra.color}
              rotacion={extra.rotacion}
              indice={100 + i}
              tam={extra.tam}
            />
          </div>
        ))}

        {EXTRAS_INFERIORES.map((extra, i) => (
          <div
            key={`ei-${i}`}
            className="absolute"
            style={{
              bottom: extra.offsetVertical,
              left: extra.lado === "izquierda" ? extra.offsetBorde : undefined,
              right: extra.lado === "derecha" ? extra.offsetBorde : undefined,
            }}
          >
            <Pieza
              variante={extra.variante + 1}
              color={extra.color + 2}
              rotacion={extra.rotacion}
              indice={110 + i}
              tam={extra.tam}
            />
          </div>
        ))}

        {extrasLaterales &&
          EXTRAS_LATERALES_A.map((extra, i) => (
          <div
            key={`xa-${i}`}
            className="absolute"
            style={{
              top: `${extra.offsetVertical}%`,
              left: extra.lado === "izquierda" ? extra.offsetBorde : undefined,
              right: extra.lado === "derecha" ? extra.offsetBorde : undefined,
            }}
          >
            <Pieza
              variante={extra.variante}
              color={extra.color + 1}
              rotacion={extra.rotacion}
              indice={120 + i}
              tam={extra.tam}
            />
          </div>
        ))}

        {extrasLaterales &&
          EXTRAS_LATERALES_B.map((extra, i) => (
          <div
            key={`xb-${i}`}
            className="absolute"
            style={{
              bottom: `${extra.offsetVertical}%`,
              left: extra.lado === "izquierda" ? extra.offsetBorde : undefined,
              right: extra.lado === "derecha" ? extra.offsetBorde : undefined,
            }}
          >
            <Pieza
              variante={extra.variante + 2}
              color={extra.color + 3}
              rotacion={extra.rotacion}
              indice={130 + i}
              tam={extra.tam}
            />
          </div>
        ))}

        {extrasZonaInferior &&
          EXTRAS_ZONA_INFERIOR.map((extra, i) => (
            <div
              key={`zi-${i}`}
              className="absolute"
              style={{
                top: `${extra.offsetVertical}%`,
                left: extra.lado === "izquierda" ? extra.offsetBorde : undefined,
                right: extra.lado === "derecha" ? extra.offsetBorde : undefined,
              }}
            >
              <Pieza
                variante={extra.variante + i}
                color={extra.color + i}
                rotacion={extra.rotacion}
                indice={140 + i}
                tam={extra.tam}
              />
            </div>
          ))}
      </div>
    </div>
  );
}
