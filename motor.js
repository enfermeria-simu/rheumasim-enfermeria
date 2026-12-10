let currentTopic = 0;
let currentTab = 'temario';
let quizState = { idx: 0, score: 0, trapsFailed: 0, log: new Array() };

function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;
    if (!window.ASIGNATURA || window.ASIGNATURA.length === 0) {
        app.innerHTML = '<div class="main-workspace"><div class="card-panel"><h2>No se han cargado temas en window.ASIGNATURA</h2></div></div>';
        return;
    }
    const topic = window.ASIGNATURA.at(currentTopic);
    const totalCasos = (window.BANCO_CASOS_ENFERMERIA || new Array()).length;

    const temasCol = window.ASIGNATURA.map(function(t, i) {
        const act = (i === currentTopic && currentTab !== 'docente') ? 'active' : '';
        return '<button type="button" class="topic-pill-btn ' + act + '" onclick="selectTopic(' + i + ')">' + (t.tituloCorto || 'Tema ' + (i + 1)) + '</button>';
    }).join('');

    app.innerHTML = [
        '<header class="navbar">',
        '<div class="brand-area"><div class="brand-logo">🩺</div><div><div style="display:flex;align-items:center;gap:0.5rem;"><h1 style="font-size:1.15rem;font-weight:800;margin:0;color:#0f172a;">RheumaSim </h1><span class="brand-badge">Enfermería Reumatológica</span></div><small style="color:#64748b;font-size:0.76rem;">Simulación Clínica, Hospital de Día y Consulta </small></div></div>',
        '<div class="topbar-right">',
        '<div class="student-bar"><span style="font-size:0.72rem;color:#64748b;font-weight:800;">👤 ALUMNO:</span><input type="text" id="stName" placeholder="Nombre y Apellidos" style="width:185px;" value="' + (localStorage.getItem('stName') || '') + '" onchange="localStorage.setItem(\'stName\', this.value)"><input type="text" id="stGroup" placeholder="Grupo" style="width:85px;" value="' + (localStorage.getItem('stGroup') || '') + '" onchange="localStorage.setItem(\'stGroup\', this.value)"></div>',
        '<button type="button" class="btn-docente-top" onclick="lanzarPantallaDocente()">👩‍🏫 Panel Docente </button>',
        '</div></header>',

        '<div id="mainShell" class="app-shell">',
        '<aside id="leftNav" class="left-sidebar no-print">',
        '<div><div class="nav-section-title">Módulos de Estudio</div><div class="nav-stack">' + temasCol + '</div></div>',
        '<div><div class="nav-section-title">Entrenamiento Enfermero</div><div class="nav-stack">',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'temario' ? 'active' : '') + '" onclick="selectTab(\'temario\')"><span>📘 Temario y Cuidados</span></button>',
        topic.material ? '<button type="button" class="side-nav-btn ' + (currentTab === 'material' ? 'active' : '') + '" onclick="selectTab(\'material\')"><span>🧰 Material y Técnicas</span></button>' : '',
        topic.preguntas ? '<button type="button" class="side-nav-btn ' + (currentTab === 'preguntas' ? 'active' : '') + '" onclick="selectTab(\'preguntas\')"><span>📝 Test Avanzado</span><span style="font-size:0.72rem;background:#ecfdf5;color:#065f46;padding:1px 7px;border-radius:99px;font-weight:800;">' + topic.preguntas.length + '</span></button>' : '',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'casos' ? 'active' : '') + '" onclick="selectTab(\'casos\')"><span>🏥 Casos Clínicos </span><span style="font-size:0.72rem;background:#10b981;color:white;padding:1px 7px;border-radius:99px;font-weight:800;">' + totalCasos + '</span></button>',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'escalas' ? 'active' : '') + '" onclick="selectTab(\'escalas\')"><span>🎯 Escalas y Retos NIC</span></button>',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'fame' ? 'active' : '') + '" onclick="selectTab(\'fame\')"><span>🛡️ Seguridad FAME</span></button>',
        '</div></div>',
        '</aside>',

        '<main class="main-workspace"><div class="card-panel" id="mainPanel"></div></main>',
        '</div>'
    ].join('');

    renderPanel();
}

function selectTopic(idx) { currentTopic = idx; currentTab = 'temario'; renderApp(); }
function selectTab(tab) { currentTab = tab; if (tab === 'preguntas') quizState = { idx: 0, score: 0, trapsFailed: 0, log: new Array() }; renderApp(); }

function renderPanel() {
    const panel = document.getElementById('mainPanel');
    const topic = window.ASIGNATURA.at(currentTopic);
    if (!panel) return;
    if (currentTab === 'temario') panel.innerHTML = topic.temario || '<p>Contenido en desarrollo.</p>';
    else if (currentTab === 'material') panel.innerHTML = topic.material || '<p>Sin material asociado.</p>';
    else if (currentTab === 'preguntas') renderQuiz(panel, topic.preguntas);
    else if (currentTab === 'casos') renderGaleriaCasos(panel);
    else if (currentTab === 'escalas') renderEscalasView(panel);
    else if (currentTab === 'fame') renderFameView(panel);
}
function renderGaleriaCasos(panel) {
    const lista = window.BANCO_CASOS_ENFERMERIA || new Array();
    const cards = lista.map(function(c, idx) {
        const esCustom = (c.id || '').startsWith('custom_') || (c.id || '').startsWith('sim_');
        const badgeStyle = esCustom ? 'background:#fef3c7;color:#92400e;border-color:#fcd34d;' : '';
        return '<div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><span class="cat-tag" style="' + badgeStyle + '">' + (c.categoria || 'Enfermería Reumatológica') + '</span>' +
            '<h4 style="margin:0.65rem 0 0.35rem;font-size:1.02rem;color:#0f172a;">' + c.titulo + '</h4>' +
            '<p style="font-size:0.82rem;color:#64748b;margin-bottom:0.5rem;"><strong>Paciente:</strong> ' + c.pac + '</p>' +
            '<p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">' + c.cui + '</p></div>' +
            '<button type="button" class="btn-action" style="width:100%;margin:0;" onclick="iniciarSimulacionSplit(' + idx + ')">▶️ Entrar a Simulación</button></div>';
    }).join('');

    const simsExternas = [
        '<h3 style="margin-top:0;">🖥️ Simulaciones Clínicas Completas (Estaciones 1 a 4)</h3>',
        '<div class="material-grid" style="margin-bottom:2rem;">',
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">SIMULACIÓN 1 • AR</span><h4 style="margin:0.5rem 0 0.25rem;">1. Artritis Reumatoide en Hospital de Día</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Metotrexato SC, infusión de Infliximab IV y manejo de reacción infusional.</p><a href="simulacion1.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 1</a></div>',
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">SIMULACIÓN 2 • TÉCNICAS</span><h4 style="margin:0.5rem 0 0.25rem;">2. Artrocentesis en Rodilla y Gota</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Técnica estéril, selección de tubos sinovial y control glucémico en DM2.</p><a href="simulacion2.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 2</a></div>',
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">SIMULACIÓN 3 • LES</span><h4 style="margin:0.5rem 0 0.25rem;">3. Consulta de Enfermedades Autoinmunes</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Fenómeno de Raynaud, crioglobulinas a 37 ºC y capilaroscopia periungueal.</p><a href="simulacion3.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 3</a></div>',
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">SIMULACIÓN 4 • CRÓNICOS</span><h4 style="margin:0.5rem 0 0.25rem;">4. Gota Crónica y Osteoporosis</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Polimedicación, ERC estadio 3a, riesgo de caídas y ajuste de alopurinol.</p><a href="simulacion4.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 4</a></div>',
        '</div>'
    ].join('');

    panel.innerHTML = '<div class="hero-banner"><div><span class="hero-pill">SIMULADOR CLÍNICO INTERACTIVO • 100% ENFERMERÍA</span><h2 style="margin-top:0.5rem;">🏥 Casos Clínicos y Simulaciones (12 Escenarios)</h2><p style="font-size:0.88rem;opacity:0.92;margin-top:0.3rem;">Accede a tus 4 simulaciones completas en pantalla independiente y entrena con los 8 escenarios interactivos.</p></div></div>' +
        simsExternas +
        '<h3>📋 Banco de Casos Clínicos Interactivos (Monitor + Entrega Docente)</h3>' +
        '<div class="material-grid">' + cards + '</div>';
}


window.iniciarSimulacionSplit = function(idx) {
    const c = (window.BANCO_CASOS_ENFERMERIA || new Array()).at(idx);
    if (!c) return;
    const panel = document.getElementById('mainPanel');
    window.respSimTest = new Array('Sin responder', 'Sin responder', 'Sin responder', 'Sin responder', 'Sin responder');

    const vitals = (c.con || '').split('|').map(function(item) {
        const p = item.split(':');
        return '<div class="vital-box"><span>' + (p.at(0) || '').trim() + '</span><strong>' + (p.at(1) || '').trim() + '</strong></div>';
    }).join('');

    const testHTML = (c.test || new Array()).map(function(it, i) {
        const ops = it.ops.map(function(op, j) {
            const letra = new Array('A', 'B', 'C', 'D').at(j);
            const esOk = (j === it.ok) ? '1' : '0';
            const trampa = it.q.includes('TRAMPA') ? '1' : '0';
            return '<button type="button" class="option-btn" data-q="' + i + '" data-letra="' + letra + '" data-ok="' + esOk + '" data-trampa="' + trampa + '" onclick="seleccionarOpcionSim(this)">' + letra + ') ' + op + '</button>';
        }).join('');
        return '<div style="margin-bottom:1.1rem;padding-bottom:0.8rem;border-bottom:1px solid #e2e8f0;"><p style="font-weight:700;margin-bottom:0.5rem;font-size:0.93rem;">' + it.q + '</p>' + ops + '</div>';
    }).join('');

    panel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.1rem;flex-wrap:wrap;gap:0.6rem;">' +
        '<span class="cat-tag">' + (c.categoria || 'SIMULACIÓN') + '</span>' +
        '<button type="button" class="btn-action" style="margin:0;background:#475569;padding:0.55rem 1rem;" onclick="selectTab(\'casos\')">← Volver a Casos</button></div>' +

        '<div class="sim-split">' +
        '<div class="hce-sticky">' +
        '<div style="background:#0f172a;color:white;padding:1.1rem;border-radius:12px;margin-bottom:0.9rem;">' +
        '<div style="font-size:0.68rem;color:#5eead4;font-weight:800;">HISTORIA CLÍNICA ELECTRÓNICA</div>' +
        '<h3 style="color:white;background:none;border:none;padding:0;margin:0.25rem 0;font-size:1.1rem;">' + c.pac + '</h3>' +
        '<p style="color:#cbd5e1;font-size:0.8rem;margin:0;"><strong>Antecedentes:</strong> ' + c.ant + '</p>' +
        '<span style="display:inline-block;margin-top:0.5rem;background:#dc2626;padding:3px 9px;border-radius:6px;font-size:0.75rem;font-weight:800;">⚠️ ' + c.ale + '</span></div>' +
        '<div class="vitals-bar">' + vitals + '</div>' +
        '<div class="nanda-box" style="font-size:0.85rem;margin:0.8rem 0;"><strong>🩺 Situación Clínica:</strong> ' + c.pat + '<br><br><strong>Valoración Enfermería:</strong> ' + c.cli + '</div>' +
        '<div style="font-size:0.83rem;color:#334155;margin-bottom:0.7rem;"><strong>🔬 Analítica:</strong> ' + c.ana + '<br><strong>🩻 Pruebas:</strong> ' + c.img + '</div>' +
        '<div class="nursing-box" style="font-size:0.85rem;margin:0;"><strong>💊 Tratamiento Prescrito:</strong> ' + c.med + '</div>' +
        '</div>' +

        '<div>' +
        '<h3 style="margin-top:0;">Fase 1: Toma de Decisiones de Enfermería (Test)</h3>' + testHTML +
        '<h3>Fase 2: Razonamiento Clínico y Plan de Cuidados</h3>' +
        '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:1.15rem;">' +
        '<p style="font-weight:700;font-size:0.9rem;margin-bottom:0.4rem;">1. ' + c.des1 + '</p>' +
        '<textarea id="sim-r1" rows="3" placeholder="Escribe aquí tu valoración enfermera..." style="width:100%;padding:0.65rem;border:1.5px solid #94a3b8;border-radius:8px;margin-bottom:0.6rem;"></textarea>' +
        '<div id="sim-s1" class="feedback-card ok hidden" style="margin-bottom:0.9rem;font-size:0.86rem;"><strong>💡 Criterios Docentes 1:</strong> ' + c.sol1 + '</div>' +
        '<p style="font-weight:700;font-size:0.9rem;margin-bottom:0.4rem;">2. ' + c.des2 + '</p>' +
        '<textarea id="sim-r2" rows="3" placeholder="Redacta diagnósticos NANDA, intervenciones NIC y educación al alta..." style="width:100%;padding:0.65rem;border:1.5px solid #94a3b8;border-radius:8px;margin-bottom:0.6rem;"></textarea>' +
        '<div id="sim-s2" class="feedback-card ok hidden" style="font-size:0.86rem;"><strong>💡 Criterios Docentes 2:</strong> ' + c.sol2 + '<br><br><strong>Plan NANDA:</strong> ' + c.nan + '<br><strong>Cuidados Clave:</strong> ' + c.cui + '</div>' +
        '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:0.9rem;">' +
        '<button type="button" class="btn-action" onclick="verCriteriosSim()">✅ Finalizar y Ver Criterios</button>' +
        '<button type="button" class="btn-action" style="background:#0284c7;" onclick="copiarEntregaSim(\'' + (c.id || 'custom') + '\')">📋 Copiar Entrega para Profesor</button>' +
        '</div></div></div></div>';
};

window.seleccionarOpcionSim = function(btn) {
    const q = parseInt(btn.dataset.q);
    const ok = btn.dataset.ok === '1';
    const letra = btn.dataset.letra;
    const trampa = btn.dataset.trampa === '1';
    btn.parentNode.querySelectorAll('.option-btn').forEach(function(b) { b.classList.remove('correct-ans', 'wrong-ans'); });
    btn.classList.add(ok ? 'correct-ans' : 'wrong-ans');
    window.respSimTest[q] = 'P' + (q + 1) + ':' + letra + (ok ? '(OK)' : (trampa ? '(FALLO_TRAMPA)' : '(FALLO)'));
};

window.verCriteriosSim = function() {
    if (document.getElementById('sim-r1').value.trim().length < 10 || document.getElementById('sim-r2').value.trim().length < 10) {
        alert('Desarrolla ambas preguntas escritas antes de ver los criterios docentes.');
        return;
    }
    document.getElementById('sim-s1').classList.remove('hidden');
    document.getElementById('sim-s2').classList.remove('hidden');
};

window.copiarEntregaSim = function(casoId) {
    const nom = document.getElementById('stName') ? document.getElementById('stName').value : 'Alumno';
    const grp = document.getElementById('stGroup') ? document.getElementById('stGroup').value : 'General';
    const bloque = '=== ENTREGA SIMULACIÓN CLÍNICA ===\nALUMNO: ' + (nom || 'Alumno') + '\nGRUPO: ' + (grp || 'General') + '\nCASO: ' + casoId + '\nTEST: ' + window.respSimTest.join(' | ') + '\n--- DESARROLLO 1 ---\n' + document.getElementById('sim-r1').value + '\n--- DESARROLLO 2 ---\n' + document.getElementById('sim-r2').value;
    navigator.clipboard.writeText(bloque);
    alert('¡Entrega completa copiada! Ya puedes enviársela o pegársela a tu profesor.');
};
function renderEscalasView(panel) {
    panel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">' +
        '<h2 style="margin:0;border:none;padding:0;">🎯 Entrenamiento en Escalas Clínicas y NIC</h2>' +
        '<span id="retoStreak" style="background:#fef3c7;color:#92400e;padding:0.4rem 0.9rem;border-radius:99px;font-weight:800;font-size:0.85rem;">🔥 Racha: 0</span></div>' +
        '<div id="retoPatientBox" style="background:#0f172a;color:white;padding:1.2rem 1.4rem;border-radius:12px;margin-bottom:1.2rem;line-height:1.6;"></div>' +
        '<div id="retoFormBox" style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.3rem;border-radius:12px;"></div>' +
        '<button type="button" id="btnCheckReto" onclick="checkReto()" class="btn-action">✅ Validar Valoración e Intervención NIC</button>' +
        '<div id="retoRes" style="margin-top:1rem;"></div>';
    if (window.loadReto) window.loadReto();
}

function renderFameView(panel) {
    panel.innerHTML = '<h2>🛡️ Herramientas de Seguridad Farmacológica (FAME y Biológicos)</h2>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1.5rem;margin-top:1rem;">' +
        '<div class="material-item"><h3 style="margin-top:0;">💊 Calculadora Dosis Máxima: Hidroxicloroquina</h3>' +
        '<p style="font-size:0.85rem;color:#475569;margin-bottom:1rem;">Verifica el umbral de seguridad retiniana (<strong>≤ 5,0 mg/kg/día</strong> según peso real).</p>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;margin-bottom:0.8rem;">' +
        '<div><label style="font-size:0.78rem;font-weight:700;">Peso real (kg)</label><input type="number" id="hcqPeso" placeholder="Ej. 62" style="width:100%;padding:0.6rem;border:1.5px solid #cbd5e1;border-radius:8px;margin-top:0.25rem;"></div>' +
        '<div><label style="font-size:0.78rem;font-weight:700;">Dosis diaria (mg)</label><input type="number" id="hcqDosis" value="200" style="width:100%;padding:0.6rem;border:1.5px solid #cbd5e1;border-radius:8px;margin-top:0.25rem;"></div></div>' +
        '<button type="button" onclick="calcHCQ()" class="btn-action" style="width:100%;margin:0;">Calcular Riesgo Retiniano</button>' +
        '<div id="hcqRes" style="margin-top:0.9rem;font-size:0.88rem;"></div></div>' +

        '<div class="material-item"><h3 style="margin-top:0;">📋 Checklist Pre-Administración Biológicos / FAME</h3>' +
        '<p style="font-size:0.85rem;color:#475569;margin-bottom:0.8rem;">Marca si el paciente presenta alguna de estas situaciones antes de administrar:</p>' +
        '<div style="display:flex;flex-direction:column;gap:0.55rem;margin-bottom:1rem;font-size:0.88rem;">' +
        '<label style="cursor:pointer;"><input type="checkbox" class="chk-bio" value="inf"> Fiebre (≥38 ºC) o infección bacteriana activa</label>' +
        '<label style="cursor:pointer;"><input type="checkbox" class="chk-bio" value="vac"> Administración de vacuna de virus vivos (&lt;4 semanas)</label>' +
        '<label style="cursor:pointer;"><input type="checkbox" class="chk-bio" value="cir"> Cirugía mayor programada próxima</label>' +
        '<label style="cursor:pointer;"><input type="checkbox" class="chk-bio" value="aft"> Úlceras orales / citopenia o transaminasas alteradas</label></div>' +
        '<button type="button" onclick="evalCribado()" class="btn-action" style="width:100%;margin:0;">Verificar Seguridad Clínica</button>' +
        '<div id="bioRes" style="margin-top:0.9rem;font-size:0.88rem;"></div></div></div>';
}

function renderQuiz(panel, preguntas) {
    if (!preguntas || preguntas.length === 0) { panel.innerHTML = '<p>No hay preguntas disponibles.</p>'; return; }
    if (quizState.idx >= preguntas.length) {
        const nota = ((quizState.score / preguntas.length) * 10).toFixed(2);
        const stName = document.getElementById('stName') ? document.getElementById('stName').value : 'Estudiante';
        const stGroup = document.getElementById('stGroup') ? document.getElementById('stGroup').value : 'Sin grupo';
        const filas = quizState.log.map(function(item) {
            const pill = (item.trap && !item.isOk) ? '<span class="trap-pill">⚠️ Error Crítico</span><br>' : '';
            return '<div class="review-row ' + (item.isOk ? 'ok' : 'fail') + '">' + pill + '<strong>' + item.q + '</strong><p style="margin:0.4rem 0;font-size:0.9rem;">Tu respuesta: <em>' + item.chosenText + '</em></p><p style="font-size:0.88rem;color:#334155;">💡 ' + item.exp + '</p></div>';
        }).join('');
        panel.innerHTML = '<h2>📊 Informe de Autoevaluación</h2><p style="color:#64748b;"><strong>Alumno/a:</strong> ' + (stName || 'Estudiante') + ' | <strong>Grupo:</strong> ' + (stGroup || 'Sin grupo') + '</p><div class="report-summary"><div class="stat-card"><div class="num">' + nota + ' / 10</div><div>Calificación</div></div><div class="stat-card"><div class="num">' + quizState.score + ' / ' + preguntas.length + '</div><div>Aciertos</div></div><div class="stat-card"><div class="num" style="color:#e11d48;">' + quizState.trapsFailed + '</div><div>Trampas Falladas</div></div></div>' + filas + '<div class="no-print" style="display:flex;gap:0.7rem;"><button type="button" class="btn-action" onclick="window.print()">🖨️ Imprimir / PDF</button><button type="button" class="btn-action" style="background:#475569;" onclick="selectTab(\'preguntas\')">🔄 Repetir Test</button></div>';
        return;
    }
    const qObj = preguntas.at(quizState.idx);
    const progreso = Math.round((quizState.idx / preguntas.length) * 100);
    const badge = qObj.trap ? '<span class="trap-pill">🎯 Alta Discriminación</span>' : '';
    const botones = qObj.opts.map(function(opt, i) { return '<button type="button" class="option-btn" onclick="answerQuiz(' + i + ')">' + opt + '</button>'; }).join('');
    panel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;"><span style="font-weight:800;font-size:0.85rem;color:var(--primary);">Pregunta ' + (quizState.idx + 1) + ' de ' + preguntas.length + '</span>' + badge + '</div><div style="width:100%;height:6px;background:#e2e8f0;border-radius:99px;margin-bottom:1.2rem;overflow:hidden;"><div style="width:' + progreso + '%;height:100%;background:var(--primary);"></div></div><h3 style="margin-top:0;background:none;border:none;padding:0;font-size:1.15rem;color:var(--text);">' + qObj.q + '</h3><div id="optsBox" style="margin-top:1.2rem;">' + botones + '</div><div id="quizFeedback"></div>';
}

function answerQuiz(chosenIdx) {
    const preguntas = window.ASIGNATURA.at(currentTopic).preguntas;
    const qObj = preguntas.at(quizState.idx);
    const btns = document.querySelectorAll('#optsBox .option-btn');
    for (let i = 0; i < btns.length; i++) {
        btns.item(i).disabled = true;
        if (i === qObj.ok) btns.item(i).classList.add('correct-ans');
        else if (i === chosenIdx) btns.item(i).classList.add('wrong-ans');
    }
    const isOk = (chosenIdx === qObj.ok);
    if (isOk) quizState.score++; else if (qObj.trap) quizState.trapsFailed++;
    quizState.log.push({ q: qObj.q, chosenText: qObj.opts.at(chosenIdx), isOk: isOk, trap: qObj.trap, exp: qObj.exp });
    const alerta = (!isOk && qObj.trap) ? '<span class="trap-pill">⚠️ Alerta Clínica</span><p style="margin:0.4rem 0;"><strong>' + (qObj.trapMsg || '') + '</strong></p>' : '';
    const sig = (quizState.idx + 1 < preguntas.length) ? 'Siguiente Pregunta ➡️' : '📊 Ver Informe Final';
    document.getElementById('quizFeedback').innerHTML = '<div class="feedback-card ' + (isOk ? 'ok' : 'fail') + '">' + alerta + '<p><strong>' + (isOk ? '✅ ¡Correcto!' : '❌ Incorrecto:') + '</strong> ' + qObj.exp + '</p></div><button type="button" class="btn-action" onclick="quizState.idx++; renderPanel();">' + sig + '</button>';
}

function calcHCQ() {
    const peso = parseFloat(document.getElementById('hcqPeso').value);
    const dosis = parseFloat(document.getElementById('hcqDosis').value);
    const out = document.getElementById('hcqRes');
    if (!peso || !dosis || peso <= 0) { out.innerHTML = '<span style="color:#b91c1c;font-weight:700;">Introduce el peso real (kg).</span>'; return; }
    const ratio = (dosis / peso).toFixed(2);
    out.innerHTML = ratio > 5.0
        ? '<div class="feedback-card fail"><strong>⚠️ ' + ratio + ' mg/kg/d (Sobredosis)</strong><br>Máx. segura: <strong>' + Math.floor(peso * 5) + ' mg/d</strong>. Riesgo toxicidad retiniana.</div>'
        : '<div class="feedback-card ok"><strong>✅ ' + ratio + ' mg/kg/d (Dosis Segura)</strong><br>OCT + campimetría anual a partir del 5.º año.</div>';
}

function evalCribado() {
    const checks = Array.from(document.querySelectorAll('.chk-bio:checked')).map(function(c) { return c.value; });
    const out = document.getElementById('bioRes');
    if (checks.length === 0) { out.innerHTML = '<div class="feedback-card ok"><strong>✅ Apto para administración</strong><br>Sin contraindicaciones detectadas.</div>'; return; }
    let alertas = new Array();
    if (checks.includes('inf')) alertas.push("Diferir biológico/FAME hasta resolver infección activa.");
    if (checks.includes('vac')) alertas.push("Contraindicado tras vacuna de virus vivos (<4 sem).");
    if (checks.includes('cir')) alertas.push("Consultar suspensión perioperatoria.");
    if (checks.includes('aft')) alertas.push("Posible toxicidad por MTX: revisar analítica y ácido fólico.");
    out.innerHTML = '<div class="feedback-card fail"><strong>🛑 NO ADMINISTRAR / AVISAR</strong><br>• ' + alertas.join('<br>• ') + '</div>';
}
function lanzarPantallaDocente() {
    currentTab = 'docente';
    const shell = document.getElementById('mainShell');
    if (!shell) return;
    shell.style.display = 'block';
    shell.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.style.cssText = 'padding:1.5rem 2rem;max-width:1360px;margin:0 auto;';

    const box = document.createElement('div');
    box.className = 'card-panel';
    box.style.padding = '1.8rem';

    const top = document.createElement('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;margin-bottom:1.2rem;padding-bottom:1rem;border-bottom:2px solid #ecfdf5;';
    const tit = document.createElement('h2');
    tit.textContent = '👩‍🏫 Estudio Docente • Enfermería Reumatológica';
    tit.style.cssText = 'margin:0;border:none;padding:0;';

    const nav = document.createElement('div');
    nav.style.cssText = 'display:flex;gap:0.5rem;flex-wrap:wrap;';
    const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'btn-action'; b1.style.margin = '0'; b1.textContent = '🏥 1. Diseñador de Casos';
    const b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'btn-action'; b2.style.cssText = 'margin:0;background:#0284c7;'; b2.textContent = '⚡ 2. Autocorrector y Actas';
    const b3 = document.createElement('button'); b3.type = 'button'; b3.className = 'btn-action'; b3.style.cssText = 'margin:0;background:#be123c;'; b3.textContent = '⬅️ Volver al Aula';
    b3.onclick = function() { selectTab('temario'); };
    nav.append(b1, b2, b3);
    top.append(tit, nav);

    const p1 = document.createElement('div');
    const p2 = document.createElement('div');
    p2.className = 'hidden';
    b1.onclick = function() { p1.classList.remove('hidden'); p2.classList.add('hidden'); };
    b2.onclick = function() { p2.classList.remove('hidden'); p1.classList.add('hidden'); };

    let casoActual = (window.BANCO_CASOS_ENFERMERIA && window.BANCO_CASOS_ENFERMERIA.length > 0)
        ? JSON.parse(JSON.stringify(window.BANCO_CASOS_ENFERMERIA.at(0)))
        : { id: 'sim_' + Date.now(), categoria: 'Enfermería Reumatológica', titulo: 'Caso Clínico', pac: '', ale: 'NAMC', ant: '', pat: '', con: '', cli: '', ana: '', img: '', med: '', nan: '', cui: '', des1: '', sol1: '', des2: '', sol2: '', test: new Array() };

    const accBar = document.createElement('div');
    accBar.style.cssText = 'background:#ecfdf5;padding:0.85rem;border-radius:10px;margin-bottom:1rem;display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;';
    const sel = document.createElement('select');
    sel.style.cssText = 'padding:0.5rem;border-radius:8px;border:1.5px solid #10b981;font-weight:700;';
    (window.BANCO_CASOS_ENFERMERIA || new Array()).forEach(function(c, i) {
        const o = document.createElement('option'); o.value = i; o.textContent = c.titulo; sel.appendChild(o);
    });
    const optNew = document.createElement('option'); optNew.value = 'new'; optNew.textContent = '✨ Nuevo Caso en Blanco';
    sel.appendChild(optNew);

    const bPub = document.createElement('button'); bPub.type = 'button'; bPub.className = 'btn-action'; bPub.style.margin = '0'; bPub.textContent = '📌 Publicar en Aula';
    bPub.onclick = function() {
        window.BANCO_CASOS_ENFERMERIA = window.BANCO_CASOS_ENFERMERIA || new Array();
        const cp = JSON.parse(JSON.stringify(casoActual));
        cp.id = 'custom_' + Date.now();
        window.BANCO_CASOS_ENFERMERIA.unshift(cp);
        alert('✅ Caso publicado en "Casos Clínicos" del aula.');
    };
    accBar.append(sel, bPub);

    const formGrid = document.createElement('div');
    formGrid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;background:#f8fafc;padding:1rem;border-radius:12px;border:1px solid #e2e8f0;';
    const campos = new Array(
        new Array('titulo', 'Título'), new Array('pac', 'Paciente'), new Array('ale', 'Alergias'),
        new Array('pat', 'Diagnóstico'), new Array('con', 'Constantes'), new Array('cli', 'Valoración Clínica'),
        new Array('ana', 'Analítica'), new Array('med', 'Tratamiento'), new Array('nan', 'Diagnósticos NANDA'),
        new Array('cui', 'Cuidados NIC'), new Array('des1', 'Pregunta Desarrollo 1'), new Array('sol1', 'Solución 1'),
        new Array('des2', 'Pregunta Desarrollo 2'), new Array('sol2', 'Solución 2')
    );
    campos.forEach(function(par) {
        const d = document.createElement('div');
        const l = document.createElement('label'); l.textContent = par.at(1); l.style.cssText = 'font-size:0.75rem;font-weight:700;color:#475569;display:block;';
        const inp = document.createElement('input'); inp.id = 'ed-' + par.at(0);
        inp.style.cssText = 'width:100%;padding:0.45rem;border:1px solid #cbd5e1;border-radius:6px;margin-top:0.2rem;';
        inp.oninput = function() { casoActual[par.at(0)] = this.value; };
        d.append(l, inp); formGrid.appendChild(d);
    });

    function cargar(obj) {
        casoActual = obj;
        campos.forEach(function(par) {
            const el = document.getElementById('ed-' + par.at(0));
            if (el) el.value = obj[par.at(0)] || '';
        });
    }

    sel.onchange = function() {
        if (this.value === 'new') {
            cargar({ id: 'new_' + Date.now(), categoria: 'Enfermería Reumatológica', titulo: 'Nuevo Caso', pac: '', ale: 'NAMC', ant: '', pat: '', con: '', cli: '', ana: '', img: '', med: '', nan: '', cui: '', des1: '', sol1: '', des2: '', sol2: '', test: casoActual.test || new Array() });
        } else {
            cargar(JSON.parse(JSON.stringify(window.BANCO_CASOS_ENFERMERIA.at(parseInt(this.value)))));
        }
    };

    p1.append(accBar, formGrid);

    const txtEnt = document.createElement('textarea'); txtEnt.rows = 4;
    txtEnt.placeholder = 'Pega aquí la entrega copiada por el alumno...';
    txtEnt.style.cssText = 'width:100%;padding:0.7rem;border:1.5px solid #10b981;border-radius:8px;margin-bottom:0.7rem;';
    const bAuto = document.createElement('button'); bAuto.type = 'button'; bAuto.className = 'btn-action'; bAuto.style.margin = '0 0 1rem 0'; bAuto.textContent = '⚡ Autocorregir Entrega';
    const resBox = document.createElement('div'); resBox.style.cssText = 'background:#ecfdf5;padding:0.9rem;border-radius:8px;font-weight:700;color:#065f46;';
    resBox.textContent = 'Esperando entrega...';

    bAuto.onclick = function() {
        const raw = txtEnt.value; if (!raw.trim()) return;
        const mAl = raw.match(/ALUMNO:\s*(.*)/i), mTest = raw.match(/TEST:\s*(.*)/i);
        const tStr = mTest ? mTest.at(1) : '';
        const okCount = (tStr.match(/\(OK\)/g) || new Array()).length;
        const trampa = tStr.includes('FALLO_TRAMPA');
        let nota = ((okCount / 5) * 5) + (raw.length > 180 ? 4.5 : 2.5);
        if (trampa && nota > 3) nota = 3.0;
        const al = mAl ? mAl.at(1).trim() : 'Alumno';
        resBox.textContent = '✅ Corregido: ' + al + ' -> Nota: ' + nota.toFixed(2) + '/10' + (trampa ? ' (ALERTA: Fallo en seguridad del paciente)' : '');
    };
    p2.append(txtEnt, bAuto, resBox);

    box.append(top, p1, p2);
    wrap.appendChild(box);
    shell.appendChild(wrap);
    cargar(casoActual);
}

function lanzarPantallaDocente() {
    currentTab = 'docente';
    const shell = document.getElementById('mainShell');
    if (shell) {
        shell.style.display = 'block';
        shell.innerHTML = '';
        const cont = document.createElement('div');
        cont.id = 'docenteContainer';
        cont.style.cssText = 'padding:1.5rem 2rem;max-width:1400px;margin:0 auto;';
        shell.appendChild(cont);
        if (window.abrirModoDocente) window.abrirModoDocente(cont);
    }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderApp);
else renderApp();
window.renderGaleriaCasos = function(panel) {
    const lista = window.BANCO_CASOS_ENFERMERIA || new Array();
    const cards = lista.map(function(c, idx) {
        return '<div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><span class="cat-tag">' + (c.categoria || 'Enfermería Reumatológica') + '</span>' +
            '<h4 style="margin:0.65rem 0 0.35rem;font-size:1.02rem;color:#0f172a;">' + c.titulo + '</h4>' +
            '<p style="font-size:0.82rem;color:#64748b;margin-bottom:0.5rem;"><strong>Paciente:</strong> ' + c.pac + '</p>' +
            '<p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">' + c.cui + '</p></div>' +
            '<button type="button" class="btn-action" style="width:100%;margin:0;" onclick="iniciarSimulacionSplit(' + idx + ')">▶️ Entrar a Simulación</button></div>';
    }).join('');

    const simsExternas = '<h3 style="margin-top:0;">🖥️ Simulaciones Clínicas Completas (Estaciones 1 a 4)</h3>' +
        '<div class="material-grid" style="margin-bottom:2rem;">' +
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;">SIMULACIÓN 1</span><h4 style="margin:0.5rem 0 0.25rem;">1. Artritis Reumatoide en Hospital de Día</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Metotrexato SC, infusión de Infliximab IV y reacción infusional.</p><a href="simulacion1.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 1</a></div>' +
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;">SIMULACIÓN 2</span><h4 style="margin:0.5rem 0 0.25rem;">2. Artrocentesis en Rodilla y Gota</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Técnica estéril, selección de tubos sinovial y DM2.</p><a href="simulacion2.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 2</a></div>' +
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;">SIMULACIÓN 3</span><h4 style="margin:0.5rem 0 0.25rem;">3. Consulta de Autoinmunes y Raynaud</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Crioglobulinas a 37 ºC y capilaroscopia periungueal.</p><a href="simulacion3.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 3</a></div>' +
        '<div class="material-item" style="border-left:4px solid #0284c7;background:#f0f9ff;"><span class="cat-tag" style="background:#e0f2fe;color:#0369a1;">SIMULACIÓN 4</span><h4 style="margin:0.5rem 0 0.25rem;">4. Gota Crónica y Osteoporosis</h4><p style="font-size:0.83rem;color:#334155;margin-bottom:0.8rem;">Polimedicación, ERC 3a, riesgo de caídas y alopurinol.</p><a href="simulacion4.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;">🚀 Abrir Simulación 4</a></div>' +
        '</div>';

    panel.innerHTML = simsExternas + '<h3>📋 Banco de Casos Clínicos Interactivos</h3><div class="material-grid">' + cards + '</div>';
};
window.renderGaleriaCasos = function(panel) {
    const lista = window.BANCO_CASOS_ENFERMERIA || new Array();
    const cards = lista.map(function(c, idx) {
        const esCustom = (c.id || '').startsWith('custom_') || (c.id || '').startsWith('sim_');
        const badgeStyle = esCustom ? 'background:#fef3c7;color:#92400e;border-color:#fcd34d;' : '';
        return '<div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><span class="cat-tag" style="' + badgeStyle + '">' + (c.categoria || 'Enfermería Reumatológica') + '</span>' +
            '<h4 style="margin:0.65rem 0 0.35rem;font-size:1.02rem;color:#0f172a;">' + c.titulo + '</h4>' +
            '<p style="font-size:0.82rem;color:#64748b;margin-bottom:0.5rem;"><strong>Paciente:</strong> ' + c.pac + '</p>' +
            '<p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">' + c.cui + '</p></div>' +
            '<button type="button" class="btn-action" style="width:100%;margin:0;" onclick="iniciarSimulacionSplit(' + idx + ')">▶️ Entrar a Simulación</button></div>';
    }).join('');

    panel.innerHTML = '<div class="hero-banner"><div><span class="hero-pill">SIMULADOR CLÍNICO INTERACTIVO • 100% ENFERMERÍA</span><h2 style="margin-top:0.5rem;">🏥 Casos Clínicos de Enfermería Reumatológica</h2><p style="font-size:0.88rem;opacity:0.92;margin-top:0.3rem;">Entrena valoración NANDA, educación terapéutica y seguridad del paciente en pantalla dividida.</p></div></div>' +
        '<div class="material-grid">' + cards + '</div>';
};
window.renderGaleriaSimulaciones = function(panel) {
    var sims = new Array(
        new Array('simulacion5.html', 'Terapias Dirigidas • JAKi', '1. Inhibidores JAK y Herpes Zóster', 'Administración liberación prolongada, vacuna recombinante y signos TVP/TEP.'),
        new Array('simulacion6.html', 'Consulta • Salud Reproductiva', '2. Artritis Psoriásica y Planificación Familiar', 'Teratogenicidad de Leflunomida, lavado con Colestiramina y cuidados piel.'),
        new Array('simulacion7.html', 'Hospital de Día • Vasculitis', '3. Vasculitis ANCA y Ciclofosfamida IV', 'Bioseguridad citostáticos, uroprotección con Mesna y nadir neutrófilos.'),
        new Array('simulacion8.html', 'Dolor Crónico • Autocuidado', '4. Fibromialgia y Sensibilización Central', 'Neurobiología del dolor, retirada gradual benzodiacepinas, ejercicio y pacing.')
    );

    var cards = sims.map(function(s) {
        return '<div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><span class="cat-tag">' + s.at(1) + '</span>' +
            '<h4 style="margin:0.65rem 0 0.35rem;font-size:1.02rem;color:#0f172a;">' + s.at(2) + '</h4>' +
            '<p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">' + s.at(3) + '</p></div>' +
            '<a href="' + s.at(0) + '" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;">▶️ Iniciar Estación</a></div>';
    }).join('');

    panel.innerHTML = '<div class="hero-banner"><div><span class="hero-pill">ESTACIONES INTERACTIVAS PASO A PASO • 100% ENFERMERÍA</span><h2 style="margin-top:0.5rem;">🖥️ Simulaciones Clínicas de Enfermería (4 Estaciones)</h2><p style="font-size:0.88rem;opacity:0.92;margin-top:0.3rem;">Resuelve cada estación clínica tomando decisiones encadenadas con retroalimentación inmediata.</p></div></div><div class="material-grid">' + cards + '</div>';
};

window.renderPanel = function() {
    var panel = document.getElementById('mainPanel');
    var topic = window.ASIGNATURA.at(currentTopic);
    if (!panel) return;
    if (currentTab === 'temario') panel.innerHTML = topic.temario || '<p>Contenido en desarrollo.</p>';
    else if (currentTab === 'material') panel.innerHTML = topic.material || '<p>Sin material asociado.</p>';
    else if (currentTab === 'escalas') renderEscalasView(panel);
    else if (currentTab === 'fame') renderFameView(panel);
    else if (currentTab === 'preguntas') renderQuiz(panel, topic.preguntas);
    else if (currentTab === 'casos') renderGaleriaCasos(panel);
    else if (currentTab === 'simulaciones') renderGaleriaSimulaciones(panel);
};

window.renderApp = function() {
    var app = document.getElementById('app');
    if (!app || !window.ASIGNATURA || window.ASIGNATURA.length === 0) return;
    var topic = window.ASIGNATURA.at(currentTopic);
    var totalCasos = (window.BANCO_CASOS_ENFERMERIA || new Array()).length;

    var temasCol = window.ASIGNATURA.map(function(t, i) {
        var act = (i === currentTopic && currentTab !== 'docente') ? 'active' : '';
        return '<button type="button" class="topic-pill-btn ' + act + '" onclick="selectTopic(' + i + ')">' + (t.tituloCorto || 'Tema ' + (i + 1)) + '</button>';
    }).join('');

    app.innerHTML = '<header class="navbar">' +
        '<div class="brand-area"><div class="brand-logo">🩺</div><div><div style="display:flex;align-items:center;gap:0.5rem;"><h1 style="font-size:1.15rem;font-weight:800;margin:0;color:#0f172a;">RheumaSim </h1><span class="brand-badge">Enfermería Reumatológica</span></div><small style="color:#64748b;font-size:0.76rem;">Simulación Clínica, Hospital de Día y Consulta </small></div></div>' +
        '<div class="topbar-right">' +
        '<div class="student-bar"><span style="font-size:0.72rem;color:#64748b;font-weight:800;">👤 ALUMNO:</span><input type="text" id="stName" placeholder="Nombre y Apellidos" style="width:185px;" value="' + (localStorage.getItem('stName') || '') + '" onchange="localStorage.setItem(\'stName\', this.value)"><input type="text" id="stGroup" placeholder="Grupo" style="width:85px;" value="' + (localStorage.getItem('stGroup') || '') + '" onchange="localStorage.setItem(\'stGroup\', this.value)"></div>' +
        '<button type="button" class="btn-docente-top" onclick="lanzarPantallaDocente()">👩‍🏫 Panel Docente</button>' +
        '</div></header>' +
        '<div id="mainShell" class="app-shell">' +
        '<aside id="leftNav" class="left-sidebar no-print">' +
        '<div><div class="nav-section-title">Módulos de Estudio</div><div class="nav-stack">' + temasCol + '</div></div>' +
        '<div><div class="nav-section-title">Entrenamiento Enfermero</div><div class="nav-stack">' +
        '<button type="button" class="side-nav-btn ' + (currentTab === 'temario' ? 'active' : '') + '" onclick="selectTab(\'temario\')"><span>📘 Temario y Cuidados</span></button>' +
        (topic.material ? '<button type="button" class="side-nav-btn ' + (currentTab === 'material' ? 'active' : '') + '" onclick="selectTab(\'material\')"><span>🧰 Material y Técnicas</span></button>' : '') +
        '<button type="button" class="side-nav-btn ' + (currentTab === 'escalas' ? 'active' : '') + '" onclick="selectTab(\'escalas\')"><span>🎯 Escalas y Retos NIC</span></button>' +
        '<button type="button" class="side-nav-btn ' + (currentTab === 'fame' ? 'active' : '') + '" onclick="selectTab(\'fame\')"><span>🛡️ Seguridad FAME</span></button>' +
        (topic.preguntas ? '<button type="button" class="side-nav-btn ' + (currentTab === 'preguntas' ? 'active' : '') + '" onclick="selectTab(\'preguntas\')"><span>📝 Test Avanzado</span><span style="font-size:0.72rem;background:#ecfdf5;color:#065f46;padding:1px 7px;border-radius:99px;font-weight:800;">' + topic.preguntas.length + '</span></button>' : '') +
        '<button type="button" class="side-nav-btn ' + (currentTab === 'casos' ? 'active' : '') + '" onclick="selectTab(\'casos\')"><span>🏥 Casos Clínicos</span><span style="font-size:0.72rem;background:#10b981;color:white;padding:1px 7px;border-radius:99px;font-weight:800;">' + totalCasos + '</span></button>' +
        '<button type="button" class="side-nav-btn ' + (currentTab === 'simulaciones' ? 'active' : '') + '" onclick="selectTab(\'simulaciones\')"><span>🖥️ Simulaciones Clínicas</span><span style="font-size:0.72rem;background:#10b981;color:white;padding:1px 7px;border-radius:99px;font-weight:800;">4</span></button>' +
        '</div></div>' +
        '</aside>' +
        '<main class="main-workspace"><div class="card-panel" id="mainPanel"></div></main>' +
        '</div>';

    renderPanel();
};

renderApp();

window.seccionTemarioIdx = 0;
window.carpetaTemarioAbierta = true;
window.temaDesplegadoIdx = 0;

window.extraerSubapartadosHTML = function(htmlStr) {
    var temp = document.createElement('div');
    temp.innerHTML = htmlStr || '';
    var titulos = new Array();
    Array.from(temp.querySelectorAll('h3')).forEach(function(h) {
        titulos.push(h.textContent.trim());
    });
    return titulos;
};

window.construirArbolTemario = function() {
    var viejo = document.getElementById('arbolTemarioBox');
    if (viejo) viejo.remove();

    var modulosBox = document.querySelector('.left-sidebar > div:first-child');
    if (modulosBox && window.ASIGNATURA && window.ASIGNATURA.length > 0) {
        modulosBox.style.display = 'none';
    }

    var btnTemario = document.querySelector('.side-nav-btn[onclick*="temario"]');
    if (!btnTemario) return;

    var flechaMain = window.carpetaTemarioAbierta ? '▾ ' : '▸ ';
    btnTemario.innerHTML = '<span>' + flechaMain + '📘 Temario y Cuidados</span>';

    if (!window.carpetaTemarioAbierta) return;

    var arbol = document.createElement('div');
    arbol.id = 'arbolTemarioBox';
    arbol.style.cssText = 'display:flex;flex-direction:column;gap:0.3rem;padding:0.35rem 0 0.45rem 0.65rem;border-left:2px solid #10b981;margin:0.15rem 0 0.4rem 0.6rem;';

    (window.ASIGNATURA || new Array()).forEach(function(tema, tIdx) {
        var esTemaAbierto = (window.temaDesplegadoIdx === tIdx);
        var esTemaActivo = (currentTab === 'temario' && currentTopic === tIdx);

        var btnTema = document.createElement('button');
        btnTema.type = 'button';
        var icoFolder = esTemaAbierto ? '📂 ' : '📁 ';
        var nomTema = tema.tituloCorto || ('Tema ' + (tIdx + 1));
        btnTema.textContent = icoFolder + nomTema;
        btnTema.title = nomTema;
        btnTema.style.cssText = 'text-align:left;background:' + (esTemaActivo ? '#ecfdf5' : 'transparent') + ';color:' + (esTemaActivo ? '#065f46' : '#1e293b') + ';border:none;padding:0.45rem 0.55rem;border-radius:7px;font-size:0.8rem;font-weight:700;cursor:pointer;line-height:1.3;';

        btnTema.onclick = function() {
            if (window.temaDesplegadoIdx === tIdx && currentTab === 'temario') {
                window.temaDesplegadoIdx = -1;
                window.construirArbolTemario();
            } else {
                window.temaDesplegadoIdx = tIdx;
                window.seccionTemarioIdx = 0;
                currentTopic = tIdx;
                selectTab('temario');
            }
        };
        arbol.appendChild(btnTema);

        if (esTemaAbierto) {
            var subs = window.extraerSubapartadosHTML(tema.temario);
            if (subs.length > 0) {
                var subBox = document.createElement('div');
                subBox.style.cssText = 'display:flex;flex-direction:column;gap:0.2rem;padding:0.2rem 0 0.3rem 0.7rem;border-left:1.5px dashed #6ee7b7;margin-left:0.55rem;';

                subs.forEach(function(titSub, sIdx) {
                    var btnSub = document.createElement('button');
                    btnSub.type = 'button';
                    btnSub.id = 'subBtn-' + tIdx + '-' + sIdx;
                    var limpio = titSub.replace(/^[0-9.\-\s]+/, '');
                    btnSub.textContent = (sIdx + 1) + '. ' + (limpio.length > 30 ? limpio.slice(0, 30) + '…' : limpio);
                    btnSub.title = titSub;
                    var activoSub = (esTemaActivo && window.seccionTemarioIdx === sIdx);
                    btnSub.style.cssText = 'text-align:left;background:' + (activoSub ? '#d1fae5' : 'transparent') + ';color:' + (activoSub ? '#064e3b' : '#475569') + ';border:none;padding:0.35rem 0.5rem;border-radius:6px;font-size:0.76rem;font-weight:' + (activoSub ? '800' : '600') + ';cursor:pointer;line-height:1.25;';

                    btnSub.onclick = function() {
                        window.seccionTemarioIdx = sIdx;
                        if (currentTopic !== tIdx || currentTab !== 'temario') {
                            currentTopic = tIdx;
                            selectTab('temario');
                        } else {
                            window.filtrarPantallaTemario(sIdx);
                        }
                    };
                    subBox.appendChild(btnSub);
                });
                arbol.appendChild(subBox);
            }
        }
    });

    btnTemario.insertAdjacentElement('afterend', arbol);
};

window.filtrarPantallaTemario = function(idx) {
    var panel = document.getElementById('mainPanel');
    if (!panel) return;

    var bloques = new Array();
    var actual = null;

    Array.from(panel.children).forEach(function(el) {
        var tag = el.tagName ? el.tagName.toUpperCase() : '';
        if (tag === 'H2') return;
        if (tag === 'H3') {
            if (actual) bloques.push(actual);
            actual = new Array(el);
        } else if (actual) {
            actual.push(el);
        }
    });
    if (actual) bloques.push(actual);

    if (bloques.length === 0) return;
    if (idx >= bloques.length) idx = 0;
    window.seccionTemarioIdx = idx;

    bloques.forEach(function(grupo, i) {
        var ver = (i === idx);
        grupo.forEach(function(el) {
            el.style.display = ver ? '' : 'none';
        });
    });

    window.construirArbolTemario();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

(function() {
    var prevSelectTab = window.selectTab;
    window.selectTab = function(tab) {
        if (tab === 'temario' && currentTab === 'temario') {
            window.carpetaTemarioAbierta = !window.carpetaTemarioAbierta;
            window.construirArbolTemario();
            return;
        }
        if (tab === 'temario') {
            window.carpetaTemarioAbierta = true;
            window.temaDesplegadoIdx = currentTopic;
        }
        prevSelectTab(tab);
    };

    var prevRenderPanel = window.renderPanel;
    window.renderPanel = function() {
        var panel = document.getElementById('mainPanel');
        var topic = window.ASIGNATURA.at(currentTopic);
        if (currentTab === 'temario' && panel && topic) {
            panel.innerHTML = topic.temario || '<p>Contenido en desarrollo.</p>';
            window.filtrarPantallaTemario(window.seccionTemarioIdx);
            return;
        }
        prevRenderPanel();
        window.construirArbolTemario();
    };

    renderApp();
})();
(function() {
    var abrirOriginal = window.lanzarPantallaDocente;
    window.lanzarPantallaDocente = function() {
        if (sessionStorage.getItem('docente_autorizado') === '1') {
            if (abrirOriginal) abrirOriginal();
            return;
        }
        var clave = prompt('🔒 Acceso restringido al Profesorado.\nIntroduce la contraseña del Panel Docente:');
        if (clave === 'reuma2026') {
            sessionStorage.setItem('docente_autorizado', '1');
            if (abrirOriginal) abrirOriginal();
        } else if (clave !== null) {
            alert('❌ Contraseña incorrecta. Acceso denegado.');
        }
    };
})();
