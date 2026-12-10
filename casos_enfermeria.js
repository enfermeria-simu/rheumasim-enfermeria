window.BANCO_CASOS_ENFERMERIA = [
    {
        id: "ar_hdia",
        categoria: "Hospital de Día • Terapia IV",
        titulo: "1. Artritis Reumatoide e Infusión de Infliximab IV",
        pac: "M.C.G. (54 años) • Mujer • Administrativa",
        ale: "ALERGIA GRAVE: AINEs (Edema angioneurótico)",
        ant: "AR seropositiva de 6 años de evolución. Hipotiroidismo. Fumadora 10 cig/día.",
        pat: "Artritis Reumatoide Activa (Brote) • 3.ª Infusión de Infliximab IV",
        con: "TA: 126/78 | FC: 86 | Tª: 36.7 ºC | SatO2: 98% | EVA: 7/10 | DAS28: 5.4",
        cli: "Acude a Hospital de Día para infusión de Infliximab 3 mg/kg. Sinovitis en MCF bilaterales y rigidez matutina de 90 min. A los 20 min de iniciar la perfusión refiere prurito facial, sensación de calor y leve opresión torácica (TA: 102/64, FC: 112 lpm).",
        ana: "FR: 145 UI/mL (↑) | Anti-CCP: 210 U/mL (↑↑) | VSG: 58 mm/h | PCR: 4.8 mg/dL | Mantoux/IGRA: Negativo",
        img: "Rx Manos: Osteopenia yuxtaarticular y erosiones marginales en 2.ª y 3.ª MCF.",
        med: "Infliximab 3 mg/kg IV (perfusión) + Metotrexato 15 mg/sem SC + Ácido Fólico 5 mg (48h) + Prednisona 7.5 mg/día.",
        nan: "00004 Riesgo de infección | 00132 Dolor agudo | 00126 Conocimientos deficientes (FAME)",
        cui: "Parar infusión ante reacción, mantener vía con SF 0.9%, monitorizar constantes y avisar. Educación MTX semanal y Ácido Fólico a las 48h.",
        des1: "Describe la secuencia inmediata de actuación enfermera ante los síntomas que presenta la paciente a los 20 minutos de la infusión de Infliximab.",
        sol1: "1) Detener inmediatamente la perfusión de Infliximab; 2) Mantener acceso venoso permeable con Suero Fisiológico 0.9% (sin lavar el sistema con el fármaco restante); 3) Valorar vía aérea, SatO2, TA y FC; 4) Avisar al médico y preparar medicación de rescate (antihistamínicos/corticoides).",
        kw1: ["detener", "parar", "suero", "via", "constantes", "avisar"],
        des2: "Formula el diagnóstico NANDA prioritario tras estabilizarla y las 3 instrucciones clave de educación sanitaria al alta sobre Metotrexato y protección articular.",
        sol2: "NANDA: Riesgo de infección (00004) / Gestión ineficaz de la salud. Educación: 1) Metotrexato 1 único día/semana y Ácido Fólico 24-48h después (nunca juntos); 2) Consultar urgente si fiebre o tos seca (neumonitis); 3) Ducha caliente matinal y utensilios de mango grueso.",
        kw2: ["riesgo de infeccion", "semanal", "48", "fiebre", "tos", "calor"],
        test: [
            { q: "1. A los 20 min de iniciar Infliximab IV, la paciente presenta prurito, rubor y FC 112 lpm. ¿Cuál es la primera acción enfermera?", ops: ["Aumentar el ritmo de goteo para terminar antes", "Detener inmediatamente la infusión, mantener vía con SF 0.9%, controlar constantes y avisar", "Administrar Ibuprofeno 600 mg VO", "Retirar el catéter venoso de inmediato"], ok: 1 },
            { q: "2. [TRAMPA] En la educación terapéutica (NIC 5616) sobre Metotrexato SC y Ácido Fólico, ¿qué pauta evita toxicidad hematológica grave?", ops: ["Administrar ambos fármacos el mismo día por la mañana", "Inyectar Metotrexato 1 día fijo a la semana y tomar Ácido Fólico 24-48 horas después", "Inyectar Metotrexato a diario durante 15 días", "Tomar Ácido Fólico solo si aparecen náuseas"], ok: 1 },
            { q: "3. La paciente solicita analgesia antes de marcharse. Dada su alergia grave a AINEs, ¿qué actuación enfermera es correcta?", ops: ["Administrar Naproxeno 500 mg con omeprazol", "Verificar la alergia en historia, evitar AINEs y confirmar prescripción segura (Paracetamol)", "Aplicar diclofenaco tópico en articulaciones", "Administrar Dexketoprofeno IV lento"], ok: 1 },
            { q: "4. ¿Qué signo de alarma en domicilio obligaría a la paciente a suspender el Metotrexato y consultar de urgencia?", ops: ["Orina ligeramente más amarilla tras tomar vitaminas", "Aparición de tos seca persistente, disnea de esfuerzo y febrícula (sospecha de neumonitis)", "Aumento leve del apetito por la mañana", "Sequedad leve de piel en manos"], ok: 1 },
            { q: "5. Para aliviar la rigidez matutina de 90 min y proteger las articulaciones (NIC 0224), ¿qué recomendarás?", ops: ["Ejercicios con pesas en fase inflamatoria aguda", "Ducha caliente al despertar, utensilios de mango grueso y evitar pinza fina sostenida", "Férulas rígidas las 24 horas sin retirar", "Aplicar hielo directo sobre la piel 45 minutos"], ok: 1 }
        ]
    },
    {
        id: "les_nefritis",
        categoria: "Consulta Monográfica • Autoinmunes",
        titulo: "2. Lupus Eritematoso Sistémico (LES) y Nefritis Lúpica",
        pac: "L.R.P. (24 años) • Mujer • Estudiante universitaria",
        ale: "ALERGIA: Sulfamidas (Exantema generalizado)",
        ant: "LES diagnosticado hace 2 años. Toma anticonceptivos orales combinados.",
        pat: "Brote Lúpico con Nefritis Lúpica Activa",
        con: "TA: 154/96 (↑) | FC: 92 | Tª: 37.8 ºC | SatO2: 99% | EVA: 5/10 | SLEDAI: 14",
        cli: "Eritema malar en alas de mariposa, úlceras orales indoloras, artralgias en muñecas y edemas maleolares bilaterales con fóvea (++/++++).",
        ana: "ANA: 1:1280 | Anti-ADNds: Alto (↑↑) | C3: 52 mg/dL (↓) | C4: 7 mg/dL (↓) | Proteinuria: 1.9 g/24h (↑↑)",
        img: "Eco renal: Aumento discreto de ecogenicidad cortical. Sedimento con cilindros hemáticos.",
        med: "Hidroxicloroquina 200 mg/24h + Prednisona 30 mg/día + Enalapril 10 mg/24h + Fotoprotector FPS 50+.",
        nan: "00026 Exceso de volumen de líquidos | 00047 Riesgo de deterioro de la integridad cutánea",
        cui: "Control diario de peso y TA, recogida correcta orina 24h, fotoprotección estricta, cronoterapia Prednisona y revisión oftalmológica.",
        des1: "Identifica los signos clínicos y analíticos de afectación renal lúpica y detalla los cuidados de enfermería para el control del balance hídrico y recogida de orina de 24 horas.",
        sol1: "Signos: HTA (154/96), edemas con fóvea, proteinuria 1.9 g/24h, C3/C4 bajos y Anti-ADN alto. Cuidados: control diario de TA y peso en ayunas, dieta hiposódica, y recogida de orina 24h desechando la 1ª micción del día 1 e incluyendo hasta la 1ª del día 2.",
        des2: "Elabora el plan de educación terapéutica para Hidroxicloroquina, Prednisona 30 mg/día y fotoprotección.",
        sol2: "1) Hidroxicloroquina: revisión oftalmológica (fondo de ojo/OCT) por riesgo de toxicidad retiniana y no suspender en verano; 2) Prednisona: toma matinal (8-9h) con desayuno y pauta descendente (nunca suspensión brusca); 3) Fotoprotección: FPS 50+ diario todo el año.",
        kw1: ["hta", "edemas", "proteinuria", "peso", "desechar", "primera"],
        kw2: ["oftalmologica", "retina", "manana", "brusca", "fotoproteccion", "50"],
        test: [
            { q: "1. Ante el diagnóstico NANDA Exceso de volumen de líquidos (00026), ¿qué parámetro de seguimiento domiciliario enseñarás a registrar cada día?", ops: ["Frecuencia cardíaca tras caminar 10 minutos", "Peso corporal diario en ayunas tras orinar, control de TA y vigilancia de edemas maleolares", "Temperatura axilar cada 4 horas", "Perímetro abdominal después de cenar"], ok: 1 },
            { q: "2. [TRAMPA] Debes instruir a la paciente para recoger orina de 24 horas para proteinuria. ¿Cuál es la técnica correcta?", ops: ["Recoger la primera orina de la mañana del día 1 y finalizar antes de acostarse", "Desechar la 1ª micción de la mañana del día 1 y recoger todas las siguientes hasta incluir la 1ª micción del día 2", "Recoger únicamente las micciones diurnas en un bote estéril", "Mantener el recipiente junto al radiador para evitar precipitados"], ok: 1 },
            { q: "3. En la revisión de seguridad de Hidroxicloroquina (200 mg/día), ¿qué cribado obligatorio debe verificar enfermería?", ops: ["Revisión oftalmológica (fondo de ojo y OCT) para cribado de retinopatía", "Determinación semanal de potasio sérico", "Espirometría basal cada 3 meses", "Ecocardiograma transtorácico mensual"], ok: 0 },
            { q: "4. Sobre la Prednisona 30 mg/día en dosis única, ¿qué instrucción de cronoterapia y seguridad es imprescindible?", ops: ["Tomarla por la mañana (8:00-9:00 h) con el desayuno y NUNCA suspenderla de forma brusca", "Tomarla a las 23:00 h para mejorar el descanso nocturno", "Suspenderla de golpe en cuanto desaparezca el eritema malar", "Tomarla en ayunas sin líquidos"], ok: 0 },
            { q: "5. Respecto al cuidado de la piel (NIC 3590) en LES, ¿qué pauta de fotoprotección indicarás?", ops: ["Usar fotoprotector solo en verano o días muy soleados", "Aplicar FPS 50+ de amplio espectro todos los días del año (incluso nublados) y evitar exposición UV directa", "Tomar el sol 20 minutos diarios sin crema para vitamina D", "Aplicar alcohol sobre las úlceras orales"], ok: 1 }
        ]
    }
];
window.BANCO_CASOS_ENFERMERIA.push(
    {
        id: "artrocentesis_rodilla",
        categoria: "Sala de Técnicas • Procedimientos",
        titulo: "3. Artrocentesis, Líquido Sinovial e Infiltración en Rodilla",
        pac: "C.M.D. (62 años) • Varón • Transportista jubilado",
        ale: "ALERGIA: Látex (Urticaria de contacto)",
        ant: "Diabetes Mellitus tipo 2 (Metformina 850 mg/12h), HTA y crisis previas de podagra.",
        pat: "Monoartritis Aguda de Rodilla Derecha (Derrame articular a tensión)",
        con: "TA: 138/82 | FC: 80 | Tª: 37.2 ºC | SatO2: 98% | EVA: 8/10 | Glucemia: 142 mg/dL",
        cli: "Rodilla derecha caliente, eritematosa, con signo de peloteo rotuliano positivo y flexión limitada a 60º. Se programa artrocentesis diagnóstica-evacuadora e infiltración intraarticular de corticoide.",
        ana: "Leucocitos: 11.400/µL | PCR: 3.9 mg/dL | Ácido Úrico: 8.6 mg/dL (↑) | INR: 1.0",
        img: "Ecografía articular: Derrame sinovial anecoico abundante en receso suprarrotuliano y signo de doble contorno.",
        med: "Artrocentesis + Infiltración Triamcinolona 40 mg + Mepivacaína 2% intraarticular + Colchicina 0.5 mg/12h.",
        nan: "00004 Riesgo de infección | 00179 Riesgo de nivel de glucemia inestable | 00132 Dolor agudo",
        cui: "Entorno libre de látex, antisepsia con clorhexidina 2%, selección correcta de tubos (heparina vs EDTA vs estéril) y control glucémico 48-72h.",
        des1: "Detalla la preparación del material y técnica estéril de enfermería previa a la punción, teniendo en cuenta las alergias y la selección de tubos para el líquido sinovial.",
        sol1: "1) Guantes y material 100% libres de látex; 2) No rasurar con cuchilla (recortadora si precisa) y desinfectar con clorhexidina alcohólica 2% dejando secar 30-60s; 3) Aguja 18G-20G y pinza hemostática estéril para cambio de jeringa; 4) Tubos: estéril para Microbiología, EDTA (lila) para recuento celular y heparina/seco (verde) para microcristales (nunca EDTA para cristales).",
        des2: "Redacta las recomendaciones de enfermería al alta tras la infiltración de Triamcinolona en este paciente diabético y los signos de alarma.",
        sol2: "1) Intensificar controles de glucemia capilar durante 48-72 horas por posible hiperglucemia transitoria secundaria al corticoide; 2) Reposo relativo articular 24-48h y frío local con paño protector 15-20 min; 3) Explicar posible 'flare' inflamatorio en primeras 24h; 4) Acudir a urgencias si fiebre, escalofríos o aumento de dolor/calor a las 48-72h (artritis séptica).",
        kw1: ["latex", "clorhexidina", "heparina", "esteril", "edta", "18g"],
        kw2: ["glucemia", "hiperglucemia", "48", "reposo", "frio", "fiebre"],
        test: [
            { q: "1. Antes de iniciar la artrocentesis en una rodilla con vello y dada la alergia del paciente, ¿qué actuación enfermera es correcta?", ops: ["Rasurar con cuchilla desechable y usar guantes de látex estériles", "Preparar guantes sin látex, recortar vello solo si precisa con maquinilla y desinfectar con clorhexidina alcohólica 2% esperando secado completo", "Puncionar con la piel aún húmeda de alcohol para mayor asepsia", "Aplicar pomada antibiótica previa a la punción"], ok: 1 },
            { q: "2. [TRAMPA] ¿En qué tubo debes recoger el líquido sinovial para estudio de microcristales sin generar artefactos?", ops: ["En tubo con EDTA (tapón lila)", "En tubo con heparina sódica (verde) o tubo estéril sin aditivos en polvo", "En tubo con oxalato potásico", "En frasco con formol tamponado"], ok: 1 },
            { q: "3. Si tras la punción solo se obtienen 0,8 ml de líquido turbio y el paciente presenta febrícula, ¿qué tubo priorizará enfermería?", ops: ["El tubo de bioquímica general", "El recipiente estéril para envío inmediato a Microbiología (Gram y cultivo)", "El tubo de citrato para coagulación", "Repartir los 0,8 ml en cuatro tubos distintos"], ok: 1 },
            { q: "4. Tras infiltrar Triamcinolona intraarticular en este paciente diabético tipo 2, ¿qué instrucción darás al alta?", ops: ["Suspender su Metformina 48 horas por riesgo de hipoglucemia grave", "Intensificar autocontroles de glucemia capilar durante 48-72 horas por posible hiperglucemia transitoria", "Aplicar calor húmedo intenso sobre la rodilla esa misma tarde", "Realizar caminatas largas para distribuir el fármaco"], ok: 1 },
            { q: "5. Al día siguiente, el paciente llama preocupado por leve aumento del dolor en la rodilla sin fiebre ni escalofríos. ¿Qué orientación corresponde?", ops: ["Explicar que puede tratarse de una reacción inflamatoria transitoria ('flare' post-infiltración) que cede en 24-48h con reposo y frío local", "Aconsejar masaje vigoroso y manta eléctrica", "Indicar que la fiebre alta es normal tras infiltrar", "Retirar el apósito y aplicar alcohol"], ok: 0 }
        ]
    },
    {
        id: "esclerodermia_raynaud",
        categoria: "Consulta Monográfica • Conectivopatías",
        titulo: "4. Esclerosis Sistémica, Fenómeno de Raynaud y Crioglobulinas",
        pac: "E.V.S. (34 años) • Mujer • Diseñadora gráfica",
        ale: "NAMC (Sin alergias medicamentosas conocidas)",
        ant: "Fenómeno de Raynaud trifásico desde hace 3 años, pirosis frecuente y esclerodactilia leve.",
        pat: "Esclerosis Sistémica Limitada • Estudio de Crioglobulinas y Capilaroscopia",
        con: "TA: 114/70 | FC: 74 | Tª: 36.4 ºC | SatO2: 99% (en lóbulo oreja) | EVA: 4/10",
        cli: "Acude a consulta para extracción de crioglobulinas y realización de capilaroscopia periungueal. Presenta frialdad acra, palidez y cianosis en 2.º y 3.º dedos de ambas manos con pequeña lesión hiperqueratósica en pulpejo índice derecho.",
        ana: "ANA: 1:640 (patrón centromérico) | Anticentrómero: Positivo | Petición pendiente: Crioglobulinas séricas",
        img: "Capilaroscopia periungueal: Megacapilares, áreas avasculares y microhemorragias.",
        med: "Nifedipino retard 20 mg/24h + Omeprazol 20 mg/24h + Cuidados vasoprotectores.",
        nan: "00204 Perfusión tisular periférica ineficaz | 00046 Deterioro de la integridad cutánea",
        cui: "Extracción y transporte de crioglobulinas estrictamente a 37 ºC, preparación ungueal para capilaroscopia y prevención de úlceras digitales.",
        des1: "Explica el protocolo preanalítico estricto que debe seguir enfermería para extraer y transportar la muestra de crioglobulinas y evitar falsos negativos.",
        sol1: "1) Precalentar el tubo seco sin gel (tapón rojo) y la jeringa/campana a 37 ºC en estufa antes de la extracción; 2) Realizar venopunción sin enfriamiento; 3) Mantener el tubo estrictamente a 37 ºC (baño térmico/estufa portátil) durante todo el transporte al laboratorio hasta que coagule y se separe el suero, evitando que precipiten con el coágulo.",
        des2: "Indica las instrucciones previas para la capilaroscopia y las medidas educativas para prevenir úlceras isquémicas digitales en el Fenómeno de Raynaud.",
        sol2: "Capilaroscopia: no hacerse manicura, no cortar cutículas ni usar esmalte de uñas 15 días antes; aclimatar manos 15-20 min a 20-22 ºC antes de explorar. Prevención úlceras: evitar frío brusco, usar guantes térmicos, hidratar piel, evitar vasoconstrictores/tabaco y no aplicar hielo ni agua muy caliente en crisis.",
        kw1: ["37", "precalentar", "estufa", "transporte", "precipiten", "suero"],
        kw2: ["manicura", "esmalte", "aclimatar", "guantes", "tabaco", "frio"],
        test: [
            { q: "1. Vas a extraer sangre para determinar 'Crioglobulinas'. ¿Qué procedimiento preanalítico es imprescindible?", ops: ["Guardar el tubo inmediatamente en nevera a 4 ºC tras extraer", "Precalentar el material y mantener la muestra estrictamente a 37 ºC durante el transporte hasta separar el suero", "Extraer en tubo con EDTA y agitar vigorosamente 20 veces", "Congelar el tubo a -20 ºC antes de enviar"], ok: 1 },
            { q: "2. [TRAMPA] ¿Qué indicación previa debe dar enfermería a la paciente días antes de realizar una capilaroscopia periungueal?", ops: ["Realizarse una manicura completa recortando bien las cutículas el día anterior", "No cortarse las cutículas, no hacerse manicura ni aplicar esmalte de uñas durante las 2 semanas previas", "Aplicar hielo en los dedos 10 minutos antes de entrar a consulta", "Acudir en ayunas de 12 horas"], ok: 1 },
            { q: "3. Durante la valoración en consulta, observas que el pulsioxímetro en el dedo índice da lectura errática por vasoconstricción. ¿Qué harás?", ops: ["Anotar hipoxemia grave y administrar oxígeno a 10 L/min", "Colocar el sensor en el lóbulo de la oreja o calentar previamente la mano para obtener lectura fiable", "Apretar el dedo con un compresor venoso", "Ignorar la medición de SatO2"], ok: 1 },
            { q: "4. Ante el diagnóstico Perfusión tisular periférica ineficaz (00204), ¿qué medida educativa es prioritaria?", ops: ["Sumergir las manos en agua hirviendo cuando aparezca palidez", "Proteger manos y tronco del frío con guantes térmicos, hidratar la piel y abandonar completamente el tabaco", "Aplicar bolsas de hielo local sobre los dedos cianóticos", "Suspender Nifedipino si desaparece el dolor"], ok: 1 },
            { q: "5. Dada la afectación esofágica (pirosis) frecuente en la esclerosis sistémica, ¿qué medida postural enseñarás?", ops: ["Acostarse inmediatamente después de cenar", "Elevar el cabecero de la cama 15-20 cm, realizar ingestas pequeñas y esperar 2-3 horas antes de tumbarse", "Beber abundante líquido durante las comidas", "Tomar AINEs antes de dormir"], ok: 1 }
        ]
    }
);
window.BANCO_CASOS_ENFERMERIA.push(
    {
        id: "espondiloartritis_bio",
        categoria: "Consulta Enfermería • Terapia Biológica SC",
        titulo: "5. Espondiloartritis Axial e Inicio de Biológico Subcutáneo",
        pac: "J.R.M. (38 años) • Varón • Profesor de Educación Física",
        ale: "NAMC (Sin alergias medicamentosas conocidas)",
        ant: "Espondilitis Anquilosante (HLA-B27+) sin respuesta suficiente a dos AINEs. Uveítis anterior hace 1 año.",
        pat: "Espondiloartritis Axial Activa • Inicio de Adalimumab 40 mg SC",
        con: "TA: 122/74 | FC: 68 | Tª: 36.6 ºC | SatO2: 99% | EVA: 6/10 | BASDAI: 5.6",
        cli: "Acude a consulta de enfermería para adiestramiento en autoinyección de Adalimumab 40 mg SC cada 15 días. Refiere lumbalgia inflamatoria nocturna que mejora con el ejercicio y rigidez matutina de 60 min. Pregunta si puede ponerse la vacuna de la gripe y la triple vírica antes de viajar.",
        ana: "HLA-B27: Positivo | PCR: 2.8 mg/dL (↑) | Serología VHB/VHC/VIH: Negativa | IGRA (Quantiferon): Negativo",
        img: "RMN Sacroilíacas: Edema óseo activo (sacroileítis bilateral).",
        med: "Adalimumab 40 mg pluma precargada SC cada 14 días.",
        nan: "00004 Riesgo de infección | 00161 Disposición para mejorar los conocimientos | 00085 Deterioro movilidad física",
        cui: "Cribado pre-biológico, educación en cadena de frío (2-8 ºC), técnica de inyección subcutánea y calendario vacunal (virus vivos vs inactivadas).",
        des1: "Detalla las instrucciones de enfermería sobre conservación, preparación y técnica de administración subcutánea de la pluma precargada de Adalimumab.",
        sol1: "1) Conservar en nevera entre 2 y 8 ºC (nunca congelar, proteger de la luz); 2) Sacar de la nevera 20-30 minutos antes para atemperar a temperatura ambiente sin agitar (evita dolor y desnaturalización proteica); 3) Lavado de manos, desinfección con alcohol dejando secar, pellizco suave en abdomen (a >5 cm del ombligo) o cara anterior del muslo, ángulo de 90º y rotar zonas.",
        des2: "Responde a la consulta del paciente sobre las vacunas (gripe vs triple vírica) y qué debe hacer si presenta fiebre el día que le toca inyectarse.",
        sol2: "Vacunas: La vacuna de la gripe (inactivada) SÍ puede y debe administrarse; la triple vírica (virus vivos atenuados) está CONTRAINDICADA una vez iniciado el biológico (debe ponerse al menos 4 semanas antes de iniciar Adalimumab). Si presenta fiebre (≥38 ºC) o infección bacteriana activa el día de la dosis, debe posponer la inyección y consultar.",
        kw1: ["nevera", "2", "8", "atemperar", "agitar", "rotar"],
        kw2: ["inactivada", "vivos", "contraindicada", "4 semanas", "fiebre", "posponer"],
        test: [
            { q: "1. En el adiestramiento sobre conservación y preparación de Adalimumab SC (NIC 5616), ¿qué indicación es correcta?", ops: ["Guardar en el congelador a -18 ºC y agitar vigorosamente antes de pinchar", "Conservar en nevera (2-8 ºC), sacar 20-30 min antes para atemperar sin agitar y rotar zonas de punción", "Inyectar directamente recién sacado de la nevera en el mismo punto del abdomen", "Dejar las plumas a temperatura ambiente durante 2 meses"], ok: 1 },
            { q: "2. [TRAMPA] El paciente pregunta por la vacuna de la gripe y la triple vírica bajo terapia biológica. ¿Qué información enfermera es exacta?", ops: ["Ambas vacunas están totalmente prohibidas durante el tratamiento", "La vacuna inactivada de la gripe SÍ está indicada, pero las de virus vivos atenuados (triple vírica) están contraindicadas bajo inmunosupresión", "Puede ponerse ambas vacunas el mismo día que se inyecta el biológico", "Solo están permitidas las vacunas de virus vivos"], ok: 1 },
            { q: "3. ¿Qué debe hacer el paciente si el día que le corresponde su dosis de Adalimumab presenta fiebre de 38,6 ºC y clínica urinaria?", ops: ["Administrarse la dosis cuanto antes para frenar la inflamación", "Suspender temporalmente la dosis biológica y consultar para descartar y tratar infección activa", "Administrarse media dosis en el muslo", "Tomar solo paracetamol y pincharse esa noche"], ok: 1 },
            { q: "4. Además del cribado de tuberculosis (IGRA/Mantoux) y hepatitis antes de iniciar anti-TNF, ¿qué antecedente del paciente requiere vigilancia educativa?", ops: ["Riesgo de brotes de uveítis anterior aguda (consultar urgente ante ojo rojo doloroso y fotofobia)", "Riesgo de gota tofácea aguda", "Aparición de eritema malar", "Hiperglucemia severa"], ok: 0 },
            { q: "5. Respecto al ejercicio físico (NIC 0200) en la espondilitis anquilosante fuera de brote agudo, ¿qué recomendarás?", ops: ["Reposo absoluto en cama con almohada alta", "Ejercicio aeróbico regular, natación y estiramientos de extensión raquídea diaria", "Evitar cualquier movimiento de columna", "Deportes de alto impacto y carga axial pesada"], ok: 1 }
        ]
    },
    {
        id: "gota_polimedicado",
        categoria: "Consulta Crónicos • Adherencia y Riesgo",
        titulo: "6. Gota Poliarticular Crónica, ERC y Adherencia Terapéutica",
        pac: "A.G.P. (74 años) • Varón • Agricultor jubilado",
        ale: "ALERGIA: Penicilina (Rash cutáneo)",
        ant: "Enfermedad Renal Crónica estadio 3a (FG: 46 mL/min), HTA en tratamiento con Hidroclorotiazida 25 mg, Dislipemia y Gota tofácea.",
        pat: "Gota Crónica Poliarticular • Educación en Hipouricemiantes y Adherencia",
        con: "TA: 144/84 | FC: 72 | Tª: 36.5 ºC | SatO2: 97% | EVA: 3/10 | IMC: 29.4 kg/m²",
        cli: "Acude a revisión de enfermería. Refiere que cuando le duele el dedo gordo del pie se toma el Alopurinol unos días y cuando se le pasa el dolor lo deja. También toma Ibuprofeno por su cuenta cuando tiene molestias.",
        ana: "Ácido Úrico: 8.9 mg/dL (↑) | Creatinina: 1.48 mg/dL (↑) | FG: 46 mL/min (↓) | HbA1c: 5.9%",
        img: "Rx Pies: Geodas subcondrales y erosiones en 'sacabocados' en 1.ª articulación metatarsofalángica.",
        med: "Alopurinol 100 mg/24h (inicio progresivo) + Colchicina 0.5 mg/24h (profilaxis) + Hidroclorotiazida 25 mg.",
        nan: "00078 Gestión ineficaz de la salud | 00004 Riesgo de deterioro de la función hepática/cutánea (SH-Alopurinol)",
        cui: "Valoración adherencia (Morisky-Green), evitar AINEs en ERC, uso continuo (no a demanda) de Alopurinol, hidratación y signos de hipersensibilidad cutánea.",
        des1: "Analiza los errores de manejo terapéutico que comete el paciente en domicilio y explica por qué su pauta actual con Alopurinol e Ibuprofeno es peligrosa.",
        sol1: "1) Toma Alopurinol a demanda: las oscilaciones bruscas de uricemia desencadenan nuevos brotes agudos; Alopurinol es un tratamiento continuo de mantenimiento y nunca debe iniciarse/suspenderse en brote; 2) Automedicación con Ibuprofeno (AINE): está contraindicado en su Enfermedad Renal Crónica (FG 46 mL/min) por riesgo de fracaso renal agudo e HTA.",
        des2: "Elabora el plan de educación sanitaria al alta sobre hidratación, dieta, uso de Colchicina y signos de alarma grave por Alopurinol.",
        sol2: "1) Ingesta hídrica de 2-2.5 L/día (salvo restricción); 2) Limitar alcohol (especialmente cerveza), marisco, vísceras y bebidas azucaradas/fructosa; 3) Vigilar diarrea por Colchicina; 4) Signo de alarma grave: suspender Alopurinol y acudir urgente si aparece exantema/erupción cutánea, fiebre o úlceras mucosas (síndrome de hipersensibilidad DRESS/Stevens-Johnson).",
        kw1: ["continuo", "oscilaciones", "brotes", "ibuprofeno", "renal", "erc"],
        kw2: ["agua", "alcohol", "cerveza", "erupcion", "cutanea", "fiebre"],
        test: [
            { q: "1. Al aplicar el cuestionario de Morisky-Green, detectas que el paciente deja el Alopurinol cuando no tiene dolor. ¿Qué enseñanza enfermera es prioritaria?", ops: ["Confirmar que es correcto tomarlo solo durante las crisis de dolor", "Explicar que el Alopurinol es un tratamiento continuo diario y que suspenderlo provoca oscilaciones de ácido úrico que disparan nuevos brotes", "Duplicar la dosis el día que aparezca dolor", "Tomarlo únicamente los fines de semana"], ok: 1 },
            { q: "2. [TRAMPA] El paciente comenta que toma Ibuprofeno 600 mg por su cuenta cuando le molesta el pie. Dado su FG de 46 mL/min (ERC), ¿qué intervención corresponde?", ops: ["Recomendar que lo tome siempre después de comer para proteger el riñón", "Advertir del alto riesgo nefrotóxico de los AINEs en insuficiencia renal y educar para evitar la automedicación", "Sustituirlo por Naproxeno 500 mg cada 8 horas", "Aumentar la dosis de Hidroclorotiazida"], ok: 1 },
            { q: "3. En las primeras semanas tras iniciar Alopurinol, ¿qué signo de alarma cutáneo obligaría a suspender el fármaco y consultar de inmediato?", ops: ["Sequedad leve en los talones", "Aparición de erupción cutánea/exantema, prurito generalizado, fiebre o lesiones en mucosas (síndrome de hipersensibilidad)", "Aumento de la diuresis tras beber agua", "Coloración clara de la orina"], ok: 1 },
            { q: "4. Respecto a las medidas higiénico-dietéticas (NIC 5614) para reducir la hiperuricemia, ¿qué recomendarás?", ops: ["Aumentar el consumo de cerveza sin alcohol y refrescos azucarados", "Mantener hidratación de 2-2.5 L/día y evitar cerveza, licores, vísceras, marisco y bebidas ricas en fructosa", "Eliminar por completo los lácteos desnatados y verduras", "Realizar ayunos prolongados de 24 horas"], ok: 1 },
            { q: "5. El paciente toma Colchicina 0.5 mg/día como profilaxis. ¿Qué efecto adverso digestivo debes enseñarle a vigilar como signo precoz de toxicidad?", ops: ["Estreñimiento pertinaz", "Aparición de diarrea, náuseas o dolor abdominal cólico", "Pirosis exclusivamente nocturna", "Sequedad bucal intensa"], ok: 1 }
        ]
    }
);
window.BANCO_CASOS_ENFERMERIA.push(
    {
        id: "acg_corticoides",
        categoria: "Consulta Preferente • Vasculitis y Riesgo Caídas",
        titulo: "7. Arteritis de Células Gigantes, Corticoterapia y Prevención de Caídas",
        pac: "E.M.R. (73 años) • Mujer • Ama de casa",
        ale: "NAMC (Sin alergias medicamentosas conocidas)",
        ant: "Arteritis de Células Gigantes (ACG) en tratamiento con Prednisona 40 mg/día desde hace 3 semanas. Osteopenia lumbar y cataratas incipientes. Se cayó en casa hace 2 meses al levantarse rápido al baño.",
        pat: "Arteritis de Células Gigantes (Enfermedad de Horton) • Seguimiento Corticoterapia",
        con: "TA: 150/88 (↑) | FC: 78 | Tª: 36.7 ºC | SatO2: 98% | EVA: 2/10 | Downton: 4 pts",
        cli: "Acude a consulta de enfermería para control de constantes, glucemia y educación sanitaria. Refiere que por la noche se levanta 3 veces al baño y camina a oscuras apoyándose en los muebles. Toma Prednisona 40 mg, Furosemida 40 mg, Calcio + Vitamina D y Omeprazol.",
        ana: "VSG: 28 mm/h (en descenso desde 85) | PCR: 0.9 mg/dL | Glucemia basal: 138 mg/dL (↑) | HbA1c: 6.1%",
        img: "Ecografía Doppler arterias temporales: Signo del halo hipoecoico en remisión.",
        med: "Prednisona 40 mg/día (pauta descendente lenta) + Calcio/Vitamina D3 1000 mg/800 UI + Alendronato 70 mg/sem + Furosemida 40 mg.",
        nan: "00155 Riesgo de caídas | 00179 Riesgo de nivel de glucemia inestable | 00078 Gestión ineficaz de la salud",
        cui: "Escala de Downton y prevención de caídas en corticoterapia, vigilancia signos de alarma visual (amaurosis), administración correcta de Alendronato y cronoterapia.",
        des1: "Justifica el riesgo de caídas de la paciente mediante la Escala de Downton y detalla 4 medidas preventivas prioritarias para su domicilio (NIC 6490).",
        sol1: "Puntuación Downton: 4 puntos (≥3 = Alto riesgo: caída previa + diurético/hipotensor + déficit visual/cataratas + deambulación insegura). Con corticoides en dosis altas el riesgo de fractura vertebral es crítico. Medidas: 1) Instalar luz nocturna en pasillo y baño; 2) Retirar alfombras y obstáculos; 3) Levantarse de la cama en dos tiempos (evitar hipotensión ortostática); 4) Usar calzado cerrado antideslizante y ayuda técnica si precisa.",
        des2: "Explica las instrucciones de administración segura de Alendronato semanal y los signos de alarma oftalmológicos que obligan a acudir de inmediato a urgencias en la ACG.",
        sol2: "Alendronato: tomar 1 día/semana en ayunas al levantarse con un vaso grande de agua del grifo (200 ml), permanecer erguida (sentada o de pie) al menos 30 minutos sin tumbarse y sin tomar desayuno ni otros fármacos (incluyendo calcio/antiácidos) hasta pasados esos 30 min para evitar esofagitis erosiva. Alarma ACG: acudir urgente a urgencias si aparece pérdida brusca de visión, visión doble (diplopía) o dolor mandibular al masticar (claudicación mandibular).",
        kw1: ["downton", "4", "alfombras", "luz", "ortostatica", "fractura"],
        kw2: ["ayunas", "erguida", "30", "esofagitis", "vision", "urgencias"],
        test: [
            { q: "1. Al valorar el riesgo de caídas mediante la Escala de Downton, ¿qué puntuación obtiene esta paciente y cuál es su significado?", ops: ["1 punto (Riesgo bajo: no precisa medidas preventivas)", "4 puntos (Alto riesgo ≥3: caída previa + diurético + déficit visual + deambulación insegura)", "2 puntos (Riesgo moderado por tomar Calcio/Vitamina D)", "5 puntos (Incluyendo estado mental confuso)"], ok: 1 },
            { q: "2. [TRAMPA] ¿Qué instrucción de enfermería es imprescindible para evitar esofagitis grave con Alendronato 70 mg semanal?", ops: ["Tomarlo antes de acostarse con un vaso de leche para proteger el estómago", "Tomarlo en ayunas con un vaso grande de agua del grifo y permanecer erguida (sin tumbarse ni desayunar) al menos 30 minutos", "Tomarlo junto con el comprimido de Calcio y Vitamina D en el desayuno", "Machacar el comprimido y disolverlo en zumo de naranja"], ok: 1 },
            { q: "3. En la Arteritis de Células Gigantes, ¿qué síntoma constituye una emergencia oftalmológica que obliga a acudir de inmediato a urgencias?", ops: ["Leve sequedad ocular al leer por la noche", "Aparición de pérdida súbita de visión, visión borrosa/doble (diplopía) o claudicación mandibular al masticar", "Aumento del apetito tras tomar el corticoide", "Ligera inflamación maleolar vespertina"], ok: 1 },
            { q: "4. Respecto a la pauta descendente de Prednisona 40 mg/día, ¿qué advertencia de seguridad debe reforzar enfermería?", ops: ["Puede suspenderla de golpe en cuanto desaparezca la cefalea", "Debe seguir estrictamente la pauta descendente prescrita y NUNCA suspenderla bruscamente por riesgo de insuficiencia suprarrenal aguda", "Debe tomarla a las 22:00 h para evitar elevación de glucemia", "Debe duplicar la dosis si tiene insomnio"], ok: 1 },
            { q: "5. Dado que la paciente toma Furosemida y se levanta 3 veces por la noche al baño, ¿qué medida preventiva (NIC 6490) indicarás?", ops: ["Restringir totalmente la ingesta de agua durante todo el día", "Tomar el diurético por la mañana, dejar luz piloto encendida hacia el baño, retirar alfombras y levantarse en dos tiempos", "Caminar descalza para notar mejor el suelo", "Tomar un hipnótico potente antes de dormir"], ok: 1 }
        ]
    },
    {
        id: "sjogren_autocuidados",
        categoria: "Consulta Monográfica • Conectivopatías",
        titulo: "8. Síndrome de Sjögren Primario y Autocuidados de Mucosas",
        pac: "M.T.L. (56 años) • Mujer • Bibliotecaria",
        ale: "NAMC (Sin alergias medicamentosas conocidas)",
        ant: "Síndrome de Sjögren primario de 4 años de evolución, caries frecuentes y episodios de candidiasis oral.",
        pat: "Síndrome de Sjögren Primario • Sequedad Mucocutánea Severa y Fatiga",
        con: "TA: 118/72 | FC: 70 | Tª: 36.4 ºC | SatO2: 99% | EVA: 4/10 | ESSPRI: 6.3",
        cli: "Acude a consulta de enfermería por sensación intensa de 'arenilla ocular', fotofobia, dificultad para tragar alimentos secos (xerostomía), fisuras en comisuras labiales (queilitis angular) y fatiga vespertina.",
        ana: "ANA: 1:640 | Anti-Ro (SSA): Positivo (↑↑) | Anti-La (SSB): Positivo | Test de Schirmer: 3 mm/5 min (↓)",
        img: "Gammagrafía salival: Hipofunción glandular parotídea bilateral.",
        med: "Lágrimas artificiales sin conservantes + Gel oftálmico nocturno + Pilocarpina 5 mg/8h + Higiene bucal específica.",
        nan: "00045 Deterioro de la mucosa oral | 00219 Riesgo de sequedad ocular | 00093 Fatiga",
        cui: "Cuidados de xeroftalmía (lágrimas sin conservantes, gafas envolventes), higiene oral postprandial, prevención de caries/candidiasis y conservación de energía.",
        des1: "Elabora el plan de cuidados de enfermería para el Deterioro de la mucosa oral (00045) y prevención de infecciones fúngicas y caries.",
        sol1: "1) Hidratación bucal frecuente con pequeños sorbos de agua a lo largo del día; 2) Estimular salivación con chicles o caramelos SIN azúcar (xilitol); 3) Cepillado dental suave tras cada comida con pasta fluorada y colutorios sin alcohol (el alcohol reseca e irrita); 4) Evitar tabaco, café en exceso, alimentos muy secos/picantes y azúcares; 5) Revisiones odontológicas cada 6 meses y vigilar placas blanquecinas (candidiasis).",
        des2: "Indica las recomendaciones de enfermería para el cuidado ocular (xeroftalmía) y el manejo de la fatiga crónica en la vida diaria.",
        sol2: "Cuidado ocular: 1) Instilar lágrimas artificiales SIN conservantes cada 2-3h (los conservantes dañan el epitelio corneal en uso crónico) y pomada/gel lubricante antes de dormir; 2) Usar gafas de sol envolventes en exterior y humidificador en casa; 3) Evitar corrientes de aire acondicionado directo y reducir tiempo continuo frente a pantallas (regla 20-20-20). Fatiga: planificar tareas exigentes en horas de mayor energía y alternar actividad con descansos.",
        kw1: ["sin alcohol", "sin azucar", "fluor", "sorbos", "candidiasis", "odontologicas"],
        kw2: ["sin conservantes", "gel", "humidificador", "gafas", "pantallas", "descansos"],
        test: [
            { q: "1. Ante el diagnóstico NANDA Riesgo de sequedad ocular (00219) en Síndrome de Sjögren, ¿qué característica es indispensable en las lágrimas artificiales de uso frecuente?", ops: ["Que contengan corticoides tópicos para uso diario", "Que sean lágrimas artificiales SIN conservantes (monodosis o sistemas estériles), aplicando gel lubricante por la noche", "Que contengan vasoconstrictores oculares para blanquear el ojo", "Aplicarlas únicamente una vez por semana"], ok: 1 },
            { q: "2. [TRAMPA] Para aliviar la xerostomía y prevenir caries y candidiasis (Deterioro de la mucosa oral 00045), ¿qué medida de higiene oral indicarás?", ops: ["Realizar enjuagues diarios con colutorios antisépticos con base alcohólica", "Cepillado tras cada comida con pasta rica en flúor, uso de colutorios SIN alcohol y chicles/caramelos sin azúcar", "Chupar caramelos de limón con azúcar para estimular la saliva", "Evitar beber agua entre comidas"], ok: 1 },
            { q: "3. ¿Qué signo en la cavidad oral debes enseñar a vigilar a la paciente como sospecha de sobreinfección por Candida albicans?", ops: ["Aparición de placas blanquecinas algodonosas en lengua/mucosa y enrojecimiento doloroso en comisuras labiales", "Presencia de saliva fluida y transparente", "Coloración rosada uniforme del paladar", "Ausencia de sensibilidad dental"], ok: 0 },
{ q: "4. En el entorno laboral y doméstico de la paciente, ¿qué medida ambiental protege la superficie ocular frente a la evaporación lagrimal?", ops: ["Dirigir el ventilador o aire acondicionado directamente hacia el rostro", "Utilizar humidificadores ambientales, gafas protectoras envolventes en exterior y realizar pausas visuales periódicas", "Mantener las pantallas con el brillo al máximo sin descansos", "Frotarse los ojos con frecuencia cuando note arenilla"], ok: 1 },
{ q: "5. La paciente inicia Pilocarpina 5 mg cada 8 horas para estimular la secreción glandular. ¿Qué efecto adverso colinérgico frecuente debes advertirle?", ops: ["Sequedad cutánea extrema y estreñimiento", "Sudoración (diaforesis), rubor facial y aumento de la frecuencia urinaria tras la toma", "Hipertensión arterial severa", "Pérdida de audición"], ok: 1 }
]
}
);
(function() {
    window.BANCO_CASOS_ENFERMERIA = window.BANCO_CASOS_ENFERMERIA || new Array();
    var listaExtra = new Array();
    if (window.SIMULACION_1) listaExtra.push(window.SIMULACION_1);
    if (window.SIMULACION_2) listaExtra.push(window.SIMULACION_2);
    if (window.SIMULACION_3) listaExtra.push(window.SIMULACION_3);
    if (window.SIMULACION_4) listaExtra.push(window.SIMULACION_4);
    if (window.CASOS_SIMULACION && Array.isArray(window.CASOS_SIMULACION)) {
        window.CASOS_SIMULACION.forEach(function(c) { listaExtra.push(c); });
    }
    if (window.ASIGNATURA && window.ASIGNATURA.at(0) && Array.isArray(window.ASIGNATURA.at(0).casos)) {
        window.ASIGNATURA.at(0).casos.forEach(function(c) { listaExtra.push(c); });
    }
    listaExtra.forEach(function(item, i) {
        if (!item) return;
        window.BANCO_CASOS_ENFERMERIA.unshift({
            id: item.id || ('sim_orig_' + (i + 1)),
            categoria: item.categoria || 'Simulación Clínica Original',
            titulo: item.titulo || item.pat || ('Simulación ' + (i + 1)),
            pac: item.pac || item.paciente || 'Paciente Simulado',
            ale: item.ale || item.alergias || 'Revisar alergias en historia',
            ant: item.ant || item.antecedentes || '',
            pat: item.pat || item.diagnostico || 'Caso de Enfermería Reumatológica',
            con: item.con || item.constantes || 'TA: 120/75 | FC: 76 | Tª: 36.6 ºC | SatO2: 98%',
            cli: item.cli || item.clinica || '',
            ana: item.ana || item.analitica || '',
            img: item.img || item.imagen || '',
            med: item.med || item.tratamiento || '',
            nan: item.nan || item.nanda || '',
            cui: item.cui || item.cuidados || '',
            des1: item.des1 || 'Analiza la valoración clínica y riesgos del paciente.',
            sol1: item.sol1 || '',
            des2: item.des2 || 'Formula diagnósticos NANDA y cuidados de enfermería.',
            sol2: item.sol2 || '',
            test: item.test || item.preguntas || new Array()
        });
    });
})();

