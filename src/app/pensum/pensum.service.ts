import { Injectable } from '@angular/core';
import { Cuatrimestre, Materia } from './pensum.model';

@Injectable({ providedIn: 'root' })
export class PensumService {

  readonly cuatrimestres: Cuatrimestre[] = [
    {
      numero: 1, nombre: 'Primer Cuatrimestre', color: '#1a3a6e', totalCreditos: 21,
      materias: [
        { codigo: '801114', nombre: 'Fundamentos de Matemáticas', creditos: 4, descripcion: 'Introduce los conceptos básicos del pensamiento matemático: lógica proposicional, conjuntos, relaciones, funciones y números reales. Base fundamental para todos los cursos de matemática superiores de la carrera.', area: 'matematica' },
        { codigo: '701111', nombre: 'Lengua Española I', creditos: 4, descripcion: 'Desarrollo de competencias comunicativas orales y escritas en español. Se trabajan habilidades de comprensión lectora, redacción técnica, ortografía y gramática aplicadas al contexto profesional.', area: 'humanidades' },
        { codigo: '401120', nombre: 'Orientación Académica', creditos: 1, descripcion: 'Presenta al estudiante la estructura universitaria, reglamentos, servicios académicos y estrategias de estudio efectivas. Facilita la transición exitosa a la vida universitaria.', area: 'humanidades' },
        { codigo: '401401', nombre: 'Historia Dominicana', creditos: 3, descripcion: 'Estudio del proceso histórico de la República Dominicana desde la época precolombina hasta la actualidad. Analiza los factores políticos, económicos y sociales que han formado la identidad nacional.', area: 'humanidades' },
        { codigo: '501301', nombre: 'Química General', creditos: 3, descripcion: 'Principios fundamentales de la química: estructura atómica, tabla periódica, enlaces químicos, estequiometría y reacciones. Proporciona bases científicas para comprender materiales y procesos tecnológicos.', area: 'fisica' },
        { codigo: '506115', nombre: 'Fundamentos de Tecnología de la Información', creditos: 3, descripcion: 'Introducción al mundo de la tecnología de la información: hardware, software, sistemas operativos, redes básicas e internet. Establece el vocabulario y los conceptos esenciales del campo.', area: 'sistemas' },
        { codigo: '503354', nombre: 'Ecología y Desarrollo', creditos: 3, descripcion: 'Relación entre el desarrollo tecnológico y el impacto ambiental. Estudia ecosistemas, recursos naturales y el rol de la ingeniería en el desarrollo sostenible.', area: 'humanidades' },
      ],
    },
    {
      numero: 2, nombre: 'Segundo Cuatrimestre', color: '#155a8a', totalCreditos: 19,
      materias: [
        { codigo: '801135', nombre: 'Pre-cálculo', creditos: 4, prereq: '801114', descripcion: 'Profundiza en álgebra, trigonometría, funciones polinomiales, exponenciales y logarítmicas. Prepara al estudiante para enfrentar con éxito el Cálculo Diferencial e Integral.', area: 'matematica' },
        { codigo: '203131', nombre: 'Contabilidad I', creditos: 4, descripcion: 'Principios y conceptos de contabilidad general: ecuación contable, registro de transacciones, estados financieros básicos y ciclo contable. Formación financiera básica para el ingeniero.', area: 'empresa' },
        { codigo: '506141', nombre: 'Introducción a la Programación', creditos: 4, prereq: '506115', descripcion: 'Primeros pasos en programación: algoritmos, diagramas de flujo, pseudocódigo y fundamentos de un lenguaje de programación estructurado. Se desarrolla el pensamiento lógico-computacional.', area: 'programacion' },
        { codigo: '506323', nombre: 'Tecnología del Computador', creditos: 3, prereq: '506115', descripcion: 'Arquitectura y organización de los computadores: CPU, memoria, buses, dispositivos de entrada/salida y sistemas numéricos (binario, hexadecimal). Comprensión del funcionamiento interno de un computador.', area: 'sistemas' },
        { codigo: '701112', nombre: 'Lengua Española II', creditos: 4, prereq: '701111', descripcion: 'Continuación de Lengua Española I con énfasis en la redacción de documentos técnicos: informes, manuales y presentaciones. Se refuerza la capacidad argumentativa y expositiva.', area: 'humanidades' },
      ],
    },
    {
      numero: 3, nombre: 'Tercer Cuatrimestre', color: '#1a6e5a', totalCreditos: 20,
      materias: [
        { codigo: '801165', nombre: 'Cálculo Diferencial', creditos: 4, prereq: '801135', descripcion: 'Estudio de límites, continuidad, derivadas y sus aplicaciones: optimización, regla de la cadena, derivadas implícitas. Herramienta matemática clave para el análisis de modelos computacionales.', area: 'matematica' },
        { codigo: '401115', nombre: 'Pensamiento Crítico y Creativo', creditos: 4, descripcion: 'Desarrolla habilidades de análisis, síntesis, evaluación y resolución de problemas complejos. Fortalece la capacidad de toma de decisiones fundamentadas en el ámbito profesional.', area: 'humanidades' },
        { codigo: '506251', nombre: 'Sistemas Operativos I', creditos: 4, prereq: '506115', descripcion: 'Estudio de los sistemas operativos: procesos, gestión de memoria, sistemas de archivos, planificación de CPU y concurrencia. Se trabaja con Linux y Windows como plataformas de práctica.', area: 'sistemas' },
        { codigo: '801221', nombre: 'Probabilidad y Estadística', creditos: 4, prereq: '801114', descripcion: 'Conceptos de probabilidad, variables aleatorias, distribuciones de probabilidad, inferencia estadística básica y análisis de datos. Aplicable a inteligencia artificial, redes y análisis de rendimiento.', area: 'matematica' },
        { codigo: '506310', nombre: 'Algoritmos Computacionales', creditos: 4, prereq: '506115', descripcion: 'Diseño y análisis de algoritmos: complejidad temporal y espacial (Big O), estructuras de datos (listas, pilas, colas, árboles, grafos) y técnicas de ordenamiento y búsqueda.', area: 'programacion' },
      ],
    },
    {
      numero: 4, nombre: 'Cuarto Cuatrimestre', color: '#6e3a1a', totalCreditos: 20,
      materias: [
        { codigo: '506143', nombre: 'Programación Orientada a Objetos', creditos: 4, prereq: '506141', descripcion: 'Paradigma de POO: clases, objetos, herencia, polimorfismo, encapsulamiento y abstracción. Se practica con Java o C++. Base para el desarrollo de software profesional y frameworks modernos.', area: 'programacion' },
        { codigo: '801321', nombre: 'Inferencia Estadística', creditos: 4, prereq: '801221', descripcion: 'Estimación puntual e intervalar, pruebas de hipótesis, regresión lineal y correlación. Aplicaciones en minería de datos, machine learning y análisis de sistemas.', area: 'matematica' },
        { codigo: '501101', nombre: 'Física I', creditos: 4, prereq: '801114', descripcion: 'Mecánica clásica: cinemática, dinámica, trabajo y energía, cantidad de movimiento y gravitación universal. Proporciona bases físicas para comprender el comportamiento de los sistemas tecnológicos.', area: 'fisica' },
        { codigo: '801266', nombre: 'Cálculo Integral', creditos: 4, prereq: '801165', descripcion: 'Integral definida e indefinida, técnicas de integración, teorema fundamental del cálculo y aplicaciones: áreas, volúmenes y ecuaciones diferenciales básicas aplicadas a la computación.', area: 'matematica' },
        { codigo: '506391', nombre: 'Introducción a la Tecnología de Redes', creditos: 4, prereq: '506115', descripcion: 'Fundamentos de comunicación de datos y redes: modelo OSI, TCP/IP, medios de transmisión, direccionamiento IP básico y protocolos de red. Punto de partida para todas las materias de redes.', area: 'redes' },
      ],
    },
    {
      numero: 5, nombre: 'Quinto Cuatrimestre', color: '#5a1a6e', totalCreditos: 19,
      materias: [
        { codigo: '202225', nombre: 'Gestión Empresarial', creditos: 3, descripcion: 'Fundamentos de administración de empresas: planificación, organización, dirección y control. Prepara al ingeniero para trabajar en entornos corporativos y gestionar equipos de trabajo.', area: 'empresa' },
        { codigo: '501102', nombre: 'Física II', creditos: 4, prereq: '501101', descripcion: 'Electricidad y magnetismo: cargas, campos eléctricos, circuitos DC y AC, inducción electromagnética. Base para comprender el hardware, la electrónica digital y los sistemas de comunicación.', area: 'fisica' },
        { codigo: '506441', nombre: 'Base de Datos', creditos: 4, prereq: '506143', descripcion: 'Diseño y gestión de bases de datos relacionales: modelo entidad-relación, normalización, SQL (DDL, DML, DCL), transacciones e índices. Se trabaja con MySQL, PostgreSQL u Oracle.', area: 'sistemas' },
        { codigo: '506395', nombre: 'Redes I', creditos: 4, prereq: '506391', descripcion: 'Profundiza en redes LAN/WAN: switching, VLANs, enrutamiento estático y dinámico (RIP, OSPF), subnetting avanzado y configuración de routers y switches Cisco con Packet Tracer.', area: 'redes' },
        { codigo: '506221', nombre: 'Análisis de Sistemas', creditos: 4, prereq: '506141', descripcion: 'Metodologías para el análisis y diseño de sistemas de información: levantamiento de requisitos, modelado UML (casos de uso, diagramas de clases, secuencia) y documentación técnica.', area: 'sistemas' },
      ],
    },
    {
      numero: 6, nombre: 'Sexto Cuatrimestre', color: '#1a5a6e', totalCreditos: 19,
      materias: [
        { codigo: '506390', nombre: 'Tecnología y Servicios de Internet', creditos: 4, prereq: '506395', descripcion: 'Servicios de internet: DNS, DHCP, HTTP/HTTPS, FTP, correo electrónico, VPN y cloud computing. Configuración y administración de servicios web y aplicaciones de red.', area: 'redes' },
        { codigo: '506445', nombre: 'Introducción a la Gestión de Centros de Datos', creditos: 3, prereq: '202225', descripcion: 'Diseño, operación y gestión de centros de datos: infraestructura física, sistemas de enfriamiento, energía (UPS), virtualización y estándares Tier I-IV. Introducción a ambientes de producción.', area: 'sistemas' },
        { codigo: '501103', nombre: 'Física III', creditos: 4, prereq: '501102', descripcion: 'Óptica, física moderna y ondas: luz, interferencia, efecto fotoeléctrico, estructura del átomo y fundamentos de física cuántica. Aplicaciones en fibra óptica y tecnologías de comunicación.', area: 'fisica' },
        { codigo: '801271', nombre: 'Matemática Aplicada a la Computación', creditos: 4, prereq: '801114', descripcion: 'Álgebra lineal, álgebra booleana, teoría de grafos y lógica matemática con aplicaciones directas a la computación: circuitos digitales, bases de datos, inteligencia artificial y criptografía.', area: 'matematica' },
        { codigo: '204341', nombre: 'Economía de la Ingeniería', creditos: 4, prereq: '801114', descripcion: 'Análisis económico de proyectos de ingeniería: valor del dinero en el tiempo, TIR, VPN, análisis costo-beneficio y evaluación de alternativas de inversión tecnológica.', area: 'empresa' },
      ],
    },
    {
      numero: 7, nombre: 'Séptimo Cuatrimestre', color: '#6e5a1a', totalCreditos: 21,
      materias: [
        { codigo: '506494', nombre: 'Inteligencia Artificial', creditos: 4, prereq: '506221', descripcion: 'Fundamentos de IA: búsqueda heurística, aprendizaje automático (ML), redes neuronales, procesamiento de lenguaje natural y sistemas expertos. Aplicaciones prácticas con Python y bibliotecas como TensorFlow o Scikit-learn.', area: 'programacion' },
        { codigo: '506396', nombre: 'Redes II', creditos: 4, prereq: '506395', descripcion: 'Protocolos de enrutamiento avanzados: BGP, EIGRP, redistribución de rutas, calidad de servicio (QoS), seguridad en redes perimetrales y diseño de redes empresariales complejas.', area: 'redes' },
        { codigo: '204473', nombre: 'Introducción a la Gestión de Proyectos', creditos: 3, prereq: '204341', descripcion: 'Fundamentos de gestión de proyectos basados en PMBOK: iniciación, planificación, ejecución, monitoreo y cierre. Herramientas como Gantt, EDT y gestión de riesgos en proyectos tecnológicos.', area: 'empresa' },
        { codigo: '401603', nombre: 'Conciencia Ciudadana', creditos: 2, descripcion: 'Reflexión sobre los deberes y derechos ciudadanos, ética civil, participación democrática y responsabilidad social del profesional de tecnología en la sociedad dominicana.', area: 'humanidades' },
        { codigo: '506146', nombre: 'Programación de Dispositivos Móviles', creditos: 4, prereq: '506143', descripcion: 'Desarrollo de aplicaciones móviles para Android e iOS usando frameworks como Ionic + Angular o React Native. Diseño de interfaces móviles, acceso a sensores, GPS, cámara y publicación en tiendas de apps.', area: 'programacion' },
      ],
    },
    {
      numero: 8, nombre: 'Octavo Cuatrimestre', color: '#2d6e1a', totalCreditos: 19,
      materias: [
        { codigo: '204474', nombre: 'Formación de Empresas de Base Tecnológica', creditos: 3, prereq: '204473', descripcion: 'Creación y gestión de startups tecnológicas: modelo canvas, plan de negocios, financiamiento, propiedad intelectual y escalabilidad. Fomenta el espíritu emprendedor en el ingeniero.', area: 'empresa' },
        { codigo: '401601', nombre: 'Ética y Legislación Profesional', creditos: 2, descripcion: 'Principios éticos de la ingeniería, código de conducta profesional, legislación dominicana en tecnología, protección de datos personales, delitos informáticos y responsabilidad civil del ingeniero.', area: 'humanidades' },
        { codigo: '204477', nombre: 'Proyecto y Gobierno de TI', creditos: 4, prereq: '204473', descripcion: 'Marcos de referencia para el gobierno de TI: COBIT, ITIL y ISO 27001. Alineación estratégica de TI con el negocio, gestión de servicios tecnológicos y métricas de desempeño.', area: 'empresa' },
        { codigo: '401117', nombre: 'Lógica de las Investigaciones', creditos: 4, prereq: '401115', descripcion: 'Metodología de la investigación científica aplicada a la tecnología: tipos de investigación, planteamiento del problema, marco teórico, hipótesis y técnicas de recopilación de datos.', area: 'humanidades' },
        { codigo: '204475', nombre: 'Proyecto Emprendedor I', creditos: 4, descripcion: 'Primera fase del proyecto emprendedor integrador: identificación de oportunidades, investigación de mercado, definición del producto o servicio tecnológico y elaboración del prototipo inicial.', area: 'empresa' },
        { codigo: '401604', nombre: 'Liderazgo y Desempeño', creditos: 2, descripcion: 'Habilidades blandas para el profesional de tecnología: liderazgo, trabajo en equipo, comunicación efectiva, inteligencia emocional y gestión del tiempo en entornos ágiles.', area: 'humanidades' },
      ],
    },
    {
      numero: 9, nombre: 'Noveno Cuatrimestre', color: '#6e1a3a', totalCreditos: 18,
      materias: [
        { codigo: '506397', nombre: 'Administración de Servidores', creditos: 4, prereq: '506396', descripcion: 'Instalación, configuración y administración de servidores Linux y Windows Server: Active Directory, DNS, DHCP, IIS, Apache, Nginx, virtualización con VMware/Hyper-V y monitoreo de sistemas.', area: 'sistemas' },
        { codigo: '506398', nombre: 'Telefonía IP', creditos: 3, prereq: '506395', descripcion: 'Tecnologías de voz sobre IP (VoIP): protocolos SIP y H.323, QoS para voz, configuración de centrales IP (Asterisk/FreePBX), telefonía en la nube y convergencia voz-datos.', area: 'redes' },
        { codigo: '506455', nombre: 'Fundamentos de Seguridad Informática', creditos: 3, prereq: '506115', descripcion: 'Conceptos de ciberseguridad: amenazas, vulnerabilidades, criptografía, firewalls, IDS/IPS, políticas de seguridad y concienciación. Primera introducción a la seguridad de sistemas y redes.', area: 'seguridad' },
        { codigo: '506415', nombre: 'Redes Inalámbricas', creditos: 4, prereq: '506396', descripcion: 'Redes WiFi: estándares IEEE 802.11 (a/b/g/n/ac/ax), frecuencias, celdas, roaming, seguridad WPA2/WPA3, diseño de cobertura inalámbrica y redes de largo alcance (WiMAX, LTE).', area: 'redes' },
        { codigo: 'ELEC2', nombre: 'Electiva II', creditos: 4, descripcion: 'Materia optativa elegida por el estudiante según su área de especialización. Las opciones incluyen: Sistemas Operativos II, Contabilidad II, Aspectos Legales, Métodos Formales, entre otras.', area: 'electiva' },
      ],
    },
    {
      numero: 10, nombre: 'Décimo Cuatrimestre', color: '#1a3a6e', totalCreditos: 19,
      materias: [
        { codigo: '506446', nombre: 'Diseño de Centros de Datos', creditos: 3, prereq: '506445', descripcion: 'Diseño avanzado de data centers: normas TIA-942, cableado estructurado, redundancia, disponibilidad, DCIM (gestión de infraestructura) y modernización hacia infraestructuras híbridas y cloud.', area: 'sistemas' },
        { codigo: '506696', nombre: 'Interacción Humano Computador', creditos: 4, prereq: '506494', descripcion: 'Diseño centrado en el usuario: usabilidad, experiencia de usuario (UX), prototipado, evaluación heurística, accesibilidad y diseño de interfaces intuitivas para aplicaciones web y móviles.', area: 'sistemas' },
        { codigo: '506450', nombre: 'Auditoría Informática', creditos: 4, prereq: '506455', descripcion: 'Procesos y técnicas de auditoría de sistemas: evaluación de controles internos, auditoría de bases de datos, redes y seguridad. Uso de herramientas CAAT y marcos como ISACA y COBIT.', area: 'seguridad' },
        { codigo: 'ELEC3', nombre: 'Electiva III', creditos: 4, descripcion: 'Materia optativa del plan de estudios elegida según intereses del estudiante: Robótica, Diseño de Interfaces, Aspectos Legales y Levantamiento Forense, entre otras opciones disponibles.', area: 'electiva' },
        { codigo: '204476', nombre: 'Proyecto Emprendedor II', creditos: 4, prereq: '204475', descripcion: 'Segunda fase del proyecto emprendedor: desarrollo del MVP (producto mínimo viable), validación con usuarios reales, ajuste del modelo de negocio y presentación ante potenciales inversionistas.', area: 'empresa' },
      ],
    },
    {
      numero: 11, nombre: 'Onceavo Cuatrimestre', color: '#3a1a6e', totalCreditos: 21,
      materias: [
        { codigo: '506456', nombre: 'Gestión del Riesgo', creditos: 3, prereq: '506450', descripcion: 'Identificación, análisis y gestión de riesgos tecnológicos: metodologías OCTAVE y MAGERIT, matrices de riesgo, planes de continuidad del negocio (BCP) y recuperación ante desastres (DRP).', area: 'seguridad' },
        { codigo: '506657', nombre: 'Arquitectura y Diseño de Seguridad', creditos: 3, prereq: '506455', descripcion: 'Diseño de arquitecturas de seguridad robustas: Zero Trust, defensa en profundidad, segmentación de redes, SOC, SIEM, respuesta a incidentes y diseño de políticas de seguridad empresarial.', area: 'seguridad' },
        { codigo: '506999', nombre: 'Pasantía', creditos: 4, prereq: '9no. Cuatrimestre', descripcion: 'Experiencia práctica obligatoria en una empresa del sector tecnológico. El estudiante aplica los conocimientos adquiridos en un entorno laboral real, desarrollando competencias profesionales y relaciones en la industria.', area: 'sistemas' },
        { codigo: 'ELEC4', nombre: 'Electiva IV', creditos: 4, descripcion: 'Última materia optativa del plan de estudios. Permite al estudiante profundizar en su área de mayor interés antes de graduarse: ciberseguridad, desarrollo, inteligencia artificial o infraestructura.', area: 'electiva' },
        { codigo: '506416', nombre: 'Diseño de Redes', creditos: 4, prereq: '506415', descripcion: 'Diseño integral de redes empresariales: topologías, modelo jerárquico Cisco (núcleo, distribución, acceso), alta disponibilidad, dimensionamiento de ancho de banda y documentación de proyectos de red.', area: 'redes' },
        { codigo: '701345', nombre: 'Redacción de Informes', creditos: 3, prereq: '701112', descripcion: 'Técnicas avanzadas de redacción técnica y científica: informes de investigación, documentación de proyectos, presentaciones ejecutivas y escritura de manuales y propuestas técnicas profesionales.', area: 'humanidades' },
      ],
    },
  ];

  readonly electivas: Cuatrimestre = {
    numero: 0, nombre: 'Materias Electivas', color: '#555555', totalCreditos: 24,
    materias: [
      { codigo: '102455', nombre: 'Aspectos Legales y Levantamiento Forense', creditos: 4, prereq: '506496', descripcion: 'Marco legal de los delitos informáticos en RD, procedimientos de informática forense, cadena de custodia de evidencia digital, análisis de discos y logs, y presentación de peritajes ante tribunales.', area: 'seguridad' },
      { codigo: '506530', nombre: 'Métodos Formales', creditos: 4, descripcion: 'Técnicas matemáticas para especificación y verificación de sistemas: lógica formal, teoría de tipos, notaciones Z y B, model checking y demostración de correctitud de algoritmos críticos.', area: 'matematica' },
      { codigo: '504480', nombre: 'Robótica', creditos: 4, prereq: '506494', descripcion: 'Fundamentos de robótica: sensores, actuadores, microcontroladores (Arduino/Raspberry Pi), cinemática, visión computacional y programación de robots autónomos con aplicaciones industriales.', area: 'programacion' },
      { codigo: '506435', nombre: 'Diseño de Interfaces (Herramientas de Multimedia)', creditos: 4, prereq: '506323', descripcion: 'Diseño gráfico y multimedia aplicado a interfaces digitales: principios de diseño, herramientas (Figma, Adobe XD), animaciones, diseño responsivo y prototipado de alta fidelidad.', area: 'sistemas' },
      { codigo: '506452', nombre: 'Sistemas Operativos II', creditos: 4, prereq: '506251', descripcion: 'Temas avanzados de sistemas operativos: kernel Linux, drivers, sistemas de archivos avanzados, contenedores (Docker), orquestación (Kubernetes) y optimización del rendimiento del SO.', area: 'sistemas' },
      { codigo: '203132', nombre: 'Contabilidad II', creditos: 4, prereq: '203131', descripcion: 'Contabilidad de costos, análisis de estados financieros, presupuestos empresariales y contabilidad aplicada a empresas tecnológicas. Complementa la formación financiera del ingeniero.', area: 'empresa' },
    ],
  };

  getTotalCreditos(): number {
    return this.cuatrimestres.reduce((sum, c) => sum + c.totalCreditos, 0);
  }

  getTotalMaterias(): number {
    return this.cuatrimestres.reduce((sum, c) => sum + c.materias.length, 0);
  }

  getMateriaPorCodigo(codigo: string): Materia | undefined {
    for (const c of this.cuatrimestres) {
      const m = c.materias.find(mat => mat.codigo === codigo);
      if (m) return m;
    }
    return this.electivas.materias.find(m => m.codigo === codigo);
  }
}
