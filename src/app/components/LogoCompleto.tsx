import Logo from "./Logo";

interface LogoCompletoProps {
  size?: number;
  showText?: boolean;
  compact?: boolean;
}

const colores = [
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#EF4444",
  "#F97316",
  "#22C55E",
];

const texto = "DiversaMente";

export default function LogoCompleto({
  size = 80,
  showText = true,
  compact = false,
}: LogoCompletoProps) {
  const textSize = compact ? "text-lg" : "text-5xl md:text-6xl";
  const gap = compact ? "gap-2" : "gap-4";

  return (
    <div className={`flex items-center ${gap}`}>
      <Logo size={size} />
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold ${textSize} tracking-tight leading-none`}>
            {texto.split("").map((letra, i) => (
              <span key={i} style={{ color: colores[i % colores.length] }}>
                {letra}
              </span>
            ))}
          </span>
        </div>
      )}
    </div>
  );
}
