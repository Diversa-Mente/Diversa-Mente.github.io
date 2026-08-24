import Link from "next/link";
import Pictograma from "./components/Pictograma";
import LogoCompleto from "./components/LogoCompleto";
import PiezasRompecabezas from "./components/PiezasRompecabezas";

export default function Home() {
  return (
    <div className="flex flex-col items-center relative">
      <PiezasRompecabezas extrasLaterales={false} />
      <section className="bg-gradient-to-br from-sky-200 via-blue-200 to-cyan-200 py-16 px-4 w-full">
        <div className="max-w-4xl mx-auto text-center border-4 border-sky-500 rounded-2xl bg-white/40 p-6 md:p-10 shadow-sm">
          <div className="flex justify-center mb-6">
            <LogoCompleto size={120} showText={true} />
          </div>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Herramientas psicopedagógicas para abordar alumnos/as de la
            Condición del Espectro Autista en el Nivel Inicial.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12 w-full">
        <Link
          href="/autismo"
          className="block bg-orange-50 rounded-xl border-2 border-orange-500 p-8 shadow-sm hover:shadow-md hover:border-orange-600 transition-all group"
        >
          <div className="flex items-center gap-6">
            <Pictograma id={26607} label="autismo" />
            <div className="flex-1">
              <h2 className="text-xl font-bold text-orange-900 group-hover:text-orange-700 transition-colors">
                Condici&oacute;n del Espectro Autista (CEA)
              </h2>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                La Condición del Espectro Autista (CEA) es una condición del
                neurodesarrollo que se manifiesta desde la primera etapa de la
                vida y que influye, de manera diversa en cada persona en la
                forma de comunicarse, relacionarse, comprender el entorno,
                procesar la información y responder a los estímulos.
              </p>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Se habla de &quot;Espectro&quot; porque no existe una única manera de
                ser autista, cada niño presenta un perfil particular de
                fortalezas, necesidades, formas de comunicación, intereses y
                maneras de aprender. Estas características pueden variar según
                la edad, el contexto, las demandas del entorno y los apoyos
                disponibles.
              </p>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Es fundamental incluir a las familias/tutores para conocer el
                perfil del estudiante, sus intereses, ofrecer apoyos adecuados,
                favorecer su comunicación, anticipación, autonomía,
                participación y aprendizaje, y así{" "}
                <strong className="underline">
                  GARANTIZAR UNA VERDADERA INCLUSIÓN EDUCATIVA
                </strong>
                .
              </p>
            </div>
          </div>
        </Link>
      </section>

      <section className="bg-green-200 w-full py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6 text-[#1A1A1A]">
            &iquest;Por qu&eacute; la Inclusi&oacute;n?
          </h2>
          <p className="text-sm md:text-base text-[#333333] leading-relaxed text-center">
            La inclusi&oacute;n de ni&ntilde;os/as con Condici&oacute;n del Espectro
            Autista (CEA) en el Nivel Inicial no consiste &uacute;nicamente en
            compartir un espacio f&iacute;sico sino en crear un entorno de
            aprendizaje mediado que potencie las capacidades de cada
            estudiante.
          </p>
          <p className="text-sm md:text-base text-[#333333] leading-relaxed mt-4">
            Desde la perspectiva sociohist&oacute;rica de Lev Vygotsky, el
            aprendizaje ocurre en la interacci&oacute;n entre la Zona de Desarrollo
            Real (lo que el ni&ntilde;o/a puede hacer de forma aut&oacute;noma) y la
            Zona de Desarrollo Potencial{" "}
            <strong>
              (lo que puede lograr con la gu&iacute;a o mediaci&oacute;n de otros)
            </strong>
            . En este proceso la Zona de Desarrollo Pr&oacute;ximo (ZDP) es el
            espacio donde intervienen nuestras estrategias psicopedag&oacute;gicas,
            los apoyos sensoriales y los sistemas de comunicaci&oacute;n. Estas
            herramientas act&uacute;an como el andamiaje necesario para transformar
            el potencial del alumno en autonom&iacute;a real.
          </p>
        </div>
      </section>

      <section className="w-full py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#F9C490] border-2 border-[#d4a017] rounded-xl p-5">
            <h3 className="text-xl font-bold text-center mb-4 text-[#1A1A1A]">
              Aprender con otros
            </h3>
            <p className="text-sm md:text-base text-[#333333] leading-relaxed">
            Desde el enfoque socioconstructivista el aprendizaje no ocurre de
            forma aislada, sino en la interacci&oacute;n social. En el Nivel Inicial,
            los compa&ntilde;eros de la sala se convierten en los mediadores m&aacute;s
            potentes y naturales:
          </p>
          <ul className="mt-3 space-y-3 list-disc pl-6 marker:text-[#6b8e23]">
            <li className="text-sm md:text-base text-[#333333] leading-relaxed">
              <strong>El par como gu&iacute;a:</strong> un compa&ntilde;ero/a act&uacute;a
              de manera espont&aacute;nea como un modelo dentro de la Zona de
              Desarrollo Pr&oacute;ximo, guiando al alumno/a con CEA a trav&eacute;s del
              juego, la imitaci&oacute;n, el modelamiento y el lenguaje cotidiano.
            </li>
            <li className="text-sm md:text-base text-[#333333] leading-relaxed">
              <strong>La inclusi&oacute;n sin prejuicios:</strong> a esta edad temprana,
              los ni&ntilde;os no categorizan ni discriminan. Su respuesta natural
              frente al otro es la curiosidad, el juego compartido y la
              disposici&oacute;n genuina para ayudar.
            </li>
            <li className="text-sm md:text-base text-[#333333] leading-relaxed">
              <strong>El jard&iacute;n como primer espacio social y educativo:</strong>{" "}
              el Nivel Inicial representa la primera gran ventana al mundo
              institucional. Es el momento &uacute;nico donde la convivencia entre
              pares ense&ntilde;a empat&iacute;a, la diversidad, los valores.
            </li>
          </ul>
          </div>
        </div>
      </section>
    </div>
  );
}