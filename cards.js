window.flashcards = [

    // ==============================
    // PCR
    // ==============================

    {
        number: 1,
        category: "PCR",
        question: "¿Qué es la PCR y para qué sirve?",
        answer: "Reacción en Cadena de la Polimerasa: permite amplificar (copiar) millones de veces un segmento específico de ADN. Es el primer paso antes de clonar o diseñar una construcción."
    },

    {
        number: 2,
        category: "PCR",
        question: "¿Por qué la PCR necesita dos primers (forward y reverse) y no uno solo?",
        answer: "La ADN polimerasa necesita un extremo 3'-OH libre (lo entrega el primer) y sintetiza siempre 5'→3'. Un primer marca cada extremo de la región a amplificar."
    },

    {
        number: 3,
        category: "PCR",
        question: "¿Qué siete componentes se necesitan para armar una reacción de PCR?",
        answer: "Molde (ADN/ADNc), dNTPs, buffer de la polimerasa, cofactor Mg2+ (o Mn2+), primers 18-24 nt, polimerasa termoestable (Taq/Pfu/Phusion) y termociclador."
    },

    {
        number: 4,
        category: "PCR",
        question: "¿De qué organismo proviene la Taq polimerasa y por qué esa característica la hace útil en PCR?",
        answer: "Proviene de Thermus aquaticus (bacteria termófila de Yellowstone). Es termoestable: no hay que agregar enzima nueva después de cada calentamiento."
    },

    {
        number: 5,
        category: "PCR",
        question: "En el contexto de las polimerasas de PCR, ¿cuál es la diferencia entre procesividad y fidelidad?",
        answer: "Procesividad: número de nucleótidos incorporados antes de desprenderse del ADN. Fidelidad: capacidad de corregir errores (proofreading, por ejemplo Pfu/Phusion). No son lo mismo."
    },

    {
        number: 6,
        category: "PCR",
        question: "¿Cuáles son las tres etapas de un ciclo de PCR y a qué temperatura ocurre cada una?",
        answer: "1) Desnaturalización 95-98 °C (separa hebras). 2) Alineamiento/annealing, Ta según primers (50-65 °C). 3) Extensión ~72 °C (según polimerasa). Se repite 20-35 ciclos.",
        imageRequired: true
    },

    {
        number: 7,
        category: "PCR",
        question: "¿Qué criterios se usan para diseñar buenos primers de PCR?",
        answer: "Longitud 18-24 nt; GC 40-60%; Tm 50-65 °C (diferencia máxima de 5 °C entre forward/reverse); sin complementariedad entre ambos; específicos al molde."
    },

    {
        number: 8,
        category: "PCR",
        question: "¿Cuál es la fórmula simplificada para calcular la Tm de un primer, y un ejemplo resuelto?",
        answer: "Tm = 2×(A+T) + 4×(G+C). Ejemplo: A=5, T=5, G=3, C=3 → Tm=2(10)+4(6)=44 °C."
    },

    {
        number: 9,
        category: "PCR",
        question: "¿Cuál es la diferencia entre el primer forward y el primer reverse al diseñar un par de partidores?",
        answer: "Forward: idéntico al extremo 5' de la región a amplificar. Reverse: reverso complementario del extremo opuesto (no basta tomar las últimas bases tal cual).",
        imageRequired: true
    },

    {
        number: 10,
        category: "PCR",
        question: "¿Qué pasa si la temperatura de annealing (Ta) queda muy alta o muy baja?",
        answer: "Ta muy alta → los primers no se unen bien → poco producto. Ta muy baja → los primers se unen donde no deben → productos inespecíficos."
    },

    {
        number: 11,
        category: "PCR",
        question: "Un PCR no amplificó o el producto es muy débil: ¿cuáles son las causas típicas a revisar?",
        answer: "Pocos ciclos, extensión corta, annealing inadecuado, desnaturalización mala, molde degradado, producto muy rico en GC, primers mal diseñados, o falta algún componente del mix."
    },

    {
        number: 12,
        category: "PCR",
        question: "Un gel de PCR muestra bandas inespecíficas o dímeros de primers: ¿qué puede haberlas causado?",
        answer: "Demasiados ciclos, Ta muy baja, primers impuros o en exceso, exceso de Mg2+."
    },


    // ==============================
    // CLONAMIENTO
    // ==============================

    {
        number: 13,
        category: "Clonamiento",
        question: "En biología molecular, ¿qué significa exactamente 'clonar' un gen (y qué NO significa)?",
        answer: "Introducir un fragmento de ADN en un vector para mantenerlo, propagarlo o utilizarlo con un fin específico. NO es clonar un organismo."
    },

    {
        number: 14,
        category: "Clonamiento",
        question: "¿Cuáles son los elementos básicos que puede tener un vector de clonación/expresión?",
        answer: "ori (origen de replicación), gen de resistencia a antibiótico, promotor (si es de expresión), MCS/polylinker, e inserto."
    },

    {
        number: 15,
        category: "Clonamiento",
        question: "¿En qué orden cronológico surgieron las seis estrategias de clonamiento vistas en el curso?",
        answer: "1972 Restricción+ligación · 1985 TA cloning (PCR) · 1996 TOPO · 2000 Gateway · 2009 Gibson Assembly · 2016 Golden Gate.",
        imageRequired: true
    },

    {
        number: 16,
        category: "Clonamiento",
        question: "¿Cómo se clasifican las enzimas de restricción (Tipo I-IV) según dónde cortan el ADN?",
        answer: "Tipo I: sitio aleatorio lejos (ATP, AdoMet, Mg2+). Tipo II: dentro/cerca del sitio (Mg2+; las más usadas en clonamiento). Tipo III: 20-25 pb fuera. Tipo IV: reconocen ADN metilado."
    },

    {
        number: 17,
        category: "Clonamiento",
        question: "¿Qué es la actividad estrella (star activity) de una enzima de restricción y qué la favorece?",
        answer: "Corte en sitios distintos al de reconocimiento, en condiciones subóptimas: exceso de enzima, alta sal/glicerol, impurezas del ADN o incubación excesiva."
    },

    {
        number: 18,
        category: "Clonamiento",
        question: "¿Qué son los isoesquizómeros? Da un ejemplo.",
        answer: "Enzimas que reconocen la misma secuencia pero cortan en posiciones distintas del mismo palíndromo (ej. XmaI C↓CCGGG vs SmaI CCC↓GGG)."
    },

    {
        number: 19,
        category: "Clonamiento",
        question: "Al cortar ADN con enzimas de restricción, ¿cuál es la diferencia entre extremos cohesivos y extremos romos?",
        answer: "Cohesivos (sticky ends): corte escalonado, dejan bases de cadena simple que aparean (ej. EcoRI). Romos (blunt ends): corte parejo, sin bases sobresalientes (ej. EcoRV).",
        imageRequired: true
    },

    {
        number: 20,
        category: "Clonamiento",
        question: "¿Cuáles son los pasos del clonamiento clásico de un gen usando enzimas de restricción y ligasa?",
        answer: "PCR del gen (con sitios de restricción en los primers) → digestión de PCR y vector → ligación con T4 ADN ligasa → transformación → selección."
    },

    {
        number: 21,
        category: "Clonamiento",
        question: "¿En qué principio se basa el TA cloning y cuál es su principal desventaja?",
        answer: "La Taq agrega una A extra en 3' del producto de PCR; el vector tiene T-overhang; aparean por complementariedad A-T. Desventaja: el inserto puede quedar en cualquier orientación."
    },

    {
        number: 22,
        category: "Clonamiento",
        question: "En el sistema pGEM-T Easy (blue-white screening), ¿qué significa que una colonia salga azul o blanca?",
        answer: "Selección con ampicilina + X-gal. Colonia azul: LacZ funcional (sin inserto). Colonia blanca: LacZ interrumpido por el inserto (con inserto)."
    },

    {
        number: 23,
        category: "Clonamiento",
        question: "¿Qué enzima usa el TOPO cloning para unir el inserto al vector, y qué ventaja/desventaja tiene frente a la restricción clásica?",
        answer: "La topoisomerasa I une el fragmento al vector sin enzimas de restricción ni ligasa adicional. Muy rápido (~5 min) pero más caro que la restricción clásica."
    },

    {
        number: 24,
        category: "Clonamiento",
        question: "¿Cuál es la lógica del Gateway cloning (sitios att, clonasas BP/LR) y cuál es su principal desventaja?",
        answer: "Recombinación específica de sitio (fago lambda) entre sitios att. Un vector de entrada se transfiere mediante clonasas BP/LR a múltiples vectores de destino. Ventaja: reutilizable/rápido. Desventaja: deja cicatrices (scars) y es costoso.",
        imageRequired: true
    },

    {
        number: 25,
        category: "Clonamiento",
        question: "¿Cómo funciona el Gibson Assembly (qué tres enzimas participan) y cuál es su ventaja principal?",
        answer: "En un solo tubo: 5' exonucleasa (chew-back) + polimerasa (Phusion, rellena huecos) + ligasa (Taq ligasa) unen fragmentos con overlaps homólogos en sus extremos. Sin sitios de restricción, sin cicatriz.",
        imageRequired: true
    },

    {
        number: 26,
        category: "Clonamiento",
        question: "¿Cómo funciona el Golden Gate Assembly y por qué es útil para ensamblajes con muchos fragmentos?",
        answer: "Usa enzimas de restricción tipo IIS (cortan FUERA de su sitio de reconocimiento), permitiendo diseñar overhangs personalizados y direccionales. Ideal para ensamblajes modulares con múltiples fragmentos.",
        imageRequired: true
    },

    {
        number: 27,
        category: "Clonamiento",
        question: "¿Qué es una enzima de restricción tipo IIS y en qué técnica de clonación se basa?",
        answer: "Enzima de restricción que reconoce una secuencia pero corta fuera de ella, permitiendo overhangs a medida. Es la base de Golden Gate Assembly."
    },


    // ==============================
    // EXPRESIÓN
    // ==============================

    {
        number: 28,
        category: "Expresión",
        question: "¿Cuáles son los elementos, en orden, de una construcción de expresión típica?",
        answer: "5' → Promotor → Gen de interés (ATG...STOP) → Terminador → Marcador de selección → 3'. Opcionales: epitope tag, GFP/señal de destinación. La orientación importa.",
        imageRequired: true
    },

    {
        number: 29,
        category: "Expresión",
        question: "¿Qué rol cumple el factor sigma en la transcripción bacteriana?",
        answer: "Reduce la afinidad general de la ARN polimerasa por el ADN y aumenta su afinidad específica por promotores, formando la holoenzima."
    },

    {
        number: 30,
        category: "Expresión",
        question: "¿De qué depende la fuerza (actividad) de un promotor bacteriano?",
        answer: "De cuán parecidos son sus elementos -35/-10 a la secuencia consenso y de la distancia entre ellos (óptimo ~17 pb). Acercarse al consenso aumenta la actividad."
    },

    {
        number: 31,
        category: "Expresión",
        question: "¿Qué tipos de promotores existen según su patrón de expresión?",
        answer: "Fuertes/débiles; tejido-específicos; constitutivos (expresión continua/basal); inducibles (se activan con un estímulo químico, luz o temperatura)."
    },

    {
        number: 32,
        category: "Expresión",
        question: "¿Qué sistema promotor inducible se usa típicamente en bacterias, levaduras, hongos filamentosos y mamíferos?",
        answer: "Bacterias: lac (IPTG). Levaduras: GAL1 (galactosa). Hongos filamentosos: LOV (luz). Mamíferos: Tet-On/Tet-Off (doxiciclina)."
    },

    {
        number: 33,
        category: "Expresión",
        question: "En la cepa E. coli BL21(DE3), ¿cómo funciona el sistema de expresión inducible por IPTG basado en el promotor T7?",
        answer: "Sin IPTG: LacI reprime ambos promotores. Con IPTG: se libera la represión → se produce T7 RNA polimerasa → reconoce el promotor T7 → alta expresión del gen de interés.",
        imageRequired: true
    },

    {
        number: 34,
        category: "Expresión",
        question: "¿Cómo se regula la expresión génica mediante el sistema GAL4/GAL80 en levadura, con y sin galactosa?",
        answer: "Sin galactosa: GAL80 inactiva a GAL4 (reprimido). Con galactosa: GAL80 se libera; GAL4 activo recluta la maquinaria de transcripción sobre UASGAL.",
        imageRequired: true
    },

    {
        number: 35,
        category: "Expresión",
        question: "¿Qué significa que los factores de transcripción sean 'modulares' (dominios BD y AD)?",
        answer: "Tienen un dominio de unión a ADN (BD) y un dominio de activación (AD), separables y recombinables artificialmente. Es la base de los sistemas one-/two-hybrid."
    },

    {
        number: 36,
        category: "Expresión",
        question: "¿Cuál es la diferencia entre un ensayo de yeast one-hybrid y uno de two-hybrid?",
        answer: "One-hybrid: interacción proteína-ADN. Two-hybrid: interacción proteína-proteína.",
        imageRequired: true
    },

    {
        number: 37,
        category: "Expresión",
        question: "En los sistemas regulados por tetraciclina, ¿cuál es la diferencia entre Tet-On y Tet-Off?",
        answer: "Tet-Off: la doxiciclina APAGA la expresión. Tet-On: la doxiciclina ACTIVA la expresión. El elemento regulatorio es el TRE."
    },

    {
        number: 38,
        category: "Expresión",
        question: "¿Cómo funciona la purificación de una proteína mediante un His-tag?",
        answer: "La cola de histidinas interactúa con iones metálicos inmovilizados en una resina (cromatografía de afinidad). Flujo: equilibrar → cargar muestra → lavar → eluir."
    },

    {
        number: 39,
        category: "Expresión",
        question: "¿Cuál es el flujo de trabajo de un Western blot y qué pregunta responde?",
        answer: "Proteínas → SDS-PAGE → transferencia a membrana → incubación con anticuerpo → detección (quimioluminiscencia). Responde: '¿está presente mi proteína?'"
    },

    {
        number: 40,
        category: "Expresión",
        question: "¿Con qué señal se asocia el terminador de la transcripción en eucariontes?",
        answer: "Se asocia a la señal de poliadenilación (AAUAAA), que dirige el corte del ARN naciente y su procesamiento."
    },

    {
        number: 41,
        category: "Expresión",
        question: "¿Qué tipos de marcadores de selección existen para identificar células transformadas?",
        answer: "Resistencia a antibióticos, cambio de color (LacZ/X-gal), proteínas fluorescentes (GFP), marcadores auxotróficos (dependencia de una ruta metabólica)."
    },

    {
        number: 42,
        category: "Expresión",
        question: "¿Por qué conviene usar ADNc (y no ADN genómico) para expresar un gen eucarionte en una bacteria?",
        answer: "El ADN genómico eucarionte tiene intrones. El ADNc se sintetiza desde RNA maduro y representa solo la secuencia codificante (exones), sin intrones."
    },


    // ==============================
    // TRANSFORMACIÓN BACTERIANA
    // ==============================

    {
        number: 43,
        category: "Transformación",
        question: "¿Cuál es la diferencia entre 'competencia' y 'transformación' en bacterias?",
        answer: "Competencia = capacidad de una célula de aceptar ADN foráneo. Transformación = proceso mediante el cual se incorpora ese ADN. Competencia = capacidad; transformación = proceso."
    },

    {
        number: 44,
        category: "Transformación",
        question: "Al preparar células competentes, ¿por qué se detiene el cultivo cuando llega a OD600 ≈ 0,5?",
        answer: "Corresponde a la fase logarítmica temprana: crecimiento activo y saludable que maximiza la eficiencia de captación de ADN."
    },

    {
        number: 45,
        category: "Transformación",
        question: "En la preparación de células quimiocompetentes, ¿qué función cumple el CaCl2?",
        answer: "Aumenta la permeabilidad de la membrana, favoreciendo la formación de poros. No 'mete' el plásmido: prepara la célula para que el ADN pueda entrar."
    },

    {
        number: 46,
        category: "Transformación",
        question: "¿En qué consiste el protocolo INOUE para preparar células competentes?",
        answer: "Combina KCl, CaCl2 y MnCl2 para generar células ultracompetentes, con mayor eficiencia de transformación que el protocolo clásico."
    },

    {
        number: 47,
        category: "Transformación",
        question: "¿Por qué al preparar células electrocompetentes se lavan con agua Milli-Q y no con sales?",
        answer: "Porque cualquier sal residual aumentaría la conductividad y generaría un arco eléctrico durante el pulso, matando a las células."
    },

    {
        number: 48,
        category: "Transformación",
        question: "¿Cuáles son los pasos de una transformación bacteriana por choque térmico (transformación química)?",
        answer: "Mezclar células + ADN en hielo → incubar 5-30 min → choque térmico 42 °C/45 seg → hielo (recuperación) → incubar 37 °C en medio líquido → sembrar en placa selectiva.",
        imageRequired: true
    },

    {
        number: 49,
        category: "Transformación",
        question: "Después del choque térmico en una transformación química, ¿por qué es clave la etapa de recuperación antes de sembrar en antibiótico?",
        answer: "La célula sigue estresada y aún no expresa el marcador de resistencia. Sembrar antibiótico de inmediato reduce la cantidad de transformantes recuperados."
    },

    {
        number: 50,
        category: "Transformación",
        question: "¿Cuáles son los pasos de una transformación bacteriana por electroporación?",
        answer: "Mezclar células electrocompetentes + ADN → cubeta de electroporación fría → pulso eléctrico (~15 kV/cm, 5 μs) → recuperación en hielo → incubar 37 °C → sembrar en placa selectiva.",
        imageRequired: true
    },

    {
        number: 51,
        category: "Transformación",
        question: "Comparando transformación química vs. electroporación, ¿qué diferencias hay en eficiencia y requerimientos?",
        answer: "Electroporación: mayor eficiencia, requiere equipo especial y ausencia total de sales. Química: menor eficiencia, más simple (baño maría, hielo)."
    },

    {
        number: 52,
        category: "Transformación",
        question: "¿Qué es la conjugación bacteriana y cómo se transfiere el ADN entre las células?",
        answer: "Transferencia de ADN, habitualmente un plásmido, de una bacteria donadora (F+) a una receptora (F−) mediante contacto directo a través de un pilus.",
        imageRequired: true
    },

    {
        number: 53,
        category: "Transformación",
        question: "¿Qué es el factor F (factor de fertilidad) en la conjugación bacteriana?",
        answer: "Fragmento de ADN de la bacteria donadora que codifica las proteínas del pilus sexual y contiene el sitio de inicio de la transferencia."
    },

    {
        number: 54,
        category: "Transformación",
        question: "¿Cuál es la diferencia entre el ciclo lítico y el ciclo lisogénico de un bacteriófago?",
        answer: "Lítico: se sintetizan proteínas/ADN de fago y la célula se lisa. Lisogénico: el ADN del fago se integra como profago y se replica con la bacteria; puede luego escindirse y entrar al ciclo lítico.",
        imageRequired: true
    },

    {
        number: 55,
        category: "Transformación",
        question: "¿Qué es la transducción y cómo se transfiere el ADN de una bacteria a otra?",
        answer: "Transferencia accidental de ADN cromosómico bacteriano de una célula a otra, mediada por un bacteriófago que empaqueta por error ADN bacteriano.",
        imageRequired: true
    },

    {
        number: 56,
        category: "Transformación",
        question: "Compara transformación, conjugación y transducción: ¿qué transporta el ADN y entre quiénes se mueve en cada caso?",
        answer: "Transformación: ADN libre, medio → célula. Conjugación: plásmido, bacteria → bacteria mediante pilus. Transducción: vía bacteriófago, bacteria → bacteria."
    },


    // ==============================
    // HONGOS
    // ==============================

    {
        number: 57,
        category: "Hongos",
        question: "¿Qué métodos se usan para transformar hongos (incluyendo levaduras)?",
        answer: "Electroporación (EMT), PEG sobre protoplastos (PMT), Agrobacterium (AMT). En levaduras además: acetato de litio (LiAc) + PEG + ssDNA transportador.",
        imageRequired: true
    },

    {
        number: 58,
        category: "Hongos",
        question: "¿Qué es un protoplasto y para qué métodos de transformación se necesita?",
        answer: "Célula a la que se le ha removido la pared celular, delimitada solo por la membrana plasmática. Es necesario para PEG, electroporación y microinyección."
    },


    // ==============================
    // PLANTAS
    // ==============================

    {
        number: 59,
        category: "Plantas",
        question: "¿Qué métodos de transformación vegetal existen y en qué año se describió cada uno?",
        answer: "Vectores virales (1981) · Pollen tube pathway y Agrobacterium (1983) · Hairy root/plásmido Ri (1982) · Electroporación y microinyección (1985) · Biobalística (1987) · Silicon carbide whiskers (1990) · Nanopartículas (2007)."
    },

    {
        number: 60,
        category: "Plantas",
        question: "¿Cuál es el mecanismo natural mediante el cual Agrobacterium tumefaciens transfiere ADN a una planta?",
        answer: "Bacteria del suelo que porta el plásmido Ti con la región ADN-T. Naturalmente el ADN-T se integra al azar en el genoma vegetal, causando la enfermedad de la corona (crown gall).",
        imageRequired: true
    },

    {
        number: 61,
        category: "Plantas",
        question: "¿En qué consiste el sistema binario de Agrobacterium usado en ingeniería genética de plantas?",
        answer: "El plásmido Ti modificado ya no lleva el T-DNA causante de la enfermedad, pero conserva los genes vir (maquinaria de transferencia). El T-DNA (gen de interés + marcador) va en un vector binario separado.",
        imageRequired: true
    },

    {
        number: 62,
        category: "Plantas",
        question: "¿En qué consiste la técnica de floral dip para transformar Arabidopsis?",
        answer: "Se sumerge la inflorescencia y roseta en una suspensión de Agrobacterium + sacarosa + surfactante. Transforma células germinales directamente, sin cultivo de tejidos in vitro; se seleccionan transformantes en la progenie (semillas)."
    },

    {
        number: 63,
        category: "Plantas",
        question: "¿Por qué se prefiere la biobalística sobre Agrobacterium para transformar monocotiledóneas como el maíz?",
        answer: "Porque son menos susceptibles a la transformación mediada por Agrobacterium. Se disparan partículas de oro/tungsteno recubiertas de ADN hacia la célula vegetal.",
        imageRequired: true
    },

    {
        number: 64,
        category: "Plantas",
        question: "¿Cuáles son los pasos para aislar protoplastos a partir de tejido vegetal?",
        answer: "Recolectar tejido → digerir pared celular (solución de lisis) → filtrar (malla 40 µm) → centrifugar → lavar con solución estabilizante → contar con hemacitómetro."
    },


    // ==============================
    // GOLDEN RICE
    // ==============================

    {
        number: 65,
        category: "Golden Rice",
        question: "¿Qué es el Arroz Dorado (Golden Rice) y cuál es su objetivo nutricional?",
        answer: "Variedad de arroz modificada genéticamente para producir β-caroteno (pro-vitamina A) en el endospermo (parte comestible), con el fin de combatir la deficiencia de vitamina A en zonas donde el arroz es alimento base."
    },

    {
        number: 66,
        category: "Golden Rice",
        question: "¿Cuál era la limitación del Arroz Dorado original (la primera versión, antes de este paper)?",
        answer: "Lograba niveles bajos de carotenoides (máx. ~1,6 µg/g), y ese nivel no se había podido superar en experimentos posteriores."
    },

    {
        number: 67,
        category: "Golden Rice",
        question: "¿Cuál era la hipótesis central de Paine et al. (2005) sobre por qué el Arroz Dorado original rendía poco?",
        answer: "El gen psy (fitoeno sintasa) de narciso, usado en el Arroz Dorado original, era el paso limitante ('cuello de botella') en la acumulación de β-caroteno — no el otro gen introducido, crtI."
    },

    {
        number: 68,
        category: "Golden Rice",
        question: "¿Cuál fue el resultado principal al reemplazar el gen psy de narciso por uno de maíz?",
        answer: "Al reemplazar el psy de narciso por un psy de maíz lograron hasta 23 veces más carotenoides totales (máx. 37 µg/g) que el Arroz Dorado original, con acumulación preferencial de β-caroteno. Nueva versión: 'Golden Rice 2'."
    },

    {
        number: 69,
        category: "Golden Rice",
        question: "¿Por qué es importante la vitamina A y por qué el arroz normal (pulido) no la aporta?",
        answer: "El β-caroteno es el carotenoide más relevante como pro-vitamina A (el cuerpo lo convierte en vitamina A). Su deficiencia puede causar ceguera permanente y aumentar enfermedades infecciosas. El endospermo de arroz pulido carece naturalmente de pro-vitamina A."
    },

    {
        number: 70,
        category: "Golden Rice",
        question: "¿Qué dos enzimas de la vía de biosíntesis de carotenoides le faltan naturalmente al endospermo de arroz, y qué hace cada una?",
        answer: "PSY (fitoeno sintasa): paso temprano y limitante de la vía. CRTI (desaturasa de caroteno, de Erwinia uredovora): convierte fitoeno en licopeno, un paso más adelante hacia el β-caroteno."
    },

    {
        number: 71,
        category: "Golden Rice",
        question: "¿Qué es un gen ortólogo, y qué genes psy de distintas especies se compararon en este estudio?",
        answer: "Versión equivalente de un mismo gen en distintas especies, derivada de un ancestro evolutivo común. Los psy de narciso, maíz, arroz, tomate, pimentón, zanahoria y Arabidopsis son ortólogos: misma función, distinta secuencia/eficacia."
    },

    {
        number: 72,
        category: "Golden Rice",
        question: "En la Etapa 1 del estudio (tamizaje en callo de maíz), ¿cómo se diseñó el experimento para comparar los 7 genes psy?",
        answer: "Se probaron 7 genes psy de distintas especies bajo promotor Ubi1, co-transformando callo de maíz junto con marcador pat (resistencia a herbicida) y reportero gus. Control: vector vacío (EV). Se midió contenido de carotenoides."
    },

    {
        number: 73,
        category: "Golden Rice",
        question: "¿Qué genes psy resultaron más eficaces (y cuál el menos eficaz) en el tamizaje con callo de maíz?",
        answer: "El psy de maíz y un psy de arroz (recién clonado) fueron los más eficaces. Zanahoria, tomate, pimentón y Arabidopsis quedaron intermedios. El psy de narciso dio el peor resultado."
    },

    {
        number: 74,
        category: "Golden Rice",
        question: "En la Etapa 2 (transformación de arroz), ¿cómo se construyó el T-DNA usado para transformar las plantas?",
        answer: "T-DNA con promotor Glu (glutelina, específico de endospermo), crtI + péptido de tránsito a cloroplasto, el psy seleccionado, terminador nos y marcador hpt (higromicina). Transformación vía Agrobacterium tumefaciens en arroz cv. Asanohikari."
    },

    {
        number: 75,
        category: "Golden Rice",
        question: "¿Qué genes psy dieron mayor contenido de carotenoides en la semilla T1 de arroz transformado, y cuál dio el menor?",
        answer: "Mayor contenido de carotenoides con psy de arroz (18 µg/g) y psy de maíz (14 µg/g). Pimentón y tomate: niveles intermedios. Narciso: el más bajo (1,2 µg/g), confirmando el cuello de botella."
    },

    {
        number: 76,
        category: "Golden Rice",
        question: "¿Cómo se desarrolló la versión final 'Golden Rice 2' (Etapa 3) y qué resultado se obtuvo?",
        answer: "Con el psy de maíz, repitieron la transformación a mayor escala en arroz cv. Kaybonnet, usando el marcador pmi (fosfomanosa isomerasa, selección con manosa en vez de antibiótico). Resultado: 9-37 µg/g de carotenoides en semilla T2 homocigota."
    },

    {
        number: 77,
        category: "Golden Rice",
        question: "¿Por qué el gen psy de narciso rendía peor que el de maíz o arroz, según la conclusión de los autores?",
        answer: "No era falta de precursor ni exceso de producto, ni un problema de expresión (la proteína se producía en cantidad alta). Se debe probablemente a una propiedad intrínseca de la enzima (actividad catalítica). Maíz y arroz —las PSY más eficaces— son 89% idénticas en secuencia entre sí."
    },

    {
        number: 78,
        category: "Golden Rice",
        question: "¿Qué se observó sobre el tipo de carotenoide que se acumuló en los eventos más exitosos de Golden Rice 2?",
        answer: "El aumento se concentró preferentemente en β-caroteno (hasta 80-90% del total). No se detectó licopeno en ninguna línea transgénica: CRTI desaturaba eficientemente todo el fitoeno, por lo que CRTI no fue el paso limitante en arroz."
    },

    {
        number: 79,
        category: "Golden Rice",
        question: "¿Qué tan estable y heredable resultó ser el rasgo de acumulación de carotenoides entre generaciones?",
        answer: "El rasgo fue estable y heredable entre T1 y T2 para todos los psy probados. Fenotipo, peso de semillas y germinación fueron similares a los controles no transgénicos. Sin correlación entre número de inserciones de T-DNA y contenido de carotenoides."
    },

    {
        number: 80,
        category: "Golden Rice",
        question: "¿Cómo estimaron los autores el impacto nutricional de Golden Rice 2 en niños?",
        answer: "Con un valor conservador de 30 µg/g de carotenoides totales (25 µg/g β-caroteno), 72 g de arroz seco aportarían el 50% de la RDA de vitamina A para niños de 1-3 años (usando razón de conversión 12:1 β-caroteno → vitamina A)."
    },

    {
        number: 81,
        category: "Golden Rice",
        question: "¿Qué cautela expresan los propios autores sobre el impacto real de Golden Rice 2 en la deficiencia de vitamina A?",
        answer: "No se pueden hacer afirmaciones definitivas sobre el beneficio real del Arroz Dorado: el impacto depende de la absorción/conversión real de β-caroteno en el cuerpo y de la cantidad de arroz efectivamente consumida por cada persona."
    },

    {
        number: 82,
        category: "Golden Rice",
        question: "¿Qué técnicas usaron los autores para clonar el nuevo gen psy de arroz?",
        answer: "Búsqueda por similitud de secuencia (TBlastX) en el genoma de arroz, predicción de genes con FGENESH y confirmación por RT-PCR desde ARN de hoja de arroz."
    },

    {
        number: 83,
        category: "Golden Rice",
        question: "¿Qué método usaron para cuantificar los carotenoides en las muestras de arroz?",
        answer: "Extracción con acetona y TBME, astaxantina como estándar interno, análisis por HPLC siguiendo absorbancia a 472 nm para carotenoides coloreados."
    },

    {
        number: 84,
        category: "Golden Rice",
        question: "¿Cómo se relaciona la transformación de arroz de este paper con el sistema binario de Agrobacterium visto en clase?",
        answer: "El T-DNA (gen de interés + marcador de selección) se transfiere desde el vector binario a la célula vegetal usando la maquinaria de virulencia (genes vir) del plásmido Ti — aplicación directa del sistema binario visto en clase."
    },

    {
        number: 85,
        category: "Golden Rice",
        question: "¿Por qué el marcador de selección pmi (usado en Golden Rice 2) es distinto de los marcadores de selección vistos antes en el curso?",
        answer: "Es un marcador metabólico (no antibiótico ni cambio de color): solo las células transformadas con pmi (fosfomanosa isomerasa) pueden usar manosa como fuente de carbono para crecer."
    },

    {
        number: 86,
        category: "Golden Rice",
        question: "¿Qué rol cumple el gen reportero gus en el experimento de co-transformación de callo de maíz?",
        answer: "Se usa para verificar viabilidad/actividad celular tras la co-transformación, en la misma categoría conceptual que GFP como gen reportero."
    },

    {
        number: 87,
        category: "Golden Rice",
        question: "¿Cuáles son las conclusiones principales del paper de Golden Rice 2 (resumen general)?",
        answer: "1) El psy de narciso era el paso limitante, no crtI. 2) Cambiar a psy de maíz/arroz aumenta drásticamente el β-caroteno. 3) El rasgo es estable y heredable, sin costo aparente para la planta. 4) Golden Rice 2 tiene mayor potencial nutricional, pero faltan datos de campo/biodisponibilidad en humanos."
    },

    {
        number: 88,
        category: "Golden Rice",
        question: "¿Qué nueva hipótesis plantean los autores para mejorar aún más el contenido de carotenoides en el futuro?",
        answer: "Incluso en Golden Rice 2, la fitoeno sintasa (PSY) podría seguir siendo el paso limitante para lograr niveles aún más altos de carotenoides."
    },


    // ==============================
    // VECTORES
    // ==============================

    {
        number: 89,
        category: "Vectores",
        question: "¿Qué tipos de vectores existen según su función principal, y qué hace cada uno?",
        answer: "Vector de clonación: insertar/mantener/propagar ADN. Vector de expresión: producir ARN o proteína. Vector de transformación: introducir ADN en el genoma. Vector reportero: monitorear expresión génica o promotores. Vector de silenciamiento/sobreexpresión: disminuir/aumentar la expresión de un gen. Vector de edición génica: modificar el genoma (ej. CRISPR)."
    },


    // ==============================
    // PCR — DETALLES TÉCNICOS
    // ==============================

    {
        number: 90,
        category: "PCR",
        question: "¿Cuáles son las concentraciones de referencia típicas de primers, Mg2+, dNTPs y polimerasa en una reacción de PCR de 50 µL?",
        answer: "Primers: 0.1-0.5 µM cada uno. Mg2+: 1.5-2 mM. dNTPs: 0.2 µM cada uno. Polimerasa: 0.5-2 U por 50 µL. Molde: 1 pg-1 ng (plasmidial) o 1 ng-1 µg (genómico)."
    },

    {
        number: 91,
        category: "PCR",
        question: "¿Cuál es la regla práctica para calcular el tiempo de extensión en PCR según el tamaño del producto?",
        answer: "Aproximadamente 1 minuto por kb de producto. Para productos menores a 1 kb: 45-60 segundos."
    },

    {
        number: 92,
        category: "PCR",
        question: "¿Qué controles debe incluir toda reacción de PCR, y qué función cumple cada uno?",
        answer: "Control negativo: todo el mix de reacción sin el molde (no debe amplificar nada). Control positivo: molde que sí contiene la secuencia blanco conocida (debe amplificar)."
    },

    {
        number: 93,
        category: "PCR",
        question: "En un gel de electroforesis de agarosa, ¿hacia qué electrodo migra el ADN, por qué, y qué fragmentos migran más rápido?",
        answer: "El ADN tiene carga negativa y migra hacia el electrodo positivo. Los fragmentos pequeños migran más rápido que los grandes. Se usa un DNA ladder de referencia y se tiñe (ej. GelRed) para ver las bandas en transiluminador UV."
    },

    {
        number: 94,
        category: "PCR",
        question: "Ejercicio: calcula la Tm de un primer con A=6, T=4, G=5, C=5 usando la fórmula simplificada.",
        answer: "Tm = 2×(A+T) + 4×(G+C) = 2×(6+4) + 4×(5+5) = 20 + 40 = 60 °C."
    },


    // ==============================
    // CLONACIÓN — DETALLES
    // ==============================

    {
        number: 95,
        category: "Clonamiento",
        question: "Al elegir un par de enzimas de restricción para clonar un gen en un vector, ¿qué 5 criterios conviene revisar?",
        answer: "(1) Que corten una sola vez en el vector. (2) Que estén en el MCS. (3) Que no corten dentro del gen de interés. (4) Que generen extremos compatibles (y buffers compatibles). (5) Que permitan orientar correctamente el inserto."
    },

    {
        number: 96,
        category: "Clonamiento",
        question: "¿Por qué algunas enzimas de restricción no cortan un sitio aunque esté presente en la secuencia de ADN?",
        answer: "Por metilación del ADN: por ejemplo, MboI no corta el sitio G6mATC generado por las metiltransferasas Dam de E. coli."
    },

    {
        number: 97,
        category: "Clonamiento",
        question: "Ordena aproximadamente de más barata a más cara las estrategias de clonamiento vistas en el curso, según su costo por reacción.",
        answer: "TA cloning (~$3-6.5) ≈ Restricción+ligación (~$5) < Golden Gate (~$8.9) < Gibson (~$11-21) < TOPO y Gateway (~$36 cada una)."
    },


    // ==============================
    // EXPRESIÓN — DETALLES
    // ==============================

    {
        number: 98,
        category: "Expresión",
        question: "¿Cómo se puede modificar el sistema GAL4 de levadura para que responda a luz azul en vez de galactosa?",
        answer: "Fusionando dominios LOV a GAL4 (sistema FUN-LOV), lo que permite un control óptico (optogenético) de la expresión génica y de procesos como la floculación en levadura."
    },


    // ==============================
    // TRANSFORMACIÓN — APLICACIONES
    // ==============================

    {
        number: 99,
        category: "Transformación",
        question: "¿Qué es la fagoterapia dirigida y por qué se plantea como alternativa segura a los antibióticos?",
        answer: "Tecnología (desarrollada bajo estándares farmacéuticos) que usa bacteriófagos para eliminar bacterias específicas. Es segura, eficaz y específica porque no contiene elementos tóxicos, y se seleccionan fagos libres de genes de resistencia a antibióticos."
    },


    // ==============================
    // CASOS EXPERIMENTALES
    // ==============================

    {
        number: 100,
        category: "Casos experimentales",
        question: "Quieres expresar una proteína de una planta en E. coli y purificarla. Describe el flujo de trabajo lógico, desde el ARN hasta la proteína purificada.",
        answer: "1) Partir de RNA maduro → sintetizar ADNc (evita amplificar intrones). 2) Diseñar primers con sitios de restricción u overlaps necesarios. 3) Amplificar por PCR. 4) Clonar en un vector de expresión bacteriano con promotor inducible (ej. T7). 5) Transformar e inducir con IPTG. 6) Si se requiere purificar: agregar His-tag y usar cromatografía de afinidad."
    },

    {
        number: 101,
        category: "Casos experimentales",
        question: "Necesitas expresar tres genes distintos desde una misma construcción/vector. ¿Qué estrategia de diseño y ensamblaje usarías?",
        answer: "Diseñar tres cassettes independientes (promotor-gen-terminador) y ensamblarlos en un mismo vector. Golden Gate Assembly es especialmente atractiva para este tipo de ensamblajes modulares con múltiples fragmentos."
    },

    {
        number: 102,
        category: "Casos experimentales",
        question: "Quieres probar el mismo gen en sistemas de expresión de bacteria, levadura y células animales, sin clonarlo desde cero cada vez. ¿Qué estrategia de clonación conviene?",
        answer: "Gateway cloning: se clona el gen una sola vez en un vector de entrada (flanqueado por sitios attL) y luego se transfiere, con clonasas BP/LR, a múltiples vectores de destino (uno por cada sistema de expresión)."
    },

    {
        number: 103,
        category: "Casos experimentales",
        question: "¿Cómo determinarías experimentalmente si dos proteínas de tu interés interactúan entre sí?",
        answer: "Con un ensayo de yeast two-hybrid: fusionar la proteína A al dominio de unión a ADN (BD) y la proteína B al dominio de activación (AD). Si A y B interactúan, se reconstituye el factor de transcripción funcional y se activa un gen reportero."
    },

    {
        number: 104,
        category: "Casos experimentales",
        question: "Tienes un plásmido recombinante purificado. ¿Qué pasos debes seguir para obtener bacterias que lo contengan?",
        answer: "1) Introducir el plásmido en bacterias competentes mediante transformación (química o electroporación). 2) Dejar recuperar a las células para que expresen el marcador de resistencia. 3) Sembrar en medio selectivo (ej. con antibiótico): solo crecerán colonias de bacterias transformadas."
    },

    {
        number: 105,
        category: "Casos experimentales",
        question: "Tu PCR no generó ninguna banda visible en el gel. Nombra al menos 4 posibles causas distintas y cómo las corregirías.",
        answer: "Pocos ciclos (usar 20-35), extensión muy corta (usar ~1 min/kb), Ta de annealing inadecuada, desnaturalización insuficiente/excesiva, molde degradado (diluir o usar ADN nuevo), producto muy rico en GC (subir Ta, agregar DMSO), primers mal diseñados, o falta algún componente del mix."
    },

    {
        number: 106,
        category: "Casos experimentales",
        question: "En tu gel de PCR aparecen bandas inespecíficas o dímeros de primers. ¿Qué parámetros ajustarías?",
        answer: "Reducir el número de ciclos, aumentar la Ta de annealing, verificar pureza/concentración de los primers (evitar exceso), y reducir la concentración de Mg2+."
    },

    {
        number: 107,
        category: "Casos experimentales",
        question: "Diseñaste un primer forward agregando un sitio EcoRI antes de la secuencia del gen. ¿Por qué esto funciona si esa parte no hibrida con el molde en el primer ciclo?",
        answer: "El extremo 5' agregado no hibrida en el primer ciclo, pero queda incorporado físicamente al producto de PCR. En los ciclos siguientes ese producto sirve de molde, por lo que el sitio de restricción queda presente en todas las copias posteriores."
    },

    {
        number: 108,
        category: "Casos experimentales",
        question: "Pregunta de examen tipo: diferencia transformación, conjugación y transducción bacteriana.",
        answer: "Transformación: incorporación de ADN libre desde el medio. Conjugación: transferencia de ADN (generalmente un plásmido) de una bacteria donadora a una receptora vía contacto directo/pilus. Transducción: transferencia de ADN bacteriano mediada por un bacteriófago."
    },
    // ========================================
// SISTEMAS DE EXPRESIÓN: COMPARACIÓN
// ========================================

{
    number: 109,
    category: "Sistemas de expresión",
    question: "¿Qué factores deben considerarse para elegir un hospedero de expresión?",
    answer: "Complejidad de la proteína, necesidad de modificaciones postraduccionales, capacidad de secreción, velocidad de crecimiento, costo, rendimiento, toxicidad y facilidad de escalamiento."
},
{
    number: 110,
    category: "Sistemas de expresión",
    question: "¿Cuáles son las principales ventajas de E. coli como sistema de expresión?",
    answer: "Crecimiento rápido, bajo costo, cultivo sencillo, genética bien caracterizada y altos rendimientos de proteína recombinante. Es adecuada para proteínas relativamente simples que no requieren modificaciones eucarióticas complejas."
},
{
    number: 111,
    category: "Sistemas de expresión",
    question: "¿Cuáles son las principales limitaciones de E. coli para producir proteínas recombinantes?",
    answer: "No realiza glicosilación eucariótica, puede generar cuerpos de inclusión por mal plegamiento, tiene capacidad limitada para formar algunos puentes disulfuro y puede presentar dificultades para secretar proteínas al medio."
},
{
    number: 112,
    category: "Sistemas de expresión",
    question: "¿Cuándo elegirías E. coli para producir una proteína recombinante?",
    answer: "Cuando se necesita producción rápida, económica y en grandes cantidades, y la proteína no requiere glicosilación ni procesamiento postraduccional complejo."
},
{
    number: 113,
    category: "Sistemas de expresión",
    question: "¿Qué es el sistema T7 de expresión?",
    answer: "Sistema que utiliza la ARN polimerasa del bacteriófago T7 para reconocer un promotor T7 y producir grandes cantidades de ARN del gen de interés, permitiendo una elevada expresión proteica."
},
{
    number: 114,
    category: "Sistemas de expresión",
    question: "¿Qué característica tiene la cepa E. coli BL21(DE3)?",
    answer: "Contiene el gen de la ARN polimerasa T7 integrado en su cromosoma bajo regulación del sistema lac. Esto permite producir la polimerasa T7 cuando se induce con IPTG."
},
{
    number: 115,
    category: "Sistemas de expresión",
    question: "¿Cómo funciona el sistema pET/T7 inducible por IPTG?",
    answer: "Sin IPTG, LacI reprime la expresión de la ARN polimerasa T7 y puede reprimir también el operador lac del vector. Al agregar IPTG, LacI deja de unirse al operador, se produce ARN polimerasa T7 y esta transcribe intensamente el gen de interés desde el promotor T7."
},
{
    number: 116,
    category: "Sistemas de expresión",
    question: "¿Qué función cumple LacI en el sistema pET/T7?",
    answer: "Es una proteína represora que se une al operador lac e impide la transcripción. El IPTG se une a LacI y provoca un cambio conformacional que libera la represión."
},
{
    number: 117,
    category: "Sistemas de expresión",
    question: "¿Qué es la expresión basal o fuga en un sistema inducible?",
    answer: "Es la expresión del gen de interés que ocurre incluso sin agregar el inductor. Puede ser problemática cuando la proteína es tóxica para el hospedero."
},
{
    number: 118,
    category: "Sistemas de expresión",
    question: "¿Qué diferencia existe entre el sistema T7 y el sistema pBAD?",
    answer: "T7 permite niveles muy elevados de expresión mediante ARN polimerasa T7 e IPTG. pBAD utiliza arabinosa y AraC para controlar de manera más ajustable la expresión, siendo útil para proteínas tóxicas o difíciles de expresar."
},
{
    number: 119,
    category: "Sistemas de expresión",
    question: "¿Cómo funciona el operón arabinosa en el sistema pBAD?",
    answer: "AraC regula el promotor pBAD. Sin arabinosa, AraC puede formar un lazo de ADN que reprime la transcripción. Cuando se agrega arabinosa, AraC cambia su conformación, favorece la unión a regiones reguladoras y permite la transcripción del gen."
},
{
    number: 120,
    category: "Sistemas de expresión",
    question: "¿Qué función cumple la arabinosa en el sistema pBAD?",
    answer: "Actúa como inductor al unirse a AraC y modificar su conformación, permitiendo activar la transcripción desde el promotor pBAD."
},
{
    number: 121,
    category: "Sistemas de expresión",
    question: "¿Qué efecto tiene la glucosa sobre el sistema pBAD?",
    answer: "La presencia de glucosa puede disminuir la expresión desde pBAD mediante represión catabólica, relacionada con una menor disponibilidad del complejo CAP-cAMP."
},
{
    number: 122,
    category: "Sistemas de expresión",
    question: "¿Qué es Pichia pastoris y para qué se utiliza?",
    answer: "Levadura metilotrófica utilizada como hospedero de expresión de proteínas recombinantes. Combina crecimiento relativamente rápido, capacidad de secreción y modificaciones postraduccionales eucarióticas."
},
{
    number: 123,
    category: "Sistemas de expresión",
    question: "¿Qué ventaja tiene Pichia pastoris frente a E. coli?",
    answer: "Puede realizar modificaciones postraduccionales eucarióticas, favorecer el plegamiento de proteínas complejas y secretar proteínas al medio de cultivo, facilitando su recuperación."
},
{
    number: 124,
    category: "Sistemas de expresión",
    question: "¿Qué es el promotor AOX1 en Pichia pastoris?",
    answer: "Es un promotor fuerte asociado al metabolismo del metanol. En los sistemas clásicos de expresión, permite inducir la producción de la proteína recombinante al añadir metanol."
},
{
    number: 125,
    category: "Sistemas de expresión",
    question: "¿Cómo funciona la inducción mediante AOX1?",
    answer: "Al utilizar metanol como fuente de carbono, se activa el promotor AOX1 y aumenta la transcripción del gen de interés ubicado bajo su control."
},
{
    number: 126,
    category: "Sistemas de expresión",
    question: "¿Qué función cumple el péptido señal en una construcción para Pichia pastoris?",
    answer: "Dirige la proteína recombinante hacia la vía secretora, permitiendo que sea liberada al medio de cultivo y facilitando su purificación."
},
{
    number: 127,
    category: "Sistemas de expresión",
    question: "¿Cuándo elegirías Pichia pastoris?",
    answer: "Cuando se necesita producir una proteína eucariótica, especialmente si requiere plegamiento y secreción al medio, y se busca una producción escalable con costos inferiores a los sistemas de mamíferos."
},
{
    number: 128,
    category: "Sistemas de expresión",
    question: "¿Cuál es una limitación de Pichia pastoris en la producción de proteínas terapéuticas?",
    answer: "Sus patrones de glicosilación son diferentes a los humanos. Esto puede afectar la actividad, estabilidad o inmunogenicidad de determinadas proteínas."
},
{
    number: 129,
    category: "Sistemas de expresión",
    question: "¿Qué es Trichoderma reesei y por qué se utiliza en biotecnología?",
    answer: "Es un hongo filamentoso utilizado industrialmente por su elevada capacidad de producir y secretar enzimas extracelulares, especialmente celulasas y otras enzimas que degradan biomasa vegetal."
},
{
    number: 130,
    category: "Sistemas de expresión",
    question: "¿Cuál es la principal ventaja de Trichoderma reesei como hospedero?",
    answer: "Su elevada capacidad de secreción de proteínas al medio extracelular. Esto facilita la recuperación y purificación de enzimas recombinantes."
},
{
    number: 131,
    category: "Sistemas de expresión",
    question: "¿Cómo funciona un sistema de expresión en Trichoderma reesei?",
    answer: "Se introduce una construcción con un promotor fúngico, el gen de interés y un terminador. Si se desea secreción, se incorpora una secuencia señal que dirige la proteína hacia la vía secretora y posteriormente al medio de cultivo."
},
{
    number: 132,
    category: "Sistemas de expresión",
    question: "¿Cuándo elegirías Trichoderma reesei?",
    answer: "Cuando se busca producir grandes cantidades de enzimas extracelulares, como celulasas utilizadas para degradar biomasa vegetal y obtener azúcares fermentables."
},
{
    number: 133,
    category: "Sistemas de expresión",
    question: "¿Qué limitaciones presenta Trichoderma reesei?",
    answer: "Puede presentar degradación proteolítica de la proteína secretada, problemas de plegamiento y modificaciones postraduccionales diferentes a las humanas. Además, requiere optimizar las condiciones de cultivo y secreción."
},
{
    number: 134,
    category: "Sistemas de expresión",
    question: "¿Cuál es la diferencia principal entre Pichia pastoris y Trichoderma reesei?",
    answer: "Pichia es una levadura utilizada para producir diversas proteínas recombinantes eucarióticas. Trichoderma es un hongo filamentoso especialmente destacado por su elevada secreción de enzimas industriales."
},
{
    number: 135,
    category: "Sistemas de expresión",
    question: "¿Qué es el sistema GAL4/GAL1?",
    answer: "Sistema de regulación de la expresión génica en levaduras que utiliza el factor de transcripción Gal4 para activar promotores GAL, como GAL1, en respuesta a la disponibilidad de galactosa."
},
{
    number: 136,
    category: "Sistemas de expresión",
    question: "¿Qué función cumple Gal4?",
    answer: "Es un factor de transcripción que reconoce secuencias UAS-GAL y activa la transcripción de genes regulados por promotores GAL."
},
{
    number: 137,
    category: "Sistemas de expresión",
    question: "¿Qué función cumple Gal80?",
    answer: "Es una proteína represora que se une a Gal4 e inhibe su capacidad de activar la transcripción cuando el sistema GAL está reprimido."
},
{
    number: 138,
    category: "Sistemas de expresión",
    question: "¿Cómo funciona el sistema GAL4/GAL80 en ausencia de galactosa?",
    answer: "Gal80 inhibe la actividad de Gal4, impidiendo que active la transcripción desde el promotor GAL1."
},
{
    number: 139,
    category: "Sistemas de expresión",
    question: "¿Cómo funciona el sistema GAL4/GAL80 en presencia de galactosa?",
    answer: "La galactosa activa la regulación del sistema GAL y permite que Gal4 active la transcripción desde promotores como GAL1, aumentando la expresión del gen de interés."
},
{
    number: 140,
    category: "Sistemas de expresión",
    question: "¿GAL4 y AOX1 son el mismo sistema de expresión?",
    answer: "No. GAL4/GAL1 regula la expresión en levaduras mediante galactosa. AOX1 es un promotor asociado al metabolismo del metanol, utilizado en sistemas clásicos de Pichia pastoris."
},
{
    number: 141,
    category: "Sistemas de expresión",
    question: "¿Qué son las células CHO?",
    answer: "Células de ovario de hámster chino utilizadas como plataforma de expresión de proteínas recombinantes complejas, especialmente anticuerpos terapéuticos."
},
{
    number: 142,
    category: "Sistemas de expresión",
    question: "¿Qué ventaja tienen las células CHO para producir proteínas terapéuticas?",
    answer: "Realizan plegamiento y modificaciones postraduccionales complejas, incluyendo patrones de glicosilación más cercanos a los requeridos para muchas proteínas humanas."
},
{
    number: 143,
    category: "Sistemas de expresión",
    question: "¿Qué son las células HEK293?",
    answer: "Línea celular humana derivada de riñón embrionario, utilizada para producir proteínas recombinantes, estudiar expresión génica y fabricar determinados vectores virales."
},
{
    number: 144,
    category: "Sistemas de expresión",
    question: "¿Qué es el sistema baculovirus-Sf9?",
    answer: "Sistema de expresión que utiliza baculovirus para introducir genes recombinantes en células de insecto Sf9, permitiendo producir proteínas eucarióticas."
},
{
    number: 145,
    category: "Sistemas de expresión",
    question: "¿Cuándo elegirías células CHO o HEK293 en lugar de E. coli?",
    answer: "Cuando la proteína requiere modificaciones postraduccionales complejas, plegamiento eucariótico o procesamiento similar al de células humanas."
},
{
    number: 146,
    category: "Sistemas de expresión",
    question: "¿Qué diferencia existe entre expresión en hojas y expresión en semillas de plantas?",
    answer: "Las hojas permiten una extracción relativamente sencilla, pero pueden presentar menor acumulación de proteína por peso fresco. Las semillas pueden acumular grandes cantidades y facilitar almacenamiento, aunque su purificación puede ser más difícil."
},
{
    number: 147,
    category: "Sistemas de expresión",
    question: "¿Qué diferencia existe entre expresión transitoria y expresión estable en plantas?",
    answer: "La expresión transitoria es temporal y no requiere necesariamente integrar el gen en el genoma. La expresión estable mantiene la construcción genética durante el desarrollo y puede heredarse a la descendencia."
},

// ========================================
// ARN DE INTERFERENCIA
// ========================================

{
    number: 148,
    category: "ARNi",
    question: "¿Qué es el ARN de interferencia (ARNi)?",
    answer: "Mecanismo de silenciamiento génico postranscripcional en el que pequeños ARN guían complejos proteicos hacia ARN mensajeros específicos, provocando su degradación o inhibición de la traducción."
},
{
    number: 149,
    category: "ARNi",
    question: "¿Cuál es la función de Dicer en la vía de ARNi?",
    answer: "Es una enzima RNasa III que reconoce y corta ARN de doble hebra o precursores en horquilla para generar pequeños ARN interferentes."
},
{
    number: 150,
    category: "ARNi",
    question: "¿Qué es el complejo RISC?",
    answer: "RNA-induced silencing complex. Complejo proteico que incorpora una hebra guía de ARN pequeño y la utiliza para reconocer secuencias complementarias en los ARN mensajeros."
},
{
    number: 151,
    category: "ARNi",
    question: "¿Qué función cumple Argonauta en el complejo RISC?",
    answer: "Es una proteína central del complejo RISC. Reconoce el ARN guía y, dependiendo de la proteína Argonauta, puede cortar el ARN mensajero complementario."
},
{
    number: 152,
    category: "ARNi",
    question: "¿Qué diferencia existe entre siRNA y miRNA?",
    answer: "siRNA suele derivar de ARN de doble hebra y presenta complementariedad elevada con su ARN blanco, favoreciendo su degradación. miRNA deriva de precursores endógenos y suele reconocer parcialmente varios ARN mensajeros, regulando su traducción y estabilidad."
},
{
    number: 153,
    category: "ARNi",
    question: "¿Qué es un siRNA?",
    answer: "Pequeño ARN interferente, generalmente de 21-23 nucleótidos, que dirige el complejo RISC hacia un ARN mensajero complementario para provocar su silenciamiento."
},
{
    number: 154,
    category: "ARNi",
    question: "¿Qué es un miRNA?",
    answer: "MicroARN endógeno producido a partir de precursores en horquilla. Regula la expresión génica mediante reconocimiento parcial o complementario de ARN mensajeros."
},
{
    number: 155,
    category: "ARNi",
    question: "¿Qué es un miRNA mimic?",
    answer: "Molécula sintética diseñada para imitar un miRNA natural y restaurar o aumentar su actividad reguladora dentro de la célula."
},
{
    number: 156,
    category: "ARNi",
    question: "¿Qué es un antagomiR o anti-miR?",
    answer: "Oligonucleótido antisentido que se une a un miRNA endógeno e inhibe su función, evitando que regule sus ARN mensajeros blanco."
},
{
    number: 157,
    category: "ARNi",
    question: "¿Qué es un shRNA?",
    answer: "Short hairpin RNA. ARN corto que forma una estructura de horquilla y se expresa desde una construcción de ADN dentro de la célula. Es procesado por Dicer para generar pequeños ARN interferentes."
},
{
    number: 158,
    category: "ARNi",
    question: "¿Qué es un hpRNA?",
    answer: "Hairpin RNA. ARN de horquilla larga producido desde una construcción genética, utilizado principalmente en plantas para generar múltiples siRNA y silenciar genes."
},
{
    number: 159,
    category: "ARNi",
    question: "¿Qué es un ihpRNA?",
    answer: "ARN de horquilla invertida que contiene una secuencia sentido y otra antisentido separadas por un intrón o espaciador. Tras la transcripción y procesamiento, las regiones complementarias forman una estructura de doble hebra."
},
{
    number: 160,
    category: "ARNi",
    question: "¿Cuál es la diferencia entre shRNA y hpRNA?",
    answer: "shRNA es una horquilla corta utilizada frecuentemente en células animales y expresada desde vectores como pLKO.1. hpRNA es una estructura más larga, utilizada especialmente en plantas para producir múltiples siRNA."
},
{
    number: 161,
    category: "ARNi",
    question: "¿Qué es el vector lentiviral pLKO.1?",
    answer: "Vector utilizado para expresar shRNA en células. No puede generar partículas virales por sí solo y contiene elementos que permiten su producción y transferencia mediante un sistema de empaquetamiento."
},
{
    number: 162,
    category: "ARNi",
    question: "¿Qué función cumple el promotor U6 en pLKO.1?",
    answer: "Es un promotor reconocido por la ARN polimerasa III que dirige la transcripción del shRNA."
},
{
    number: 163,
    category: "ARNi",
    question: "¿Qué función cumple la resistencia a puromicina en pLKO.1?",
    answer: "Permite seleccionar células que contienen el vector mediante tratamiento con puromicina, eliminando las células que no presentan resistencia."
},
{
    number: 164,
    category: "ARNi",
    question: "¿Qué función cumple hPGK en pLKO.1?",
    answer: "Promotor que controla la expresión del marcador de selección, como la resistencia a puromicina."
},
{
    number: 165,
    category: "ARNi",
    question: "¿Qué función cumple cPPT en el vector lentiviral?",
    answer: "Elemento que favorece el transporte del material genético viral hacia el núcleo y puede aumentar la eficiencia de transducción."
},
{
    number: 166,
    category: "ARNi",
    question: "¿Qué función cumple RRE en el vector lentiviral?",
    answer: "Elemento de respuesta a Rev que facilita la exportación del ARN viral desde el núcleo durante la producción de partículas lentivirales."
},
{
    number: 167,
    category: "ARNi",
    question: "¿Cómo se utiliza pLKO.1 para obtener silenciamiento estable?",
    answer: "Se introduce el vector transferente junto con los vectores de empaquetamiento en células productoras. Se generan partículas lentivirales que transducen las células blanco y permiten la integración del cassette de shRNA."
},
{
    number: 168,
    category: "ARNi",
    question: "¿Cómo se utiliza pLKO.1 para obtener expresión transitoria?",
    answer: "Se puede transfectar directamente el plásmido en las células blanco. En este caso no es necesario producir partículas lentivirales."
},
{
    number: 169,
    category: "ARNi",
    question: "¿Qué diferencia existe entre transfección y transducción en la generación de partículas lentivirales?",
    answer: "Transfección: introducción de los plásmidos en las células productoras mediante electroporación, fosfato de calcio o reactivos lipídicos. Transducción: entrada de las partículas virales producidas en las células blanco."
},
{
    number: 170,
    category: "ARNi",
    question: "¿Qué es HIGS?",
    answer: "Host-Induced Gene Silencing. Estrategia donde una planta produce ARN silenciador que puede ingresar a un organismo que interactúa con ella, como un hongo, nemátodo o insecto, y reducir la expresión de genes esenciales del organismo blanco."
},
{
    number: 171,
    category: "ARNi",
    question: "¿Qué es SIGS?",
    answer: "Spray-Induced Gene Silencing. Estrategia que consiste en aplicar externamente ARN de doble hebra o pequeños ARN sobre la planta para silenciar genes de patógenos o plagas."
},
{
    number: 172,
    category: "ARNi",
    question: "¿Cuál es la diferencia entre HIGS y SIGS?",
    answer: "HIGS utiliza una planta modificada genéticamente que produce ARN silenciador. SIGS aplica el ARN externamente mediante formulaciones o pulverización, sin requerir necesariamente una planta transgénica."
},
{
    number: 173,
    category: "ARNi",
    question: "¿Qué organismos pueden ser blancos de HIGS?",
    answer: "Hongos, nemátodos e insectos que interactúan con la planta y pueden incorporar ARN silenciador producido por el hospedero."
},
{
    number: 174,
    category: "ARNi",
    question: "¿Qué limitaciones presenta SIGS en aplicaciones agrícolas?",
    answer: "El ARN puede degradarse por radiación UV, lluvia, temperatura, nucleasas y microorganismos. Además, debe superar barreras como la cutícula vegetal y la pared celular del organismo blanco."
},
{
    number: 175,
    category: "ARNi",
    question: "¿Qué es SmartStax PRO?",
    answer: "Ejemplo comercial de tecnología agrícola que utiliza silenciamiento génico basado en ARN para controlar el gusano de la raíz del maíz."
},
{
    number: 176,
    category: "ARNi",
    question: "¿Qué es un knock-down génico?",
    answer: "Disminución parcial de la expresión de un gen, por ejemplo mediante ARN de interferencia. No necesariamente modifica la secuencia del ADN."
},

// ========================================
// CRISPR / CAS
// ========================================

{
    number: 177,
    category: "CRISPR",
    question: "¿Qué es CRISPR?",
    answer: "Sistema de defensa adaptativa de bacterias y arqueas que permite reconocer y degradar material genético extraño mediante ARN guía y proteínas Cas."
},
{
    number: 178,
    category: "CRISPR",
    question: "¿Qué es Cas9?",
    answer: "Endonucleasa guiada por ARN que reconoce una secuencia específica de ADN cercana a un PAM y genera un corte de doble hebra."
},
{
    number: 179,
    category: "CRISPR",
    question: "¿Qué es el sgRNA?",
    answer: "ARN guía único que combina las funciones de crRNA y tracrRNA. Dirige a Cas9 hacia la secuencia de ADN que se desea modificar."
},
{
    number: 180,
    category: "CRISPR",
    question: "¿Qué función cumple el PAM en CRISPR/Cas9?",
    answer: "Es una secuencia corta de ADN adyacente al sitio blanco que Cas9 necesita reconocer para unirse y realizar el corte."
},
{
    number: 181,
    category: "CRISPR",
    question: "¿Cuál es el PAM reconocido por SpCas9?",
    answer: "5'-NGG-3', donde N representa cualquier nucleótido."
},
{
    number: 182,
    category: "CRISPR",
    question: "¿Qué es el protospaciador?",
    answer: "Secuencia de ADN blanco complementaria a la región guía del sgRNA, ubicada inmediatamente antes del PAM."
},
{
    number: 183,
    category: "CRISPR",
    question: "¿Qué ocurre después de que Cas9 reconoce el ADN blanco?",
    answer: "Cas9 realiza un corte de doble hebra en el ADN, generalmente cerca de la región PAM. La célula debe reparar la rotura mediante mecanismos como NHEJ o HDR."
},
{
    number: 184,
    category: "CRISPR",
    question: "¿Qué es NHEJ?",
    answer: "Non-Homologous End Joining. Mecanismo celular que repara roturas de doble hebra uniendo directamente los extremos del ADN, pudiendo introducir inserciones o deleciones."
},
{
    number: 185,
    category: "CRISPR",
    question: "¿Qué son los indels?",
    answer: "Inserciones o deleciones de nucleótidos que pueden aparecer durante la reparación de un corte de ADN mediante NHEJ."
},
{
    number: 186,
    category: "CRISPR",
    question: "¿Cómo puede NHEJ producir un knock-out?",
    answer: "Los indels pueden alterar el marco de lectura del gen, generar codones de término prematuros y producir una proteína truncada o no funcional."
},
{
    number: 187,
    category: "CRISPR",
    question: "¿Qué es HDR?",
    answer: "Homology-Directed Repair. Mecanismo de reparación que utiliza una secuencia molde homóloga para introducir modificaciones precisas en el ADN."
},
{
    number: 188,
    category: "CRISPR",
    question: "¿Qué es un knock-in?",
    answer: "Introducción dirigida de una secuencia genética nueva en una región específica del genoma, frecuentemente utilizando HDR y un molde donador."
},
{
    number: 189,
    category: "CRISPR",
    question: "¿Cuál es la diferencia entre NHEJ y HDR?",
    answer: "NHEJ une los extremos de ADN sin necesitar un molde y puede generar indels, siendo útil para knock-out. HDR utiliza un molde homólogo y permite introducir modificaciones más precisas, como knock-in."
},
{
    number: 190,
    category: "CRISPR",
    question: "¿Qué es un off-target?",
    answer: "Modificación no deseada en una región del genoma distinta al blanco original, debido a que el complejo CRISPR reconoce secuencias similares a la guía."
},
{
    number: 191,
    category: "CRISPR",
    question: "¿Qué características se consideran al diseñar un sgRNA?",
    answer: "Ubicación cercana al sitio que se desea editar, presencia de PAM compatible, especificidad genómica, contenido GC apropiado y baja probabilidad de sitios off-target."
},
{
    number: 192,
    category: "CRISPR",
    question: "¿Qué es CRISPR multiplex?",
    answer: "Estrategia que utiliza varios ARN guía para modificar simultáneamente diferentes genes o regiones del genoma."
},
{
    number: 193,
    category: "CRISPR",
    question: "¿Qué es Cas12a y cómo se diferencia de Cas9?",
    answer: "Cas12a es una nucleasa CRISPR que reconoce PAM generalmente ricos en timina y genera cortes con extremos escalonados. Cas9 de uso común reconoce PAM NGG y genera cortes más cercanos a extremos romos."
},
{
    number: 194,
    category: "CRISPR",
    question: "¿Qué es Cas13?",
    answer: "Proteína del sistema CRISPR que reconoce y corta ARN en lugar de ADN, por lo que puede utilizarse para manipular o detectar moléculas de ARN."
},
{
    number: 195,
    category: "CRISPR",
    question: "¿Qué es dCas9?",
    answer: "Versión catalíticamente inactiva de Cas9 que puede dirigirse a una secuencia específica de ADN sin cortarla. Se utiliza para regular la expresión génica."
},
{
    number: 196,
    category: "CRISPR",
    question: "¿Qué es CRISPRi?",
    answer: "CRISPR interference. Utiliza dCas9 para bloquear o disminuir la transcripción de un gen sin modificar permanentemente su secuencia."
},
{
    number: 197,
    category: "CRISPR",
    question: "¿Qué es CRISPRa?",
    answer: "CRISPR activation. Utiliza dCas9 fusionada a dominios activadores para aumentar la transcripción de un gen específico."
},
{
    number: 198,
    category: "CRISPR",
    question: "¿Qué es un base editor?",
    answer: "Herramienta derivada de CRISPR que permite cambiar una base nitrogenada por otra sin generar necesariamente una rotura de doble hebra en el ADN."
},
{
    number: 199,
    category: "CRISPR",
    question: "¿Qué es un CBE?",
    answer: "Cytosine Base Editor. Editor de bases que permite convertir citosina en timina mediante una desaminasa fusionada a una variante de Cas."
},
{
    number: 200,
    category: "CRISPR",
    question: "¿Qué es un ABE?",
    answer: "Adenine Base Editor. Editor de bases que permite convertir adenina en guanina mediante una desaminasa de adenina fusionada a una variante de Cas."
},
{
    number: 201,
    category: "CRISPR",
    question: "¿Qué es prime editing?",
    answer: "Herramienta de edición genética que utiliza una Cas9 nickasa fusionada a una transcriptasa reversa y un pegRNA para introducir cambios específicos en el ADN sin requerir una rotura de doble hebra ni un molde donador convencional."
},
{
    number: 202,
    category: "CRISPR",
    question: "¿Qué es un complejo RNP en CRISPR?",
    answer: "Complejo formado por la proteína Cas9 y su ARN guía. Se introduce directamente en las células para realizar una edición transitoria del genoma."
},
{
    number: 203,
    category: "CRISPR",
    question: "¿Qué ventaja tiene entregar CRISPR como RNP en lugar de utilizar un vector de ADN?",
    answer: "La actividad de Cas9 es transitoria, se reduce el tiempo de exposición de la nucleasa y se evita introducir un cassette de ADN que pueda integrarse en el genoma."
},
{
    number: 204,
    category: "CRISPR",
    question: "¿Cómo se puede introducir un complejo Cas9-RNP en protoplastos vegetales?",
    answer: "Mediante métodos como PEG/CaCl2 o electroporación, aprovechando que los protoplastos no poseen pared celular."
},
{
    number: 205,
    category: "CRISPR",
    question: "¿Cuál es una dificultad importante de la edición genética mediante protoplastos vegetales?",
    answer: "Regenerar una planta completa y fértil a partir de los protoplastos editados puede ser difícil y depende de la especie vegetal."
},

// ========================================
// INGENIERÍA GENÉTICA VEGETAL
// ========================================

{
    number: 206,
    category: "Ingeniería vegetal",
    question: "¿Qué es la ingeniería genética vegetal?",
    answer: "Conjunto de herramientas utilizadas para modificar el material genético de plantas con el objetivo de estudiar funciones génicas o desarrollar características de interés agronómico y biotecnológico."
},
{
    number: 207,
    category: "Ingeniería vegetal",
    question: "¿Qué es de novo domestication?",
    answer: "Estrategia que utiliza edición genética para modificar características específicas de especies silvestres y convertirlas en cultivos útiles, sin tener que realizar largos procesos tradicionales de domesticación."
},
{
    number: 208,
    category: "Ingeniería vegetal",
    question: "¿Qué diferencia existe entre una planta transgénica y una planta editada mediante CRISPR?",
    answer: "Una planta transgénica contiene material genético introducido de manera estable, frecuentemente de otra especie. Una planta editada puede presentar modificaciones específicas en su propio ADN sin conservar necesariamente ADN externo."
},
{
    number: 209,
    category: "Ingeniería vegetal",
    question: "¿Qué es el sistema HIGS aplicado a plantas?",
    answer: "La planta expresa una construcción de ARN de horquilla que genera pequeños ARN capaces de silenciar genes esenciales de un patógeno o plaga que interactúa con ella."
},
{
    number: 210,
    category: "Ingeniería vegetal",
    question: "¿Qué es pHANNIBAL?",
    answer: "Vector utilizado para generar construcciones de ARN de horquilla en plantas. Puede contener un promotor, una secuencia sentido del gen blanco, un intrón espaciador, la secuencia antisentido y un terminador."
},
{
    number: 211,
    category: "Ingeniería vegetal",
    question: "¿Cómo funciona una construcción ihpRNA en plantas?",
    answer: "Se transcribe una secuencia sentido y otra antisentido separadas por un intrón. Tras el procesamiento del ARN, ambas regiones complementarias se aparean y forman una estructura de horquilla que desencadena ARNi."
},
{
    number: 212,
    category: "Ingeniería vegetal",
    question: "¿Qué es el tomate con alto contenido de GABA?",
    answer: "Ejemplo de ingeniería genética vegetal donde se utilizó CRISPR/Cas9 para modificar genes relacionados con el metabolismo de GABA y aumentar su acumulación en frutos."
},
{
    number: 213,
    category: "Ingeniería vegetal",
    question: "¿Qué es GABA y por qué interesa aumentar su contenido en tomate?",
    answer: "Ácido gamma-aminobutírico, un metabolito que actúa como neurotransmisor en animales y participa en respuestas fisiológicas de las plantas. Su acumulación en alimentos se ha investigado por su posible interés nutricional."
},
{
    number: 214,
    category: "Ingeniería vegetal",
    question: "¿Qué función cumple GAD en el metabolismo de GABA?",
    answer: "La glutamato descarboxilasa convierte glutamato en GABA mediante una reacción de descarboxilación."
},
{
    number: 215,
    category: "Ingeniería vegetal",
    question: "¿Qué función cumple SSADH en el metabolismo de GABA?",
    answer: "Succinato semialdehído deshidrogenasa convierte succinato semialdehído en succinato dentro de la vía de degradación de GABA."
},
{
    number: 216,
    category: "Ingeniería vegetal",
    question: "¿Qué función cumple CAT9 en el estudio de tomate con alto GABA?",
    answer: "Se relaciona con el transporte de aminoácidos y el metabolismo de glutamato/GABA, por lo que fue considerado como blanco de modificación genética."
},
{
    number: 217,
    category: "Ingeniería vegetal",
    question: "¿Qué estrategia de edición se utilizó en el estudio de tomate con alto GABA?",
    answer: "CRISPR/Cas9 multiplex, utilizando varios sgRNA para modificar simultáneamente genes relacionados con la síntesis, transporte y degradación de GABA."
},
{
    number: 218,
    category: "Ingeniería vegetal",
    question: "¿Qué función cumple PDS como marcador visual de edición en plantas?",
    answer: "La edición del gen PDS, relacionado con la biosíntesis de carotenoides, puede generar un fenotipo albino fácilmente identificable y utilizarse como indicador de actividad de CRISPR."
},
{
    number: 219,
    category: "Ingeniería vegetal",
    question: "¿Qué técnicas permiten validar la edición genética en el tomate con alto GABA?",
    answer: "PCR y secuenciación Sanger para confirmar modificaciones en el ADN; qRT-PCR para evaluar expresión génica; HPLC-MS y ensayos enzimáticos para analizar metabolitos y actividad funcional."
},
{
    number: 220,
    category: "Ingeniería vegetal",
    question: "¿Qué mide HPLC-MS en el estudio de tomate con alto GABA?",
    answer: "Permite separar y cuantificar metabolitos, incluyendo GABA, mediante cromatografía líquida acoplada a espectrometría de masas."
},
{
    number: 221,
    category: "Ingeniería vegetal",
    question: "¿Qué es la pleiotropía en una planta editada?",
    answer: "Situación en la que una modificación genética produce efectos sobre varios rasgos o procesos biológicos diferentes, algunos de ellos no deseados."
},
{
    number: 222,
    category: "Ingeniería vegetal",
    question: "¿Qué es el quimerismo en plantas editadas?",
    answer: "Presencia de células con genotipos diferentes dentro de una misma planta, debido a que la edición no ocurrió en todas las células o se produjo en etapas distintas del desarrollo."
},

// ========================================
// TERAPIA GÉNICA
// ========================================

{
    number: 223,
    category: "Terapia génica",
    question: "¿Qué es la terapia génica?",
    answer: "Estrategia terapéutica que utiliza material genético para tratar o prevenir enfermedades, introduciendo, reemplazando, modificando o regulando la expresión de genes en células del paciente."
},
{
    number: 224,
    category: "Terapia génica",
    question: "¿Qué es la terapia génica somática?",
    answer: "Modificación genética de células somáticas del paciente. Sus efectos se limitan al individuo tratado y no se transmiten normalmente a su descendencia."
},
{
    number: 225,
    category: "Terapia génica",
    question: "¿Qué es la terapia génica germinal?",
    answer: "Modificación genética de gametos, cigotos o células precursoras germinales. Puede transmitirse a generaciones futuras y presenta importantes restricciones éticas y regulatorias."
},
{
    number: 226,
    category: "Terapia génica",
    question: "¿Qué estrategias principales existen en terapia génica?",
    answer: "Adición de una copia funcional de un gen, reemplazo de una secuencia defectuosa, edición directa del genoma y silenciamiento de genes cuya expresión contribuye a la enfermedad."
},
{
    number: 227,
    category: "Terapia génica",
    question: "¿Qué es un vector viral?",
    answer: "Virus modificado para transportar material genético hacia las células blanco, eliminando o alterando los componentes responsables de causar enfermedad."
},
{
    number: 228,
    category: "Terapia génica",
    question: "¿Qué es un vector AAV?",
    answer: "Virus adenoasociado modificado para transportar material genético a células del paciente. Se utiliza ampliamente en terapia génica por su capacidad de transducción y perfil de seguridad relativamente favorable."
},
{
    number: 229,
    category: "Terapia génica",
    question: "¿Qué características tienen los vectores AAV?",
    answer: "Son virus pequeños, generalmente no patógenos, con capacidad limitada de empaquetamiento de ADN. En células no divisorias pueden mantener el material genético principalmente como episomas."
},
{
    number: 230,
    category: "Terapia génica",
    question: "¿Qué es el tropismo de un vector viral?",
    answer: "Preferencia de un vector por infectar o transducir determinados tipos celulares o tejidos, influenciada por las proteínas de su cápside o envoltura."
},
{
    number: 231,
    category: "Terapia génica",
    question: "¿Qué diferencia existe entre AAV y lentivirus?",
    answer: "AAV generalmente mantiene su material genético como ADN episomal y posee capacidad de carga limitada. Los lentivirus pueden integrar su material genético en el genoma de la célula y permiten mantener expresión estable."
},
{
    number: 232,
    category: "Terapia génica",
    question: "¿Qué es la transducción en terapia génica?",
    answer: "Proceso mediante el cual un vector viral introduce su material genético en una célula blanco para modificar su función o expresión génica."
},
{
    number: 233,
    category: "Terapia génica",
    question: "¿Qué es la administración in vivo de terapia génica?",
    answer: "El vector se administra directamente al paciente para alcanzar las células o tejidos que se desean modificar."
},
{
    number: 234,
    category: "Terapia génica",
    question: "¿Qué es la estrategia ex vivo en terapia génica?",
    answer: "Se extraen células del paciente, se modifican genéticamente en el laboratorio, se seleccionan o validan y luego se reintroducen al paciente."
},
{
    number: 235,
    category: "Terapia génica",
    question: "¿Qué es la barrera hematoencefálica?",
    answer: "Estructura formada por células endoteliales y otros componentes que regula el paso de sustancias desde la sangre hacia el sistema nervioso central, dificultando la llegada de muchos vectores terapéuticos."
},
{
    number: 236,
    category: "Terapia génica",
    question: "¿Qué limitaciones presenta la terapia génica con AAV?",
    answer: "Capacidad limitada de carga genética, respuesta inmune frente a la cápside, dificultad para administrar dosis repetidas, distribución tisular variable y posibles efectos adversos asociados a dosis elevadas."
},
{
    number: 237,
    category: "Terapia génica",
    question: "¿Qué es un vector no viral?",
    answer: "Sistema de entrega de material genético que no utiliza partículas virales, como nanopartículas lipídicas, polímeros, liposomas o electroporación."
},
{
    number: 238,
    category: "Terapia génica",
    question: "¿Qué es un oligonucleótido antisentido (ASO)?",
    answer: "Molécula corta de ácido nucleico diseñada para unirse a un ARN específico y modificar su estabilidad, degradación o procesamiento, por ejemplo el splicing."
},

// ========================================
// CASOS CLÍNICOS DE TERAPIA GÉNICA
// ========================================

{
    number: 239,
    category: "Casos clínicos",
    question: "¿Qué es AADC y cuál es su relación con la enfermedad de Parkinson?",
    answer: "Aromatic L-amino acid decarboxylase. Enzima que convierte L-DOPA en dopamina. Su entrega mediante terapia génica busca aumentar la producción local de dopamina en el cerebro."
},
{
    number: 240,
    category: "Casos clínicos",
    question: "¿En qué consiste la estrategia AAV2-AADC para Parkinson?",
    answer: "Utiliza un vector AAV2 para entregar el gen AADC al putamen, buscando aumentar la conversión de L-DOPA en dopamina y mejorar la función motora."
},
{
    number: 241,
    category: "Casos clínicos",
    question: "¿Qué es ProSavin?",
    answer: "Terapia génica experimental basada en un vector lentiviral que entrega tres genes relacionados con la síntesis de dopamina: TH, GCH1 y AADC, buscando restaurar la producción local de dopamina en pacientes con Parkinson."
},
{
    number: 242,
    category: "Casos clínicos",
    question: "¿Qué genes contiene ProSavin y qué función cumple cada uno?",
    answer: "TH participa en la conversión de tirosina a L-DOPA; GCH1 produce un cofactor necesario para TH; AADC convierte L-DOPA en dopamina."
},
{
    number: 243,
    category: "Casos clínicos",
    question: "¿Qué es la estrategia AAV-GAD para Parkinson?",
    answer: "Utiliza un vector AAV para introducir genes de glutamato descarboxilasa en el núcleo subtalámico, buscando aumentar la producción de GABA y modificar la actividad de los circuitos motores."
},
{
    number: 244,
    category: "Casos clínicos",
    question: "¿Qué es CERE-120?",
    answer: "Estrategia experimental basada en AAV2 que entrega el gen de neurturina, un factor neurotrófico, a regiones cerebrales relacionadas con neuronas dopaminérgicas en pacientes con Parkinson."
},
{
    number: 245,
    category: "Casos clínicos",
    question: "¿Qué es GDNF y por qué se estudia en Parkinson?",
    answer: "Glial cell line-derived neurotrophic factor. Factor neurotrófico que puede favorecer la supervivencia y función de neuronas dopaminérgicas, por lo que se estudia como posible estrategia terapéutica."
},
{
    number: 246,
    category: "Casos clínicos",
    question: "¿Qué es GBA1 y cuál es su relación con Parkinson?",
    answer: "Gen que codifica la enzima glucocerebrosidasa. Algunas variantes de GBA1 se asocian a mayor riesgo de desarrollar Parkinson y se estudian estrategias para restaurar su función."
},
{
    number: 247,
    category: "Casos clínicos",
    question: "¿Qué es XBP1s en investigación de Parkinson?",
    answer: "Forma activa de XBP1, un factor de transcripción asociado a la respuesta a proteínas desplegadas y al mantenimiento de la homeostasis proteica. Se ha investigado como estrategia experimental neuroprotectora."
},
{
    number: 248,
    category: "Casos clínicos",
    question: "¿Qué es IGF2 y por qué se investiga en neurodegeneración?",
    answer: "Insulin-like Growth Factor 2. Factor de crecimiento estudiado por sus posibles efectos sobre supervivencia neuronal, plasticidad y mecanismos relacionados con enfermedades neurodegenerativas."
},
{
    number: 249,
    category: "Casos clínicos",
    question: "¿Qué es AMT-130?",
    answer: "Terapia génica experimental basada en un vector AAV5 que entrega un microARN artificial diseñado para disminuir la expresión del gen HTT en pacientes con enfermedad de Huntington."
},
{
    number: 250,
    category: "Casos clínicos",
    question: "¿Qué es HTT y qué ocurre cuando presenta una expansión de CAG?",
    answer: "HTT es el gen que codifica huntingtina. Una expansión excesiva de repeticiones CAG genera una proteína huntingtina con una región de poliglutamina expandida, asociada a la enfermedad de Huntington."
},
{
    number: 251,
    category: "Casos clínicos",
    question: "¿Qué es Nusinersen?",
    answer: "Oligonucleótido antisentido utilizado para tratar la atrofia muscular espinal. Modifica el splicing del pre-ARNm de SMN2 para favorecer la inclusión del exón 7 y aumentar la producción de proteína SMN funcional."
},
{
    number: 252,
    category: "Casos clínicos",
    question: "¿Qué es Luxturna?",
    answer: "Terapia génica basada en AAV2 que entrega una copia funcional del gen RPE65 a células de la retina en pacientes con distrofia retiniana asociada a mutaciones bialélicas de RPE65."
},
{
    number: 253,
    category: "Casos clínicos",
    question: "¿Qué es Zolgensma?",
    answer: "Terapia génica basada en AAV9 que entrega una copia funcional del gen SMN1 para tratar la atrofia muscular espinal."
},
{
    number: 254,
    category: "Casos clínicos",
    question: "¿Qué es Hemgenix?",
    answer: "Terapia génica basada en AAV5 que entrega una variante funcional del gen F9 para tratar la hemofilia B."
},
{
    number: 255,
    category: "Casos clínicos",
    question: "¿Qué es Roctavian?",
    answer: "Terapia génica basada en AAV5 que entrega una versión funcional del gen F8 para tratar la hemofilia A."
},
{
    number: 256,
    category: "Casos clínicos",
    question: "¿Qué es Upstaza?",
    answer: "Terapia génica basada en AAV2 que entrega el gen DDC, responsable de codificar la enzima AADC, para tratar la deficiencia de AADC."
},
{
    number: 257,
    category: "Casos clínicos",
    question: "¿Qué es Elevidys?",
    answer: "Terapia génica basada en un vector AAVrh74 que entrega una versión acortada de distrofina, llamada microdistrofina, para tratar determinados pacientes con distrofia muscular de Duchenne."
},
{
    number: 258,
    category: "Casos clínicos",
    question: "¿Cuál es la diferencia entre Nusinersen y Zolgensma?",
    answer: "Nusinersen es un oligonucleótido antisentido que modifica el splicing de SMN2. Zolgensma utiliza AAV9 para entregar una copia funcional de SMN1."
},
{
    number: 259,
    category: "Casos clínicos",
    question: "¿Cuál es la diferencia entre Luxturna y Zolgensma?",
    answer: "Luxturna utiliza AAV2 para entregar RPE65 en células de la retina. Zolgensma utiliza AAV9 para entregar SMN1 en el contexto de atrofia muscular espinal."
},

// ========================================
// VACUNAS EN ACUICULTURA
// ========================================

{
    number: 260,
    category: "Vacunas en acuicultura",
    question: "¿Cuál es el objetivo de las vacunas en acuicultura?",
    answer: "Prevenir enfermedades infecciosas en organismos acuáticos, reducir mortalidad, disminuir el uso de antibióticos y mejorar la productividad y bienestar de los animales."
},
{
    number: 261,
    category: "Vacunas en acuicultura",
    question: "¿Qué es una vacuna inactivada o bacterina?",
    answer: "Preparación que contiene microorganismos patógenos muertos o inactivados, incapaces de producir infección, pero que conservan antígenos capaces de estimular una respuesta inmunitaria."
},
{
    number: 262,
    category: "Vacunas en acuicultura",
    question: "¿Qué es una vacuna viva atenuada?",
    answer: "Vacuna que utiliza un microorganismo vivo modificado para reducir su virulencia, conservando la capacidad de estimular una respuesta inmunitaria."
},
{
    number: 263,
    category: "Vacunas en acuicultura",
    question: "¿Qué es una vacuna recombinante?",
    answer: "Vacuna que utiliza antígenos producidos mediante ingeniería genética, por ejemplo proteínas recombinantes de un patógeno, para estimular una respuesta inmunitaria sin administrar el microorganismo completo."
},
{
    number: 264,
    category: "Vacunas en acuicultura",
    question: "¿Qué es una vacuna de ADN?",
    answer: "Vacuna que contiene un plásmido con un gen que codifica un antígeno del patógeno. Las células del hospedero expresan el antígeno y desencadenan una respuesta inmunitaria."
},
{
    number: 265,
    category: "Vacunas en acuicultura",
    question: "¿Qué es una vacuna de subunidad?",
    answer: "Vacuna que contiene uno o varios antígenos específicos del patógeno, generalmente proteínas purificadas o recombinantes, en lugar del microorganismo completo."
},
{
    number: 266,
    category: "Vacunas en acuicultura",
    question: "¿Qué vías de administración se utilizan en vacunas para peces?",
    answer: "Inmersión, administración oral mediante alimento y administración por inyección. La elección depende de la especie, tamaño, etapa de desarrollo y tipo de vacuna."
},
{
    number: 267,
    category: "Vacunas en acuicultura",
    question: "¿Cuál es la ventaja de la vacunación por inmersión en peces?",
    answer: "Permite vacunar grandes cantidades de peces pequeños de forma relativamente rápida, evitando manipulación individual e inyecciones."
},
{
    number: 268,
    category: "Vacunas en acuicultura",
    question: "¿Cuál es la ventaja y limitación de la vacunación oral en peces?",
    answer: "Ventaja: administración sencilla mediante alimento. Limitación: el antígeno puede degradarse en el tracto digestivo y generar una respuesta inmunitaria variable."
},
{
    number: 269,
    category: "Vacunas en acuicultura",
    question: "¿Cuál es la ventaja de la vacunación por inyección en peces?",
    answer: "Permite administrar una dosis definida y generalmente genera una respuesta inmunitaria robusta, aunque requiere manipulación individual y suele ser más laboriosa."
},
{
    number: 270,
    category: "Vacunas en acuicultura",
    question: "¿Qué es Piscirickettsia salmonis?",
    answer: "Bacteria intracelular facultativa responsable de la piscirickettsiosis o síndrome rickettsial del salmón, una enfermedad importante en la salmonicultura."
},
{
    number: 271,
    category: "Vacunas en acuicultura",
    question: "¿Qué es el síndrome rickettsial del salmón (SRS)?",
    answer: "Enfermedad infecciosa causada por Piscirickettsia salmonis que afecta a salmones de cultivo y puede provocar mortalidad y pérdidas económicas importantes."
},
{
    number: 272,
    category: "Vacunas en acuicultura",
    question: "¿Qué es una autovacuna en acuicultura?",
    answer: "Vacuna elaborada a partir de cepas aisladas de un brote o centro de cultivo específico, con el objetivo de generar protección frente a los microorganismos presentes en ese contexto."
},
{
    number: 273,
    category: "Vacunas en acuicultura",
    question: "¿Por qué las vacunas son importantes para disminuir el uso de antibióticos en acuicultura?",
    answer: "Porque previenen infecciones y reducen la necesidad de tratamientos antimicrobianos, ayudando a disminuir la presión de selección que favorece la aparición de resistencia bacteriana."
},

// ========================================
// EFECTORES Y MUERTE CELULAR EN PLANTAS
// ========================================

{
    number: 274,
    category: "Efectores",
    question: "¿Qué es un efector en la interacción planta-patógeno?",
    answer: "Molécula producida y secretada por un patógeno que modifica procesos celulares de la planta para favorecer la infección, suprimir defensas o facilitar la obtención de nutrientes."
},
{
    number: 275,
    category: "Efectores",
    question: "¿Qué función cumplen los efectores de hongos fitopatógenos?",
    answer: "Manipulan procesos celulares de la planta, interfieren con mecanismos de defensa, modifican señalización y favorecen la colonización del tejido vegetal."
},
{
    number: 276,
    category: "Efectores",
    question: "¿Qué diferencia existe entre un patógeno biotrófico y uno necrótrofo?",
    answer: "Los biotróficos obtienen nutrientes de células vivas y suelen evitar la muerte temprana del hospedero. Los necrótrofos matan células vegetales y utilizan el tejido muerto como fuente de nutrientes."
},
{
    number: 277,
    category: "Efectores",
    question: "¿Qué es un patógeno hemibiotrófico?",
    answer: "Patógeno que inicialmente mantiene una fase biotrófica, interactuando con células vivas, y posteriormente cambia a una fase necrótrofa en la que provoca muerte celular."
},
{
    number: 278,
    category: "Efectores",
    question: "¿Qué es la respuesta hipersensible (HR) en plantas?",
    answer: "Respuesta de defensa caracterizada por muerte celular localizada alrededor del sitio de infección, que busca limitar la propagación de determinados patógenos."
},
{
    number: 279,
    category: "Efectores",
    question: "¿Qué es la muerte celular programada (PCD) en plantas?",
    answer: "Proceso regulado genéticamente mediante el cual una célula activa mecanismos de muerte celular como parte del desarrollo o de respuestas de defensa."
},
{
    number: 280,
    category: "Efectores",
    question: "¿Qué diferencia existe entre muerte celular programada y necrosis?",
    answer: "La muerte celular programada es un proceso regulado y controlado por la célula. La necrosis se refiere a muerte celular asociada a daño, pérdida de integridad y alteraciones celulares."
},
{
    number: 281,
    category: "Efectores",
    question: "¿Qué es Botrytis cinerea?",
    answer: "Hongo fitopatógeno necrotrófico que causa moho gris en numerosos cultivos y provoca pérdidas agrícolas importantes."
},
{
    number: 282,
    category: "Efectores",
    question: "¿Por qué Botrytis cinerea induce muerte celular en las plantas?",
    answer: "Como patógeno necrotrófico, utiliza mecanismos de virulencia para dañar y matar células vegetales, aprovechando el tejido muerto para obtener nutrientes y expandir la infección."
},
{
    number: 283,
    category: "Efectores",
    question: "¿Qué es BcVin1?",
    answer: "Gen de Botrytis cinerea estudiado en el contexto de la regulación de virulencia y de los procesos de infección del patógeno."
},
{
    number: 284,
    category: "Efectores",
    question: "¿Qué es RNA-Seq y para qué se utiliza en estudios de interacción planta-patógeno?",
    answer: "Técnica de secuenciación de ARN que permite cuantificar transcritos y estudiar cambios de expresión génica durante la infección o bajo diferentes condiciones experimentales."
},
{
    number: 285,
    category: "Efectores",
    question: "¿Qué es DAP-Seq?",
    answer: "DNA Affinity Purification Sequencing. Técnica que permite identificar regiones del ADN a las que puede unirse un factor de transcripción, ayudando a determinar sus posibles genes blanco."
},
{
    number: 286,
    category: "Efectores",
    question: "¿Qué es una red de regulación génica (GRN)?",
    answer: "Conjunto de genes y elementos reguladores que interactúan para controlar la expresión génica y coordinar procesos celulares o respuestas biológicas."
},
{
    number: 287,
    category: "Efectores",
    question: "¿Qué es un factor de transcripción?",
    answer: "Proteína que reconoce secuencias específicas de ADN y regula la transcripción de genes, activando o reprimiendo su expresión."
},
{
    number: 288,
    category: "Efectores",
    question: "¿Cómo se puede estudiar la función de un gen de virulencia en Botrytis cinerea?",
    answer: "Mediante silenciamiento o eliminación del gen y comparación del fenotipo del mutante con el tipo silvestre, evaluando crecimiento, infección, expresión génica y daño en el tejido vegetal."
},
{
    number: 289,
    category: "Efectores",
    question: "¿Qué es un ensayo de patogenicidad?",
    answer: "Experimento que evalúa la capacidad de un microorganismo para causar enfermedad en un hospedero, comparando síntomas, lesiones, crecimiento del patógeno y otros indicadores."
},
{
    number: 290,
    category: "Efectores",
    question: "¿Cómo se valida que un gen participa en la virulencia de un patógeno?",
    answer: "Se compara el tipo silvestre con un mutante del gen y, cuando es posible, con una cepa complementada. Si el mutante pierde virulencia y la complementación recupera el fenotipo, se fortalece la evidencia funcional."
},

// ========================================
// DISEÑO EXPERIMENTAL Y VALIDACIÓN
// ========================================

{
    number: 291,
    category: "Diseño experimental",
    question: "¿Cuál es el primer paso para diseñar una estrategia de ingeniería genética?",
    answer: "Definir el problema biológico, la característica que se desea modificar y el objetivo experimental o biotecnológico."
},
{
    number: 292,
    category: "Diseño experimental",
    question: "¿Cómo se selecciona un gen blanco para una estrategia de ingeniería genética?",
    answer: "Se identifica un gen relacionado con el fenotipo de interés, se revisa su función y evidencia experimental, y se determina si conviene aumentar, disminuir o eliminar su expresión."
},
{
    number: 293,
    category: "Diseño experimental",
    question: "¿Qué diferencia existe entre validación molecular y validación funcional?",
    answer: "La validación molecular confirma que ocurrió el cambio genético o de expresión esperado. La validación funcional demuestra que ese cambio produjo el efecto biológico o fenotípico buscado."
},
{
    number: 294,
    category: "Diseño experimental",
    question: "¿Qué función cumple un control negativo en un experimento de ingeniería genética?",
    answer: "Permite identificar señales o efectos que ocurren sin la intervención específica, como el vector vacío o una muestra sin molde en PCR."
},
{
    number: 295,
    category: "Diseño experimental",
    question: "¿Qué función cumple un control positivo?",
    answer: "Demuestra que el método experimental puede detectar el resultado esperado, utilizando una muestra o condición en la que se sabe que el fenómeno ocurre."
},
{
    number: 296,
    category: "Diseño experimental",
    question: "¿Por qué se utiliza un vector vacío como control?",
    answer: "Permite distinguir los efectos causados por la construcción que contiene el gen de interés de aquellos provocados por el vector, el proceso de transformación o el hospedero."
},
{
    number: 297,
    category: "Diseño experimental",
    question: "¿Por qué una mayor cantidad de proteína recombinante no demuestra necesariamente mayor actividad biológica?",
    answer: "Porque la proteína puede estar mal plegada, agregada, modificada incorrectamente o ser funcionalmente inactiva. Por eso es necesario evaluar su actividad mediante ensayos específicos."
},
{
    number: 298,
    category: "Diseño experimental",
    question: "¿Cómo demostrarías que una actividad enzimática detectada en un sobrenadante corresponde a la proteína recombinante?",
    answer: "Compararía el sobrenadante del hospedero transformado con el del control de vector vacío, detectaría la proteína mediante Western blot o espectrometría de masas y evaluaría la actividad con un ensayo enzimático específico."
},
{
    number: 299,
    category: "Diseño experimental",
    question: "¿Qué es una complementación genética?",
    answer: "Estrategia que reintroduce una copia funcional de un gen en un organismo mutante para comprobar si se recupera el fenotipo original."
},
{
    number: 300,
    category: "Diseño experimental",
    question: "¿Qué es un ensayo de rescate fenotípico?",
    answer: "Experimento que demuestra que la restauración de una función genética permite recuperar el fenotipo alterado, aportando evidencia de que el gen está relacionado con esa característica."
} 

];