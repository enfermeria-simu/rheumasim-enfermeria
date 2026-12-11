let currentTopic = 0;
let currentTab = '';
let quizState = { idx: 0, score: 0, trapsFailed: 0, log: new Array() };
let modEstudioAbierto = false;
let modEntrenoAbierto = false;

function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;
    if (!window.ASIGNATURA || window.ASIGNATURA.length === 0) {
        app.innerHTML = '<div class="main-workspace"><div class="card-panel"><h2>No se han cargado temas en window.ASIGNATURA</h2></div></div>';
        return;
    }
    const topic = window.ASIGNATURA.at(currentTopic);
    const totalCasos = (window.BANCO_CASOS_ENFERMERIA || new Array()).length;

    app.innerHTML = [
        '<header class="navbar">',
        '<div class="brand-area"><div class="brand-logo">🩺</div><div><div style="display:flex;align-items:center;gap:0.5rem;"><h1 style="font-size:1.15rem;font-weight:800;margin:0;color:#0f172a;">RheumaSim </h1><span class="brand-badge">Enfermería Reumatológica</span></div><small style="color:#64748b;font-size:0.76rem;">Simulación Clínica, Hospital de Día y Consulta </small></div></div>',
        '<div class="topbar-right">',
        '<div class="student-bar"><span style="font-size:0.72rem;color:#64748b;font-weight:800;">👤 ALUMNO:</span><input type="text" id="stName" placeholder="Nombre y Apellidos" style="width:185px;" value="' + (localStorage.getItem('stName') || '') + '" onchange="localStorage.setItem(\'stName\', this.value)"><input type="text" id="stGroup" placeholder="Grupo" style="width:85px;" value="' + (localStorage.getItem('stGroup') || '') + '" onchange="localStorage.setItem(\'stGroup\', this.value)"></div>',
        '<button type="button" class="btn-docente-top" onclick="lanzarPantallaDocente()">👩‍🏫 Panel Docente </button>',
        '</div></header>',

        '<div id="mainShell" class="app-shell">',
        '<aside id="leftNav" class="left-sidebar no-print">',

        '<details ' + (modEstudioAbierto ? 'open' : '') + ' ontoggle="modEstudioAbierto = this.open">',
        '<summary class="nav-section-title" style="cursor:pointer;">Módulos de Estudio</summary>',
        '<div class="nav-stack">',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'temario' ? 'active' : '') + '" onclick="selectTab(\'temario\')"><span>📘 Temario y Cuidados</span></button>',
        topic.material ? '<button type="button" class="side-nav-btn ' + (currentTab === 'material' ? 'active' : '') + '" onclick="selectTab(\'material\')"><span>🧰 Material y Técnicas</span></button>' : '',
        '</div>',
        '</details>',

        '<details ' + (modEntrenoAbierto ? 'open' : '') + ' ontoggle="modEntrenoAbierto = this.open">',
        '<summary class="nav-section-title" style="cursor:pointer;">Entrenamiento Enfermero</summary>',
        '<div class="nav-stack">',
        topic.preguntas ? '<button type="button" class="side-nav-btn ' + (currentTab === 'preguntas' ? 'active' : '') + '" onclick="selectTab(\'preguntas\')"><span>📝 Test Avanzado</span><span style="font-size:0.72rem;background:#ecfdf5;color:#065f46;padding:1px 7px;border-radius:99px;font-weight:800;">' + topic.preguntas.length + '</span></button>' : '',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'casos' ? 'active' : '') + '" onclick="selectTab(\'casos\')"><span>🏥 Casos Clínicos </span><span style="font-size:0.72rem;background:#10b981;color:white;padding:1px 7px;border-radius:99px;font-weight:800;">' + totalCasos + '</span></button>',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'escalas' ? 'active' : '') + '" onclick="selectTab(\'escalas\')"><span>🎯 Escalas y Retos NIC</span></button>',
        '<button type="button" class="side-nav-btn ' + (currentTab === 'fame' ? 'active' : '') + '" onclick="selectTab(\'fame\')"><span>🛡️ Seguridad FAME</span></button>',
        '</div>',
        '</details>',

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

    if (!currentTab) {
        panel.innerHTML = [
            '<div style="padding:1.25rem 0.75rem;max-width:820px;margin:0 auto;">',
            
            '<div style="border-bottom:1.5px solid #e2e8f0;padding-bottom:1rem;margin-bottom:1.25rem;">',
            '<span style="background:#ecfdf5;color:#065f46;font-size:0.72rem;font-weight:800;padding:4px 10px;border-radius:999px;letter-spacing:0.4px;">GUÍA DOCENTE Y SIMULACIÓN</span>',
            '<h2 style="margin:0.65rem 0 0.3rem 0;color:#0f172a;font-size:1.45rem;">Enfermería Reumatológica y Cuidados Crónicos</h2>',
            '<p style="margin:0;color:#64748b;font-size:0.9rem;">Entorno virtual de aprendizaje clínico para Hospital de Día Médico y Consulta de Reumatología.</p>',
            '</div>',

            '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:1.15rem;margin-bottom:1.25rem;">',
            '<h3 style="margin:0 0 0.65rem 0;font-size:1rem;color:#0f172a;">🎯 Competencias y Objetivos de Aprendizaje</h3>',
            '<ul style="margin:0;padding-left:1.25rem;color:#334155;font-size:0.88rem;line-height:1.6;">',
            '<li>Valorar integralmente al paciente con patología musculoesquelética y autoinmune sistémica.</li>',
            '<li>Aplicar escalas clinimétricas validadas (DAS28, BASDAI, EVA) y planificar cuidados NANDA-NIC-NOC.</li>',
            '<li>Gestionar de forma segura la administración, monitorización y educación sanitaria de FAME y terapias biológicas.</li>',
            '<li>Preparar material y asistir en técnicas diagnósticas y terapéuticas habituales en consulta (artrocentesis, infiltraciones).</li>',
            '</ul>',
            '</div>',

            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;">',
            '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:1rem;background:#ffffff;">',
            '<h4 style="margin:0 0 0.35rem 0;font-size:0.92rem;color:#065f46;">1. Módulos de Estudio</h4>',
            '<p style="margin:0;font-size:0.83rem;color:#475569;line-height:1.45;">Despliega la primera carpeta del menú izquierdo para revisar los fundamentos teóricos, protocolos de cuidados y el inventario de material clínico.</p>',
            '</div>',
            '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:1rem;background:#ffffff;">',
            '<h4 style="margin:0 0 0.35rem 0;font-size:0.92rem;color:#065f46;">2. Entrenamiento Enfermero</h4>',
            '<p style="margin:0;font-size:0.83rem;color:#475569;line-height:1.45;">Abre la segunda carpeta para poner a prueba tus conocimientos con cuestionarios avanzados, casos clínicos reales, escalas y alertas de farmacovigilancia.</p>',
            '</div>',
            '</div>',

            '</div>'
        ].join('');
        return;
    }

    if (currentTab === 'temario') panel.innerHTML = topic.temario || '<p>Contenido en desarrollo.</p>';
    else if (currentTab === 'material') panel.innerHTML = topic.material || '<p>Sin material asociado.</p>';
    else if (currentTab === 'preguntas') renderQuiz(panel, topic.preguntas);
    else if (currentTab === 'casos') renderGaleriaCasos(panel);
    else if (currentTab === 'escalas') renderEscalasView(panel);
    else if (currentTab === 'fame') renderFameView(panel);
}
function renderGaleriaCasos(panel) {
    const lista = window.BANCO_CASOS_ENFERMERIA || new Array();
    const completados = JSON.parse(localStorage.getItem('rs_casos_ok') || '[]');

    const cards = lista.map(function(c, idx) {
        const esCustom = (c.id || '').startsWith('custom_') || (c.id || '').startsWith('sim_');
        const yaHecho = completados.includes(idx);
        const catText = c.categoria || 'Enfermería Reumatológica';

        const badgeStyle = esCustom
            ? 'background:#fef3c7;color:#92400e;border:1px solid #fcd34d;'
            : 'background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;';

        const estadoBadge = yaHecho
            ? '<span style="background:#dcfce7;color:#166534;font-size:0.72rem;font-weight:700;padding:3px 9px;border-radius:999px;">✅ Completado</span>'
            : '<span style="background:#f1f5f9;color:#475569;font-size:0.72rem;font-weight:600;padding:3px 9px;border-radius:999px;">⏱️ 10-15 min</span>';

        return `
            <div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;border-radius:14px;border:1.5px solid ${yaHecho ? '#86efac' : '#e2e8f0'};padding:1.35rem;transition:transform 0.2s,box-shadow 0.2s;">
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:0.75rem;">
                        <span class="cat-tag" style="${badgeStyle}margin:0;">${catText}</span>
                        ${estadoBadge}
                    </div>
                    <h4 style="margin:0 0 0.55rem 0;font-size:1.04rem;color:#0f172a;line-height:1.35;">${c.titulo}</h4>
                    <div style="display:flex;align-items:center;gap:8px;background:#f8fafc;padding:0.5rem 0.7rem;border-radius:8px;margin-bottom:0.75rem;border:1px solid #e2e8f0;">
                        <span style="font-size:1.1rem;">🩺</span>
                        <span style="font-size:0.8rem;color:#334155;font-weight:600;">${c.pac}</span>
                    </div>
                    <p style="font-size:0.84rem;color:#475569;margin-bottom:1.1rem;line-height:1.45;">
                        <strong>Escenario:</strong> ${c.pat || 'Valoración clínica integral, toma de decisiones y plan de cuidados NANDA-NIC.'}
                    </p>
                </div>
                <button type="button" class="btn-action" style="width:100%;margin:0;padding:0.7rem;border-radius:10px;font-weight:700;" onclick="iniciarSimulacionSplit(${idx})">
                    ${yaHecho ? '🔄 Repetir Simulación' : '▶️ Iniciar Caso Clínico →'}
                </button>
            </div>
        `;
    }).join('');

    const simsExternas = `
        <div style="margin-bottom:2.2rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.9rem;">
                <h3 style="margin:0;font-size:1.1rem;color:#0f172a;">🖥️ Simulaciones Interactivas (Estaciones 1 a 4)</h3>
                <span style="font-size:0.78rem;color:#0284c7;font-weight:700;background:#e0f2fe;padding:3px 10px;border-radius:999px;">Monitor en Vivo + Informe PDF</span>
            </div>
            <div class="material-grid">
                <div class="material-item" style="border-left:4px solid #0284c7;background:linear-gradient(to bottom right, #f0f9ff, #ffffff);border-radius:12px;">
                    <span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">ESTACIÓN 1 • AR</span>
                    <h4 style="margin:0.55rem 0 0.3rem;color:#0f172a;">1. Artritis Reumatoide en Hospital de Día</h4>
                    <p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">Metotrexato SC, infusión de Infliximab IV y manejo urgente de reacción infusional.</p>
                    <a href="simulacion1.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;border-radius:8px;">🚀 Abrir Simulación 1</a>
                </div>
                <div class="material-item" style="border-left:4px solid #0284c7;background:linear-gradient(to bottom right, #f0f9ff, #ffffff);border-radius:12px;">
                    <span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">ESTACIÓN 2 • TÉCNICAS</span>
                    <h4 style="margin:0.55rem 0 0.3rem;color:#0f172a;">2. Artrocentesis en Rodilla y Gota</h4>
                    <p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">Técnica estéril, selección de tubos sinovial y control glucémico en DM2.</p>
                    <a href="simulacion2.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;border-radius:8px;">🚀 Abrir Simulación 2</a>
                </div>
                <div class="material-item" style="border-left:4px solid #0284c7;background:linear-gradient(to bottom right, #f0f9ff, #ffffff);border-radius:12px;">
                    <span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">ESTACIÓN 3 • LES</span>
                    <h4 style="margin:0.55rem 0 0.3rem;color:#0f172a;">3. Consulta de Enfermedades Autoinmunes</h4>
                    <p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">Fenómeno de Raynaud, crioglobulinas a 37 ºC y capilaroscopia periungueal.</p>
                    <a href="simulacion3.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;border-radius:8px;">🚀 Abrir Simulación 3</a>
                </div>
                <div class="material-item" style="border-left:4px solid #0284c7;background:linear-gradient(to bottom right, #f0f9ff, #ffffff);border-radius:12px;">
                    <span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;">ESTACIÓN 4 • CRÓNICOS</span>
                    <h4 style="margin:0.55rem 0 0.3rem;color:#0f172a;">4. Gota Crónica y Osteoporosis</h4>
                    <p style="font-size:0.83rem;color:#334155;margin-bottom:0.9rem;">Polimedicación, ERC estadio 3a, riesgo de caídas y ajuste de alopurinol.</p>
                    <a href="simulacion4.html" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;border-radius:8px;">🚀 Abrir Simulación 4</a>
                </div>
            </div>
        </div>
    `;

    panel.innerHTML = `
        <div style="background:linear-gradient(135deg, #064e3b 0%, #047857 100%);color:white;padding:1.5rem 1.8rem;border-radius:14px;margin-bottom:1.6rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;box-shadow:0 8px 20px rgba(6,78,59,0.18);">
            <div>
                <span style="font-size:0.74rem;font-weight:800;letter-spacing:0.8px;color:#6ee7b7;text-transform:uppercase;">Simulador Clínico Interactivo • 100% Enfermería</span>
                <h2 style="margin:4px 0;font-size:1.45rem;color:white;">🏥 Casos Clínicos de Enfermería Reumatológica</h2>
                <p style="margin:0;font-size:0.88rem;color:#d1fae5;">Entrena valoración NANDA, educación terapéutica y seguridad del paciente en pantalla dividida.</p>
            </div>
            <div style="background:rgba(255,255,255,0.14);padding:0.65rem 1rem;border-radius:10px;text-align:center;backdrop-filter:blur(4px);">
                <div style="font-size:1.25rem;font-weight:800;color:#ffffff;">${completados.length} / ${lista.length}</div>
                <div style="font-size:0.72rem;color:#a7f3d0;text-transform:uppercase;font-weight:700;">Casos Resueltos</div>
            </div>
        </div>
        ${simsExternas}
        <h3 style="margin:0 0 1rem 0;font-size:1.1rem;color:#0f172a;">📋 Casos Clínicos en Pantalla Dividida (${lista.length} escenarios)</h3>
        <div class="material-grid">${cards}</div>
    `;
}


window.iniciarSimulacionSplit = function(idx) {
    const c = (window.BANCO_CASOS_ENFERMERIA || new Array()).at(idx);
    if (!c) return;
    window.currentSimIdx = idx;
    const panel = document.getElementById('mainPanel');
    const totalPreg = (c.test || new Array()).length;
    window.respSimTest = new Array(totalPreg).fill('Sin responder');

    const vitals = (c.con || '').split('|').map(function(item) {
        const p = item.split(':');
        return `<div class="vital-box" style="background:#1e293b;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:0.55rem 0.4rem;">
            <span style="color:#94a3b8;font-size:0.7rem;text-transform:uppercase;font-weight:700;">${(p.at(0) || '').trim()}</span>
            <strong style="color:#38bdf8;font-family:'Consolas',monospace;font-size:1.1rem;display:block;margin-top:2px;">${(p.at(1) || '').trim()}</strong>
        </div>`;
    }).join('');

    const testHTML = (c.test || new Array()).map(function(it, i) {
        const enunciadoLimpio = it.q.replace(/\[TRAMPA\]\s*/gi, '');
        const ops = it.ops.map(function(op, j) {
            const letra = new Array('A', 'B', 'C', 'D').at(j);
            const esOk = (j === it.ok) ? '1' : '0';
            const trampa = it.q.includes('TRAMPA') ? '1' : '0';
            return `<button type="button" class="option-btn" style="border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.55rem;text-align:left;transition:all 0.2s;" data-q="${i}" data-letra="${letra}" data-ok="${esOk}" data-trampa="${trampa}" onclick="seleccionarOpcionSim(this)">
                <strong style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background:#e2e8f0;color:#0f172a;border-radius:6px;margin-right:8px;font-size:0.8rem;">${letra}</strong> ${op}
            </button>`;
        }).join('');
        return `<div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:1.1rem 1.2rem;margin-bottom:1rem;box-shadow:0 2px 6px rgba(0,0,0,0.02);">
            <p style="font-weight:700;margin:0 0 0.7rem 0;font-size:0.94rem;color:#0f172a;">${enunciadoLimpio}</p>
            ${ops}
            <div id="sim-trampa-msg-${i}" class="hidden" style="margin-top:0.5rem;background:#fef2f2;border-left:4px solid #dc2626;color:#991b1b;padding:0.55rem 0.8rem;border-radius:6px;font-size:0.82rem;font-weight:600;">
                ⚠️ Alerta de Seguridad del Paciente: Has seleccionado una opción de riesgo clínico. Revisa la pauta segura.
            </div>
        </div>`;
    }).join('');

    panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.2rem;flex-wrap:wrap;gap:0.6rem;background:#f8fafc;padding:0.75rem 1rem;border-radius:12px;border:1px solid #e2e8f0;">
            <div style="display:flex;align-items:center;gap:10px;">
                <span class="cat-tag" style="margin:0;">${c.categoria || 'SIMULACIÓN CLÍNICA'}</span>
                <span style="font-weight:700;color:#0f172a;font-size:0.95rem;">${c.titulo}</span>
            </div>
            <button type="button" class="btn-action" style="margin:0;background:#475569;padding:0.5rem 1rem;border-radius:8px;" onclick="selectTab('casos')">← Volver al Catálogo</button>
        </div>

        <div class="sim-split">
            <div class="hce-sticky">
                <div style="background:linear-gradient(135deg, #0f172a 0%, #1e293b 100%);color:white;padding:1.25rem;border-radius:14px;margin-bottom:0.9rem;box-shadow:0 8px 20px rgba(15,23,42,0.18);">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
                        <span style="font-size:0.7rem;color:#34d399;font-weight:800;letter-spacing:0.6px;">📋 HISTORIA CLÍNICA ELECTRÓNICA</span>
                        <span style="font-size:0.7rem;color:#38bdf8;font-weight:800;">● MONITOR ACTIVO</span>
                    </div>
                    <h3 style="color:white;background:none;border:none;padding:0;margin:0.2rem 0 0.4rem;font-size:1.15rem;">${c.pac}</h3>
                    <p style="color:#cbd5e1;font-size:0.82rem;margin:0 0 0.65rem 0;line-height:1.45;"><strong>Antecedentes:</strong> ${c.ant}</p>
                    <div style="background:#dc2626;color:white;padding:5px 10px;border-radius:8px;font-size:0.78rem;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                        ⚠️ ${c.ale}
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:0.55rem;margin-top:1rem;padding-top:0.9rem;border-top:1px solid rgba(255,255,255,0.12);">
                        ${vitals}
                    </div>
                </div>

                <div style="display:flex;gap:6px;margin-bottom:0.75rem;background:#e2e8f0;padding:4px;border-radius:10px;">
                    <button type="button" id="tab-ehr-1" onclick="switchEhrTab(1)" style="flex:1;padding:0.5rem;border:none;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;background:#ffffff;color:#0f172a;box-shadow:0 1px 3px rgba(0,0,0,0.1);">🩺 Valoración</button>
                    <button type="button" id="tab-ehr-2" onclick="switchEhrTab(2)" style="flex:1;padding:0.5rem;border:none;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;background:transparent;color:#475569;">🔬 Analítica / Rx</button>
                    <button type="button" id="tab-ehr-3" onclick="switchEhrTab(3)" style="flex:1;padding:0.5rem;border:none;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;background:transparent;color:#475569;">💊 Tratamiento</button>
                </div>

                <div id="ehr-pane-1" class="nanda-box" style="font-size:0.86rem;margin:0;border-radius:12px;line-height:1.55;">
                    <div style="margin-bottom:0.65rem;"><strong>📌 Situación Clínica:</strong><br>${c.pat}</div>
                    <div><strong>👩‍⚕️ Valoración Enfermería:</strong><br>${c.cli}</div>
                </div>

                <div id="ehr-pane-2" class="hidden" style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:1rem;font-size:0.85rem;color:#1e293b;line-height:1.55;">
                    <div style="margin-bottom:0.75rem;"><strong>🧪 Laboratorio / Analítica:</strong><br>${c.ana}</div>
                    <div><strong>🩻 Pruebas Complementarias / Imagen:</strong><br>${c.img}</div>
                </div>

                <div id="ehr-pane-3" class="nursing-box hidden" style="font-size:0.86rem;margin:0;border-radius:12px;line-height:1.55;">
                    <strong>💊 Pauta Farmacológica Prescrita:</strong><br>${c.med}
                </div>
            </div>
            <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
                    <h3 style="margin:0;font-size:1.1rem;color:#0f172a;">Fase 1: Toma de Decisiones de Enfermería</h3>
                    <span id="sim-progreso-test" style="background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:3px 10px;border-radius:999px;font-size:0.78rem;font-weight:700;">
                        Respondidas: 0 / ${totalPreg}
                    </span>
                </div>
                ${testHTML}

                <h3 style="margin:1.5rem 0 0.75rem 0;font-size:1.1rem;color:#0f172a;">Fase 2: Razonamiento Clínico y Plan de Cuidados</h3>
                <div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:1.25rem;">
                    <p style="font-weight:700;font-size:0.92rem;color:#0f172a;margin:0 0 0.45rem 0;">1. ${c.des1}</p>
                    <textarea id="sim-r1" rows="3" placeholder="Describe tu actuación inmediata y priorización enfermera..." style="width:100%;padding:0.75rem;border:1.5px solid #cbd5e1;border-radius:10px;margin-bottom:0.75rem;font-family:inherit;font-size:0.9rem;"></textarea>
                    <div id="sim-s1" class="feedback-card ok hidden" style="margin-bottom:1rem;font-size:0.87rem;border-radius:10px;">
                        <strong>💡 Criterios Docentes 1:</strong> ${c.sol1}
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:0.45rem;">
                        <p style="font-weight:700;font-size:0.92rem;color:#0f172a;margin:0;">2. ${c.des2}</p>
                        <div style="display:flex;gap:4px;">
                            <button type="button" onclick="insertarPlantillaNanda('• Diagnóstico NANDA: ')" style="font-size:0.72rem;background:#e2e8f0;border:none;padding:3px 8px;border-radius:6px;cursor:pointer;font-weight:700;color:#334155;">+ NANDA</button>
                            <button type="button" onclick="insertarPlantillaNanda('\n• Intervención NIC: ')" style="font-size:0.72rem;background:#e2e8f0;border:none;padding:3px 8px;border-radius:6px;cursor:pointer;font-weight:700;color:#334155;">+ NIC</button>
                            <button type="button" onclick="insertarPlantillaNanda('\n• Educación al alta: ')" style="font-size:0.72rem;background:#e2e8f0;border:none;padding:3px 8px;border-radius:6px;cursor:pointer;font-weight:700;color:#334155;">+ Alta</button>
                        </div>
                    </div>
                    <textarea id="sim-r2" rows="3" placeholder="Redacta diagnósticos NANDA, intervenciones NIC y educación al alta..." style="width:100%;padding:0.75rem;border:1.5px solid #cbd5e1;border-radius:10px;margin-bottom:0.75rem;font-family:inherit;font-size:0.9rem;"></textarea>
                    <div id="sim-s2" class="feedback-card ok hidden" style="font-size:0.87rem;border-radius:10px;">
                        <strong>💡 Criterios Docentes 2:</strong> ${c.sol2}<br><br>
                        <strong>🏷️ Plan NANDA:</strong> ${c.nan}<br>
                        <strong>🩺 Cuidados Clave:</strong> ${c.cui}
                    </div>

                    <div style="display:flex;gap:0.65rem;flex-wrap:wrap;margin-top:1rem;">
                        <button type="button" class="btn-action" style="margin:0;padding:0.7rem 1.2rem;border-radius:10px;" onclick="verCriteriosSim()">✅ Finalizar y Ver Criterios</button>
                        <button type="button" class="btn-action" style="margin:0;background:#0284c7;padding:0.7rem 1.2rem;border-radius:10px;" onclick="copiarEntregaSim('${c.id || 'custom'}')">📋 Copiar Entrega para Profesor</button>
                    </div>
                </div>
            </div>
        </div>
    `;
};
window.switchEhrTab = function(num) {
    new Array(1, 2, 3).forEach(function(n) {
        const pane = document.getElementById('ehr-pane-' + n);
        const tab = document.getElementById('tab-ehr-' + n);
        if (pane) pane.classList.toggle('hidden', n !== num);
        if (tab) {
            tab.style.background = (n === num) ? '#ffffff' : 'transparent';
            tab.style.color = (n === num) ? '#0f172a' : '#475569';
            tab.style.boxShadow = (n === num) ? '0 1px 3px rgba(0,0,0,0.1)' : 'none';
        }
    });
};

window.insertarPlantillaNanda = function(texto) {
    const ta = document.getElementById('sim-r2');
    if (!ta) return;
    ta.value += texto;
    ta.focus();
};

window.seleccionarOpcionSim = function(btn) {
    const q = parseInt(btn.dataset.q);
    const ok = btn.dataset.ok === '1';
    const letra = btn.dataset.letra;
    const trampa = btn.dataset.trampa === '1';
    btn.parentNode.querySelectorAll('.option-btn').forEach(function(b) { b.classList.remove('correct-ans', 'wrong-ans'); });
    btn.classList.add(ok ? 'correct-ans' : 'wrong-ans');
    window.respSimTest[q] = 'P' + (q + 1) + ':' + letra + (ok ? '(OK)' : (trampa ? '(FALLO_TRAMPA)' : '(FALLO)'));

    const alertaTrampa = document.getElementById('sim-trampa-msg-' + q);
    if (alertaTrampa) alertaTrampa.classList.toggle('hidden', ok || !trampa);

    const contestadas = window.respSimTest.filter(function(r) { return r !== 'Sin responder'; }).length;
    const prog = document.getElementById('sim-progreso-test');
    if (prog) prog.textContent = 'Respondidas: ' + contestadas + ' / ' + window.respSimTest.length;
};

window.verCriteriosSim = function() {
    if (document.getElementById('sim-r1').value.trim().length < 10 || document.getElementById('sim-r2').value.trim().length < 10) {
        alert('Desarrolla ambas preguntas escritas antes de ver los criterios docentes.');
        return;
    }
    document.getElementById('sim-s1').classList.remove('hidden');
    document.getElementById('sim-s2').classList.remove('hidden');

    if (typeof window.currentSimIdx === 'number') {
        const comp = JSON.parse(localStorage.getItem('rs_casos_ok') || '[]');
        if (!comp.includes(window.currentSimIdx)) {
            comp.push(window.currentSimIdx);
            localStorage.setItem('rs_casos_ok', JSON.stringify(comp));
        }
    }
};

window.copiarEntregaSim = function(casoId) {
    const nom = document.getElementById('stName') ? document.getElementById('stName').value : 'Alumno';
    const grp = document.getElementById('stGroup') ? document.getElementById('stGroup').value : 'General';
    const bloque = '=== ENTREGA SIMULACIÓN CLÍNICA ===\nALUMNO: ' + (nom || 'Alumno') + '\nGRUPO: ' + (grp || 'General') + '\nCASO: ' + casoId + '\nTEST: ' + window.respSimTest.join(' | ') + '\n--- DESARROLLO 1 ---\n' + document.getElementById('sim-r1').value + '\n--- DESARROLLO 2 ---\n' + document.getElementById('sim-r2').value;
    navigator.clipboard.writeText(bloque);
    alert('¡Entrega completa copiada! Ya puedes enviársela o pegársela a tu profesor.');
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
    panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:1.25rem;">
            <div>
                <h2 style="margin:0; font-size:1.35rem; color:#0f172a; display:flex; align-items:center; gap:8px;">
                    🛡️ Seguridad Farmacológica en Reumatología (FAME y Biológicos)
                </h2>
                <p style="margin:4px 0 0 0; font-size:0.86rem; color:#475569;">
                    Herramientas de decisión enfermera basadas en guías SER / EULAR / AAO para prevención de toxicidad.
                </p>
            </div>
            <span style="background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; padding:5px 12px; border-radius:999px; font-size:0.78rem; font-weight:700;">
                Protocolo Hospital de Día y Consulta
            </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:1.5rem;">
            
            <!-- TARJETA 1: CALCULADORA HIDROXICLOROQUINA -->
            <div class="material-item" style="border-radius:14px; border:1px solid #e2e8f0; box-shadow:0 4px 12px rgba(0,0,0,0.03); padding:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                    <h3 style="margin:0; font-size:1.05rem; color:#0f172a;">💊 Calculadora Hidroxicloroquina</h3>
                    <span style="background:#f1f5f9; color:#334155; font-size:0.74rem; font-weight:700; padding:3px 9px; border-radius:6px;">Umbral ≤ 5,0 mg/kg</span>
                </div>
                <p style="font-size:0.84rem; color:#475569; margin-bottom:1.1rem; line-height:1.45;">
                    Evalúa el riesgo de <strong>maculopatía retiniana</strong> según peso real (criterio AAO) y factores potenciadores.
                </p>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.9rem; margin-bottom:1rem;">
                    <div>
                        <label style="font-size:0.78rem; font-weight:700; color:#334155;">Peso real (kg)</label>
                        <input type="number" id="hcqPeso" placeholder="Ej. 62" min="20" max="200" style="width:100%; padding:0.65rem; border:1.5px solid #cbd5e1; border-radius:8px; margin-top:0.3rem; font-size:0.95rem;">
                    </div>
                    <div>
                        <label style="font-size:0.78rem; font-weight:700; color:#334155;">Dosis diaria media (mg)</label>
                        <input type="number" id="hcqDosis" value="200" step="50" style="width:100%; padding:0.65rem; border:1.5px solid #cbd5e1; border-radius:8px; margin-top:0.3rem; font-size:0.95rem;">
                    </div>
                </div>

                <!-- Factores de riesgo adicionales -->
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:0.75rem; margin-bottom:1.1rem;">
                    <div style="font-size:0.76rem; font-weight:700; color:#475569; margin-bottom:0.45rem; text-transform:uppercase;">Factores potenciadores de toxicidad:</div>
                    <label style="display:flex; align-items:center; gap:8px; font-size:0.83rem; color:#1e293b; cursor:pointer; margin-bottom:0.35rem;">
                        <input type="checkbox" id="hcq5Anos" style="accent-color:#059669; width:16px; height:16px;">
                        <span>Duración del tratamiento <strong>&gt; 5 años</strong></span>
                    </label>
                    <label style="display:flex; align-items:center; gap:8px; font-size:0.83rem; color:#1e293b; cursor:pointer;">
                        <input type="checkbox" id="hcqRenal" style="accent-color:#059669; width:16px; height:16px;">
                        <span>Insuficiencia renal (<strong>FG &lt; 60 ml/min</strong>) o uso de Tamoxifeno</span>
                    </label>
                </div>

                <button type="button" onclick="calcHCQ()" class="btn-action" style="width:100%; margin:0; padding:0.75rem; font-weight:700; border-radius:10px;">
                    🔍 Calcular Riesgo Retiniano y Cribado
                </button>
                <div id="hcqRes" style="margin-top:1rem;"></div>
            </div>

            <!-- TARJETA 2: CHECKLIST PRE-ADMINISTRACIÓN -->
            <div class="material-item" style="border-radius:14px; border:1px solid #e2e8f0; box-shadow:0 4px 12px rgba(0,0,0,0.03); padding:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                    <h3 style="margin:0; font-size:1.05rem; color:#0f172a;">📋 Checklist Pre-Administración</h3>
                    <span style="background:#fef2f2; color:#991b1b; font-size:0.74rem; font-weight:700; padding:3px 9px; border-radius:6px;">Banderas Rojas</span>
                </div>
                <p style="font-size:0.84rem; color:#475569; margin-bottom:1rem; line-height:1.45;">
                    Marca si el paciente presenta alguna de estas situaciones antes de administrar FAME o terapia biológica:
                </p>

                <div style="display:flex; flex-direction:column; gap:0.55rem; margin-bottom:1.1rem;">
                    <label class="rs-card-opcion" style="padding:10px 12px !important; margin:0 !important;">
                        <input type="checkbox" class="chk-bio" value="inf">
                        <span>🌡️ <strong>Fiebre (≥38 ºC)</strong> o infección bacteriana/vírica activa</span>
                    </label>
                    <label class="rs-card-opcion" style="padding:10px 12px !important; margin:0 !important;">
                        <input type="checkbox" class="chk-bio" value="vac">
                        <span>💉 Vacuna de <strong>virus vivos atenuados</strong> en las últimas 4 semanas</span>
                    </label>
                    <label class="rs-card-opcion" style="padding:10px 12px !important; margin:0 !important;">
                        <input type="checkbox" class="chk-bio" value="cir">
                        <span>🏥 <strong>Cirugía mayor</strong> programada próxima</span>
                    </label>
                    <label class="rs-card-opcion" style="padding:10px 12px !important; margin:0 !important;">
                        <input type="checkbox" class="chk-bio" value="aft">
                        <span>🩸 <strong>Úlceras orales</strong>, citopenia o transaminasas &gt;2-3x LSN</span>
                    </label>
                    <label class="rs-card-opcion" style="padding:10px 12px !important; margin:0 !important;">
                        <input type="checkbox" class="chk-bio" value="crib">
                        <span>🫁 Cribado infeccioso previo incompleto (<strong>Mantoux/IGRA o VHB/VHC</strong>)</span>
                    </label>
                    <label class="rs-card-opcion" style="padding:10px 12px !important; margin:0 !important;">
                        <input type="checkbox" class="chk-bio" value="emb">
                        <span>🤰 Sospecha de <strong>embarazo o lactancia</strong> (en MTX, Leflunomida, MMF)</span>
                    </label>
                </div>

                <button type="button" onclick="evalCribado()" class="btn-action" style="width:100%; margin:0; padding:0.75rem; font-weight:700; border-radius:10px;">
                    🛡️ Verificar Seguridad Clínica
                </button>
                <div id="bioRes" style="margin-top:1rem;"></div>
            </div>

        </div>
    `;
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
    const mas5Anos = document.getElementById('hcq5Anos')?.checked;
    const falloRenal = document.getElementById('hcqRenal')?.checked;
    const out = document.getElementById('hcqRes');

    if (!peso || peso <= 0 || !dosis || dosis <= 0) {
        out.innerHTML = `<div style="background:#fef3c7; border:1px solid #f59e0b; color:#92400e; padding:0.75rem; border-radius:10px; font-size:0.85rem;">⚠️ Introduce un <strong>peso</strong> y una <strong>dosificación diaria</strong> válidos para evaluar el perfil de seguridad.</div>`;
        return;
    }

    const mgKg = dosis / peso;
    const pctBarra = Math.min((mgKg / 8) * 100, 100).toFixed(0);

    let colorBg, colorBorder, colorText, colorBar, estadoTitulo, recomendacion;

    if (mgKg <= 5.0 && !falloRenal) {
        colorBg = '#ecfdf5'; colorBorder = '#34d399'; colorText = '#065f46'; colorBar = '#10b981';
        estadoTitulo = '🟢 Parámetros en Rango Habitual (≤ 5,0 mg/kg/día)';
        recomendacion = mas5Anos
            ? '<strong>Cribado Oftalmológico Anual Obligatorio:</strong> Al superar los 5 años de tratamiento, requiere OCT macular (SD-OCT) y campimetría 10-2 cada 12 meses.'
            : '<strong>Plan de Seguimiento:</strong> Exploración oftalmológica basal en el primer año y controles periódicos según criterio clínico.';
    } else if (mgKg <= 5.0 && falloRenal) {
        colorBg = '#fffbeb'; colorBorder = '#fbbf24'; colorText = '#92400e'; colorBar = '#f59e0b';
        estadoTitulo = '🟡 Parámetros con Factor de Riesgo Asociado';
        recomendacion = '<strong>Alerta Enfermera:</strong> La presencia de insuficiencia renal u otros factores asociados requiere valorar un control oftalmológico más estrecho desde el inicio y consultar al equipo médico sobre la pauta.';
    } else if (mgKg <= 6.5) {
        colorBg = '#fffbeb'; colorBorder = '#fbbf24'; colorText = '#92400e'; colorBar = '#f59e0b';
        estadoTitulo = '🟡 Riesgo Moderado de Retinopatía (5,1 – 6,5 mg/kg/día)';
        recomendacion = `<strong>Actuación NIC [2380] Manejo de la medicación:</strong> Para ${peso} kg, se recomienda comunicar al servicio de reumatología para revisar y revaluar la pauta terapéutica individualizada.`;
    } else {
        colorBg = '#fef2f2'; colorBorder = '#f87171'; colorText = '#991b1b'; colorBar = '#ef4444';
        estadoTitulo = '🔴 Alto Riesgo de Toxicidad Retiniana (> 6,5 mg/kg/día)';
        recomendacion = `<strong>Alerta Prioritaria de Seguridad:</strong> Exposición elevada para ${peso} kg. Existe riesgo de maculopatía. Notificar al equipo médico responsable antes de continuar con la pauta actual.`;
    }

    out.innerHTML = `
        <div style="background:${colorBg}; border:1.5px solid ${colorBorder}; color:${colorText}; padding:1rem; border-radius:12px; font-size:0.85rem; line-height:1.5;">
            <div style="font-weight:700; font-size:0.95rem; margin-bottom:0.4rem;">${estadoTitulo}</div>
            
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:0.35rem;">
                <span>Exposición calculada: <strong>${mgKg.toFixed(2)} mg/kg/día</strong></span>
                <span>Peso del paciente: <strong>${peso} kg</strong></span>
            </div>

            <!-- Barra Semáforo -->
            <div style="width:100%; height:8px; background:rgba(0,0,0,0.1); border-radius:999px; overflow:hidden; margin-bottom:0.75rem;">
                <div style="width:${pctBarra}%; height:100%; background:${colorBar}; transition:width 0.4s ease;"></div>
            </div>

            <div style="background:rgba(255,255,255,0.7); padding:0.65rem 0.8rem; border-radius:8px; color:#1e293b;">
                ${recomendacion}
            </div>
        </div>
    `;
}

function evalCribado() {
    const marcados = Array.from(document.querySelectorAll('.chk-bio:checked')).map(c => c.value);
    const out = document.getElementById('bioRes');

    // Colorear visualmente las tarjetas marcadas como alerta roja
    document.querySelectorAll('.chk-bio').forEach(chk => {
        const lbl = chk.closest('label');
        if (lbl) {
            if (chk.checked) lbl.classList.add('rs-is-wrong');
            else lbl.classList.remove('rs-is-wrong');
        }
    });

    if (marcados.length === 0) {
        out.innerHTML = `
            <div style="background:#ecfdf5; border:1.5px solid #34d399; color:#065f46; padding:1rem; border-radius:12px; font-size:0.86rem; line-height:1.5;">
                <div style="font-weight:700; font-size:0.96rem; margin-bottom:0.35rem;">🟢 APTO PARA ADMINISTRACIÓN SEGURA</div>
                <p style="margin:0 0 0.5rem 0;">Sin contraindicaciones detectadas en el cribado enfermero pre-administración.</p>
                <div style="background:rgba(255,255,255,0.75); padding:0.6rem 0.8rem; border-radius:8px; color:#1e293b; font-size:0.82rem;">
                    <strong>Recordatorio NIC [2314] Administración de medicación IV/SC:</strong> Verificar los "5 Correctos", comprobar cadena de frío (2-8 °C en biológicos), revisar zona de punción/vía periférica y monitorizar reacciones infusionales.
                </div>
            </div>
        `;
        return;
    }

    const protocolos = {
        inf: "<strong>🌡️ Infección / Fiebre activa:</strong> <strong>RETENER DOSIS</strong>. No administrar FAME ni terapias biológicas durante cuadros febriles o infecciones que requieran antibiótico. Reevaluar tras resolución clínica completa.",
        vac: "<strong>💉 Vacuna de virus vivos (&lt;4 semanas):</strong> <strong>CONTRAINDICACIÓN TEMPORAL</strong>. Las vacunas atenuadas (triple vírica, varicela, fiebre amarilla, herpes zóster atenuada) requieren esperar un mínimo de 4 semanas antes de iniciar/reanudar inmunosupresión.",
        cir: "<strong>🏥 Cirugía mayor programada:</strong> <strong>SUSPENSIÓN PERIOPERATORIA</strong>. Coordinar con reumatología el lavado o pausa según vida media del biológico (ej. suspender 1 ciclo previo en anti-TNF) y reintroducir tras cicatrización completa sin signos de infección (~14 días).",
        aft: "<strong>🩸 Toxicidad hematológica / hepática / mucosa:</strong> <strong>SUSPENDER Y SOLICITAR ANALÍTICA URGENTE</strong>. Las úlceras orales en pacientes con Metotrexato son un signo centinela de toxicidad medular o déficit de folato; revisar hemograma y transaminasas.",
        crib: "<strong>🫁 Cribado infeccioso incompleto:</strong> <strong>NO INICIAR TERAPIA</strong>. Es obligatorio descartar tuberculosis latente (Mantoux + Booster / IGRA + Rx tórax) y serología viral (VHB, VHC, VIH) antes de la primera dosis de biológico o inhibidor JAK.",
        emb: "<strong>🤰 Riesgo teratogénico:</strong> <strong>CONTRAINDICACIÓN ABSOLUTA</strong> en Metotrexato, Leflunomida y Micofenolato. Confirmar test de embarazo negativo y anticoncepción eficaz. <em>Nota:</em> En Leflunomida requiere protocolo de lavado con Colestiramina."
    };

    const listaAlertas = marcados.map(cod => `<li style="margin-bottom:6px;">${protocolos[cod]}</li>`).join('');

    out.innerHTML = `
        <div style="background:#fef2f2; border:1.5px solid #f87171; color:#991b1b; padding:1rem; border-radius:12px; font-size:0.85rem; line-height:1.5;">
            <div style="font-weight:700; font-size:0.96rem; margin-bottom:0.45rem;">
                🔴 CONTRAINDICACIÓN DETECTADA (${marcados.length} ${marcados.length === 1 ? 'alerta' : 'alertas'}) — NO ADMINISTRAR
            </div>
            <ul style="margin:0; padding-left:1.1rem; color:#1e293b; background:rgba(255,255,255,0.82); padding-top:0.65rem; padding-bottom:0.45rem; padding-right:0.75rem; border-radius:8px;">
                ${listaAlertas}
            </ul>
        </div>
    `;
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
    const completados = JSON.parse(localStorage.getItem('rs_casos_ok') || '[]');

    var sims = new Array(
        new Array('simulacion5.html', 'Terapias Dirigidas • JAKi', '1. Inhibidores JAK y Herpes Zóster', 'Administración liberación prolongada, vacuna recombinante y signos TVP/TEP.'),
        new Array('simulacion6.html', 'Consulta • Salud Reproductiva', '2. Artritis Psoriásica y Planificación Familiar', 'Teratogenicidad de Leflunomida, lavado con Colestiramina y cuidados piel.'),
        new Array('simulacion7.html', 'Hospital de Día • Vasculitis', '3. Vasculitis ANCA y Ciclofosfamida IV', 'Bioseguridad citostáticos, uroprotección con Mesna y nadir neutrófilos.'),
        new Array('simulacion8.html', 'Dolor Crónico • Autocuidado', '4. Fibromialgia y Sensibilización Central', 'Neurobiología del dolor, retirada gradual benzodiacepinas, ejercicio y pacing.')
    );

    var cardsSims = sims.map(function(s) {
        return `
            <div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(to bottom right, #f0f9ff, #ffffff);border-radius:14px;border:1.5px solid #bae6fd;border-top:4px solid #0284c7;padding:1.35rem;box-shadow:0 4px 12px rgba(2,132,199,0.06);">
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
                        <span class="cat-tag" style="background:#e0f2fe;color:#0369a1;border:1px solid #bae6fd;margin:0;">${s.at(1)}</span>
                        <span style="background:#0284c7;color:#ffffff;font-size:0.7rem;font-weight:700;padding:3px 9px;border-radius:999px;">🖥️ ESTACIÓN </span>
                    </div>
                    <h4 style="margin:0 0 0.55rem 0;font-size:1.05rem;color:#0f172a;line-height:1.35;">${s.at(2)}</h4>
                    <p style="font-size:0.84rem;color:#334155;margin-bottom:1.15rem;line-height:1.5;">${s.at(3)}</p>
                </div>
                <a href="${s.at(0)}" target="_blank" class="btn-action" style="display:block;text-align:center;text-decoration:none;margin:0;background:#0284c7;padding:0.75rem;border-radius:10px;font-weight:700;">🚀 Iniciar Estación →</a>
            </div>
        `;
    }).join('');

    const cardsCasos = lista.map(function(c, idx) {
        const esCustom = (c.id || '').startsWith('custom_') || (c.id || '').startsWith('sim_');
        const yaHecho = completados.includes(idx);
        const catText = c.categoria || 'Enfermería Reumatológica';

        const badgeStyle = esCustom
            ? 'background:#fef3c7;color:#92400e;border:1px solid #fcd34d;'
            : 'background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;';

        const estadoBadge = yaHecho
            ? '<span style="background:#dcfce7;color:#166534;font-size:0.72rem;font-weight:700;padding:3px 9px;border-radius:999px;">✅ Completado</span>'
            : '<span style="background:#f1f5f9;color:#475569;font-size:0.72rem;font-weight:600;padding:3px 9px;border-radius:999px;">⏱️ 10-15 min</span>';

        return `
            <div class="material-item" style="display:flex;flex-direction:column;justify-content:space-between;background:#ffffff;border-radius:14px;border:1.5px solid ${yaHecho ? '#86efac' : '#e2e8f0'};border-top:4px solid ${yaHecho ? '#10b981' : '#0f766e'};padding:1.35rem;box-shadow:0 4px 12px rgba(0,0,0,0.03);">
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:0.75rem;">
                        <span class="cat-tag" style="${badgeStyle}margin:0;">${catText}</span>
                        ${estadoBadge}
                    </div>
                    <h4 style="margin:0 0 0.6rem 0;font-size:1.05rem;color:#0f172a;line-height:1.35;">${c.titulo}</h4>
                    <div style="display:flex;align-items:center;gap:8px;background:#f8fafc;padding:0.55rem 0.75rem;border-radius:8px;margin-bottom:0.8rem;border:1px solid #e2e8f0;">
                        <span style="font-size:1.1rem;">🩺</span>
                        <span style="font-size:0.81rem;color:#334155;font-weight:600;">${c.pac}</span>
                    </div>
                    <p style="font-size:0.84rem;color:#475569;margin-bottom:1.15rem;line-height:1.5;">
                        <strong>Escenario Clínico:</strong> ${c.pat || 'Valoración clínica integral, toma de decisiones y plan de cuidados NANDA-NIC.'}
                    </p>
                </div>
                <button type="button" class="btn-action" style="width:100%;margin:0;padding:0.75rem;border-radius:10px;font-weight:700;" onclick="iniciarSimulacionSplit(${idx})">
                    ${yaHecho ? '🔄 Repetir Caso Clínico' : '▶️ Iniciar Caso Clínico →'}
                </button>
            </div>
        `;
    }).join('');

    panel.innerHTML = `
        <div class="hero-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-radius:14px;margin-bottom:1.8rem;">
            <div>
                <span class="hero-pill">SIMULACIÓN CLÍNICA Y ESTACIONES • 100% ENFERMERÍA</span>
                <h2 style="margin-top:0.5rem;">🏥 Simulación y Casos Clínicos de Reumatología</h2>
                <p style="font-size:0.88rem;opacity:0.92;margin-top:0.3rem;">Entrena toma de decisiones en estaciones paso a paso y resolución de casos en pantalla dividida.</p>
            </div>
            <div style="background:rgba(255,255,255,0.16);padding:0.7rem 1.1rem;border-radius:12px;text-align:center;backdrop-filter:blur(4px);border:1px solid rgba(255,255,255,0.2);">
                <div style="font-size:1.35rem;font-weight:800;color:#ffffff;">${completados.length} / ${lista.length}</div>
                <div style="font-size:0.72rem;color:#d1fae5;text-transform:uppercase;font-weight:700;letter-spacing:0.5px;">Casos Resueltos</div>
            </div>
        </div>

        <div style="margin-bottom:2.2rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:1rem;">
                <h3 style="margin:0;font-size:1.15rem;color:#0f172a;">🖥️ Estaciones Interactivas Paso a Paso (4 Simulaciones)</h3>
                <span style="font-size:0.78rem;color:#0284c7;font-weight:700;background:#e0f2fe;padding:4px 12px;border-radius:999px;">Monitor en Vivo + Informe PDF</span>
            </div>
            <div class="material-grid">${cardsSims}</div>
        </div>

        <div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:1rem;">
                <h3 style="margin:0;font-size:1.15rem;color:#0f172a;">📋 Casos Clínicos en Pantalla Dividida (${lista.length} Escenarios)</h3>
                <span style="font-size:0.78rem;color:#065f46;font-weight:700;background:#ecfdf5;padding:4px 12px;border-radius:999px;">Historia Clínica + Plan NANDA-NIC</span>
            </div>
            <div class="material-grid">${cardsCasos}</div>
        </div>
    `;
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
    var totalUnificado = totalCasos + 4;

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
        '<button type="button" class="side-nav-btn ' + (currentTab === 'casos' ? 'active' : '') + '" onclick="selectTab(\'casos\')"><span>🏥 Casos y Simulaciones</span><span style="font-size:0.72rem;background:#10b981;color:white;padding:1px 7px;border-radius:99px;font-weight:800;">' + totalUnificado + '</span></button>' +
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
    window.modEstudioAbierto = false;
    window.modEntrenoAbierto = false;
    currentTab = '';

    window.selectTab = function(tab) {
        if (tab === 'temario' && currentTab === 'temario') {
            window.carpetaTemarioAbierta = !window.carpetaTemarioAbierta;
            if (typeof window.construirArbolTemario === 'function') window.construirArbolTemario();
            return;
        }
        if (tab === 'temario') {
            window.carpetaTemarioAbierta = true;
            window.temaDesplegadoIdx = currentTopic;
        }
        currentTab = tab;
        if (tab === 'preguntas' && typeof quizState !== 'undefined') {
            quizState = { idx: 0, score: 0, trapsFailed: 0, log: [] };
        }
        window.renderApp();
    };

    window.renderApp = function() {
        var app = document.getElementById('app');
        if (!app) return;
        if (!window.ASIGNATURA || window.ASIGNATURA.length === 0) {
            app.innerHTML = '<div class="main-workspace"><div class="card-panel"><h2>No se han cargado temas en window.ASIGNATURA</h2></div></div>';
            return;
        }
        var topic = window.ASIGNATURA.at(currentTopic);
        var totalCasos = (window.BANCO_CASOS_ENFERMERIA || []).length;

        app.innerHTML = [
            '<header class="navbar">',
            '<div class="brand-area"><div class="brand-logo">🩺</div><div><div style="display:flex;align-items:center;gap:0.5rem;"><h1 style="font-size:1.15rem;font-weight:800;margin:0;color:#0f172a;">RheumaSim </h1><span class="brand-badge">Enfermería Reumatológica</span></div><small style="color:#64748b;font-size:0.76rem;">Simulación Clínica, Hospital de Día y Consulta </small></div></div>',
            '<div class="topbar-right">',
            '<div class="student-bar"><span style="font-size:0.72rem;color:#64748b;font-weight:800;">👤 ALUMNO:</span><input type="text" id="stName" placeholder="Nombre y Apellidos" style="width:185px;" value="' + (localStorage.getItem('stName') || '') + '" onchange="localStorage.setItem(\'stName\', this.value)"><input type="text" id="stGroup" placeholder="Grupo" style="width:85px;" value="' + (localStorage.getItem('stGroup') || '') + '" onchange="localStorage.setItem(\'stGroup\', this.value)"></div>',
            '<button type="button" class="btn-docente-top" onclick="lanzarPantallaDocente()">👩‍🏫 Panel Docente </button>',
            '</div></header>',

            '<div id="mainShell" class="app-shell">',
            '<aside id="leftNav" class="left-sidebar no-print">',

            '<details ' + (window.modEstudioAbierto ? 'open' : '') + ' ontoggle="window.modEstudioAbierto = this.open">',
            '<summary class="nav-section-title" style="cursor:pointer;">Módulos de Estudio</summary>',
            '<div class="nav-stack">',
            '<button type="button" class="side-nav-btn ' + (currentTab === 'temario' ? 'active' : '') + '" onclick="selectTab(\'temario\')"><span>📘 Temario y Cuidados</span></button>',
            topic.material ? '<button type="button" class="side-nav-btn ' + (currentTab === 'material' ? 'active' : '') + '" onclick="selectTab(\'material\')"><span>🧰 Material y Técnicas</span></button>' : '',
            '</div>',
            '</details>',

            '<details ' + (window.modEntrenoAbierto ? 'open' : '') + ' ontoggle="window.modEntrenoAbierto = this.open">',
            '<summary class="nav-section-title" style="cursor:pointer;">Entrenamiento Enfermero</summary>',
            '<div class="nav-stack">',
            topic.preguntas ? '<button type="button" class="side-nav-btn ' + (currentTab === 'preguntas' ? 'active' : '') + '" onclick="selectTab(\'preguntas\')"><span>📝 Test Avanzado</span><span style="font-size:0.72rem;background:#ecfdf5;color:#065f46;padding:1px 7px;border-radius:99px;font-weight:800;">' + topic.preguntas.length + '</span></button>' : '',
            '<button type="button" class="side-nav-btn ' + (currentTab === 'casos' ? 'active' : '') + '" onclick="selectTab(\'casos\')"><span>🏥 Casos Clínicos </span><span style="font-size:0.72rem;background:#10b981;color:white;padding:1px 7px;border-radius:99px;font-weight:800;">' + totalCasos + '</span></button>',
            '<button type="button" class="side-nav-btn ' + (currentTab === 'escalas' ? 'active' : '') + '" onclick="selectTab(\'escalas\')"><span>🎯 Escalas y Retos NIC</span></button>',
            '<button type="button" class="side-nav-btn ' + (currentTab === 'fame' ? 'active' : '') + '" onclick="selectTab(\'fame\')"><span>🛡️ Seguridad FAME</span></button>',
            '</div>',
            '</details>',

            '</aside>',

            '<main class="main-workspace"><div class="card-panel" id="mainPanel"></div></main>',
            '</div>'
        ].join('');

        window.renderPanel();
    };

    window.renderPanel = function() {
        var panel = document.getElementById('mainPanel');
        var topic = window.ASIGNATURA.at(currentTopic);
        if (!panel) return;

        if (currentTab === 'temario') {
            panel.innerHTML = topic.temario || '<p>Contenido en desarrollo.</p>';
            if (typeof window.filtrarPantallaTemario === 'function') window.filtrarPantallaTemario(window.seccionTemarioIdx);
            if (typeof window.construirArbolTemario === 'function') window.construirArbolTemario();
            return;
        }
        else if (currentTab === 'material') panel.innerHTML = topic.material || '<p>Sin material asociado.</p>';
        else if (currentTab === 'preguntas') renderQuiz(panel, topic.preguntas);
        else if (currentTab === 'casos') renderGaleriaCasos(panel);
        else if (currentTab === 'escalas') renderEscalasView(panel);
        else if (currentTab === 'fame') renderFameView(panel);
        else {
            panel.innerHTML = [
                '<div style="padding:1.25rem 0.75rem;max-width:820px;margin:0 auto;">',
                '<div style="border-bottom:1.5px solid #e2e8f0;padding-bottom:1rem;margin-bottom:1.25rem;">',
                '<span style="background:#ecfdf5;color:#065f46;font-size:0.72rem;font-weight:800;padding:4px 10px;border-radius:999px;letter-spacing:0.4px;">GUÍA DOCENTE Y SIMULACIÓN</span>',
                '<h2 style="margin:0.65rem 0 0.3rem 0;color:#0f172a;font-size:1.45rem;">Enfermería Reumatológica y Cuidados Crónicos</h2>',
                '<p style="margin:0;color:#64748b;font-size:0.9rem;">Entorno virtual de aprendizaje clínico para Hospital de Día Médico y Consulta de Reumatología.</p>',
                '</div>',

                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:1.15rem;margin-bottom:1.25rem;">',
                '<h3 style="margin:0 0 0.65rem 0;font-size:1rem;color:#0f172a;">🎯 Competencias y Objetivos de Aprendizaje</h3>',
                '<ul style="margin:0;padding-left:1.25rem;color:#334155;font-size:0.88rem;line-height:1.6;">',
                '<li>Valorar integralmente al paciente con patología musculoesquelética y autoinmune sistémica.</li>',
                '<li>Aplicar escalas clinimétricas validadas (DAS28, BASDAI, EVA) y planificar cuidados NANDA-NIC-NOC.</li>',
                '<li>Gestionar de forma segura la administración, monitorización y educación sanitaria de FAME y terapias biológicas.</li>',
                '<li>Preparar material y asistir en técnicas diagnósticas y terapéuticas habituales en consulta (artrocentesis, infiltraciones).</li>',
                '</ul>',
                '</div>',

                '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;">',
                '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:1rem;background:#ffffff;">',
                '<h4 style="margin:0 0 0.35rem 0;font-size:0.92rem;color:#065f46;">1. Módulos de Estudio</h4>',
                '<p style="margin:0;font-size:0.83rem;color:#475569;line-height:1.45;">Despliega la primera carpeta del menú izquierdo para revisar los fundamentos teóricos, protocolos de cuidados y el inventario de material clínico.</p>',
                '</div>',
                '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:1rem;background:#ffffff;">',
                '<h4 style="margin:0 0 0.35rem 0;font-size:0.92rem;color:#065f46;">2. Entrenamiento Enfermero</h4>',
                '<p style="margin:0;font-size:0.83rem;color:#475569;line-height:1.45;">Abre la segunda carpeta para poner a prueba tus conocimientos con cuestionarios avanzados, casos clínicos reales, escalas y alertas de farmacovigilancia.</p>',
                '</div>',
                '</div>',
                '</div>'
            ].join('');
        }

        if (typeof window.construirArbolTemario === 'function') window.construirArbolTemario();
    };

    window.renderApp();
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
