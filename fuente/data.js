/* ============================================================
   Climate Governance Essentials · contenido del curso
   iDirectores · Governance Consultants · corte noviembre de 2026
   ============================================================ */
const CLIMA = {};

CLIMA.course = {id:'clima', real:true, type:'micro', topic:'sostenibilidad',
  title:'Climate Governance Essentials: liderar el gobierno climático desde el board',
  sub:'Lo esencial que un miembro de board necesita para gobernar el clima: el estándar, la regulación de la región y las decisiones difíciles, con una IA que responde sobre una biblioteca curada.',
  icon:'CG', grad:GRAD.forest, hours:3, cpd:3, level:'Todos los niveles', price:0, priceLabel:'Acceso abierto', rating:4.9, reviews:38, students:212,
  instructor:'gc', audience:['individual','board'], tags:['Nuevo','NIIF S2','Consultor IA','Metodología de Activación'],
  learn:['Explicar por qué el clima es un riesgo financiero que el board no puede delegar por completo','Entender qué le exige la NIIF S2 al board y en qué está cada país de la región','Escrutar metas climáticas con el mismo estándar que las metas financieras','Decidir sobre incentivos, comités e información con criterio propio','Ubicar a su board como Cumplidor, Seguidor o Líder y definir hacia dónde quiere ir','Llevar preguntas concretas a su próxima sesión'],
  comps:['Supervisión de riesgos','Estrategia climática','Escrutinio de metas','Diseño de incentivos','Lectura regulatoria']};

/* ---------------- Glosario ---------------- */
CLIMA.glossary = [
 {t:'Riesgo físico', en:'Physical risk', c:'Riesgo', d:'Daños o pérdidas por eventos climáticos agudos (inundaciones, incendios, huracanes) o por cambios crónicos (aumento de temperatura, estrés hídrico, subida del nivel del mar).', w:'Afecta activos, operación, cadena de suministro y costo de los seguros. Debe estar en el mapa de riesgos con dueño y plan de adaptación.'},
 {t:'Riesgo de transición', en:'Transition risk', c:'Riesgo', d:'Riesgo derivado del paso a una economía baja en carbono: cambios regulatorios, tecnológicos, de mercado y reputacionales.', w:'Puede dejar sin valor activos o líneas de negocio. Es el riesgo que con más frecuencia aparece primero por un cliente o un financiador, no por la ley.'},
 {t:'Activo varado', en:'Stranded asset', c:'Riesgo', d:'Activo que pierde valor antes del final de su vida útil por cambios regulatorios, tecnológicos o de mercado asociados al clima.', w:'Toda inversión de capital de larga vida aprobada hoy debería probarse contra escenarios de transición.'},
 {t:'Materialidad financiera', en:'Financial materiality', c:'Reporte', d:'Información que razonablemente podría influir en las decisiones de inversionistas y prestamistas. Es el enfoque del ISSB.', w:'Mira de afuera hacia adentro: cómo el clima afecta el valor de la empresa.'},
 {t:'Doble materialidad', en:'Double materiality', c:'Reporte', d:'Considera a la vez la materialidad financiera y la de impacto (cómo la empresa afecta a las personas y al ambiente). Es el enfoque europeo.', w:'Una empresa que exporta a Europa y emite en su país puede necesitar las dos lecturas.'},
 {t:'NIIF S1', en:'IFRS S1', c:'Estándares', d:'Norma del ISSB con los requerimientos generales para revelar información financiera relacionada con la sostenibilidad.', w:'Define la arquitectura: gobernanza, estrategia, gestión de riesgos, métricas y metas.'},
 {t:'NIIF S2', en:'IFRS S2', c:'Estándares', d:'Norma del ISSB para revelar información sobre riesgos y oportunidades relacionados con el clima. Incorpora las recomendaciones del TCFD.', w:'Su pilar de gobernanza obliga a describir públicamente cómo el board supervisa el clima.'},
 {t:'ISSB', en:'International Sustainability Standards Board', c:'Estándares', d:'Consejo de Normas Internacionales de Sostenibilidad, creado por la Fundación IFRS en 2021.', w:'Es el emisor del lenguaje común que usan inversionistas y reguladores.'},
 {t:'TCFD', en:'Task Force on Climate-related Financial Disclosures', c:'Estándares', d:'Grupo de trabajo creado por el Consejo de Estabilidad Financiera en 2015. Sus recomendaciones de 2017 definieron los cuatro pilares de la revelación climática. Se disolvió en 2023 y su seguimiento pasó a la Fundación IFRS.', w:'Quien conoce TCFD ya conoce la estructura de la NIIF S2.'},
 {t:'SASB', en:'Sustainability Accounting Standards Board', c:'Estándares', d:'Estándares de sostenibilidad por industria, hoy bajo la Fundación IFRS y usados como guía sectorial para aplicar la NIIF S1 y S2.', w:'Ayudan a saber qué métricas importan en su sector.'},
 {t:'CSRD', en:'Corporate Sustainability Reporting Directive', c:'Regulación', d:'Directiva europea de información sobre sostenibilidad. El paquete Omnibus (Directiva 2026/470) redujo su alcance a empresas con más de 1.000 empleados y 450 millones de euros de facturación.', w:'Importa a filiales de grupos europeos y a proveedores de empresas europeas obligadas.'},
 {t:'ESRS', en:'European Sustainability Reporting Standards', c:'Regulación', d:'Normas europeas de reporte bajo la CSRD, en proceso de simplificación.', w:'Aplican doble materialidad.'},
 {t:'CBAM', en:'Carbon Border Adjustment Mechanism', c:'Regulación', d:'Mecanismo europeo de ajuste en frontera por carbono: un costo sobre importaciones de bienes intensivos en carbono como acero, aluminio, cemento, fertilizantes, electricidad e hidrógeno.', w:'Convierte la huella de carbono de un exportador en un costo directo para su cliente europeo.'},
 {t:'Taxonomía verde', en:'Green taxonomy', c:'Regulación', d:'Sistema que clasifica qué actividades económicas contribuyen sustancialmente a objetivos ambientales. Colombia publicó la suya en 2022; la UE en 2020.', w:'Define qué inversiones pueden llamarse verdes y acceder a ciertos financiamientos.'},
 {t:'Alcance 1', en:'Scope 1', c:'Métricas', d:'Emisiones directas de fuentes que la empresa posee o controla.', w:'Es lo que la administración controla más directamente.'},
 {t:'Alcance 2', en:'Scope 2', c:'Métricas', d:'Emisiones indirectas por la energía comprada (electricidad, vapor, calor).', w:'Cambia con decisiones de compra de energía.'},
 {t:'Alcance 3', en:'Scope 3', c:'Métricas', d:'Todas las demás emisiones indirectas de la cadena de valor, aguas arriba y aguas abajo. Suele ser la mayor parte de la huella.', w:'Es la métrica con datos más débiles: el board debe saber cuánto es medido y cuánto estimado.'},
 {t:'Emisiones financiadas', en:'Financed emissions', c:'Métricas', d:'Emisiones asociadas a los préstamos e inversiones de una entidad financiera (categoría 15 del alcance 3).', w:'Para un banco o aseguradora suelen ser su exposición climática principal.'},
 {t:'GHG Protocol', en:'Greenhouse Gas Protocol', c:'Métricas', d:'El estándar más usado para medir y reportar emisiones de gases de efecto invernadero.', w:'La NIIF S2 lo toma como referencia de medición.'},
 {t:'Intensidad de emisiones', en:'Emissions intensity', c:'Métricas', d:'Emisiones por unidad de producción, ingreso o servicio.', w:'Permite metas que no castigan el crecimiento, pero puede ocultar aumentos absolutos.'},
 {t:'Precio interno del carbono', en:'Internal carbon price', c:'Métricas', d:'Valor monetario que la empresa asigna a cada tonelada de emisiones para evaluar inversiones y decisiones.', w:'Hace visible en el caso de negocio un costo que la regulación o los clientes pueden imponer mañana.'},
 {t:'Análisis de escenarios', en:'Scenario analysis', c:'Estrategia', d:'Evaluación de la resiliencia de la estrategia bajo distintos futuros climáticos y regulatorios.', w:'No es una predicción: es una prueba de resistencia. La pregunta es si la estrategia aguanta en varios futuros.'},
 {t:'Resiliencia climática', en:'Climate resilience', c:'Estrategia', d:'Capacidad de la estrategia y del modelo de negocio de ajustarse a los cambios climáticos y a la transición.', w:'La NIIF S2 pide revelarla.'},
 {t:'Plan de transición', en:'Transition plan', c:'Estrategia', d:'Conjunto de metas, acciones, recursos y gobernanza con que la empresa pasa a un modelo bajo en carbono.', w:'Una meta sin plan de transición financiado es una promesa.'},
 {t:'Net zero', en:'Net zero', c:'Estrategia', d:'Punto en que las emisiones remanentes se equilibran con remociones, después de reducir al máximo las emisiones propias y de la cadena.', w:'Exige distinguir reducciones de compensaciones.'},
 {t:'Metas con base científica', en:'Science-based targets', c:'Estrategia', d:'Metas de reducción alineadas con lo que la ciencia indica para limitar el calentamiento, validadas por iniciativas como SBTi.', w:'Dan credibilidad externa a una meta.'},
 {t:'Compensación de carbono', en:'Carbon offset', c:'Estrategia', d:'Uso de créditos de carbono de proyectos externos para compensar emisiones propias.', w:'Su calidad varía mucho. Una meta construida sobre compensaciones es más frágil.'},
 {t:'Adaptación', en:'Adaptation', c:'Estrategia', d:'Acciones para reducir la vulnerabilidad a los efectos del cambio climático.', w:'Responde al riesgo físico.'},
 {t:'Mitigación', en:'Mitigation', c:'Estrategia', d:'Acciones para reducir emisiones o aumentar remociones.', w:'Responde al riesgo de transición y a las expectativas del mercado.'},
 {t:'Greenwashing', en:'Greenwashing', c:'Reporte', d:'Comunicar un desempeño o compromiso ambiental mayor al que la empresa tiene.', w:'Es un riesgo legal y reputacional que pasa por el board cuando aprueba lo que se comunica.'},
 {t:'Greenhushing', en:'Greenhushing', c:'Reporte', d:'Callar compromisos o avances climáticos por miedo al escrutinio.', w:'Evita el riesgo de comunicar, pero no el de estar expuesto.'},
 {t:'Aseguramiento limitado', en:'Limited assurance', c:'Reporte', d:'Revisión de un tercero que concluye que nada indica errores materiales. Es menos profundo que el razonable.', w:'Suele ser el primer paso que exigen los reguladores; México lo exige desde el ejercicio 2026.'},
 {t:'Información razonable y sustentable', en:'Reasonable and supportable information', c:'Reporte', d:'Criterio de proporcionalidad de la NIIF S2: usar la información disponible sin costo o esfuerzo desproporcionado.', w:'Protege a empresas con menos capacidades, pero no las exime de empezar.'},
 {t:'Bono vinculado a la sostenibilidad', en:'Sustainability-linked bond', c:'Financiamiento', d:'Deuda cuyo costo cambia según el cumplimiento de metas de sostenibilidad.', w:'Pone la meta climática dentro del costo de capital: incumplir cuesta.'},
 {t:'Bono verde', en:'Green bond', c:'Financiamiento', d:'Deuda cuyos recursos se destinan a proyectos con beneficio ambiental.', w:'Exige trazabilidad del uso de fondos.'},
 {t:'TNFD', en:'Taskforce on Nature-related Financial Disclosures', c:'Naturaleza', d:'Marco para revelar dependencias, impactos, riesgos y oportunidades relacionados con la naturaleza.', w:'Es la frontera siguiente: agua, suelos y biodiversidad.'},
 {t:'Cumplidor, Seguidor, Líder', en:'Compliant, follower, leader', c:'Rol del board', d:'Tres posiciones posibles de un board frente al clima: cumplir la regulación; seguir las buenas prácticas del sector; o integrar el clima en el centro de la estrategia.', w:'El board debe elegir su posición de forma explícita y actuar en coherencia.'},
 {t:'Dirección, acelerador y freno', en:'Steer, accelerate, brake', c:'Rol del board', d:'Los tres roles del board en la estrategia climática: define el rumbo, estructura incentivos y accountability, y supervisa riesgos y controles.', w:'Un board que solo frena no lidera; una que solo acelera se expone.'},
 {t:'Climate champion', en:'Climate champion', c:'Rol del board', d:'Miembro del board identificable como referente en clima, o experto invitado, que eleva la calidad de la discusión.', w:'Es una de las señales del posicionamiento Líder.'},
 {t:'Tone from the top', en:'Tone from the top', c:'Rol del board', d:'Cultura que se fija desde el board y la alta dirección y que integra el riesgo climático como eje transversal del negocio.', w:'Es el primero de los tres pilares de la metodología.'},
];

/* ---------------- Cronología ---------------- */
CLIMA.timeline = [
 {y:'2015', m:'Diciembre', g:'global', t:'Acuerdo de París', d:'196 partes acuerdan limitar el calentamiento muy por debajo de 2 °C y procurar 1,5 °C. Ese mismo mes el Consejo de Estabilidad Financiera crea el TCFD.', b:'El clima pasa de agenda ambiental a variable macroeconómica.'},
 {y:'2017', m:'Junio', g:'global', t:'Recomendaciones del TCFD', d:'Cuatro pilares para revelar riesgos climáticos: gobernanza, estrategia, gestión de riesgos, métricas y metas.', b:'La gobernanza aparece como el primer pilar: el board queda en el centro.'},
 {y:'2019', m:'Enero', g:'global', t:'Principios del WEF para boards', d:'El Foro Económico Mundial publica ocho principios para el gobierno climático de los boards. Nace la Climate Governance Initiative.', b:'Primer estándar específico para directores.'},
 {y:'2020', m:'Junio', g:'ue', t:'Taxonomía de la UE', d:'El Reglamento (UE) 2020/852 define qué actividades son ambientalmente sostenibles.', b:'Lo verde empieza a tener definición legal.'},
 {y:'2021', m:'Noviembre', g:'global', t:'Nace el ISSB en la COP26', d:'La Fundación IFRS crea el Consejo de Normas Internacionales de Sostenibilidad.', b:'El clima entra a la casa de las normas contables.'},
 {y:'2021', m:'Noviembre–diciembre', g:'latam', t:'Chile y Colombia regulan la revelación', d:'Chile emite la NCG 461 (memoria anual con contenido ASG). Colombia emite la Circular Externa 031 de la Superintendencia Financiera para emisores, con referencia a TCFD y SASB.', b:'La región se adelanta con revelación obligatoria basada en TCFD.'},
 {y:'2022', m:'Marzo', g:'latam', t:'Taxonomía Verde de Colombia', d:'Primera taxonomía verde de la región.', b:'Referencia para financiamiento y emisiones temáticas.'},
 {y:'2022', m:'Diciembre', g:'ue', t:'CSRD', d:'La Directiva (UE) 2022/2464 amplía el reporte de sostenibilidad con doble materialidad.', b:'La cadena de valor de empresas europeas empieza a recibir solicitudes de datos.'},
 {y:'2023', m:'Junio', g:'global', t:'NIIF S1 y S2', d:'El ISSB publica sus dos primeras normas. La S2 incorpora las recomendaciones del TCFD.', b:'Nace el lenguaje común para inversionistas.'},
 {y:'2023', m:'Septiembre', g:'global', t:'Principios G20/OCDE revisados', d:'La nueva versión incluye un capítulo sobre sostenibilidad y resiliencia.', b:'El clima se vuelve parte explícita del buen gobierno corporativo.'},
 {y:'2023', m:'Octubre', g:'global', t:'Se disuelve el TCFD', d:'El Consejo de Estabilidad Financiera da por cumplido su mandato y traslada el seguimiento a la Fundación IFRS. Brasil adopta los estándares del ISSB con la Resolución CVM 193.', b:'De recomendación voluntaria a norma.'},
 {y:'2023', m:'Diciembre', g:'latam', t:'Costa Rica adopta las NIIF de sostenibilidad', d:'El Colegio de Contadores Públicos emite la Circular 33-2023. En enero de 2025 fija la obligatoriedad para 2028, con información de 2027.', b:'Primera adopción en Centroamérica, con calendario escalonado.'},
 {y:'2024', m:'Octubre–noviembre', g:'latam', t:'Chile integra S1 y S2', d:'La CMF emite la NCG 519, que integra las NIIF S1 y S2 en la memoria anual integrada.', b:'Chile fija calendario obligatorio.'},
 {y:'2025', m:'Enero', g:'latam', t:'México lo vuelve obligatorio', d:'La CNBV reforma la Circular Única de Emisoras: informe con NIIF S1 y S2 desde el ejercicio 2025.', b:'Primer mandato vigente de gran escala en la región.'},
 {y:'2025', m:'Octubre', g:'latam', t:'Colombia exige gestionar el riesgo climático en el sistema financiero', d:'La Superintendencia Financiera expide la Circular Externa 015: bancos, aseguradoras, fondos de pensiones y demás entidades vigiladas deben identificar, medir, controlar y monitorear los riesgos ambientales y sociales, incluidos los climáticos. Debe estar implementada a más tardar el 3 de abril de 2027.', b:'El riesgo climático entra al sistema de gestión de riesgos y llega al board en informes periódicos.', doc:'sfc-ce015'},
 {y:'2025', m:'Octubre', g:'eeuu', t:'EE. UU. retira sus principios para bancos', d:'La OCC, la Reserva Federal y la FDIC derogan los principios de riesgo climático para grandes bancos.', b:'Divergencia regulatoria: el riesgo no desaparece, la guía sí.'},
 {y:'2025', m:'Diciembre', g:'global', t:'Enmiendas a la NIIF S2', d:'El ISSB ajusta los requerimientos de emisiones (incluida la categoría 15 para entidades financieras), aplicables desde 2027.', b:'El estándar se ajusta a la práctica sin cambiar su lógica.'},
 {y:'2026', m:'Enero', g:'global', t:'Nuevos principios para clima y naturaleza', d:'El Foro Económico Mundial y la Chapter Zero Alliance (antes Climate Governance Initiative), con Deloitte, publican principios de gobierno para clima y naturaleza que actualizan los de 2019.', b:'La conversación del board se amplía del clima a la naturaleza.'},
 {y:'2026', m:'Febrero–marzo', g:'ue', t:'Omnibus I', d:'La Directiva (UE) 2026/470 reduce el alcance de la CSRD y de la debida diligencia. Colombia publica para discusión la convergencia voluntaria hacia S1 y S2. Perú adopta S1 y S2 con vigencia desde 2029.', b:'Simplificación en Europa, avance gradual en la región.'},
 {y:'2026', m:'Mayo–julio', g:'latam', t:'Brasil flexibiliza y Chile aplaza', d:'La Resolución CVM 244 vuelve voluntario el reporte en Brasil, con deber de explicar desde 2027. La NCG 572 de la CMF aplaza un año la obligación en Chile.', b:'La obligación se mueve; la expectativa de inversionistas y financiadores no.'},
];

/* ---------------- Mapa regional ---------------- */
CLIMA.region = [
 {p:'México', s:'Obligatorio', k:'ob', i:'CNBV, reforma a la CUE (enero de 2025)', a:'Emisoras de valores. Informe desde el ejercicio 2025; aseguramiento al menos limitado desde 2026.', j:'El primer informe ya salió. La prueba ahora es el aseguramiento.'},
 {p:'Chile', s:'Obligatorio, aplazado un año', k:'ap', i:'CMF, NCG 519 (2024) y NCG 572 (julio de 2026)', a:'Emisores de valores de oferta pública y otros fiscalizados. 2026 puede reportarse en voluntario.', j:'Use el año extra para ensayar con retroalimentación de la CMF.'},
 {p:'Brasil', s:'Voluntario con deber de explicar', k:'vo', i:'CVM 193 (2023) modificada por CVM 244 (mayo de 2026)', a:'Compañías abiertas. Desde 2027, quien no reporte debe justificarlo ante el mercado.', j:'No reportar se vuelve una decisión pública que el board debe poder defender.'},
 {p:'Colombia', s:'Sin obligación S1/S2; TCFD para emisores', k:'vo', i:'SFC, Circular Externa 031 (2021) y Circular Externa 015 (2025); propuesta CTCP (febrero de 2026)', a:'Emisores inscritos en el RNVE revelan con referencia a TCFD y SASB. Además, la Circular Externa 015 de 2025 obliga a las entidades vigiladas por la SFC a gestionar los riesgos ambientales y sociales, incluidos los climáticos, a más tardar desde el 3 de abril de 2027.', j:'El formato ya es casi el de la S2; el salto es la calidad del dato y la gobernanza. En bancos, aseguradoras y fondos, el board recibe informes de exposición al menos una vez al año y, en crédito, cada semestre.'},
 {p:'Costa Rica', s:'Adoptado, obligatorio desde 2028', k:'fu', i:'Colegio de Contadores Públicos, Circular 33-2023; plazos modificados en La Gaceta (15 de enero de 2025)', a:'Uso voluntario desde 2024. Obligatorio para grandes contribuyentes y entidades supervisadas por el CONASSIF: reporte en 2028 con información del cierre de 2027.', j:'Los datos de 2027 serán los primeros que se reporten: los controles deben estar listos antes.'},
 {p:'Panamá', s:'Adoptado', k:'ob', i:'Board Técnica de Contabilidad, Resolución 12-2025', a:'Vigencia desde el 1 de enero de 2026.', j:'La exigibilidad práctica dependerá de los supervisores sectoriales.'},
 {p:'Perú', s:'Adoptado con vigencia futura', k:'fu', i:'Consejo Normativo de Contabilidad, Resolución 001-2026-EF/30', a:'Empresas no supervisadas por SMV o SBS sobre un umbral de ingresos, desde 2029. Supervisadas: por definir.', j:'Los datos de 2028 deben estar listos con controles de 2027.'},
];

/* ---------------- Preguntas para el board ---------------- */
CLIMA.questions = [
 {g:'Posicionamiento y estrategia', q:['¿Hemos decidido, de forma explícita, si queremos ser Cumplidores, Seguidores o Líderes en clima? ¿Nuestras decisiones son coherentes con esa elección?','¿Qué líneas de negocio o activos perderían valor en un escenario de transición desordenada?','¿Qué oportunidades de negocio abre la transición en nuestro sector y quién las está persiguiendo?','¿Qué inversiones de larga vida estamos aprobando sin probarlas contra escenarios climáticos?']},
 {g:'Riesgos', q:['¿El riesgo físico y el de transición están en el mapa de riesgos, con dueño, apetito y controles?','¿Qué cliente, financiador o regulador podría cambiar las reglas para nosotros en los próximos tres años?','¿Cómo cambiaron nuestras primas de seguros por eventos climáticos y qué nos dice eso?']},
 {g:'Metas y datos', q:['¿Qué evidencia cuantitativa y qué método sustentan la meta que nos proponen?','¿Qué parte de nuestras emisiones está medida y qué parte estimada?','¿Qué inversiones requiere la meta y cómo se financian?','¿Quién responde por su cumplimiento y cómo lo sabremos a tiempo?']},
 {g:'Incentivos y rendición de cuentas', q:['¿Algún objetivo climático está en la evaluación de desempeño de la alta dirección? ¿Debería estar en la compensación?','¿Las métricas que usaríamos están bajo control de la administración y tienen calidad de auditoría?']},
 {g:'Funcionamiento del board', q:['¿Cuántas veces al año discutimos el clima como tema estratégico y no como informe?','¿Qué comité es responsable y con qué mandato escrito?','¿Quién en este board podría explicar la NIIF S2 a un inversionista?']},
 {g:'Reporte y comunicación', q:['Si tuviéramos que describir hoy, por escrito, cómo supervisa este board el clima, ¿qué diríamos que sea cierto?','¿Lo que comunicamos distingue reducciones de compensaciones y medición de estimación?','¿Qué jurisdicciones nos exigen o nos exigirán reportar, y cuándo?']},
];

/* ---------------- Diagnóstico (Metodología de Activación GCSA) ---------------- */
CLIMA.levels = ['Cumplidor','Seguidor','Líder'];
CLIMA.diag = {
 ambition:{q:'¿Qué posicionamiento quiere tener su compañía en clima en los próximos tres años?', o:['Cumplir la regulación y los compromisos obligatorios','Seguir las buenas prácticas del sector y no perder competitividad','Integrar el clima en el centro de la estrategia de negocio']},
 dims:[
  {id:'pos', t:'Posicionamiento y estrategia', items:[
   {q:'¿Cómo se define hoy la postura climática de la compañía?', o:['Por lo que exige la regulación','Por lo que hacen los pares y las buenas prácticas del sector','Como parte central de la estrategia, definida por el board']},
   {q:'¿Quién fija el ritmo de la agenda climática?', o:['La administración, cuando la regulación lo exige','La administración propone y el board hace seguimiento','El board acelera o frena deliberadamente según la estrategia']},
   {q:'¿Cómo se usa el análisis de escenarios?', o:['No se usa','Se hizo para el reporte o se conoce en términos generales','Se usa para probar decisiones de inversión y la estrategia']}]},
  {id:'risk', t:'Supervisión de riesgos y reporte', items:[
   {q:'¿Dónde está el riesgo climático?', o:['Fuera del mapa de riesgos, o solo como riesgo reputacional','En el mapa de riesgos, revisado por el comité de riesgos','Integrado: riesgo físico y de transición con dueño, apetito y controles']},
   {q:'¿Qué calidad tienen los datos climáticos que recibe el board?', o:['Datos de reporte, sin controles','Datos con revisión interna','Controles equivalentes a los financieros y una ruta de aseguramiento']},
   {q:'¿Qué pasa antes de comunicar una meta climática?', o:['Se comunica sin revisión del board','El board la aprueba','El board la escruta con el mismo estándar de una meta financiera']}]},
  {id:'inc', t:'Incentivos y rendición de cuentas', items:[
   {q:'¿Cómo se vinculan los objetivos climáticos con la alta dirección?', o:['No hay vínculo','Están en la evaluación de desempeño','Hay criterios definidos en el esquema de compensación']},
   {q:'¿Quién responde por las metas climáticas?', o:['Nadie en particular','El área de sostenibilidad','Un miembro de la alta dirección, con metas y presupuesto']}]},
  {id:'ops', t:'Funcionamiento del board', items:[
   {q:'¿Cuántas veces al año se aborda el clima en el board?', o:['Una o dos','Tres','Entre cuatro y seis']},
   {q:'¿Cómo participan los comités?', o:['Se aborda en el comité de riesgos, ocasionalmente','En sesiones conjuntas de comités','Hay un comité especializado con mandato escrito']},
   {q:'¿Qué conocimiento climático tiene el board?', o:['Formación general ocasional','Formación general y en tendencias del sector','Un director identificable como champion, o un experto invitado']},
   {q:'¿Qué información recibe el board?', o:['Estándares aplicables y situación de la compañía','Lo anterior, más expectativas de grupos de interés y referenciación del sector','Lo anterior, más referenciación de líderes y avance hacia metas (emisiones, energía, inversión)']}]},
 ],
 next:{
  pos:['Definir de forma explícita el posicionamiento del board y llevarlo al plan estratégico.','Pasar de seguir a los pares a usar escenarios para decidir inversiones.','Sostener la coherencia entre posicionamiento, comunicación pública y asignación de capital.'],
  risk:['Llevar el riesgo físico y de transición al mapa de riesgos, con dueño y apetito.','Exigir controles sobre los datos climáticos y una ruta de aseguramiento.','Mantener el escrutinio de metas con estándar financiero y revisar el riesgo de greenwashing.'],
  inc:['Incluir objetivos climáticos en la evaluación de desempeño de la alta dirección.','Evaluar criterios de compensación con métricas controlables y auditables.','Revisar la calidad de las métricas y la discrecionalidad prevista en la política.'],
  ops:['Agendar el clima como tema estratégico al menos tres veces al año.','Definir el mandato de un comité o de sesiones conjuntas, y un plan de formación.','Fortalecer la información al board con referenciación de líderes y avance de metas.'],
 }
};

/* ---------------- Dilemas ---------------- */
CLIMA.dil1 = {type:'dilema', t:'Autopartes Andinas y el cliente que cambió las reglas',
 sub:'Una empresa ficticia, un riesgo real. Tome las decisiones como miembro del board. Al final verá el análisis de su recorrido.',
 steps:[
  {ctx:'Autopartes Andinas fabrica piezas de aluminio en dos plantas de la región. Su principal cliente, una ensambladora europea, representa el 38% de los ingresos. En la sesión de board, el punto 7 de 8 ("Informe de sostenibilidad", 10 minutos) trae una novedad: el cliente exigirá desde 2028 la huella de carbono por producto y una meta de reducción verificada a sus proveedores. Además, el aluminio está cubierto por el mecanismo europeo de ajuste en frontera por carbono (CBAM). El CFO dice: "Es un tema de reporte, el área de sostenibilidad lo tiene controlado".',
   q:'¿Qué hace el board?',
   o:[{t:'Toma nota y pide un informe de avance para la próxima sesión.', s:0, next:1, fb:'El board trató como reporte lo que es un riesgo sobre el 38% de los ingresos. Así es como el riesgo de transición suele llegar: por un cliente, no por la ley, y escondido al final de la agenda.'},
      {t:'Pide que el tema vuelva como punto estratégico, con la exposición cuantificada: ingresos en riesgo, costo del CBAM para el cliente e inversiones necesarias.', s:2, next:1, fb:'Bien leído. El board cambió la pregunta de "¿cómo reportamos?" a "¿cuánto negocio está en juego?". Es el paso del rol de supervisión formal al de dirección.'},
      {t:'Crea de inmediato un comité de sostenibilidad para hacerse cargo.', s:1, next:1, fb:'La intención es buena, pero el board creó estructura antes de entender la exposición. Un comité sin diagnóstico suele terminar revisando informes.'}]},
  {ctx:'Dos meses después la administración presenta el análisis. Perder al cliente pondría en riesgo el 38% de los ingresos. Hay una alternativa: un contrato de energía renovable y más aluminio reciclado, con una inversión de US$18 millones, un periodo de recuperación de seis años y una reducción estimada del 45% en la huella por producto. Un banco local ofrece un crédito vinculado a la sostenibilidad con tasa menor si se cumplen metas verificadas. El CEO prefiere esperar a ver qué hacen los competidores.',
   q:'¿Qué decide el board?',
   o:[{t:'Esperar un año a ver cómo se mueve el sector.', s:0, next:2, fb:'Esperar es una decisión, no una ausencia de decisión. Con un cliente que ya fijó fecha, ser Seguidor aquí significa llegar tarde.'},
      {t:'Aprobar la inversión completa de una vez para dar una señal fuerte.', s:1, next:2, fb:'La señal es clara, pero el board aprobó US$18 millones sin hitos ni métricas de seguimiento. El rol de acelerador necesita el de freno: ¿cómo sabrá a tiempo si el plan se desvía?'},
      {t:'Aprobar por fases, con hitos, financiamiento vinculado a metas verificadas y seguimiento trimestral en board.', s:2, next:2, fb:'Es la combinación de los tres roles: dirección (decide moverse), acelerador (usa el costo de capital como incentivo) y freno (hitos y controles). Además, la meta queda atada al financiamiento: incumplir cuesta.'}]},
  {ctx:'En paralelo, el comité de riesgos informa que la planta principal está en una zona con inundaciones cada vez más frecuentes. La aseguradora anunció un aumento del 30% en la prima.',
   q:'¿Cómo lo trata el board?',
   o:[{t:'Lo deja en manos del área de seguros: es un tema de negociación de pólizas.', s:0, next:'end', fb:'El precio del seguro es la señal, no el problema. El riesgo físico de la planta principal es un riesgo estratégico.'},
      {t:'Pide incorporar el riesgo físico al mapa de riesgos, con escenarios, un plan de adaptación y un dueño en la alta dirección.', s:2, next:'end', fb:'Correcto. El board entendió que el riesgo climático tiene dos caras (transición y físico) y que ambas deben vivir en el mapa de riesgos con el mismo rigor.'},
      {t:'Pide a la administración que busque otra aseguradora.', s:0, next:'end', fb:'Cambiar de aseguradora puede bajar la prima un año, pero no reduce la exposición. El mercado asegurador está fijando un precio al riesgo que el board todavía no mide.'}]},
 ],
 end:[['Board Líder en este caso','Convirtió una solicitud de un cliente en una decisión estratégica, usó el financiamiento como palanca y llevó el riesgo físico al mapa de riesgos. Es ejercer a la vez los tres roles del board: dirección, acelerador y freno.'],
      ['Board Seguidor en este caso','Reaccionó, pero tarde o sin estructura de seguimiento. El riesgo de transición rara vez da una segunda oportunidad cuando viene de un cliente con fecha fija.'],
      ['Board Cumplidor en este caso','Trató el clima como un tema de reporte y de seguros. Es la postura más común, y la más costosa cuando el riesgo se materializa por el lado comercial.']]};

CLIMA.dil2 = {type:'dilema', t:'La meta net zero que el CEO quiere anunciar',
 sub:'Supermercados La Cosecha (empresa ficticia). Su decisión como miembro del board define qué promete la compañía y cuánto riesgo asume al prometerlo.',
 steps:[
  {ctx:'El CEO quiere anunciar en el día del inversionista, en tres semanas, una meta de cero emisiones netas a 2040. Un competidor anunció la suya a 2035. La empresa mide sus alcances 1 y 2 desde hace dos años; el alcance 3, que es el 85% de su huella (proveedores y productos), está estimado con factores de gasto. No existe un plan de transición con costos.',
   q:'¿Qué hace el board?',
   o:[{t:'Aprueba el anuncio: la ambición atrae inversionistas y no podemos quedarnos atrás.', s:0, next:1, fb:'El board aprobó una promesa sin datos ni plan. Bajo la NIIF S2, cada meta debe revelarse con su alcance, su base y su avance: lo prometido hoy será auditado mañana.'},
      {t:'Rechaza el anuncio hasta tener todos los datos.', s:1, next:1, fb:'Prudente, pero el board dejó a la compañía sin posición mientras el competidor marca la conversación. El freno sin dirección también tiene costo.'},
      {t:'Aprueba un compromiso con base científica: una meta a 2030 verificable para alcances 1 y 2, el compromiso de medir el alcance 3 y un plan de transición en 12 meses.', s:2, next:1, fb:'Ambición con respaldo. El board escrutó la meta con estándar financiero: qué la sustenta, qué inversión requiere y cómo se medirá. Son tres de las diez preguntas para escrutar una meta.'}]},
  {ctx:'El área de comunicaciones presenta el borrador del anuncio: "Seremos carbono neutrales en 2040". La nota técnica muestra que buena parte de la neutralidad depende de compensaciones de carbono.',
   q:'¿Qué pide el board?',
   o:[{t:'Nada: el mensaje es claro y las compensaciones son legítimas.', s:0, next:2, fb:'Un mensaje que no distingue reducciones de compensaciones es la definición práctica del riesgo de greenwashing, y el board lo aprobó.'},
      {t:'Que el mensaje distinga reducciones de compensaciones, defina los alcances cubiertos y pase por revisión del comité de auditoría.', s:2, next:2, fb:'El board trató la comunicación climática como información financiera: con revisión, precisión y responsable.'},
      {t:'Que no se comunique nada hasta que todo esté perfecto.', s:1, next:2, fb:'Evita el greenwashing pero cae en el greenhushing. Callar no reduce la exposición; solo la esconde.'}]},
  {ctx:'Un año después, los alcances 1 y 2 bajaron 8%, cuando la trayectoria exigía 12%. La administración propone recalcular el año base "para reflejar mejor la realidad del negocio".',
   q:'¿Qué decide el board?',
   o:[{t:'Acepta el recálculo: así se muestra cumplimiento.', s:0, next:'end', fb:'Mover la línea de llegada después de la carrera destruye la credibilidad de cualquier meta futura.'},
      {t:'Revela la brecha con su explicación y un plan correctivo. El recálculo solo procede si lo prevé una política definida antes.', s:2, next:'end', fb:'Transparencia sobre el incumplimiento y reglas fijadas de antemano: así se protege la credibilidad.'},
      {t:'Deja de reportar la meta este año.', s:0, next:'end', fb:'El silencio sobre una meta pública es en sí mismo una noticia, y casi nunca buena.'}]},
 ],
 end:[['Escrutinio de nivel Líder','Aprobó ambición con respaldo, cuidó la precisión del mensaje y protegió la credibilidad cuando la meta se desvió. Es exactamente lo que la NIIF S2 obligará a mostrar en público.'],
      ['Escrutinio intermedio','Hubo buen juicio en algunos momentos, pero quedaron flancos abiertos en la ambición, la comunicación o la credibilidad.'],
      ['Riesgo alto de greenwashing','El board aprobó promesas que no podía respaldar o las ajustó a conveniencia. Es el riesgo legal y reputacional que más rápido crece en la región.']]};

CLIMA.dil3 = {type:'dilema', t:'El bono del CEO y la meta de emisiones',
 sub:'Generadora del Sur (empresa ficticia) combina generación hidroeléctrica y térmica. El comité de remuneración trae una propuesta al board.',
 steps:[
  {ctx:'La propuesta ata el 25% del bono anual del CEO a reducir las emisiones de alcance 1 en 10% cada año. El problema: en años secos la empresa despacha más generación térmica y las emisiones suben por la hidrología, no por la gestión. Los datos de emisiones todavía no tienen aseguramiento externo.',
   q:'¿Qué hace el board?',
   o:[{t:'Aprueba la propuesta tal como está: es una señal fuerte al mercado.', s:0, next:1, fb:'La señal es fuerte, pero el bono quedaría premiando o castigando el clima del año, no la gestión. Un incentivo que no se controla deja de incentivar.'},
      {t:'La rechaza: el clima no debe estar en la remuneración.', s:1, next:1, fb:'Es una postura defendible para un board Cumplidor, pero deja la estrategia climática sin rendición de cuentas. Una alternativa intermedia es incluirla al menos en la evaluación de desempeño.'},
      {t:'Pide rediseñarla con métricas que la administración controle (intensidad ajustada por hidrología, ejecución del plan de inversión en renovables), un peso moderado y aseguramiento de los datos.', s:2, next:1, fb:'Ese es el criterio: factibilidad, calidad del dato y madurez organizacional. Antes de definir el peso, el board preguntó si la métrica se puede controlar y auditar.'}]},
  {ctx:'El CEO objeta en la sesión: "Me van a medir por algo que no controlo del todo. El EBITDA es lo que le importa al accionista".',
   q:'¿Cómo responde el board?',
   o:[{t:'Retira el tema para no tensionar la relación con el CEO.', s:0, next:2, fb:'La tensión constructiva es parte del trabajo del board. Retirar el tema por incomodidad le enseña a la administración que basta con objetar.'},
      {t:'Escucha, ajusta las métricas y mantiene el principio: el primer año la meta va a la evaluación de desempeño y, desde el segundo, a la compensación.', s:2, next:2, fb:'Una transición escalonada, de Seguidor a Líder, que respeta la madurez de la organización sin renunciar a la rendición de cuentas.'},
      {t:'Impone la propuesta sin más discusión.', s:1, next:2, fb:'El board ganó la votación pero puede perder la ejecución: un CEO que no cree en la métrica buscará cómo cumplirla en el papel.'}]},
  {ctx:'Al cierre del año la meta de emisiones se cumplió, pero en buena parte porque una planta térmica estuvo fuera de servicio por una falla técnica, no por la estrategia.',
   q:'¿Qué decide el board sobre el pago?',
   o:[{t:'Paga: la meta se cumplió.', s:0, next:'end', fb:'Pagar por un resultado que no viene de la gestión debilita el sistema de incentivos y la credibilidad del comité de remuneración.'},
      {t:'Aplica el ajuste discrecional que prevé la política y documenta el criterio en el acta.', s:2, next:'end', fb:'Por eso la política debe prever la discrecionalidad antes de que se necesite. El board protege la integridad del incentivo y deja trazabilidad.'},
      {t:'Cambia la métrica retroactivamente.', s:0, next:'end', fb:'Cambiar las reglas después del resultado, en cualquier dirección, destruye la confianza en el sistema.'}]},
 ],
 end:[['Diseño de incentivos maduro','Ató el clima a la rendición de cuentas con métricas controlables, manejó la tensión con el CEO y protegió la integridad del incentivo.'],
      ['Diseño en construcción','La intención está, pero alguna decisión dejó el incentivo vulnerable: en su diseño, en la relación con el CEO o en la aplicación.'],
      ['Incentivo frágil','El sistema premia o castiga lo que la administración no controla, o se ajusta a conveniencia. Es peor que no tener incentivo.']]};

/* ---------------- Quizzes ---------------- */
CLIMA.q1 = [
 {q:'Un cliente europeo exige a sus proveedores la huella de carbono por producto. Para el proveedor, eso es principalmente un riesgo…', o:['Físico','De transición','Reputacional, sin efecto financiero'], a:1, f:'Viene de cambios de mercado y regulación asociados a la economía baja en carbono.'},
 {q:'Los tres roles del board en la estrategia climática pueden resumirse como…', o:['Informar, aprobar y auditar','Dirección, acelerador y freno','Estrategia, riesgos y reporte'], a:1, f:'Define el rumbo, estructura incentivos y accountability, y supervisa riesgos y controles.'},
 {q:'¿Por qué el clima no puede delegarse por completo en el área de sostenibilidad?', o:['Porque la ley obliga a crear un comité','Porque afecta estrategia, riesgos, capital e incentivos, que son responsabilidades del board','Porque el área no tiene presupuesto'], a:1, f:'Es un riesgo financiero y estratégico que se cruza con los deberes fiduciarios de diligencia.'},
];
CLIMA.q2 = [
 {q:'La NIIF S2 incorpora las recomendaciones de…', o:['La CSRD','El TCFD','El GHG Protocol'], a:1, f:'Quien reporta bajo S2 cumple con TCFD.'},
 {q:'El pilar de gobernanza de la NIIF S2 pide revelar, entre otras cosas…', o:['El sueldo de cada director','Cómo el board asegura las competencias necesarias y si las métricas climáticas están en la remuneración','La lista de proveedores'], a:1, f:'Pide describir competencias, frecuencia de información, integración en decisiones y vínculo con remuneración.'},
 {q:'A noviembre de 2026, en Brasil el reporte bajo los CBPS 01 y 02 es…', o:['Obligatorio desde 2026','Voluntario, con deber de explicar desde 2027 si no se reporta','Prohibido'], a:1, f:'La Resolución CVM 244 de mayo de 2026 revocó la obligatoriedad.'},
 {q:'¿Qué jurisdicción de la región tiene un mandato vigente para emisoras desde el ejercicio 2025?', o:['México','Colombia','Perú'], a:0, f:'La reforma a la Circular Única de Emisoras de la CNBV, de enero de 2025.'},
];
CLIMA.q3 = [
 {q:'El análisis de escenarios sirve para…', o:['Predecir el clima','Probar si la estrategia resiste en distintos futuros','Calcular impuestos'], a:1, f:'Es una prueba de resiliencia, no una predicción.'},
 {q:'Un anuncio de "carbono neutral" basado sobre todo en compensaciones, sin distinguirlas de las reducciones, expone a la empresa a…', o:['Greenwashing','Greenhushing','Doble materialidad'], a:0, f:'Comunicar un desempeño mayor al real.'},
 {q:'Ante una meta climática propuesta por la administración, el board debería…', o:['Aprobarla si es ambiciosa','Escrutarla con el mismo estándar que una meta financiera','Delegarla al comité de auditoría'], a:1, f:'Es el principio central de la Metodología de Activación sobre metas.'},
];
CLIMA.q4 = [
 {q:'Un board que se define como Seguidor suele abordar el clima…', o:['Una o dos veces al año','Tres veces al año, en sesiones conjuntas de comités','Cada mes en un comité especializado'], a:1, f:'Cumplidor: 1–2 veces; Seguidor: 3; Líder: 4–6 con comité especializado.'},
 {q:'Una buena métrica climática para la compensación debe ser…', o:['Ambiciosa aunque no se controle','Controlable por la administración y auditable','Cualitativa'], a:1, f:'Si la gestión no la controla, deja de incentivar.'},
 {q:'Si el board decide no atar el clima a la compensación, la alternativa propuesta es…', o:['No hacer nada','Incluirlo en la evaluación de desempeño de la alta dirección','Pagar un bono fijo'], a:1, f:'Es el escalón intermedio entre Cumplidor y Líder.'},
];
CLIMA.final = [
 {q:'Las tres fases de la Metodología de Activación son…', o:['Diagnóstico, informe y cierre','Alineación preliminar, aprendizaje práctico y From Leaders to Climate Champions','Capacitación, comité y reporte'], a:1, f:'Van de entender el contexto a consolidar a los directores como referentes.'},
 {q:'¿Cuál NO es un pilar de la Metodología de Activación?', o:['Tone from the top','Visión compartida entre áreas','Delegar el clima al área de sostenibilidad'], a:2, f:'Los tres pilares son tone from the top, visión compartida e incentivos alineados.'},
 {q:'El Omnibus I de la UE…', o:['Eliminó la CSRD','Redujo su alcance a empresas de más de 1.000 empleados y 450 millones de euros de facturación','Hizo obligatoria la NIIF S2 en Europa'], a:1, f:'Directiva (UE) 2026/470.'},
];

/* ---------------- Coyuntura (notas ALMA) ---------------- */
/* se completa en el build con las notas */

/* ---------------- Riesgo físico y adaptación ---------------- */
CLIMA.glossary.push(
 {t:'Amenaza', en:'Hazard', c:'Riesgo', d:'El evento o tendencia climática que puede causar daño: una sequía, una inundación, una ola de calor, la subida del nivel del mar.', w:'Es el punto de partida del análisis, pero por sí sola no dice cuánto riesgo tiene la empresa.'},
 {t:'Exposición', en:'Exposure', c:'Riesgo', d:'Qué activos, operaciones, personas o cadenas de suministro están en el lugar o en la situación donde puede ocurrir la amenaza.', w:'Se decide en buena parte al aprobar inversiones: dónde se construye y de qué se depende.'},
 {t:'Vulnerabilidad', en:'Vulnerability', c:'Riesgo', d:'La propensión a ser afectado: qué tan sensible es el activo o el negocio y qué capacidad tiene de responder.', w:'Es lo que la adaptación puede reducir; por eso conviene medirla antes y después de invertir.'},
 {t:'Maladaptación', en:'Maladaptation', c:'Estrategia', d:'Acciones que, queriendo adaptarse, terminan aumentando el riesgo, trasladándolo a otros o elevando las emisiones.', w:'Un muro que protege la planta y desvía la inundación hacia la comunidad vecina es un riesgo nuevo, no una solución.'},
 {t:'Financiamiento de la adaptación', en:'Adaptation finance', c:'Financiamiento', d:'Recursos destinados a reducir la vulnerabilidad o la exposición a los efectos del cambio climático.', w:'Para acceder a él hay que demostrar con evidencia qué riesgo se reduce y cuánto; no basta con llamar "resiliente" a un proyecto.'}
);
CLIMA.dil4 = {type:'dilema', t:'La inversión que debe durar treinta años',
 sub:'Logística del Pacífico (empresa ficticia) quiere ampliar su terminal portuaria. Usted, como miembro del board, recorre las cuatro preguntas que deberían preceder a una aprobación: el riesgo, la respuesta, el financiamiento y el seguimiento.',
 steps:[
  {ctx:'La administración presenta la ampliación de la terminal: US$220 millones, un activo con vida útil de treinta años en la costa del Pacífico. El modelo financiero es sólido y el comité de inversiones ya lo recomendó. Los estudios de diseño usan registros históricos de oleaje y lluvias. Nadie mencionó el clima.',
   q:'Paso 1 · Evaluar el riesgo. ¿Qué pide el board antes de discutir la inversión?',
   o:[{t:'Nada adicional: el comité de inversiones ya hizo su trabajo y el modelo es sólido.', s:0, next:1, fb:'Un activo de treinta años diseñado con datos del pasado supone que el clima de 2055 será como el de 1995. Ese supuesto no estaba escrito en ninguna parte, y por eso nadie lo discutió.'},
      {t:'Un análisis del riesgo físico durante toda la vida útil: nivel del mar, oleaje extremo, lluvias intensas y calor, con escenarios, incluyendo las vías de acceso y los proveedores críticos.', s:2, next:1, fb:'Bien. El riesgo no es solo la amenaza: es la amenaza sobre lo que está expuesto y qué tan vulnerable es. Incluir accesos y proveedores evita el error más común, que es proteger el activo y olvidar lo que lo conecta.'},
      {t:'Solo una cotización del seguro para el nuevo activo.', s:1, next:1, fb:'El precio del seguro es una señal útil, pero el seguro se renueva cada año y el activo dura treinta. Lo que hoy es asegurable puede dejar de serlo.'}]},
  {ctx:'El análisis llega. En un evento de lluvia intensa que hoy ocurre una vez cada 25 años, la vía de acceso y el patio de contenedores se inundarían, y bajo los escenarios de calentamiento esa frecuencia aumenta. La administración propone elevar las plataformas, lo que sube la inversión en 8%, y no menciona la vía de acceso, que es pública.',
   q:'Paso 2 · Probar la respuesta. ¿Cómo evalúa el board las medidas propuestas?',
   o:[{t:'Aprueba la medida más barata para no afectar la rentabilidad.', s:0, next:2, fb:'La pregunta no es cuánto cuesta la medida, sino qué riesgo deja sin cubrir. Una plataforma elevada con el acceso inundado sigue siendo una terminal cerrada.'},
      {t:'Pide que cada medida se conecte con un riesgo identificado, que se cuantifique el riesgo residual y que se proponga cómo gestionar la vía de acceso con el gobierno local y otros usuarios.', s:2, next:2, fb:'Ese es el escrutinio correcto: las medidas deben responder a los riesgos encontrados, y lo que la empresa no controla, como la infraestructura pública, también es parte de su riesgo. Además evita la maladaptación, que sería proteger la terminal desplazando el agua hacia los vecinos.'},
      {t:'Suspende el proyecto hasta tener certeza sobre el clima futuro.', s:1, next:2, fb:'La certeza no va a llegar. Los escenarios existen justamente para decidir con incertidumbre explícita. Suspender también es una decisión, con su propio costo competitivo.'}]},
  {ctx:'Un banco multilateral ofrece financiar parte del proyecto en mejores condiciones si los componentes de adaptación son elegibles, pero exige evidencia: qué riesgo reduce cada componente, frente a qué línea de base y con qué indicadores.',
   q:'Paso 3 · Evaluar el financiamiento. ¿Qué instruye el board?',
   o:[{t:'Presentar todo el proyecto como "de adaptación" para maximizar el financiamiento.', s:0, next:3, fb:'Llamar de adaptación a toda la ampliación es la versión financiera del greenwashing. Si el financiador lo detecta, pierde la operación; si no lo detecta, la empresa queda expuesta más adelante.'},
      {t:'Presentar solo los componentes que reducen la vulnerabilidad, con la evidencia del análisis de riesgo, la línea de base y los indicadores que se van a seguir.', s:2, next:3, fb:'Así funciona la elegibilidad: evidencia del riesgo, medidas que lo responden e indicadores verificables. La disciplina que exige el financiador es la misma que debería exigir el board.'},
      {t:'No usarlo: el trámite es demasiado exigente.', s:1, next:3, fb:'Es una opción, pero la evidencia que pide el financiador es la misma que el board necesita para supervisar el proyecto. El trámite obliga a ordenar una información que de todas formas hacía falta.'}]},
  {ctx:'El proyecto está listo para votación.',
   q:'Paso 4 · Decidir y dar seguimiento. ¿Cómo aprueba el board?',
   o:[{t:'Aprueba y da el tema por cerrado.', s:0, next:'end', fb:'El riesgo físico cambia durante la vida del activo. Aprobar sin un mecanismo de revisión es apostar a que los supuestos de hoy aguanten treinta años.'},
      {t:'Aprueba con condiciones: indicadores de riesgo físico en el tablero del comité de riesgos, revisión de los supuestos climáticos cada cierto número de años y umbrales que obliguen a volver al board.', s:2, next:'end', fb:'La decisión queda viva: el board sabrá a tiempo si el riesgo se mueve y tiene definido cuándo actuar. Además, esa información es la que la NIIF S2 pide revelar sobre activos expuestos al riesgo físico.'},
      {t:'Aprueba y pide a la administración que informe "cuando haya novedades".', s:1, next:'end', fb:'Sin indicadores ni umbrales, "cuando haya novedades" suele significar "cuando ya ocurrió".'}]},
 ],
 end:[['Una inversión resiliente','El board hizo las cuatro preguntas que separan una inversión expuesta de una resiliente: qué puede interrumpir el negocio, si las medidas responden a esos riesgos, qué evidencia respalda el financiamiento y cómo se sabrá a tiempo si algo cambia.'],
      ['Buenas preguntas, con vacíos','El board tomó varias decisiones acertadas, pero dejó abierto algún flanco: el riesgo que no se midió, la medida que no responde a él, el financiamiento sin evidencia o la aprobación sin seguimiento.'],
      ['Un activo de treinta años con supuestos del pasado','La inversión se aprobó como si el clima fuera a ser el de los registros históricos. Es la forma más silenciosa de acumular riesgo físico en el balance.']]};

/* Preguntas del board por sector (recurso) */
CLIMA.sectors = [
 {id:'banca', n:'Banca y servicios financieros', c:'El riesgo llega por la cartera y las inversiones: deudores expuestos a eventos físicos o a la transición, garantías que pierden valor y sectores que se encarecen. En Colombia, la Circular Externa 015 de 2025 lo vuelve obligatorio en la gestión de riesgos.',
  g:[['Exposición', ['¿Qué porcentaje de la cartera y de las inversiones está en sectores y territorios más expuestos a riesgos físicos y de transición, y cómo ha cambiado en el último año?','¿Cuáles de nuestros mayores clientes tienen alta exposición climática y no tienen un plan de transición creíble, y qué haríamos con ellos al renovar sus créditos?']],
     ['Gestión del riesgo', ['¿Cómo entra el riesgo climático en la originación, el precio y el seguimiento del crédito, y qué cambió en las decisiones por eso?','¿Hemos estimado el impacto de un evento físico severo (inundación, sequía, El Niño) sobre la calidad de la cartera y las garantías?']],
     ['Regulación y reporte', ['¿En qué punto está la gestión de riesgos ambientales y sociales que exige o anticipa nuestro supervisor, y qué informes recibirá el board y con qué frecuencia?','¿Podemos medir hoy las emisiones financiadas de la cartera, con qué metodología (por ejemplo, PCAF) y con qué calidad de dato?']],
     ['Estrategia', ['¿Qué parte del crecimiento esperado viene de financiar la transición y la adaptación de nuestros clientes, y con qué productos?','¿Cómo evitamos que una etiqueta verde o sostenible en nuestros productos se convierta en un riesgo reputacional o legal?']]]},
 {id:'seguros', n:'Seguros', c:'El clima cambia la frecuencia y la severidad de los siniestros, el costo del reaseguro y la asegurabilidad de regiones enteras. Del otro lado del balance, las reservas técnicas se invierten en activos que también están expuestos.',
  g:[['Suscripción', ['¿Cómo han cambiado la frecuencia y la severidad de los siniestros climáticos en los últimos cinco años, y lo reflejan nuestros modelos de tarificación?','¿En qué zonas o líneas de negocio estamos subestimando el riesgo, y dónde subir precios o dejar de asegurar sería la decisión correcta?']],
     ['Capital y reaseguro', ['¿Qué pasa con nuestra solvencia si el reaseguro catastrófico sube de precio o se reduce su disponibilidad?','¿Qué escenarios de eventos extremos usamos para calibrar el capital, y cuándo los revisó el board por última vez?']],
     ['Inversiones', ['¿Qué tan expuestas a riesgos de transición están las inversiones de las reservas técnicas?','¿Cómo encaja la gestión del riesgo climático con el régimen de inversión al que estamos sujetos?']],
     ['Estrategia', ['¿Qué productos (por ejemplo, seguros paramétricos o coberturas para pymes y agro) podemos ofrecer para cerrar la brecha de protección frente a eventos climáticos en nuestros mercados?','¿Cómo explicamos a clientes y reguladores las decisiones de precio o de salida en zonas de alto riesgo?']]]},
 {id:'energia', n:'Energía y servicios públicos', c:'En los sistemas con mucha hidroelectricidad, como varios de la región, la hidrología define la generación y el precio; la transición cambia la demanda, la tecnología y el valor de los activos de larga vida. Pocas industrias tienen tantas decisiones de capital a treinta años.',
  g:[['Riesgo físico', ['¿Cómo afecta un fenómeno de El Niño severo a nuestra generación, nuestros contratos y nuestra caja, y cuál es el plan de contingencia?','¿Qué activos críticos (embalses, líneas, subestaciones) están en zonas de riesgo creciente y con qué inversión se protegen?']],
     ['Transición', ['¿Qué activos podrían quedar varados antes de terminar su vida útil, y qué supuestos de precio del carbono y de demanda usamos para evaluarlos?','¿Nuestra mezcla de generación y nuestro plan de inversión son coherentes con la meta climática que anunciamos?']],
     ['Regulación y reporte', ['¿Qué cambios regulatorios en precios, subastas o impuestos al carbono podrían alterar el negocio en los próximos cinco años?','¿Los datos de emisiones que reportamos tienen verificación independiente, y quién responde por ellos ante el board?']],
     ['Estrategia', ['¿Qué parte del plan de inversión va a renovables, almacenamiento y redes, y qué retorno esperamos?','Cuando hay escasez de agua o racionamiento, ¿quién decide las prioridades de uso, y cómo afecta eso nuestra relación con comunidades, autoridades y clientes?']]]},
 {id:'mineria', n:'Minería e hidrocarburos', c:'Operaciones intensivas en agua y energía, en territorios sensibles, con activos de larga vida. La transición abre demanda de minerales críticos y cierra horizontes para los combustibles fósiles.',
  g:[['Riesgo físico', ['¿Cómo garantizamos el agua para la operación en un escenario de sequía prolongada, y qué conflicto podría generar con las comunidades?','¿Los depósitos de relaves y la infraestructura crítica están diseñados para las lluvias extremas que esperamos en las próximas décadas, no solo para las del pasado?']],
     ['Transición', ['Si tenemos carbón, petróleo o gas: ¿qué parte de las reservas podría no explotarse en una transición acelerada, y está eso reflejado en el valor de los activos y en el plan de inversión?','¿Qué oportunidad real tenemos en minerales para la transición, y qué exigencias de trazabilidad traen?']],
     ['Licencia social', ['¿Cómo medimos la confianza de las comunidades y autoridades en nuestra gestión del agua y del territorio?','¿Qué compromisos de cierre de mina y de restauración están financiados, y cuáles no?']],
     ['Estrategia', ['¿Cuál es nuestro plan para reducir las emisiones de la operación (diésel, electricidad, metano), cuánto cuesta y cómo se compara con lo que nos piden compradores y financiadores?','¿Cómo afectaría un impuesto al carbono más alto a nuestra estructura de costos?']]]},
 {id:'agro', n:'Agroindustria y alimentos', c:'Los rendimientos dependen de la lluvia y la temperatura; la deforestación y las emisiones de la cadena se volvieron condición de acceso a mercados. Buena parte del riesgo está en proveedores que no controlamos.',
  g:[['Riesgo físico', ['¿Cómo cambian los rendimientos y la calidad de nuestras materias primas con sequías, heladas o lluvias extremas, y dónde está el mayor riesgo?','¿Tenemos diversificadas las zonas de origen y los proveedores, o dependemos de pocas regiones vulnerables?']],
     ['Cadena de suministro', ['¿Podemos demostrar que lo que compramos no viene de áreas deforestadas, como empiezan a exigir los mercados de exportación?','¿Cuánto de nuestra huella de carbono está en los proveedores (alcance 3, incluido el cambio de uso del suelo) y qué estamos haciendo con ellos?']],
     ['Mercados', ['¿Qué clientes o mercados nos están pidiendo datos climáticos, trazabilidad o metas, y qué pasa si no cumplimos?','¿Qué oportunidades de precio o de acceso tienen los productos con menor huella?']],
     ['Estrategia', ['¿Qué inversiones en agua, variedades resistentes o prácticas regenerativas reducen más el riesgo por cada peso invertido, y cuáles estamos postergando?','¿Cómo apoyamos a los pequeños productores de nuestra cadena para que se adapten, y qué pasa con nuestro abastecimiento si no lo logran?']]]},
 {id:'manufactura', n:'Manufactura e industria exportadora', c:'El costo de la energía, las exigencias de los clientes internacionales y los ajustes en frontera por carbono, como el CBAM europeo, convierten las emisiones en una variable de precio y de acceso a mercados.',
  g:[['Mercados y clientes', ['¿Qué clientes nos exigen hoy datos de emisiones o metas de reducción, y qué ventas están en riesgo si no los entregamos?','¿Exportamos productos alcanzados por el CBAM europeo (acero, aluminio, cemento, fertilizantes, hidrógeno o electricidad) o podríamos estarlo, y cuál sería su costo?']],
     ['Operación', ['¿Cuál es la intensidad de carbono de nuestros productos frente a la de los competidores?','¿Qué riesgos físicos afectan nuestras plantas, el suministro de agua y la logística?']],
     ['Transición', ['¿Qué tecnologías de eficiencia o cambio de combustible tienen sentido económico hoy, y cuáles con un precio del carbono más alto?','¿Qué pasa con la competitividad si nuestros competidores descarbonizan más rápido?']],
     ['Estrategia', ['¿Usamos un precio interno del carbono o escenarios climáticos al evaluar las inversiones de capital, o las decidimos como si el costo de emitir fuera cero?','¿Qué oportunidades de nuevos productos o mercados abre la transición para nosotros?']]]},
 {id:'consumo', n:'Comercio y consumo masivo', c:'El riesgo está repartido entre proveedores, centros de distribución y consumidores que cambian de hábitos. La reputación y las afirmaciones ambientales de marca son un frente de riesgo legal creciente.',
  g:[['Cadena de suministro', ['¿Qué categorías dependen de materias primas o proveedores expuestos a eventos climáticos, y cuál es el plan B?','¿Cuánto de nuestra huella está en la cadena (alcance 3) y qué exigencias estamos trasladando a los proveedores?']],
     ['Operación', ['¿Qué tiendas o centros de distribución están en zonas con riesgo de inundación o calor extremo?','¿Cuánto podemos reducir en costos de energía y refrigeración, y con qué inversión?']],
     ['Consumidor y reputación', ['¿Cómo revisamos que las afirmaciones ambientales de nuestras marcas sean verificables antes de publicarlas?','¿Qué cambios en las preferencias de los consumidores ya vemos en los datos de venta?']],
     ['Estrategia', ['¿Qué peso tienen los empaques, la logística y el desperdicio en nuestra meta climática, y quién en la administración responde por cada uno?','¿Cómo se refleja la meta climática en los incentivos de la gerencia?']]]},
 {id:'infra', n:'Infraestructura, construcción e inmobiliario', c:'Se construyen activos que deben durar décadas en un clima que cambia. El riesgo físico afecta diseño, seguros y valor; la transición, los materiales y la demanda de edificaciones eficientes.',
  g:[['Riesgo físico', ['¿Los diseños de nuestros proyectos usan datos climáticos históricos o proyecciones a la vida útil del activo?','¿Qué activos del portafolio están en zonas con riesgo creciente de inundación, deslizamiento o calor, y cómo afecta eso su valor y su asegurabilidad?']],
     ['Transición', ['¿Cuál es la huella de carbono de nuestros materiales (cemento, acero) y qué alternativas evaluamos?','¿Qué estándares de eficiencia o certificaciones exigirán los compradores, arrendatarios o financiadores?']],
     ['Financiamiento', ['¿Qué proyectos podrían calificar para financiamiento verde o de adaptación, y a qué costo de capital?','¿Cómo responderíamos si un financiador nos pide demostrar alineación con una taxonomía verde?']],
     ['Estrategia', ['¿Quién decide cuánto invertir en adaptación en cada proyecto, y con qué criterio de retorno?','¿Cómo comunicamos a compradores e inversionistas los riesgos climáticos de los activos?']]]},
 {id:'transporte', n:'Transporte y logística', c:'Combustible, flota e infraestructura concentran el riesgo. Los eventos extremos interrumpen rutas, puertos y canales, como mostró la sequía del Canal de Panamá en 2023 y 2024; la transición cambia la flota, los combustibles y las exigencias de los clientes.',
  g:[['Riesgo físico', ['¿Qué rutas, puertos o corredores son críticos y qué tan vulnerables son a sequías, lluvias o deslizamientos?','¿Cuánto nos costó la última interrupción por un evento climático, y está ese costo en nuestros escenarios?']],
     ['Transición', ['¿Cuál es nuestro plan para la renovación de la flota y el cambio de combustible, y qué supuestos de precio usa?','¿Qué clientes nos piden datos de emisiones por envío, y podemos dárselos?']],
     ['Regulación', ['¿Qué normas de emisiones, combustibles o zonas urbanas podrían cambiar nuestra operación en los próximos cinco años?','¿Nos alcanzan las reglas internacionales de emisiones del transporte marítimo (Organización Marítima Internacional) o aéreo (CORSIA), directamente o a través de nuestros clientes?']],
     ['Estrategia', ['¿Qué parte de la flota y de la infraestructura que estamos comprando hoy podría quedar obsoleta antes de pagarse?','¿Qué oportunidad tenemos en servicios logísticos de menor huella?']]]}
];
