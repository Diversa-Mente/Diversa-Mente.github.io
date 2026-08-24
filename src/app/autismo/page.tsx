import type { Metadata } from "next";
import Pictograma from "../components/Pictograma";
import ArasaacAttribution from "../components/ArasaacAttribution";
import ArasaacLink from "../components/ArasaacLink";
import PiezasRompecabezas, { Pieza } from "../components/PiezasRompecabezas";
import BuscadorAdaptaciones from "../components/BuscadorAdaptaciones";

export const metadata: Metadata = {
  title: "Condición del Espectro Autista (CEA) - DiversaMente",
  description:
    "Estrategias psicopedagógicas y ayudas físicas para docentes de nivel inicial que trabajan con alumnos con Condición del Espectro Autista.",
};

const estrategias = [
  {
    titulo: "Comunicación Visual",
    pictograma: { id: 5898, label: "agenda visual" },
    refDUA: "Principio I - Representación (el QUÉ del aprendizaje)",
    items: [
      "Cuando el estudiante es no verbal se puede iniciar el proceso de comunicación mediante el intercambio de imágenes para solicitar objetos o expresar deseos, como primera fase de la CAA (Comunicación Aumentativa y Alternativa). Es importante que un profesional acompañe y guíe al alumno/a durante el proceso, favoreciendo que cada intento de comunicación sea comprendido y resulte efectivo. aulaabierta.arasaac.org/comunicacion_aumentativa_y_alternativa_caa | arasaac.org/aac/es",
      {
        texto:
          "Una agenda visual para un alumno con autismo es una herramienta de apoyo que organiza y muestra, mediante objetos, imágenes, dibujos, fotos, pictogramas o palabras, las actividades que realizará durante el día o en un determinado momento.",
        subitems: [
          "Por la mañana (Tiempo Futuro): Se presenta la secuencia del día anticipando lo que va a suceder (Hoy vamos a desayunar y después al jardín y después al parque y...). Esto reduce la ansiedad y organiza la jornada.",
          "Durante la actividad (Tiempo Presente): Se utiliza la agenda para ir guiando el momento actual (Ahora vamos a almorzar).",
          "Por la noche (Tiempo Pasado): Se realiza un repaso de las tareas finalizadas (Hoy fuimos al jardín y jugamos en el parque), facilitando la consolidación de la memoria y la estructuración del tiempo verbal.",
        ],
        recuadro: {
          titulo: "IMPACTO EN LA COMUNICACIÓN:",
          texto:
            "La constancia en esta dinámica favorece que el estudiante (si es verbal) incorpore parcialmente vocabulario funcional y comience a estructurar frases de manera gradual y contextualizada. Es importante que las agendas se utilicen en todos los contextos en los que participa el niño, de manera coordinada entre los diferentes profesionales, institución educativa, familia, terapistas, entre otros.",
        },
      },
    ],
    ayudasFisicas: [
      "Acompañar TODAS las instrucciones verbales con apoyos visuales simultáneos: aulaabierta.arasaac.org/materiales-caa-rutinas#next\nUtilizar pictogramas para representar visualmente el paso a paso, por ejemplo una imagen de un rompecabezas: (armar - cortar - pegar)",
      "Emplear un Marcador de posición: que puede ser un plastificado para señalizar actividad a realizar (El presente)",
      "En caso de cancelarse una actividad, cubrir la imagen con una (X) roja",
      "Se pueden conseguir pictogramas en línea, imprimir en cartulina gruesa plastificada en un tamaño de (5x5 cm), ingresando a: https://arasaac.org/pictograms/search y https://arawrite.arasaac.org",
      "Cinta de velcro en reverso de cada pictograma, para poder manipular las tarjetas. También se puede utilizar un soporte con imán.",
      "Se puede anexar en la misma agenda los refuerzos positivos: Implica agregar una imagen de algo que desea o agrada al alumno/a (Ej: un juguete, una figurita, un apego, un elogio entre otros).",
    ],
    retiro:
      "Las ayudas visuales deben retirarse gradualmente a medida que el alumno verbalice o simbolice espontáneamente sus necesidades. Comenzar reduciendo la cantidad de pictogramas disponibles y aumentando las expectativas de comunicación verbal o gestual.",
  },
  {
    titulo: "Estructuración del Entorno y Previsibilidad",
    pictograma: { id: 35653, label: "organizar" },
    refDUA: "Principio III - Implicación (el PORQUÉ del aprendizaje)",
    items: [
      "Delimitar espacios funcionales con cintas de colores diferentes en el piso (cada zona = un color específico)",
      "De ser necesario reducir estímulos sensoriales innecesarios: iluminación indirecta, mínimos adornos en paredes, mobiliario de tonos neutros",
      "Establecer rutina diaria estable con horario visual usando pictogramas en secuencia, disponibles en: arasaac.org/pictograms/search/correr",
      "Crear rincón de calma con materiales de presión profunda (colchoneta, cortina semitransparente, pelotas) y que pueda acceder cualquier niño/a",
      "Usar claves visuales para anticipar transiciones: timer visual, campana suave, canción de transición",
      "Señalizar cada zona del aula con pictograma + nombre escrito en letras claras y grandes",
    ],
    ayudasFisicas: [
      "Alfombras de diferentes colores para delimitar zonas (círculo, rincón de juegos, rincón de calma)",
      "Cintas adhesivas de colores en el piso",
      "Rincón de Calma: un rincón armado con pufs para generar contención física, que puede contar con alfombra, almohadones de distintos tamaños y textura, herramientas de Regulación y Fidgets (Elementos \"Antiestrés\"), pictograma para volver a la calma, entre otros.",
      "Timer visual grande (reloj de arena de 5 minutos o Timer Town)",
      {
        texto: "Estrategias para facilitar el cambio de espacio:",
        subitems: [
          "Mantener la rutina: Conserva el mobiliario fijo y organizado siempre que sea posible.",
          "Anticipar los cambios: Muestra imágenes y explica con palabras antes de mover al niño/a de sala o espacio.",
          "Aumentar el tiempo de forma gradual: Realiza la transición poco a poco, incrementando los minutos en el nuevo lugar con el paso de los días.",
          "Acompañamiento constante: Asegúrate de que un adulto esté presente en todo momento para brindarle seguridad.",
          "Incluir objetos de apego: Lleva juguetes, objetos preferidos o actividades que le gusten para ayudarle a adaptarse y tolerar el nuevo entorno.",
        ],
      },
    ],
    retiro:
      "La estructuración visual del entorno debe mantenerse estable. Los cambios en la rutina deben anticiparse con aviso visual con anticipación (usar cronograma de anticipación de cambios). No retirar la estructuración visual hasta que el alumno demuestre flexibilidad ante cambios inesperados.",
  },
  {
    titulo: "Apoyo Sensorial y Autorregulación",
    pictograma: { id: 38553, label: "integración sensorial" },
    refDUA: "Principio III - Implicación (el PORQUÉ del aprendizaje)",
    items: [
      "Realizar perfil sensorial individual de cada alumno para identificar hipersensibilidades e hiposensibilidades",
      "Para hipersensibilidad: ofrecer materiales de presión profunda (faja sensorial, colchoneta, pelotas antiestrés)",
      "Para hiposensibilidad: ofrecer estímulos sensoriales variados y controlados (texturas, sonidos suaves, luz intermitente)",
      "Permitir movimientos autorregulados breves y estructurados: como saltar en el lugar, balancearse, balancear los brazos, sacudir las manos entre otros. Favorece la autorregulación vestibular y propioceptiva, ayudando a modular el nivel de alerta y procesar la sobrecarga sensorial.",
      "Trabajar psicomotricidad fina con materiales sensoriales: masa pesada, arena fina, agua, botellas sensoriales",
      "A los alumnos/as con sensibilidad auditiva ofrecer auriculares con cancelación de ruido para momentos de alta demanda auditiva (actos, comedor)",
    ],
    ayudasFisicas: [
      "Pelotas antiestrés de diferentes texturas (lisa, rugosa, con púas)",
      "Faja sensorial de presión profunda (talla infantil)",
      "Colchoneta de presión profunda (tipo weighted pad)",
      "Podotactiles: alfombra de texturas variadas (lisas, ásperas, con_PINCHES suaves)",
      "Masa sensorial pesada (plastilina con arena)",
      "Arena fina en bandeja baja",
      "Botellas sensoriales (con glitter, aceite, agua de colores)",
      "Semicilindro de integración sensorial (semicírculo de espuma)",
      "Auriculares infantiles con cancelación de ruido (tipo child-sized)",
    ],
    retiro:
      "El perfil sensorial es individual y puede cambiar con el tiempo. Las ayudas sensoriales deben ajustarse según la evolución del alumno. No todas las ayudas funcionan igual para todos; respetar siempre los signos de incomodidad. El objetivo es que el alumno desarrolle estrategias internas de autorregulación.",
  },
  {
    titulo: "Interacción Social y Juego Estructurado",
    pictograma: { id: 23392, label: "jugar" },
    refDUA: "Principio III - Implicación (el PORQUÉ del aprendizaje)",
    items: [
      "Modelar interacciones sociales paso a paso usando muñecos o títeres antes de pasar a la interacción real",
      "Usar historias sociales (Social Stories™) para enseñar normas implícitas del grupo que el alumno no capta espontáneamente. aulaabierta.arasaac.org/minitutoriales-caa-elaborando-una-historia-social-con-pictogramas-2",
      "Enseñar a interpretar emociones básicas con espejo + tarjetas de emociones (pictogramas arawrite.arasaac.org)",
      "Fomentar juego funcional usando intereses especiales del alumno como punto de partida para la interacción",
      "Estructurar juego en parejas con roles claros y apoyos visuales (tablero de turnos, fichas)",
      "Usar sistemas de turnos visuales: fichas que se pasan, tablero con el nombre de quien le toca",
    ],
    ayudasFisicas: [
      "Espejo de pared sin marco para reconocer emociones en la propia cara",
      "Set de tarjetas de emociones (pictogramas ARASAAC) con velcro para tablero",
      "Muñecos o títeres de mano para modelar situaciones sociales",
      "Juegos de mesa estructurados con reglas visuales (Memory adaptado, Lotería con pictogramas)",
      "Tablero de turnos con fichas móviles",
      "Historias sociales impresas con pictogramas en secuencia",
    ],
    retiro:
      "El modelado social debe hacerse cada vez menos explícito a medida que el alumno internalice las normas. Comenzar con modelado directo, pasar a recordatorios visuales leves, y finalmente solo supervisión. El juego estructurado puede gradualmente hacerse más libre según la evolución social del alumno.",
  },
  {
    titulo: "Gestión de Conducta y Prevención",
    pictograma: { id: 39086, label: "saturado" },
    refDUA: "Principio II - Acción y Expresión (el CÓMO del aprendizaje)",
    items: [
      "Realizar análisis funcional de conducta: identificar antecedentes, conducta observable y consecuentes",
      "Prevenir conductas desafiantes ofreciendo sistemas de elección visual (carpeta de elección con opciones). Tener en cuenta que las opciones sean en referencia a la actividad a realizar y las mismas deben ser planificadas según sus gustos e intereses.",
      "Implementar sistema de economía de fichas con refuerzo visual inmediato y concreto",
      "Usar semáforo de conducta visual (verde=todo bien, amarillo=tener cuidado, rojo=detenerse)",
      "Enseñar autorregulación con técnica de respiración usando un pictograma (respirar)",
      "Anticipar cambios en la rutina con aviso visual con suficiente anticipación (cronograma de anticipación)",
    ],
    ayudasFisicas: [
      "Los adultos deben identificar y usar distintos tipos de refuerzos para mantener el interés, o la motivación, y así fomentar conductas positivas o aprendizajes nuevos. Un refuerzo positivo ocurre cuando después de una conducta se presenta algo agradable o deseado. Metodología: Motivación y Refuerzos.",
      "Timer visual (reloj de arena de 3 minutos o Timer Town para anticipar fin de actividades)",
      "Tablero de economía de fichas con stickers o fichas intercambiables",
      "Semáforo de conducta de三色 (verde-amarillo-rojo) en cartulina",
      "Carpeta de elección con pictogramas de actividades disponibles",
      "Emplear Pictograma de respirar.",
      "Lista visual de pasos para calmarse (numerada con pictogramas)",
    ],
    retiro:
      "Las conductas desafiantes son comunicaciones; siempre buscar la función de la conducta antes de intervenir. El sistema de fichas debe reducirse gradualmente: primero aumentar la cantidad de conductas necesarias para ganar una ficha, luego espaciar los refuerzos, y finalmente usar refuerzo social (halago, sonrisa) como recompensa principal.",
  },
  {
    titulo: "Adaptaciones Curriculares y Evaluación",
    pictograma: { id: 31290, label: "adaptación curricular" },
    refDUA: "Principio II - Acción y Expresión (el CÓMO del aprendizaje)",
    items: [
      "Simplificar consignas: dar una instrucción a la vez con vocabulario concreto y familiar",
      "Dividir tareas en micro-pasos con apoyos visuales numerados para cada paso. aulaabierta.arasaac.org/materiales-caa-rutinas#next",
      "Respetar tiempos de procesamiento: no presionar, ofrecer espera activa con actividad alternativa",
      "Incorporar intereses especiales del alumno como motivadores en todas las actividades curriculares, para que anticipen que culminada la propuesta accederán al refuerzo positivo deseado",
      "Usar materiales concretos y manipulativos antes de pasar a representaciones abstractas",
      "Evaluar con rúbricas descriptivas cualitativas, no con calificaciones numéricas comparativas",
    ],
    ayudasFisicas: [
      "Durante los momentos de formación y saludo a la bandera, el estudiante requiere la contención física de un adulto (apoyo de mano sobre mano) y el uso de herramientas de autorregulación o anticipación visual para prevenir estados de desregulación y favorecer su participación paulatina.",
      "Graduar las actividades evaluando la tolerancia individual, si surge rechazo o molestia, utilizar pautas de SENSIBILIZACIÓN/DESENSIBILIZACIÓN progresiva para facilitar el procesamiento de texturas, temperaturas, colores, olores.",
      "Implementar apoyos visuales y modelado directo en destrezas motoras finas y gruesas, desvaneciendo el apoyo de forma gradual hasta lograr la independencia del estudiante.",
      "Lápices gruesos o adaptadores de agarre para facilitar la prensión",
      "Contar con tijeras adaptadas en un primer momento.",
      "En el uso del cuaderno, emplear líneas superior e inferior más amplia que un renglón para delimitar cada letra al realizar sus primeros trazos.",
      "Utilizar textos con tipografía accesible (mínimo 14 ptos), espaciado claro y soporte visual (imágenes y pictogramas por párrafos) para optimizar la comprensión lectora.",
      "Material concreto para conteo y clasificación (fichas, cubos, aros)",
      "Cronómetro visual para anticipar tiempos de actividad",
    ],
    retiro:
      "Las adaptaciones curriculares deben revisarse periódicamente. A medida que el alumno avance, reducir gradualmente los apoyos: primero simplificar menos los materiales, luego ofrecer tiempos más cortos, y finalmente integrar al ritmo del grupo con apoyos mínimos. Documentar los avances para ajustar las adaptaciones.",
  },
];

const COLORES_TITULO = [
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
];

const ROTACIONES_SECCION = [0, 90, 180, 270];

function PiezasLateralesInteraccion() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 hidden xl:block"
    >
      <div
        className="absolute top-0 bottom-0 flex flex-col justify-around items-center"
        style={{ left: -208 }}
      >
        {ROTACIONES_SECCION.map((rot, i) => (
          <Pieza
            key={`izq-${i}`}
            variante={i}
            color={i}
            rotacion={rot}
            indice={200 + i}
            tam={70}
          />
        ))}
      </div>
      <div
        className="absolute top-0 bottom-0 flex flex-col justify-around items-center"
        style={{ right: -140 }}
      >
        {ROTACIONES_SECCION.map((rot, i) => (
          <Pieza
            key={`der-${i}`}
            variante={i + 1}
            color={3 - i}
            rotacion={rot}
            indice={210 + i}
            tam={70}
          />
        ))}
      </div>
    </div>
  );
}

export default function AutismoPage() {
  return (
    <div className="flex flex-col items-center relative">
      <PiezasRompecabezas extrasZonaInferior />
      <section className="max-w-5xl mx-auto px-4 py-10 w-full relative z-10">
        <h2 className="text-2xl font-bold mb-6 mt-6 ml-12" aria-label="Empezamos:">
          {"Empezamos:".split("").map((letra, i) => (
            <span key={i} style={{ color: COLORES_TITULO[i % COLORES_TITULO.length] }}>
              {letra}
            </span>
          ))}
        </h2>
        <div className="bg-white rounded-xl p-6 mb-8 border border-card-border shadow-sm">
          <h2 className="font-bold text-lg mb-3 text-accent-blue">
            Marco de Referencia: Diseño Universal para el Aprendizaje (DUA)
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            El DUA es un marco pedagógico basado en neurociencia que propone
            eliminar barreras al aprendizaje ofreciendo múltiples formas de:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-200">
              <p className="font-semibold text-accent-blue text-sm mb-1">
                1. Representación (el QUÉ)
              </p>
              <p className="text-xs text-gray-600">
                Presentar información de diversas maneras: visual, auditiva,
                táctil, con objetos de referencia.
              </p>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-200">
              <p className="font-semibold text-accent-blue text-sm mb-1">
                2. Acción y Expresión (el CÓMO)
              </p>
              <p className="text-xs text-gray-600">
                Permitir que los alumnos demuestren su aprendizaje de diferentes
                formas: oral, escrita, con pictogramas, con acciones.
              </p>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-200">
              <p className="font-semibold text-accent-blue text-sm mb-1">
                3. Implicación (el PORQUÉ)
              </p>
              <p className="text-xs text-gray-600">
                Motivar e involucrar a todos los alumnos ofreciendo opciones que
                se conecten con sus intereses y necesidades.
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 italic">
            Referencia: CAST (2018). Universal Design for Learning Guidelines
            version 2.2.
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-foreground">
          Estrategias Psicopedagógicas y Apoyos Integrales
        </h2>

        <div className="space-y-8">
          {estrategias.map((seccion) => (
            <div
              key={seccion.titulo}
              className={
                seccion.titulo === "Interacción Social y Juego Estructurado"
                  ? "relative"
                  : undefined
              }
            >
              {seccion.titulo === "Interacción Social y Juego Estructurado" && (
                <PiezasLateralesInteraccion />
              )}
              <div className="bg-white rounded-xl border border-card-border shadow-sm overflow-hidden">
              <div className="p-6 pb-4">
                <div className="flex flex-col lg:flex-row items-start gap-4 mb-3">
                  <Pictograma
                    id={seccion.pictograma.id}
                    label={seccion.pictograma.label}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-accent-blue">
                      {seccion.titulo}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {seccion.refDUA}
                    </p>
                  </div>
                  {seccion.titulo ===
                    "Adaptaciones Curriculares y Evaluación" && (
                    <div className="w-full lg:w-[45%] shrink-0">
                      <BuscadorAdaptaciones />
                    </div>
                  )}
                </div>

                <ul className="space-y-2 mt-4">
                  {seccion.items.map((item) => {
                    const esCompuesto = typeof item === "object";
                    const texto = esCompuesto ? item.texto : item;
                    const subitems = esCompuesto ? item.subitems : undefined;
                    const recuadro = esCompuesto ? item.recuadro : undefined;
                    return (
                      <li
                        key={texto}
                        className="text-sm text-gray-700 flex items-start gap-2"
                      >
                        <span className="text-accent-green mt-0.5 flex-shrink-0">
                          &#x2713;
                        </span>
                        <div className="flex-1">
                          <ArasaacLink text={texto} />
                          {subitems && (
                            <ul className="mt-2 ml-5 space-y-1.5 list-disc marker:text-accent-blue">
                              {subitems.map((subitem) => (
                                <li
                                  key={subitem}
                                  className="text-sm text-gray-600"
                                >
                                  <ArasaacLink text={subitem} />
                                </li>
                              ))}
                            </ul>
                          )}
                          {recuadro && (
                            <div className="mt-3 bg-green-50 border-2 border-green-700 rounded-lg p-3">
                              <p className="text-sm text-gray-700 leading-relaxed">
                                <strong className="text-green-800">
                                  {recuadro.titulo}
                                </strong>{" "}
                                {recuadro.texto}
                              </p>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="p-6 pt-4 border-t border-gray-100">
                <h4 className="font-semibold text-sm text-gray-700 mb-2">
                  AYUDAS E IMPLEMENTACIÓN:
                </h4>
                {seccion.titulo === "Comunicación Visual" && (
                  <p className="text-sm text-gray-600 mb-2" dir="ltr">
                    <ArasaacLink text="Ver Agendas aulaabierta.arasaac.org/minitutoriales-caa-elaborando-una-agenda-visual-con-pictogramas las actividades realizadas pueden darse vuelta o tapar cada una de ellas con una cartulina u otro material para indicar que la misma culminó." />
                  </p>
                )}
                <ul className="text-sm text-gray-600 space-y-1 mb-4 list-disc pl-5" dir="ltr">
                  {seccion.ayudasFisicas.map((ayuda) => {
                    const esObjeto = typeof ayuda !== "string";
                    const textoAyuda = esObjeto ? ayuda.texto : ayuda;
                    return (
                      <li
                        key={textoAyuda}
                        style={{ whiteSpace: "pre-line" }}
                      >
                        <ArasaacLink text={textoAyuda} />
                        {esObjeto && ayuda.subitems && (
                          <ul className="mt-2 ml-5 space-y-1.5 list-disc marker:text-accent-blue">
                            {ayuda.subitems.map((subitem) => (
                              <li
                                key={subitem}
                                className="text-sm text-gray-600"
                              >
                                <ArasaacLink text={subitem} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="bg-amber-100 p-3 rounded-lg border border-amber-400">
                  <p className="text-xs font-semibold text-amber-700 mb-1">
                    Retiro paulativo de ayudas:
                  </p>
                  <p className="text-xs text-amber-600 leading-relaxed">
                    {seccion.retiro}
                  </p>
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>

        <ArasaacAttribution />

        <div className="mt-8 bg-white rounded-xl border border-card-border p-6 shadow-sm">
          <h2 className="font-bold text-lg text-accent-blue mb-3">
            Referencias y lecturas recomendadas
          </h2>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>
              &bull; American Psychiatric Association (2013). DSM-5: Manual
              Diagn&oacute;stico y Estad&iacute;stico de los Trastornos
              Mentales.
            </li>
            <li>
              &bull; CAST (2018). Universal Design for Learning Guidelines
              version 2.2.
            </li>
            <li>
              &bull; AEDIN - Asociaci&oacute;n en Defensa del Infante
              Neurol&oacute;gico. Curso de Posgrado en Tecnolog&iacute;a
              Asistiva.
            </li>
            <li>
              &bull;{" "}
              <a
                href="https://arasaac.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-blue underline font-semibold hover:text-primary transition-colors"
              >
                ARASAAC
              </a>{" "}
              - Pictogramas de Comunicaci&oacute;n Aumentativa. Gobierno de
              Arag&oacute;n.
            </li>
            <li>
              &bull; PECS - Picture Exchange Communication System. Pyramid
              Educational Consultants.
            </li>
            <li>
              &bull; Schramm, R. <em>Motivation and Reinforcement: Turning the
              Tables on Autism</em>.
            </li>
            <li>
              &bull; TEACCH - Treatment and Education of Autistic and Related
              Communication Handicapped Children (referencia internacional sobre
              el antiguo nombre TEA).
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
