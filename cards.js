const flashcards = [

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
    }

];