window.RETOS_AVANZADOS = [
    {
        escala: "Morisky-Green (Adherencia) + Seguridad FAME",
        paciente: "<strong>Lucía, 46a (LES):</strong> 'Tomo Hidroxicloroquina 200 mg todos los días a las 9:00 h sin fallar, pero en verano como me encuentro fenomenal la dejo 15 días en agosto. El mes pasado tuve un poco de acidez un día y seguí tomándola con comida.'",
        items: [
            "1. ¿Olvida alguna vez tomar la medicación?",
            "2. ¿NO toma los fármacos a las horas indicadas?",
            "3. ¿Cuando se encuentra bien, deja de tomarla?",
            "4. ¿Si le sienta mal, deja de tomarla?"
        ],
        correctos: new Array(2),
        preguntaNIC: "¿Cuál es la intervención enfermera prioritaria?",
        opcionesNIC: [
            "Apoyar el descanso estival de 15 días para reducir carga acumulativa en retina.",
            "NIC Enseñanza: medicamentos prescritos — Explicar que suspender la Hidroxicloroquina en verano dispara el riesgo de brote lúpico por radiación UV.",
            "Cambiar la Hidroxicloroquina a días alternos durante todo el verano."
        ],
        okNIC: 1,
        clave: "Paciente NO cumplidora (1 fallo: ítem 3). La radiación solar estival es el principal desencadenante de brotes en LES; suspender el antipalúdico en verano es un error grave."
    },
    {
        escala: "Escala de Downton (Caídas) en Osteoporosis",
        paciente: "<strong>Manuel, 76a (Osteoporosis + HTA + Insomnio):</strong> 'No me he caído en el último año, pero ayer casi tropiezo con la alfombra del pasillo. Tomo Enalapril 10 mg, Lorazepam 1 mg al acostarme y Alendronato los domingos. Uso gafas por miopía corregida, estoy lúcido y camino sin bastón pero con pasos cortos e inseguros.'",
        items: [
            "Caídas previas (en el último año)",
            "Medicación de riesgo (hipotensores, sedantes/benzodiacepinas)",
            "Déficit sensorial (alteración visual/auditiva no corregida o MMII)",
            "Estado mental confuso",
            "Deambulación insegura / con ayuda"
        ],
        correctos: new Array(1, 4),
        preguntaNIC: "Puntuación obtenida y conducta enfermera:",
        opcionesNIC: [
            "2 puntos (Riesgo bajo): mantener pauta actual sin medidas adicionales.",
            "3 puntos (Alto riesgo por incluir Alendronato): suspender bifosfonato.",
            "2 puntos (Medicación riesgo + Deambulación insegura): aunque es <3 pts, activar consejo preventivo (retirar alfombras, revisar benzodiacepina por nicturia/sedación) por su osteoporosis grave."
        ],
        okNIC: 2,
        clave: "Trampa clínica: 1) No hubo caída previa (solo casi tropiezo = 0 pts); 2) Miopía bien corregida con gafas = 0 pts; 3) Alendronato no puntúa como fármaco de riesgo (sí Enalapril y Lorazepam = 1 pt + deambulación insegura = 1 pt → Total 2 pts)."
    },
    {
        escala: "Morisky-Green + Toxicidad por Metotrexato",
        paciente: "<strong>Pedro, 58a (AR):</strong> 'Los lunes me pincho el Metotrexato 15 mg a las 10:00 h exactas. Nunca se me olvida ni lo dejo cuando estoy bien, pero si el lunes me da náuseas, el lunes siguiente me salto la dosis y el miércoles me tomo el Ácido Fólico igual.'",
        items: [
            "1. ¿Olvida alguna vez tomar la medicación?",
            "2. ¿NO toma los fármacos a las horas indicadas?",
            "3. ¿Cuando se encuentra bien, deja de tomarla?",
            "4. ¿Si le sienta mal, deja de tomarla?"
        ],
        correctos: new Array(3),
        preguntaNIC: "¿Qué actuación enfermera corresponde?",
        opcionesNIC: [
            "Indicar que tome el Ácido Fólico 2 horas antes del Metotrexato para cortar las náuseas.",
            "NIC Manejo de la medicación — Verificar suplementación de Ácido Fólico (24-48h tras MTX), valorar administración nocturna o antiemético pautado y revisar transaminasas.",
            "Suspender definitivamente el Ácido Fólico si no se pincha el Metotrexato."
        ],
        okNIC: 1,
        clave: "Paciente NO cumplidor (ítem 4). Nunca se administra Ácido Fólico el mismo día del Metotrexato porque antagoniza su eficacia; administrarlo por la noche suele mejorar la tolerancia digestiva."
    },
    {
        escala: "Escala de Downton (Caídas) en Corticoterapia",
        paciente: "<strong>Elena, 69a (Arteritis de Células Gigantes en tratamiento con Prednisona 30 mg/día):</strong> 'Me caí hace 4 meses al levantarme rápido al baño. Tomo Prednisona, Furosemida y Calcio/Vitamina D. Tengo cataratas corticoideas bilaterales con pérdida de visión, estoy orientada y camino apoyándome en muebles.'",
        items: [
            "Caídas previas",
            "Medicación de riesgo (diuréticos, hipotensores, sedantes)",
            "Déficit sensorial (cataratas / déficit visual)",
            "Estado mental confuso",
            "Deambulación insegura / con ayuda"
        ],
        correctos: new Array(0, 1, 2, 4),
        preguntaNIC: "Puntuación Downton y prioridad de cuidados:",
        opcionesNIC: [
            "4 puntos (Alto riesgo ≥3): activar NIC Prevención de caídas (bastón/andador, luz nocturna al baño, valoración oftalmológica y prevención de hipotensión ortostática).",
            "5 puntos (Alto riesgo): indicar reposo absoluto en cama hasta bajar la Prednisona.",
            "2 puntos (Riesgo moderado): revisar únicamente en 6 meses."
        ],
        okNIC: 0,
        clave: "Suma 4 puntos (Caída previa + Furosemida + Cataratas + Deambulación insegura apoyándose en muebles). En pacientes con corticoides en dosis altas, el riesgo de fractura vertebral ante caída es altísimo."
    }
];
window.addEventListener('DOMContentLoaded', function() {
    let advIdx = 0;
    let advStreak = 0;

    window.loadReto = function() {
        const r = window.RETOS_AVANZADOS[advIdx];
        const pBox = document.getElementById('retoPatientBox');
        const fBox = document.getElementById('retoFormBox');
        const resBox = document.getElementById('retoRes');
        const btn = document.getElementById('btnCheckReto');
        if (!pBox || !fBox) return;

        pBox.innerHTML = `<span style="color:var(--primary); font-weight:700; display:block; margin-bottom:0.2rem;">📋 ${r.escala}</span>${r.paciente}`;
        fBox.innerHTML = `
            <div style="font-weight:700; font-size:0.74rem; color:#334155; margin-bottom:0.25rem;">1. Marca los ítems positivos de la escala:</div>
            ${r.items.map((txt, i) => `
                <label style="display:block; font-size:0.73rem; margin-bottom:0.2rem; cursor:pointer;">
                    <input type="checkbox" class="reto-chk" value="${i}"> ${txt}
                </label>
            `).join('')}
            <div style="font-weight:700; font-size:0.74rem; color:#334155; margin:0.45rem 0 0.25rem;">2. ${r.preguntaNIC}</div>
            ${r.opcionesNIC.map((opt, idx) => `
                <label style="display:block; font-size:0.72rem; margin-bottom:0.25rem; cursor:pointer; background:#f8fafc; padding:0.3rem; border-radius:4px; border:1px solid #e2e8f0;">
                    <input type="radio" name="retoNicRadio" value="${idx}"> ${opt}
                </label>
            `).join('')}
        `;
        if (resBox) resBox.innerHTML = '';
        if (btn) btn.style.display = 'block';
    };

    window.checkReto = function() {
        const r = window.RETOS_AVANZADOS[advIdx];
        const marcados = Array.from(document.querySelectorAll('.reto-chk:checked')).map(c => parseInt(c.value));
        const nicSel = document.querySelector('input[name="retoNicRadio"]:checked');
        const out = document.getElementById('retoRes');

        if (!nicSel) {
            out.innerHTML = `<div style="background:#fef3c7; color:#92400e; padding:0.4rem; border-radius:6px;">⚠️ Selecciona también una intervención enfermera en el punto 2.</div>`;
            return;
        }

        const escalaOk = marcados.length === r.correctos.length && marcados.every(v => r.correctos.includes(v));
        const nicOk = parseInt(nicSel.value) === r.okNIC;

        if (escalaOk && nicOk) {
            advStreak++;
            document.getElementById('retoStreak').innerText = `Racha: ${advStreak}`;
            out.innerHTML = `<div style="background:#d1fae5; color:#064e3b; padding:0.45rem; border-radius:6px; border-left:3px solid #10b981;">
                <strong>✅ ¡Doble acierto clínico!</strong><br>${r.clave}
                <button type="button" onclick="nextReto()" class="btn-action" style="width:100%; padding:0.3rem; margin-top:0.4rem; font-size:0.75rem;">Siguiente Paciente ➡️</button>
            </div>`;
            document.getElementById('btnCheckReto').style.display = 'none';
        } else {
            advStreak = 0;
            document.getElementById('retoStreak').innerText = `Racha: 0`;
            let motivo = !escalaOk && !nicOk ? "Fallaste la puntuación de la escala y la intervención." : (!escalaOk ? "La intervención es buena, pero revisa los ítems marcados en la escala (hay un distractor)." : "Puntuaste bien la escala, pero la intervención elegida no es la prioritaria.");
            out.innerHTML = `<div style="background:#fee2e2; color:#7f1d1d; padding:0.45rem; border-radius:6px; border-left:3px solid #ef4444;">
                <strong>❌ ${motivo}</strong><br><small>${r.clave}</small>
            </div>`;
        }
    };

    window.nextReto = function() {
        advIdx = (advIdx + 1) % window.RETOS_AVANZADOS.length;
        window.loadReto();
    };

    window.loadReto();
});
