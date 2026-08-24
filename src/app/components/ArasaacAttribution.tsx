export default function ArasaacAttribution() {
  return (
    <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-500 leading-relaxed">
      <p className="font-semibold text-gray-600 mb-1">
        Atribución de Pictogramas
      </p>
      <p>
        Los símbolos pictográficos utilizados son propiedad del Gobierno de
        Aragón y han sido creados por Sergio Palao para{" "}
        <a
          href="https://arasaac.org"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-700"
        >
          ARASAAC
        </a>{" "}
        (https://arasaac.org) que los distribuye bajo licencia{" "}
        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-700"
        >
          Creative Commons BY-NC-SA 4.0
        </a>
        .
      </p>
    </div>
  );
}
