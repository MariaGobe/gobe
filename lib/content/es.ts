import type { SiteContent } from "./types";

export const es: SiteContent = {
  locale: "es",
  meta: {
    title: "Gobe — Estudio de diseño creativo",
    description:
      "Gobe es un estudio boutique de diseño que trabaja en la intersección entre cultura, estrategia y sistemas digitales.",
  },
  nav: {
    logo: "GOBE",
    work: "Work",
    studio: "Studio",
    talk: "Talk",
    switchTo: { label: "EN", href: "/en" },
  },
  cover: {
    kicker: "GOBE",
    line: "GO + BE. Always in motion",
    hint: "desliza",
    creditLabel: ["COVER", "ISSUE 01", "COVER DESIGN: GOBE GIRLS", "2027"],
  },
  home: {
    eyebrow: "Quiénes somos",
    heading: "Organized Chaos.",
    lede: "Somos un estudio boutique de diseño que conecta cultura, estrategia y sistemas digitales para construir identidades a medida y lenguajes visuales con estructura, pensamiento crítico y espacio para la imperfección humana. Trabajamos desde el Antimarketing, con el tiempo y el criterio que cada proyecto necesita.",
    capabilities: [
      "Branding",
      "Digital",
      "Graphic Design",
      "Web",
      "Apps",
      "AI",
      "Mentoring",
      "Better processes.",
    ],
  },
  work: {
    eyebrow: "Selected Work",
    heading: "Proyectos",
    lede: "Ningún proyecto usa exactamente la misma plantilla. El tipo de trabajo que hicimos dicta cómo se presenta.",
    items: [
      {
        idx: "01",
        stamp: "Dirección Creativa + Producción",
        title: "WITeam 2026",
        slug: "witeam26",
        description:
          "Dirección creativa y de arte para la convención insignia de TEAM México (distribuidor tecnológico). Autoría de la narrativa, concepto ganador del concurso frente a otras agencias, desarrollo del key visual «Rizoma», sistema de diseño completo y coordinación de producción para más de 40 piezas físicas y digitales.",
        treatment: "De un concurso ganado a un sistema que se lee — y se repite — en más de 40 piezas.",
        image: "/images/work-witeam26.jpg",
        imageAlt: "WITeam26, Lisboa 2026: save the date con el key visual «Rizoma»",
        tags: ["Branding", "Graphic Design", "Digital"],
        body: [
          {
            type: "text",
            text: "WITeam26 es la convención insignia de TEAM México, distribuidor tecnológico, para su edición de 2026 en Lisboa. Ganamos el concurso de concepto frente a otras agencias con una idea central: tratar el propio evento como un sistema que se lee, no que se explica. Autoría de la narrativa y dirección creativa y de arte de todo el proyecto.",
          },
          {
            type: "image",
            src: "/images/work-witeam26-keyvisual.jpg",
            alt: "Key visual «Rizoma»: una forma orgánica y ramificada sobre una retícula, bajo el claim «Read the System»",
          },
          {
            type: "text",
            text: "De ahí nace «Rizoma», el key visual del evento: una forma blanca y traslúcida que crece sin un centro único, ramificándose como el propio sistema que representa — comportamiento, lógica no lineal, criterios de decisión. A partir de ahí desarrollamos un sistema de diseño completo que se repite, y se adapta, en cada aplicación.",
          },
          {
            type: "image",
            src: "/images/work-witeam26-acreditacion.jpg",
            alt: "El key visual «Rizoma» aplicado al espacio físico de la convención, en la zona de acreditación",
          },
          {
            type: "text",
            text: "Coordinamos la producción de más de 40 piezas físicas y digitales bajo este mismo sistema: desde la señalética y el muro de acreditación en el propio espacio del evento hasta el save the date, aplicado a la web y a los formatos de escritorio y móvil.",
          },
          {
            type: "image",
            src: "/images/work-witeam26-web.jpg",
            alt: "Save the date de WITeam26 aplicado a web, escritorio y móvil",
          },
        ],
      },
      {
        idx: "02",
        stamp: "Branding",
        title: "ARV",
        slug: "arv",
        description:
          "Arrive es una compañía de software estadounidense que ha creado un sistema operativo con IA para despachos de contabilidad. ARV es su brazo operativo: firmas de contabilidad que operan entre sí bajo un mismo estándar, yendo más allá de la contabilidad hacia operaciones, marketing, tecnología, finanzas y M&A.\n\nPara ARV desarrollamos la identidad de marca completa: logotipo, sistema de color, tipografía, y su aplicación a redes sociales, plantillas de presentación y piezas impresas (tarjetas, camisetas, bolsas de tela), documentado todo en sus propias brand guidelines.\n\nEl logotipo es un único gesto: dos cuñas espejadas que comparten una diagonal, y que se leen como A, R y V al mismo tiempo — el nombre entero cabe en una sola forma. La paleta es casi monocroma (negro, grafito, blanco) con un verde que aparece solo una vez por composición, y una única tipografía, Open Sans, recorre todo el sistema para mantenerlo preciso y calmado.",
        treatment: "Dos cuñas y una diagonal que se leen como A, R y V al mismo tiempo.",
        image: "/images/work-arv.gif",
        imageAlt: "Logotipo animado de ARV sobre fondo verde",
        tags: ["Branding", "Graphic Design"],
        links: [{ label: "arvfirm.com", href: "https://arvfirm.com/" }],
        gallery: [
          {
            src: "/images/work-arv-family.jpg",
            alt: "Las marcas Arrive y ARV lado a lado: Arrive, el software, y ARV, su brazo operativo",
          },
          {
            src: "/images/work-arv-process.jpg",
            alt: "Tablero de exploración del logotipo de ARV",
          },
          {
            src: "/images/work-arv-logo-system.jpg",
            alt: "Sistema del logotipo de ARV: lockup, versiones de color y tamaño mínimo",
          },
          {
            src: "/images/work-arv-physical.jpg",
            alt: "Aplicaciones físicas de ARV: camiseta, bolsa de tela y tarjeta de visita",
          },
        ],
      },
      {
        idx: "03",
        stamp: "Branding",
        title: "Sigesa",
        slug: "sigesa",
        description:
          "Branding completo para Sigesa: logotipo, identidad visual y guidelines de marca, aplicados a piezas gráficas, plantillas de Word y PowerPoint y a su propia web. Con los años, esa web fue perdiendo coherencia — y volvimos para ponerla al día con un rediseño completo.",
        treatment: "De una web que había perdido su identidad a una que vuelve a sonar a Sigesa.",
        image: "/images/work-sigesa.png",
        imageAlt: "Logotipo de Sigesa",
        tags: ["Branding", "Graphic Design", "Web"],
        body: [
          {
            type: "text",
            text: "Sigesa llegó como un proyecto de branding completo: logotipo, identidad visual y guidelines de marca, aplicados a piezas gráficas, plantillas de Word y PowerPoint y a su propia web.",
          },
          {
            type: "image",
            src: "/images/work-sigesa-before.jpg",
            alt: "La web de Sigesa antes del rediseño",
          },
          {
            type: "text",
            text: "Con los años, esa web fue perdiendo identidad: errores funcionales, tiempos de carga elevados y una navegación poco intuitiva. Volvimos para ponerle orden — recuperar la coherencia y reforzar la marca con una experiencia más clara, visual y eficiente. No se trataba solo de actualizar la web, sino de hacer evolucionar la marca manteniendo su esencia, con una imagen renovada: profesional, sólida, tecnológica y con visión de futuro.",
          },
          {
            type: "image",
            src: "/images/work-sigesa-elementos.jpg",
            alt: "Nuevos elementos visuales de Sigesa: degradado, malla y formas orgánicas",
          },
          {
            type: "text",
            text: "El nuevo diseño recupera el blanco como fondo neutro para dar protagonismo al azul corporativo, con un hero que destaca el mensaje principal sin necesidad de hacer scroll. Organizamos las soluciones de Sigesa — Enara, Visual Cost y Micromedex — en tres bloques claros, explicamos con sencillez quién confía en la marca (hospitales, gobiernos regionales, aseguradoras) y cerramos la página con una llamada a la acción, siempre recordando que se trata de una web informativa cuyo propósito es generar interés y establecer conexiones, no vender directamente.",
          },
          {
            type: "image",
            src: "/images/work-sigesa-nueva-web.jpg",
            alt: "Nueva web de Sigesa, con el mensaje principal y los indicadores de experiencia",
          },
        ],
      },
      {
        idx: "04",
        stamp: "Digital",
        title: "Sigesa Formación",
        slug: "sigesa-formacion",
        description:
          "Después de varios años trabajando con Sigesa, detectamos una necesidad: ¿cómo aliviar la carga de soporte técnico? Desarrollamos su propio portal de formación — grabación de vídeos, elaboración de cursos, tests — para que los usuarios pudieran resolver dudas sin depender siempre de soporte.",
        treatment: "Un portal de formación propio para que el soporte técnico dejara de ser un cuello de botella.",
        image: "/images/work-sigesa-formacion.png",
        imageAlt: "Logotipo de Sigesa Formación sobre fondo azul",
        tags: ["Digital", "Web", "Better processes"],
        links: [{ label: "formacion2.sigesa.com", href: "https://formacion2.sigesa.com/" }],
      },
      {
        idx: "05",
        stamp: "Branding",
        title: "Sploro",
        slug: "sploro",
        description:
          "Rebranding de Sploro: unificación de la marca principal y sus submarcas bajo un mismo sistema visual, con aplicaciones, plantillas y brand guidelines.",
        treatment: "Una marca y varias submarcas, hablando por fin el mismo idioma visual.",
        image: "/images/work-sploro.gif",
        imageAlt: "Logotipo animado de Sploro",
        tags: ["Branding", "Graphic Design"],
        body: [
          {
            type: "text",
            text: "Sploro es una consultora de innovación especializada en proyectos financiados por la UE y en cascade funding, que ayuda a organizaciones a moverse por Horizon Europe y otros mecanismos de financiación. Diseñamos una arquitectura de marca híbrida: Sploro como marca madre — la que lleva la visión estratégica y la identidad general — y dos submarcas, Kronis y Cascade Funding, cada una con su propia personalidad y función, pero siempre conectadas a la marca madre. Un equilibrio entre unidad y diferenciación que deja espacio para seguir creciendo.",
          },
          {
            type: "image",
            src: "/images/work-sploro-brand-architecture.jpg",
            alt: "Diagrama de la arquitectura de marca híbrida: Sploro, Kronis y Cascade Funding",
          },
          {
            type: "text",
            text: "Documentamos todo el sistema en un brand guidelines completo para 2026 — uno para Sploro y uno para cada submarca, más tipografía y elementos gráficos compartidos — y lo llevamos a cada aplicación real que el equipo necesitaba, desde plantillas hasta el propio business deck de la compañía.",
          },
          {
            type: "image",
            src: "/images/work-sploro-guidelines-cover.jpg",
            alt: "Portada del Brand Guidelines 2026 de Sploro, Kronis y Cascade Funding",
          },
          {
            type: "text",
            text: "Para que el sistema no se quedara solo en un PDF, lo aplicamos también al business deck real de Sploro — stats, servicios, propuesta de valor — y montamos un Branding Hub online donde el equipo y sus partners pueden consultar siempre la versión actualizada de la marca, su arquitectura y todas sus aplicaciones.",
          },
          {
            type: "image",
            src: "/images/work-sploro-business-deck.jpg",
            alt: "Business deck de Sploro aplicando el nuevo sistema de marca",
          },
          {
            type: "image",
            src: "/images/work-sploro-branding-hub.jpg",
            alt: "Branding Hub online de Sploro, con la marca, su arquitectura y sus aplicaciones",
          },
        ],
      },
      {
        idx: "06",
        stamp: "Graphic Design",
        title: "Sploro Book",
        slug: "sploro-book",
        description:
          "Diseño editorial para Sploro: ilustración, infografías y artes finales listos para impresión. 44 páginas que cuentan su propia historia, de la idea al mercado.",
        treatment: "De la idea al mercado, contado en papel.",
        image: "/images/work-sploro-book.png",
        imageAlt: "Portada del libro editorial de Sploro",
        tags: ["Graphic Design"],
        body: [
          {
            type: "text",
            text: "«From Idea to Market: The Digital Journey of European Innovation» es un libro editorial de 44 páginas que diseñamos para Sploro — ilustración, infografías y artes finales listos para impresión, organizados en capítulos que cuentan su propia historia: de digitalizar el proceso al ecosistema que han construido y al futuro que están creando.",
          },
          {
            type: "image",
            src: "/images/work-sploro-book-mockup.jpg",
            alt: "Maqueta del libro de Sploro, cerrado y abierto por dentro",
          },
          {
            type: "text",
            text: "Creamos un personaje ilustrado recurrente — un explorador cuyos prismáticos son, en realidad, botones de play — para guiar al lector por todo el libro, desde la portada hasta cada apertura de capítulo. Lo desarrollamos primero a mano, a través de bocetos, antes de convertirlo en ilustración final.",
          },
          {
            type: "image",
            src: "/images/work-sploro-book-sketch-layouts.jpg",
            alt: "Bocetos de las primeras composiciones e ilustraciones del libro",
          },
          {
            type: "image",
            src: "/images/work-sploro-book-sketch-character.jpg",
            alt: "Boceto a mano del personaje explorador del libro",
          },
          {
            type: "text",
            text: "Cada capítulo abre con una ilustración a toda página propia, construyendo un pequeño universo alrededor del propio ecosistema de Sploro — planetas, un cohete con el nombre de Kronis, exploradores encontrando su camino.",
          },
          {
            type: "image",
            src: "/images/work-sploro-book-illustration.jpg",
            alt: "Ilustración a toda página de un capítulo del libro, con un cohete y un planeta",
          },
          {
            type: "text",
            text: "Llevamos todo esto hasta el arte final listo para imprenta: un índice claro y páginas de contenido que combinan el propio conocimiento de Sploro — como el papel de su equipo de consultoría junto a sus herramientas automatizadas — con estas mismas ilustraciones.",
          },
          {
            type: "image",
            src: "/images/work-sploro-book-toc.jpg",
            alt: "Índice del libro de Sploro",
          },
          {
            type: "image",
            src: "/images/work-sploro-book-spread.jpg",
            alt: "Página de contenido del libro, con texto e ilustración de un explorador",
          },
        ],
      },
      {
        idx: "07",
        stamp: "Brand + Comms",
        title: "Horus ML",
        slug: "horus-ml",
        description:
          "El proyecto que mejor comunica la filosofía de Gobe: la comunicación no fabrica personalidad, la revela. Branding completo, diseño y desarrollo web, comunicación en redes, estrategia y piezas creativas, aplicaciones, plantillas y vídeos.",
        treatment: "Cita/manifiesto corto integrado en la composición + piezas de marca y comunicación.",
        image: "/images/work-horusml.gif",
        imageAlt: "Logotipo animado de Horus ML",
        tags: ["Branding", "Web", "Graphic Design"],
      },
      {
        idx: "08",
        stamp: "Apps",
        title: "Horus Hydro",
        slug: "horus-hydro",
        description:
          "Diseño de la interfaz de Horus Hydro, una app para smartwatch que monitoriza la hidratación de pacientes.",
        treatment: "Hidratación monitorizada desde la muñeca, en tiempo real.",
        image: "/images/work-horus-hydro.png",
        imageAlt: "Interfaz de Horus Hydro en un smartwatch",
        tags: ["Apps", "Digital"],
      },
      {
        idx: "09",
        stamp: "Branding + AI",
        title: "AI4Teen",
        slug: "ai4teen",
        description:
          "AI4Teen es uno de los proyectos de Horus: una herramienta de detección de la depresión en adolescentes, con identidad de marca propia.",
        treatment: "Una identidad propia para una herramienta que detecta lo que a veces cuesta ver.",
        image: "/images/work-ai4teen.png",
        imageAlt: "Logotipo de AI4Teen",
        tags: ["Branding", "AI"],
      },
      {
        idx: "10",
        stamp: "Branding + AI",
        title: "Aitheroscope",
        slug: "aitheroscope",
        description:
          "Aitheroscope, otro proyecto de Horus: detección de aterosclerosis a través de un escáner de retina, con identidad de marca propia.",
        treatment: "Un escáner de retina que detecta lo que no se ve a simple vista.",
        image: "/images/work-aitheroscope.png",
        imageAlt: "Logotipo de Aitheroscope",
        tags: ["Branding", "AI"],
      },
      {
        idx: "11",
        stamp: "Brand + Product",
        title: "Zazú Asesor Virtual",
        slug: "zazu",
        description:
          "Zazú llegó con la marca ya pensada: nuestro cliente tenía claros los colores y tenía claro que quería una mascota, un robot con aire \"cute\" que hiciera cercana la idea de un asesor fiscal. Nuestro trabajo fue darle forma a esa idea — diseñar y modelar a Zeta en 3D, construir su identidad visual y lanzar un asistente virtual capaz de resolver dudas fiscales rápidas.\n\nLo que empezó como un asistente fue creciendo con el propio proyecto. Hoy Zeta sostiene ZAZÚ+, una plataforma completa que optimiza el trabajo interno del despacho y añade un servicio extra para sus clientes: un asesor avanzado que resuelve cualquier duda con todo detalle, y una comunidad de más de 100 profesionales que llevan el sello de ser clientes de Zazú — los mejores clientes del mundo. El proyecto no ha dejado de crecer desde entonces.",
        treatment: "De un asistente que resolvía dudas rápidas a una plataforma con comunidad propia.",
        image: "/images/work-zazu.gif",
        imageAlt: "Zazú, Asesor Virtual — mascota robot animada",
        tags: ["Branding", "Digital", "Apps", "Better processes"],
        body: [
          {
            type: "text",
            text: "Zazú llegó con la marca ya pensada: nuestro cliente tenía claros los colores y tenía claro que quería una mascota, un robot con aire \"cute\" que hiciera cercana la idea de un asesor fiscal. Nuestro trabajo fue darle forma a esa idea — diseñar y modelar a Zeta en 3D, construir su identidad visual y lanzar un asistente virtual capaz de resolver dudas fiscales rápidas.",
          },
          {
            type: "image",
            src: "/images/work-zazu-sketch.jpg",
            alt: "Boceto a mano del primer concepto de Zeta, la mascota de Zazú",
          },
          {
            type: "image",
            src: "/images/work-zazu-3d-model.jpg",
            alt: "Modelado 3D interactivo de Zeta en el editor de animación",
          },
          {
            type: "text",
            text: "Lo que empezó como un asistente fue creciendo con el propio proyecto. Hoy Zeta sostiene ZAZÚ+, una plataforma completa que optimiza el trabajo interno del despacho y añade un servicio extra para sus clientes: un asesor avanzado que resuelve cualquier duda con todo detalle, y una comunidad de más de 100 profesionales que llevan el sello de ser clientes de Zazú — los mejores clientes del mundo. El proyecto no ha dejado de crecer desde entonces.",
          },
          {
            type: "image",
            src: "/images/work-zazu-homepage.jpg",
            alt: "Página de inicio de Zazú con Zeta, el asesor fiscal virtual",
          },
          {
            type: "image",
            src: "/images/work-zazu-platform.jpg",
            alt: "Panel de la plataforma ZAZÚ+, con vencimientos fiscales y el Asesor Virtual",
          },
          {
            type: "image",
            src: "/images/work-zazu-community.jpg",
            alt: "Comunidad ZAZÚ+, directorio de profesionales colaboradores",
          },
        ],
      },
      {
        idx: "12",
        stamp: "Branding",
        title: "Movilex",
        slug: "movilex",
        description:
          "Movilex es una empresa española de gestión de residuos que necesitaba abrirse al mercado europeo. El encargo inicial era un rebranding, pero antes de tocar el logo hicimos un benchmark de marcas del sector a nivel español y europeo.\n\nEse análisis reveló un patrón: todo el sector recurre al mismo código visual — verde, hojas, naturaleza — como atajo para parecer sostenible. Es un lenguaje gastado por sobreuso, y no ayudaba a Movilex a competir en un mercado más amplio y exigente. Así que propusimos romper con él: sustituir el verde por azul, alejando la marca del greenwashing habitual del sector y acercándola a un posicionamiento más amplio y contemporáneo, coherente con su ambición de crecer fuera de España.\n\nLa propuesta no se quedó en un cambio de color — implicaba replantear cómo el sector entero se presenta a sí mismo, y fue precisamente ese enfoque el que convenció al CEO.\n\nA partir de ahí desarrollamos un sistema de marca completo: nuevo logotipo minimalista, paleta de color, iconografía y dirección de fotografía, documentado en un brandbook de 113 páginas junto con dos dossieres comerciales. El sistema se aplicó a todos los soportes reales de la operación — lonas de camiones, uniformes, fábricas, oficinas y materiales digitales — implementado junto al equipo interno de la empresa.\n\nEl trabajo de discurso y narrativa de marca lo desarrolló un especialista en branding verbal; todo el desarrollo visual, de principio a fin, fue responsabilidad propia.",
        treatment: "Todo el sector del reciclaje usa el mismo verde. Nosotras propusimos azul.",
        image: "/images/work-movilex.png",
        imageAlt: "Rótulo de Movilex en fachada industrial",
        tags: ["Branding", "Graphic Design"],
        body: [
          {
            type: "text",
            text: "Movilex es una empresa española de gestión de residuos que necesitaba abrirse al mercado europeo. El encargo inicial era un rebranding, pero antes de tocar el logo hicimos un benchmark de marcas del sector a nivel español y europeo.",
          },
          {
            type: "text",
            text: "Ese análisis reveló un patrón: todo el sector recurre al mismo código visual — verde, hojas, naturaleza — como atajo para parecer sostenible. Es un lenguaje gastado por sobreuso, y no ayudaba a Movilex a competir en un mercado más amplio y exigente. Así que propusimos romper con él: sustituir el verde por azul, alejando la marca del greenwashing habitual del sector y acercándola a un posicionamiento más amplio y contemporáneo, coherente con su ambición de crecer fuera de España.",
          },
          {
            type: "image",
            src: "/images/work-movilex-logo-colorways.jpg",
            alt: "Logotipo de Movilex en sus versiones azul, verde y oscura",
          },
          {
            type: "text",
            text: "La propuesta no se quedó en un cambio de color — implicaba replantear cómo el sector entero se presenta a sí mismo, y fue precisamente ese enfoque el que convenció al CEO.",
          },
          {
            type: "image",
            src: "/images/work-movilex-icon-colorways.jpg",
            alt: "Icono de Movilex en sus versiones azul, verde y oscura",
          },
          {
            type: "text",
            text: "A partir de ahí desarrollamos un sistema de marca completo: nuevo logotipo minimalista, paleta de color, iconografía y dirección de fotografía, documentado en un brandbook de 113 páginas junto con dos dossieres comerciales.",
          },
          {
            type: "image",
            src: "/images/work-movilex-palette.jpg",
            alt: "Paleta de color de Movilex, con las gamas verde, azul y gris",
          },
          {
            type: "text",
            text: "El sistema se aplicó a todos los soportes reales de la operación — lonas de camiones, uniformes, fábricas, oficinas y materiales digitales — implementado junto al equipo interno de la empresa.",
          },
          {
            type: "image",
            src: "/images/work-movilex-office.jpg",
            alt: "Aplicación de la marca Movilex en la recepción de una oficina",
          },
          {
            type: "image",
            src: "/images/work-movilex-social.jpg",
            alt: "Aplicación de la marca Movilex en publicaciones de redes sociales",
          },
          {
            type: "text",
            text: "El trabajo de discurso y narrativa de marca lo desarrolló un especialista en branding verbal; todo el desarrollo visual, de principio a fin, fue responsabilidad propia.",
          },
        ],
      },
      {
        idx: "13",
        stamp: "Impacto social",
        title: "Inspira STEAM",
        slug: "inspira-steam",
        description:
          "Un programa de mentoría liderado por Mari Luz Guenaga desde la Universidad de Deusto, que acerca la ciencia y la tecnología a chicas de 6º de primaria y 1º de la ESO, con mujeres profesionales de la ciencia y la tecnología como mentoras — trabajando directamente la brecha de género en STEAM. Llevamos años colaborando: rebranding completo, la web entera rehecha, un cuaderno impreso para el Día de la Niña y la Mujer en la Ciencia, y la edición de vídeos donde esas profesionales cuentan su propia experiencia. También rediseñamos la web de Galaxia, un proyecto hermano dentro del mismo universo STEAM.",
        treatment:
          "Mini caso de estudio con varios formatos a la vez (marca, web, pieza impresa, vídeo) — el arco de una colaboración de varios años.",
        image: "/images/work-inspirasteam.gif",
        imageAlt: "Logotipo animado de Inspira STEAM",
        tags: ["Branding", "Web", "Graphic Design"],
        links: [
          { label: "inspirasteam.net", href: "https://inspirasteam.net/" },
          { label: "Galaxia", href: "https://galaxia.steam.eus/es/" },
        ],
      },
      {
        idx: "14",
        stamp: "Branding + Mentoring",
        title: "Peticlín",
        slug: "peticlin",
        description:
          "Conocí a Henar, la creadora de Peticlín, en una edición de Santander X Explorer. Coincidimos en algunas charlas y grupos de WhatsApp y conectamos enseguida.\n\nNecesitaba una imagen de marca —logo, paleta de colores, tipografía— para seguir avanzando con su proyecto, pero no podía permitirse contratar ese servicio en una fase tan inicial. Yo tenía varios proyectos en marcha y no siempre puedo trabajar gratis, así que le propuse un taller de dos horas para crear juntas un \"branding de guerrilla\". Cada una llevó referencias e ideas, compartimos un archivo de Figma, y la sesión supo más a café virtual entre amigas que a reunión de trabajo. De ahí salieron un logo, un icono, unas fuentes y una paleta de color.\n\nCon esa base, Henar —que domina Figma y Canva y tiene muy buen ojo— construyó ella misma todas sus piezas: posts, stories, pegatinas, merchandising. Ha levantado una comunidad que ya suma miles de seguidores. Seguimos siendo amigas, y ver crecer su proyecto a esta velocidad es una alegría.",
        treatment: "Un taller de branding de guerrilla entre amigas, resuelto en dos horas.",
        image: "/images/work-peticlin.png",
        imageAlt: "Logotipo de Peticlín, un perro de globo",
        tags: ["Branding", "Mentoring"],
        links: [{ label: "peticlin.com", href: "https://www.peticlin.com/" }],
        gallery: [
          {
            src: "/images/work-peticlin-brand-guidelines.jpg",
            alt: "Guía de marca de Peticlín: logotipo, sello, colores y tipografía",
          },
        ],
      },
      {
        idx: "15",
        stamp: "Branding + Mentoring",
        title: "La Ludoteca Móvil",
        slug: "la-ludoteca-movil",
        description:
          "Otro taller de elaboración de marca: qué queríamos comunicar, a quién nos dirigíamos, qué queríamos transmitir. El primer boceto del logo lo hizo uno de sus hijos — nosotras nos encargamos de vectorizarlo y aplicarlo a distintos formatos. También hicimos un taller web con WordPress para elaborar su página.",
        treatment: "El primer boceto lo dibujó un niño. Nosotras lo convertimos en una marca.",
        image: "/images/work-ludoteca-movil.png",
        imageAlt: "Logotipo de La Ludoteca Móvil",
        tags: ["Branding", "Mentoring", "Web"],
      },
      {
        idx: "16",
        stamp: "Mentoring + Web",
        title: "Alumbra",
        slug: "alumbra",
        description:
          "Taller de Shopify con Marietta Torres, directora de Alumbra, para crear su propia tienda online.",
        treatment: "Enseñarle a construir su propia tienda, en vez de construirla nosotras por ella.",
        image: "/images/work-alumbra.png",
        imageAlt: "Producto artesanal de piel de la tienda Alumbra",
        tags: ["Web", "Digital", "Mentoring"],
        links: [{ label: "alumbrastore.com", href: "https://alumbrastore.com/" }],
      },
    ],
  },
  experiments: {
    eyebrow: "Antes de nada",
    heading: "Lo que Gobe construye",
    lede: "Vimos flujos rotos, trámites que dan pereza, aprendizaje que no se adapta a nadie. Usamos el diseño para arreglarlo.",
    items: [
      {
        idx: "E1",
        stamp: "Producto propio",
        title: "Menta",
        slug: "menta",
        description:
          "María empezó Gobe y un doctorado en Humanidades y Comunicación en la Universidad de Burgos casi al mismo tiempo, sin planearlo así. Las dos cosas acabaron cruzándose: necesitaba una forma de evaluar de verdad si alguien estaba aprendiendo en un entorno online, y esa pregunta de investigación se convirtió en Menta.\n\nDespués de años trabajando con empresas y centros educativos, vimos el mismo problema una y otra vez: itinerarios de prácticas gestionados a golpe de hoja de cálculo, correos perdidos, seguimiento que nadie hacía bien. Menta centraliza todo eso — itinerarios, seguimiento, evaluación — y usa IA para adaptarse a cada persona en vez de tratar a todos igual.\n\nNo es solo una herramienta de gestión. Las prácticas y la formación son, para muchos estudiantes, la primera puerta real al mercado laboral — y cuando ese proceso está mal gestionado, quien pierde es la persona, no la empresa. Menta busca que esa puerta se abra mejor: menos carga administrativa para tutores y responsables de formación, más tiempo real de acompañamiento para quien está aprendiendo.\n\nYa está en producción y disponible.",
        treatment: "Las prácticas no tenían por qué ser un lío de Excel y correos sueltos.",
        image: "/images/work-menta.png",
        imageAlt: "Pantalla de acceso de Menta",
        tags: ["Digital", "Apps", "AI", "Better processes"],
        links: [{ label: "Ir a Menta", href: "https://www.menta-gobe.com/" }],
      },
      {
        idx: "E2",
        stamp: "Experimento IA",
        title: "GPT de Hacienda",
        slug: "gpt-de-hacienda",
        description:
          "María, quien lidera Gobe, se cansó de perder horas descifrando cartas de la Agencia Tributaria que nadie entiende a la primera. Construyó un GPT gratuito que traduce esa jerga a español normal, y lo contó en LinkedIn.\n\nEn días, más de 25.000 personas ya lo usaban, y varios medios se hicieron eco solos, sin que lo pidiéramos. Luego llegó una llamada de Telefónica, en nombre de la Agencia Tributaria, pidiendo que lo retiráramos. Lo adaptamos sin perder lo esencial: sigue siendo gratis, y nunca buscamos venderlo a nadie.",
        treatment: "Nos pidieron que lo quitáramos, no Hacienda — Telefónica, en su nombre.",
        image: "/images/work-gpt-hacienda.png",
        imageAlt: "Ficha del GPT Asesor Virtual en Agencia Tributaria Española",
        tags: ["AI", "Digital", "Better processes"],
        links: [
          {
            label: "Abrir el GPT",
            href: "https://chatgpt.com/g/g-84fADpCol-asesor-virtual-en-agencia-tributaria-espanola",
          },
          {
            label: "Entrevista en YouTube",
            href: "https://www.youtube.com/watch?v=zQ0C4xb_jtg",
          },
        ],
        press: [
          {
            label: "El Confidencial",
            href: "https://www.elconfidencial.com/tecnologia/2024-11-15/historia-maria-disenadora-chatbot-openai-renta_4002345/",
          },
          {
            label: "Genbeta",
            href: "https://www.genbeta.com/inteligencia-artificial/disenadora-creo-chatgpt-hacienda-ahora-agencia-tributaria-le-ha-solicitado-que-elimine",
          },
          {
            label: "Pymes y Autónomos",
            href: "https://www.pymesyautonomos.com/fiscalidad-y-contabilidad/crean-agente-chatgpt-especialista-aeat-hacienda-obliga-a-cerrarlo-a-pocas-horas",
          },
          {
            label: "El Economista",
            href: "https://www.eleconomista.es/tecnologia/noticias/13299629/04/25/crean-un-chatgpt-capaz-de-responder-a-cualquier-duda-sobre-la-agencia-tributaria-es-gratis-y-funciona-las-24-horas.html",
          },
          {
            label: "Xataka Móvil",
            href: "https://www.xatakamovil.com/movil-y-sociedad/usuario-creo-chatgpt-hacienda-agencia-tributaria-pide-elimine-todavia-puedes-usarlo-tu-movil-asi-facil",
          },
        ],
      },
    ],
  },
  studio: {
    eyebrow: "Studio",
    heading: "Equipo",
    lede: "Somos un equipo experto que mantiene una comunicación directa con nuestros clientes. No solo pensamos el proyecto, también lo diseñamos.",
    team: [
      {
        name: "María González",
        role: "Founder — Digital & UX",
        bio: "Un unicornio: domina cualquier herramienta de diseño [vectorial, 3D, código] y se implica hasta el final. Gobe, Menta y el GPT de Hacienda nacieron de su cabeza, los pensó, los construyó, los llevó hasta que existieron. No le teme a la incertidumbre. Donde hay un problema, encuentra la salida.",
        linkedin: "https://www.linkedin.com/in/mariagonzalezdebenito/",
        photo: "/images/team-maria.jpg",
      },
      {
        name: "Elena González",
        role: "Project Manager — USA",
        bio: "La manager de las managers. Organiza, resuelve, crea, y aporta orden a nuestro caos. Ha diseñado campañas para grandes marcas y llevado startups hasta aceleradoras internacionales. Tiene el pulso de la cultura visual actual y lidera equipos en USA con ese mismo instinto: firme cuando toca, cercana siempre.",
        linkedin: "https://www.linkedin.com/in/elena-gonci/",
        photo: "/images/team-elena.jpg",
      },
      {
        name: "Antígona Corral",
        role: "Art & Visual Concepts",
        bio: "Arte y conceptualización. La que mira dos veces antes de dibujar. Dirigió la imagen de marca de una gran empresa, y hoy aplica esa misma mirada en Gobe. Encuentra el porqué detrás de cada trazo, y el toque que hace irrepetible cada proyecto.",
        linkedin: "https://www.linkedin.com/in/antigonacg/",
        photo: "/images/team-antigona.jpg",
      },
    ],
  },
  talk: {
    eyebrow: "Talk",
    heading: "Contacto",
    lede: "Si tienes una idea o proyecto, estamos aquí:",
    social: [
      { label: "Instagram", href: "https://www.instagram.com/gobesoluciones/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/gobe-soluciones/" },
      { label: "TikTok", href: "https://www.tiktok.com/@gobesoluciones" },
      { label: "Facebook", href: "https://www.facebook.com/gobesoluciones" },
      { label: "Behance", href: "http://behance.net/gobe" },
      { label: "Pinterest", href: "https://pin.it/2EndtkY" },
      { label: "info@gobesoluciones.com", href: "mailto:info@gobesoluciones.com" },
    ],
  },
  footer: {
    line: "GOBE",
    meta: "GO + BE = Always in motion",
    privacyLabel: "Privacidad",
  },
  legal: {
    privacy: {
      title: "Política de Privacidad",
      updated: "Última actualización: septiembre de 2026",
      intro:
        "Esta página resume cómo tratamos los datos personales en relación con este sitio web y con el contacto directo con Gobe. Es un resumen en lenguaje sencillo de nuestra Política de Protección de Datos y Seguridad interna, auditada externamente; no sustituye asesoramiento legal.",
      sections: [
        {
          heading: "Responsable del tratamiento",
          body: "GOBE SOLUCIONES Y CONSULTORÍA, S.L. — NIF B72509169, con domicilio en Avenida de Burgos nº 26, 20036 Madrid. Representante legal: María González de Benito.",
        },
        {
          heading: "Delegado de Protección de Datos",
          body: "De acuerdo con el artículo 37.1 del RGPD y el artículo 34.1 de la LOPDGDD, Gobe no está obligada a designar un Delegado de Protección de Datos y no lo ha designado. Para cualquier consulta sobre privacidad, puedes escribirnos a info@gobesoluciones.com.",
        },
        {
          heading: "Qué datos tratamos y con qué finalidad",
          body: "Esta web no incluye formularios que recojan datos personales. Cuando te pones en contacto con nosotros por correo electrónico o redes sociales, tratamos únicamente los datos que tú mismo nos facilitas (por ejemplo, nombre y correo electrónico) con la finalidad de gestionar tu solicitud y responderte.",
        },
        {
          heading: "Legitimación",
          body: "La base legal es la ejecución de medidas precontractuales a tu solicitud (cuando nos escribes por un posible proyecto o colaboración) y, en su caso, el cumplimiento de obligaciones legales aplicables a la gestión administrativa, fiscal y contable de la actividad.",
        },
        {
          heading: "Conservación",
          body: "Conservamos los datos durante el tiempo necesario para atender tu solicitud y, cuando corresponda, durante los plazos exigidos por la normativa fiscal y mercantil aplicable.",
        },
        {
          heading: "Destinatarios",
          body: "No cedemos tus datos a terceros, salvo obligación legal.",
        },
        {
          heading: "Tus derechos",
          body: "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a info@gobesoluciones.com. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es) si consideras que el tratamiento no se ajusta a la normativa.",
        },
        {
          heading: "Cookies",
          body: "Esta web no utiliza cookies de analítica, publicidad ni seguimiento de la navegación.",
        },
      ],
    },
  },
};
