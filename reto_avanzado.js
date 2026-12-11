window.RETOS_AVANZADOS = new Array(
    {
        escala: "Morisky-Green (Adherencia) + Seguridad FAME",
        nanda: "Diagnóstico NANDA: [00078] Gestión ineficaz de la salud",
        paciente: "<strong>Lucía, 46a (Lupus Eritematoso Sistémico - LES):</strong> 'Tomo Hidroxicloroquina 200 mg todos los días a las 9:00 h sin fallar, pero en verano como me encuentro fenomenal la dejo 15 días en agosto. El mes pasado tuve un poco de acidez un día y seguí tomándola con comida.'",
        items: new Array(
            "1. ¿Olvida alguna vez tomar la medicación?",
            "2. ¿NO toma los fármacos a las horas indicadas?",
            "3. ¿Cuando se encuentra bien, deja de tomarla?",
            "4. ¿Si le sienta mal, deja de tomarla?"
        ),
        correctos: new Array(2),
        explicacionesItems: new Array(
            "Ítem 1 (Olvido): No puntúa. La paciente refiere toma diaria constante sin olvidos.",
            "Ítem 2 (Horario): No puntúa. Mantiene una pauta horaria estricta (9:00 h).",
            "Ítem 3 (Abandono por mejoría): SÍ puntúa (Positivo). Suspende voluntariamente el tratamiento 15 días en agosto al encontrarse asintomática.",
            "Ítem 4 (Abandono por intolerancia): No puntúa. Gestionó correctamente la pirosis leve asociando el fármaco a la ingesta."
        ),
        preguntaNIC: "Selecciona la intervención enfermera (NIC) prioritaria:",
        opcionesNIC: new Array(
            "NIC [5616] Enseñanza: medicamentos prescritos — Validar el descanso estival de 15 días para reducir la toxicidad retiniana acumulada.",
            "NIC [5616] Enseñanza: medicamentos prescritos — Advertir que suspender la Hidroxicloroquina en verano dispara el riesgo de brote lúpico grave por exposición a radiación UV.",
            "NIC [2380] Manejo de la medicación — Pautar Hidroxicloroquina a días alternos durante los meses de julio y agosto."
        ),
        okNIC: 1,
        explicacionesNIC: new Array(
            "Riesgo clínico: La maculopatía por antipalúdicos depende de la dosis acumulada a lo largo de años (>5 años), no de descansos cortos. Suspenderlo en verano deja a la paciente desprotegida en el pico máximo de radiación UV.",
            "Intervención óptima: Los rayos UV inducen apoptosis de queratinocitos y liberación de autoantígenos en el LES. Mantener niveles estables de Hidroxicloroquina es el principal escudo frente a un brote renal o cutáneo.",
            "Error de competencia y seguridad: La enfermera no modifica pautas posológicas de FAMEs; además, reducir dosis en verano compromete el control inmunológico."
        ),
        clave: "Paciente NO adherente (1 ítem positivo: 3). En el LES, el verano es la época de mayor riesgo de reactivación; el abandono estival de antipalúdicos es una causa frecuente de ingreso por brote."
    },
    {
        escala: "Escala de Downton (Riesgo de Caídas) en Osteoporosis",
        nanda: "Diagnóstico NANDA: [00155] Riesgo de caídas en el adulto",
        paciente: "<strong>Manuel, 76a (Osteoporosis grave + HTA + Insomnio):</strong> 'No me he caído en el último año, pero ayer casi tropiezo con la alfombra del pasillo. Tomo Enalapril 10 mg, Lorazepam 1 mg al acostarme y Alendronato los domingos. Uso gafas por miopía corregida, estoy lúcido y camino sin bastón pero con pasos cortos e inseguros.'",
        items: new Array(
            "Caídas previas (en el último año)",
            "Medicación de riesgo (hipotensores, sedantes/benzodiacepinas)",
            "Déficit sensorial (alteración visual/auditiva no corregida o MMII)",
            "Estado mental confuso",
            "Deambulación insegura / con ayuda"
        ),
        correctos: new Array(1, 4),
        explicacionesItems: new Array(
            "Caídas previas: 0 pts. Un 'casi tropiezo' sin pérdida de equilibrio ni impacto contra el suelo no puntúa en Downton.",
            "Medicación de riesgo: 1 pt. Toma Enalapril (hipotensor) y Lorazepam (benzodiacepina). El Alendronato no es un fármaco que induzca caídas.",
            "Déficit sensorial: 0 pts. La miopía está adecuadamente corregida con lentes.",
            "Estado mental: 0 pts. Paciente consciente, lúcido y orientado en las 3 esferas.",
            "Deambulación: 1 pt. Presenta marcha inestable con pasos cortos e inseguros."
        ),
        preguntaNIC: "Interpretación de la escala y conducta enfermera (NIC):",
        opcionesNIC: new Array(
            "2 puntos (Riesgo bajo <3): mantener plan de cuidados estándar sin intervenciones adicionales.",
            "3 puntos (Alto riesgo ≥3 por incluir Alendronato): suspender bifosfonato y reevaluar en 3 meses.",
            "2 puntos (Medicación + Deambulación): aunque es <3 pts, activar NIC [6490] Prevención de caídas (retirar alfombras, valorar nicturia/sedación por Lorazepam) dada su fragilidad ósea."
        ),
        okNIC: 2,
        explicacionesNIC: new Array(
            "Juicio clínico incompleto: En un paciente con osteoporosis establecida, una sola caída puede provocar una fractura de cadera. El juicio enfermero debe prevalecer sobre el punto de corte numérico.",
            "Error de valoración: El Alendronato no suma puntos en Downton y suspenderlo agravaría su pérdida de densidad mineral ósea.",
            "Excelente juicio clínico: Suma 2 puntos exactos, pero al cruzar la escala con su osteoporosis grave, la enfermera prioriza seguridad ambiental y conciliación de hipnóticos."
        ),
        clave: "Trampa clásica de examen: Casi caída = 0 pts; miopía corregida = 0 pts; bifosfonato = 0 pts. Total = 2 puntos, pero requiere intervención preventiva por alto riesgo de fractura por fragilidad."
    },
    {
        escala: "Morisky-Green + Seguridad en Metotrexato (FAME)",
        nanda: "Diagnóstico NANDA: [00292] Conductas de mantenimiento de la salud ineficaces",
        paciente: "<strong>Pedro, 58a (Artritis Reumatoide seropositiva):</strong> 'Los lunes me administro Metotrexato 15 mg SC a las 10:00 h exactas. Nunca se me olvida ni lo dejo cuando estoy bien, pero si el lunes me da náuseas, el lunes siguiente me salto la dosis y el miércoles me tomo el Ácido Fólico igual.'",
        items: new Array(
            "1. ¿Olvida alguna vez tomar la medicación?",
            "2. ¿NO toma los fármacos a las horas indicadas?",
            "3. ¿Cuando se encuentra bien, deja de tomarla?",
            "4. ¿Si le sienta mal, deja de tomarla?"
        ),
        correctos: new Array(3),
        explicacionesItems: new Array(
            "Ítem 1 (Olvido): No puntúa. Recuerda perfectamente su pauta semanal de los lunes.",
            "Ítem 2 (Horario): No puntúa. Respeta rigorosamente la hora de administración (10:00 h).",
            "Ítem 3 (Abandono por mejoría): No puntúa. No suspende el fármaco al encontrarse asintomático.",
            "Ítem 4 (Abandono por intolerancia): SÍ puntúa (Positivo). Omite dosis completas tras sufrir intolerancia digestiva (náuseas)."
        ),
        preguntaNIC: "¿Cuál es la intervención enfermera (NIC) más adecuada?",
        opcionesNIC: new Array(
            "NIC [5616] Enseñanza: medicamentos prescritos — Indicar que tome el Ácido Fólico 2 horas antes del Metotrexato para evitar las náuseas.",
            "NIC [2380] Manejo de la medicación — Verificar suplementación de Ácido Fólico (24-48h post-MTX), valorar paso a administración nocturna o antiemético pautado y revisar perfil hepático.",
            "NIC [6610] Identificación de riesgos — Suspender el Ácido Fólico las semanas que omita el Metotrexato para evitar sobrecarga vitamínica."
        ),
        okNIC: 1,
        explicacionesNIC: new Array(
            "Error farmacológico grave: El Ácido Fólico NUNCA debe administrarse el mismo día que el Metotrexato, ya que antagoniza su mecanismo de acción y anula su eficacia terapéutica.",
            "Actuación enfermera excelente: Cambiar la inyección a la noche reduce drásticamente la percepción de náuseas; además es clave asegurar el rescate con folato a las 24-48h y vigilar transaminasas.",
            "Intervención errónea: El Ácido Fólico es hidrosoluble (no produce toxicidad acumulativa) y su toma semanal ayuda a mantener el hábito y proteger la mucosa."
        ),
        clave: "Paciente NO adherente (ítem 4 positivo). La intolerancia digestiva por Metotrexato es manejable pasando la dosis a la noche y asegurando el Ácido Fólico a las 24-48 horas (nunca el mismo día)."
    },
    {
        escala: "Escala de Downton (Caídas) en Corticoterapia Sistémica",
        nanda: "Diagnóstico NANDA: [00303] Riesgo de caídas en el adulto (Vulnerabilidad multifactorial)",
        paciente: "<strong>Elena, 69a (Arteritis de Células Gigantes con Prednisona 30 mg/día):</strong> 'Me caí hace 4 meses al levantarme rápido al baño. Tomo Prednisona, Furosemida y Calcio/Vitamina D. Tengo cataratas corticoideas bilaterales con pérdida de visión, estoy orientada y camino apoyándome en muebles.'",
        items: new Array(
            "Caídas previas",
            "Medicación de riesgo (diuréticos, hipotensores, sedantes)",
            "Déficit sensorial (cataratas / déficit visual)",
            "Estado mental confuso",
            "Deambulación insegura / con ayuda"
        ),
        correctos: new Array(0, 1, 2, 4),
        explicacionesItems: new Array(
            "Caídas previas: 1 pt. Presenta antecedente de caída hace 4 meses (dentro del último año).",
            "Medicación de riesgo: 1 pt. Toma Furosemida (diurético de asa que favorece hipotensión ortostática y urgencia miccional).",
            "Déficit sensorial: 1 pt. Cataratas corticoideas bilaterales con disminución de agudeza visual no corregida.",
            "Estado mental: 0 pts. Paciente orientada y sin deterioro cognitivo.",
            "Deambulación: 1 pt. Necesita apoyarse en el mobiliario para desplazarse con seguridad."
        ),
        preguntaNIC: "Puntuación Downton y plan de cuidados enfermero prioritario:",
        opcionesNIC: new Array(
            "4 puntos (Alto riesgo ≥3): activar NIC [6490] Prevención de caídas (ayuda técnica deambulación, luz piloto nocturna, sedestación progresiva y derivación oftalmológica).",
            "5 puntos (Riesgo extremo): prescribir reposo absoluto en cama hasta reducir Prednisona por debajo de 10 mg/día.",
            "2 puntos (Riesgo moderado): programar revisión habitual en consulta de enfermería a los 6 meses."
        ),
        okNIC: 0,
        explicacionesNIC: new Array(
            "Plan de cuidados óptimo: Suma 4 puntos (Alto riesgo). Aborda la hipotensión ortostática (levantarse en dos tiempos), la nicturia por Furosemida, el déficit visual por corticoides y la inestabilidad de la marcha.",
            "Iatrogenia grave: El encamamiento aceleraría la pérdida de masa ósea inducida por corticoides y aumentaría el riesgo tromboembólico.",
            "Error de cálculo: Suma 4 puntos, no 2. Demorar 6 meses la intervención expone a la paciente a una fractura osteoporótica inminente."
        ),
        clave: "Suma 4 puntos (Alto riesgo ≥3). La combinación de corticoides en dosis altas (osteoporosis rápida) + diuréticos + cataratas esteroideas convierte la prevención de caídas en una urgencia enfermera."
    },
    {
        escala: "Índice DAS28-VSG (Actividad en Artritis Reumatoide)",
        nanda: "Diagnóstico NANDA: [00133] Dolor crónico / [00085] Deterioro de la movilidad física",
        paciente: "<strong>Carmen, 52a (AR en tratamiento con Adalimumab 40 mg/14 días SC):</strong> 'Llevo 3 semanas con rigidez matutina de 90 minutos. En la exploración enfermera presenta dolor a la palpación en 6 articulaciones (muñecas, 2ª y 3ª MCF bilaterales) y tumefacción en 4 de ellas. Su VSG es de 48 mm/h y puntúa su estado global (EGP) en 70/100. El cálculo final da un DAS28-VSG = 5,4.'",
        items: new Array(
            "Recuento articular activo (6 dolorosas y 4 tumefactas de 28 evaluadas)",
            "Reactante de fase aguda elevado (VSG 48 mm/h)",
            "Valoración global del paciente elevada (EGP 70 mm)",
            "Criterio de remisión clínica (DAS28 < 2,6)",
            "Actividad inflamatoria alta (DAS28 > 5,1)"
        ),
        correctos: new Array(0, 1, 2, 4),
        explicacionesItems: new Array(
            "Recuento articular: SÍ puntúa. El índice DAS28 evalúa específicamente 28 articulaciones (hombros, codos, muñecas, MCF, IFP y rodillas; excluye pies y tobillos).",
            "VSG elevada: SÍ puntúa. Es el parámetro analítico inflamatorio integrado en la fórmula DAS28-VSG.",
            "EGP elevada: SÍ puntúa. La escala visual del paciente (0-100) forma parte directa del algoritmo DAS28.",
            "Remisión: NO aplica. La remisión exige un DAS28 < 2,6.",
            "Actividad alta: SÍ puntúa. Un valor > 5,1 indica brote inflamatorio severo / fallo terapéutico."
        ),
        preguntaNIC: "Interpretación del DAS28 y actuación enfermera (NIC) prioritaria:",
        opcionesNIC: new Array(
            "Actividad moderada (3,2 - 5,1): tranquilizar a la paciente y mantener Adalimumab sin cambios hasta dentro de 6 meses.",
            "Actividad alta (> 5,1 — posible fallo secundario al anti-TNF): realizar NIC [2380] Manejo de la medicación (verificar técnica/cadena de frío del Adalimumab y descartar infección oculta) y derivar a reumatología para ajuste terapéutico.",
            "Remisión clínica: iniciar protocolo enfermero de espaciado de dosis de terapia biológica."
        ),
        okNIC: 1,
        explicacionesNIC: new Array(
            "Error de clasificación: El umbral de actividad alta en DAS28 es > 5,1 (tiene 5,4). Demorar la valoración perpetúa el daño estructural articular.",
            "Actuación enfermera excelente: Ante un DAS28 > 5,1 en terapia biológica, enfermería debe auditar adherencia, conservación en nevera (2-8 °C), descartar infecciones intercurrentes y coordinar reevaluación médica urgente.",
            "Error grave: Un DAS28 de 5,4 indica alta actividad inflamatoria, nunca remisión (< 2,6)."
        ),
        clave: "Puntos de corte DAS28: < 2,6 Remisión | 2,6–3,2 Baja | > 3,2–5,1 Moderada | > 5,1 Alta actividad. Recuerda que DAS28 NO incluye articulaciones de los pies."
    },
    {
        escala: "Índice BASDAI (Actividad en Espondiloartritis Axial)",
        nanda: "Diagnóstico NANDA: [00093] Fatiga / [00298] Disminución de la tolerancia a la actividad",
        paciente: "<strong>Javier, 34a (Espondilitis Anquilosante con Secukinumab):</strong> 'Me despierto a las 4 de la mañana con dolor lumbar inflamatorio que mejora al levantarme y moverme, pero empeora si me quedo sentado. Puntúa en escala 0-10: Fatiga = 7, Dolor espinal = 8, Dolor periférico = 2, Entesitis (talón) = 6, Intensidad rigidez matutina = 7, Duración rigidez = 90 min (7,5 pts). Resultado BASDAI = 6,4.'",
        items: new Array(
            "Fatiga / cansancio intenso (Ítem 1 = 7/10)",
            "Dolor axial inflamatorio nocturno que mejora con ejercicio (Ítem 2 = 8/10)",
            "Dolor en entesis / talalgia inflamatoria (Ítem 4 = 6/10)",
            "Rigidez matutina significativa (media ítems 5 y 6 > 4)",
            "Enfermedad bien controlada (BASDAI < 4)"
        ),
        correctos: new Array(0, 1, 2, 3),
        explicacionesItems: new Array(
            "Fatiga: SÍ puntúa. La astenia inflamatoria es el primer dominio del cuestionario BASDAI.",
            "Dolor axial: SÍ puntúa. El dolor lumbar que despierta en la segunda mitad de la noche y mejora con el movimiento es típico de actividad axial.",
"Entesitis: SÍ puntúa. El dolor a la presión en inserciones tendinosas (como el tendón de Aquiles) corresponde al ítem 4.",
"Rigidez matutina: SÍ puntúa. En BASDAI, los ítems 5 y 6 (intensidad y duración de rigidez, donde 2h = 10 pts) se promedian antes de dividir el total entre 5.",
"Control de enfermedad: NO aplica. Un BASDAI ≥ 4 indica enfermedad activa mal controlada."
),
preguntaNIC: "Interpretación del BASDAI (6,4) y consejo enfermero prioritario:",
opcionesNIC: new Array(
"Enfermedad activa (BASDAI ≥ 4): activar NIC [0200] Fomento del ejercicio (cinesiterapia respiratoria, natación/extensión raquídea diaria y evitar almohadas altas) junto con derivación médica.",
"Enfermedad activa (BASDAI ≥ 4): recomendar reposo en cama en posición fetal y calor local continuo hasta que ceda el dolor.",
"Enfermedad en baja actividad (< 7): mantener revisión anual sin modificar hábitos posturales."
),
okNIC: 0,
explicacionesNIC: new Array(
"Plan de cuidados óptimo: Con BASDAI ≥ 4 la enfermedad está activa. En espondiloartritis axial es vital prevenir la anquilosis en cifosis mediante ejercicios de extensión de columna, expansión torácica y colchón firme.",
"Contraindicación clínica: El reposo empeora el dolor inflamatorio axial y la postura en flexión favorece la anquilosis progresiva de la columna.",
"Error de punto de corte: El umbral de actividad clínica en el BASDAI es ≥ 4 (no 7). Un 6,4 requiere intervención activa."
),
clave: "Punto de corte BASDAI: ≥ 4 indica enfermedad activa. El dolor inflamatorio axial empeora con el reposo y mejora con el ejercicio; enfermería debe potenciar siempre la higiene postural y la movilidad torácica."
}
);
window.addEventListener('DOMContentLoaded', function() {
    let advIdx = 0;
    let advStreak = 0;

    window.nextReto = function() {
        advIdx = (advIdx + 1) % window.RETOS_AVANZADOS.length;
        window.loadReto();
    };

    window.loadReto = function() {
        const r = window.RETOS_AVANZADOS[advIdx];
        const total = window.RETOS_AVANZADOS.length;
        const pBox = document.getElementById('retoPatientBox');
        const fBox = document.getElementById('retoFormBox');
        const resBox = document.getElementById('retoRes');
        const btn = document.getElementById('btnCheckReto');
        if (!pBox || !fBox) return;

        let guiaHTML = '';
        if (r.escala.includes('Morisky')) {
            guiaHTML = `
                <div style="background:#f0f9ff; border:1px solid #bae6fd; border-left:4px solid #0284c7; border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.25rem; font-size:0.83rem; color:#0c4a6e;">
                    <div style="font-weight:700; margin-bottom:4px;">📘 Recordatorio Clínico: Test de Morisky-Green</div>
                    <ul style="margin:0; padding-left:1.1rem; line-height:1.45;">
                        <li><strong>Perfil Adherente (Cumplidor):</strong> Responde <strong>NO / SÍ / NO / NO</strong> a las 4 preguntas clásicas.</li>
                        <li><strong>Cómo marcar aquí:</strong> Selecciona únicamente los ítems que evidencien <strong>incumplimiento terapéutico</strong> en el relato (basta 1 fallo para ser NO adherente).</li>
                    </ul>
                </div>
            `;
        } else if (r.escala.includes('Downton')) {
            guiaHTML = `
                <div style="background:#f0f9ff; border:1px solid #bae6fd; border-left:4px solid #0284c7; border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.25rem; font-size:0.83rem; color:#0c4a6e;">
                    <div style="font-weight:700; margin-bottom:4px;">📘 Recordatorio Clínico: Escala de Downton (Caídas)</div>
                    <ul style="margin:0; padding-left:1.1rem; line-height:1.45;">
                        <li><strong>Sistema de puntuación:</strong> Evalúa 5 dimensiones; cada factor de riesgo presente suma <strong>1 punto</strong> (máximo 5 pts).</li>
                        <li><strong>Interpretación:</strong> <strong>≥ 3 puntos = Alto Riesgo de Caídas</strong>. <em>Nota enfermera:</em> déficits visuales corregidos con gafas o tropiezos sin caída suman 0 pts.</li>
                    </ul>
                </div>
            `;
        } else if (r.escala.includes('DAS28')) {
            guiaHTML = `
                <div style="background:#f0f9ff; border:1px solid #bae6fd; border-left:4px solid #0284c7; border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.25rem; font-size:0.83rem; color:#0c4a6e;">
                    <div style="font-weight:700; margin-bottom:4px;">📘 Recordatorio Clínico: Índice DAS28-VSG (Artritis Reumatoide)</div>
                    <ul style="margin:0; padding-left:1.1rem; line-height:1.45;">
                        <li><strong>Parámetros (4):</strong> NAD (28 art. dolorosas) + NAT (28 art. tumefactas) + VSG (o PCR) + EGP (0-100).</li>
                        <li><strong>Puntos de corte:</strong> <strong>&lt; 2,6</strong> Remisión | <strong>2,6–3,2</strong> Baja | <strong>&gt; 3,2–5,1</strong> Moderada | <strong>&gt; 5,1 Alta actividad</strong>.</li>
                    </ul>
                </div>
            `;
        } else if (r.escala.includes('BASDAI')) {
            guiaHTML = `
                <div style="background:#f0f9ff; border:1px solid #bae6fd; border-left:4px solid #0284c7; border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.25rem; font-size:0.83rem; color:#0c4a6e;">
                    <div style="font-weight:700; margin-bottom:4px;">📘 Recordatorio Clínico: Índice BASDAI (Espondiloartritis)</div>
                    <ul style="margin:0; padding-left:1.1rem; line-height:1.45;">
                        <li><strong>Cálculo (0-10):</strong> Evalúa 6 ítems (fatiga, dolor axial, dolor periférico, entesitis y media de intensidad + duración de rigidez matutina).</li>
                        <li><strong>Punto de corte:</strong> <strong>BASDAI ≥ 4</strong> indica <strong>enfermedad activa</strong> con mal control sintomático.</li>
                    </ul>
                </div>
            `;
        }

        pBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:0.65rem;">
                <span class="rs-badge-escala" style="margin-bottom:0;">📋 ${r.escala}</span>
                <span style="background:rgba(0,0,0,0.28); padding:4px 12px; border-radius:999px; font-size:0.78rem; font-weight:600; color:#e2e8f0;">
                    Caso ${advIdx + 1} de ${total}
                </span>
            </div>
            <div style="font-size:0.82rem; color:#6ee7b7; font-weight:600; margin-bottom:0.75rem;">
                🏷️ ${r.nanda}
            </div>
            <div style="display:flex; gap:12px; align-items:flex-start;">
                <div style="font-size:1.5rem; background:rgba(255,255,255,0.12); width:42px; height:42px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">🩺</div>
                <div>${r.paciente}</div>
            </div>
        `;

        fBox.innerHTML = `
            ${guiaHTML}
            <div class="rs-sec-titulo">1. Valoración Clínica: Marca los ítems positivos de la escala</div>
            <div class="rs-grid-items">
                ${r.items.map((txt, i) => `
                    <label class="rs-card-opcion" id="lbl-chk-${i}">
                        <input type="checkbox" class="reto-chk" value="${i}">
                        <span>${txt}</span>
                    </label>
                `).join('')}
            </div>

            <div class="rs-sec-titulo">2. Planificación Enfermera: ${r.preguntaNIC}</div>
            <div class="rs-list-nic">
                ${r.opcionesNIC.map((opt, idx) => `
                    <label class="rs-card-opcion" id="lbl-nic-${idx}">
                        <input type="radio" name="retoNicRadio" value="${idx}">
                        <span>${opt}</span>
                    </label>
                `).join('')}
            </div>
        `;

        if (resBox) resBox.innerHTML = '';
        if (btn) btn.style.display = 'inline-flex';
    };
    window.checkReto = function() {
        const r = window.RETOS_AVANZADOS[advIdx];
        const checkboxes = Array.from(document.querySelectorAll('.reto-chk'));
        const marcados = checkboxes.filter(c => c.checked).map(c => parseInt(c.value));
        const nicSel = document.querySelector('input[name="retoNicRadio"]:checked');
        const out = document.getElementById('retoRes');
        const btn = document.getElementById('btnCheckReto');

        if (!nicSel) {
            out.innerHTML = `<div class="rs-feedback-card" style="background:#fef3c7; border:1.5px solid #f59e0b; color:#92400e;">⚠️ <strong>Valoración incompleta:</strong> Selecciona una intervención enfermera (NIC) en el punto 2 antes de validar el juicio clínico.</div>`;
            return;
        }

        const selNicIdx = parseInt(nicSel.value);
        const escalaOk = marcados.length === r.correctos.length && marcados.every(v => r.correctos.includes(v));
        const nicOk = selNicIdx === r.okNIC;

        checkboxes.forEach(chk => {
            const val = parseInt(chk.value);
            const lbl = document.getElementById(`lbl-chk-${val}`);
            chk.disabled = true;
            if (r.correctos.includes(val)) lbl.classList.add('rs-is-correct');
            else if (chk.checked) lbl.classList.add('rs-is-wrong');
        });

        document.querySelectorAll('input[name="retoNicRadio"]').forEach(rad => {
            const val = parseInt(rad.value);
            const lbl = document.getElementById(`lbl-nic-${val}`);
            rad.disabled = true;
            if (val === r.okNIC) lbl.classList.add('rs-is-correct');
            else if (rad.checked) lbl.classList.add('rs-is-wrong');
        });

        const streakEl = document.getElementById('retoStreak');
        if (escalaOk && nicOk) {
            advStreak++;
            if (streakEl) streakEl.innerText = `🔥 Racha: ${advStreak}`;
        } else {
            advStreak = 0;
            if (streakEl) streakEl.innerText = `🔥 Racha: 0`;
        }

        if (btn) btn.style.display = 'none';

        const clasePanel = (escalaOk && nicOk) ? 'rs-feedback-ok' : 'rs-feedback-err';
        const tituloFeedback = (escalaOk && nicOk)
            ? '✅ Juicio Clínico y Planificación NIC Óptimos'
            : '🩺 Análisis del Juicio Clínico (Revisa el desglose)';

        const desgloseItemsHTML = r.explicacionesItems.map((exp, idx) => {
            const esCorrecto = r.correctos.includes(idx);
            const fueMarcado = marcados.includes(idx);
            const icono = (esCorrecto === fueMarcado) ? '✔️' : '❌';
            return `<li style="margin-bottom:4px;">${icono} ${exp}</li>`;
        }).join('');

        out.innerHTML = `
            <div class="rs-feedback-card ${clasePanel}">
                <div style="font-weight:700; font-size:1.05rem; margin-bottom:0.6rem;">${tituloFeedback}</div>
                
                <div style="background:rgba(255,255,255,0.75); padding:0.75rem 0.9rem; border-radius:8px; margin-bottom:0.7rem; color:#1e293b;">
                    <div style="font-weight:700; font-size:0.84rem; margin-bottom:0.35rem; text-transform:uppercase; color:#0f172a;">1. Auditoría de la Escala:</div>
                    <ul style="margin:0; padding-left:1.1rem; font-size:0.85rem;">${desgloseItemsHTML}</ul>
                </div>

                <div style="background:rgba(255,255,255,0.75); padding:0.75rem 0.9rem; border-radius:8px; margin-bottom:0.7rem; color:#1e293b; font-size:0.86rem;">
                    <div style="font-weight:700; font-size:0.84rem; margin-bottom:0.25rem; text-transform:uppercase; color:#0f172a;">2. Justificación de tu Intervención NIC:</div>
                    <div>${r.explicacionesNIC[selNicIdx]}</div>
                </div>

                <div style="font-size:0.88rem; border-top:1px solid rgba(0,0,0,0.1); padding-top:0.5rem;">
                    <strong>💡 Síntesis Docente:</strong> ${r.clave}
                </div>

                <button type="button" class="rs-btn-siguiente" onclick="window.nextReto()">Siguiente Caso Clínico →</button>
            </div>
        `;
    };

    window.loadReto();
});
