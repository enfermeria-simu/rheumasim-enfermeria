window.CASO_DOC_ACTUAL = null;

window.CHIPS_NANDA = new Array(
    '00004 Riesgo de infección', '00132 Dolor agudo', '00133 Dolor crónico',
    '00085 Deterioro de la movilidad física', '00155 Riesgo de caídas en adultos',
    '00046 Deterioro de la integridad cutánea', '00045 Deterioro de la mucosa oral',
    '00103 Deterioro de la deglución', '00093 Fatiga', '00161 Disposición para mejorar los conocimientos'
);

window.CHIPS_NIC = new Array(
    '5616 Enseñanza: medicamentos prescritos', '2314 Administración de medicación: IV',
    '6530 Manejo de la inmunización', '1380 Aplicación de calor o frío',
    '6490 Prevención de caídas', '3590 Vigilancia de la piel',
    '0200 Fomento del ejercicio', '0180 Manejo de la energía (Pacing)'
);

window.crearFichaVacia = function() {
    return {
        id: 'doc_' + Date.now(), categoria: 'Enfermería Reumatológica', titulo: '', pac: '',
        ale: 'NAMC', ant: '', pat: '', con: 'TA: 120/75 mmHg | FC: 76 lpm | Tª: 36.6 ºC | SatO2: 98%',
        cli: '', ana: '', img: '', med: '', nan: '', cui: '', des1: '', sol1: '', des2: '', sol2: '',
        adjuntoNombre: '', adjuntoTipo: '', adjuntoData: '',
        test: new Array(
            { q: '1. ', ops: new Array('', '', '', ''), ok: 0 },
            { q: '2. [TRAMPA] ', ops: new Array('', '', '', ''), ok: 0 },
            { q: '3. ', ops: new Array('', '', '', ''), ok: 0 },
            { q: '4. ', ops: new Array('', '', '', ''), ok: 0 },
            { q: '5. ', ops: new Array('', '', '', ''), ok: 0 }
        )
    };
};

window.generarConGeminiAPI = async function(tema, apiKey, btnEl) {
    if (!tema || !tema.trim()) { alert('Escribe primero la enfermedad o situación clínica.'); return; }
    if (!apiKey || !apiKey.trim()) { alert('Introduce tu API Key de Google Gemini o usa el Importador Rápido.'); return; }
    var txtOrig = btnEl.textContent;
    btnEl.disabled = true; btnEl.textContent = '⏳ Generando caso...';
    var prompt = 'Eres profesor de Enfermería Reumatológica. Crea un caso clínico sobre "' + tema.trim() + '" (100% rol autónomo enfermero). Devuelve SOLO JSON válido: {"categoria":"...","titulo":"...","pac":"...","ale":"...","ant":"...","pat":"...","con":"TA: ... | FC: ... | Tª: ... | SatO2: ...","cli":"...","ana":"...","img":"...","med":"...","nan":"...","cui":"...","des1":"...","sol1":"...","des2":"...","sol2":"...","test":[{"q":"1. ...","ops":["...","...","...","..."],"ok":0},{"q":"2. [TRAMPA] ...","ops":["...","...","...","..."],"ok":1},{"q":"3. ...","ops":["...","...","...","..."],"ok":2},{"q":"4. ...","ops":["...","...","...","..."],"ok":0},{"q":"5. ...","ops":["...","...","...","..."],"ok":1}]}';
    try {
        var url = 'https://googleapis.com' + encodeURIComponent(apiKey.trim());
        var res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: new Array({ parts: new Array({ text: prompt }) }) }) });
        var data = await res.json();
        if (data.error) throw new Error(data.error.message);
        var cleanJson = data.candidates.at(0).content.parts.at(0).text.replace(/```json/gi, '').replace(/```/g, '').trim();
        var obj = JSON.parse(cleanJson);
        obj.id = 'ia_' + Date.now(); obj.adjuntoNombre = ''; obj.adjuntoTipo = ''; obj.adjuntoData = '';
        if (window.cargarEnEditorDocente) window.cargarEnEditorDocente(obj);
    } catch (err) { alert('Error Gemini API: ' + err.message); }
    finally { btnEl.disabled = false; btnEl.textContent = txtOrig; }
};
window.abrirModoDocente = function(cont) {
    if (!cont) return;
    cont.innerHTML = '';

    var box = document.createElement('div');
    box.className = 'card-panel';
    box.style.padding = '1.8rem';

    var top = document.createElement('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;margin-bottom:1.2rem;padding-bottom:1rem;border-bottom:2px solid #ecfdf5;';
    var titBox = document.createElement('div');
    var bdg = document.createElement('span');
    bdg.textContent = 'ESTUDIO DOCENTE • ENFERMERÍA REUMATOLÓGICA';
    bdg.style.cssText = 'font-size:0.68rem;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:2px 9px;border-radius:99px;font-weight:800;';
    var tit = document.createElement('h2');
    tit.textContent = '👩‍🏫 Creador Clínico y Evaluación de Casos';
    tit.style.cssText = 'margin:0.35rem 0 0;border:none;padding:0;font-size:1.35rem;';
    titBox.append(bdg, tit);

    var nav = document.createElement('div');
    nav.style.cssText = 'display:flex;gap:0.5rem;flex-wrap:wrap;';
    var b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'btn-action'; b1.style.margin = '0'; b1.textContent = '🏥 1. Creador Clínico';
    var b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'btn-action'; b2.style.cssText = 'margin:0;background:#0284c7;'; b2.textContent = '⚡ 2. Autocorrector y Actas';
    var b3 = document.createElement('button'); b3.type = 'button'; b3.className = 'btn-action'; b3.style.cssText = 'margin:0;background:#be123c;'; b3.textContent = '⬅️ Volver al Aula';
    b3.onclick = function() { if (window.selectTab) window.selectTab('temario'); else location.reload(); };
    nav.append(b1, b2, b3);
    top.append(titBox, nav);

    var p1 = document.createElement('div');
    var p2 = document.createElement('div');
    p2.className = 'hidden';
    b1.onclick = function() { p1.classList.remove('hidden'); p2.classList.add('hidden'); };
    b2.onclick = function() { p2.classList.remove('hidden'); p1.classList.add('hidden'); };

    var accBar = document.createElement('div');
    accBar.style.cssText = 'background:#ecfdf5;border:1px solid #a7f3d0;padding:0.9rem 1.1rem;border-radius:12px;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.7rem;';

    var leftTools = document.createElement('div');
    leftTools.style.cssText = 'display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;';

    var bNew = document.createElement('button');
    bNew.type = 'button';
    bNew.textContent = '✨ Nueva Ficha en Blanco';
    bNew.style.cssText = 'background:#0f172a;color:white;border:none;padding:0.52rem 0.9rem;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.82rem;';
    bNew.onclick = function() { window.cargarEnEditorDocente(window.crearFichaVacia()); };

    var sel = document.createElement('select');
    sel.style.cssText = 'padding:0.5rem 0.8rem;border-radius:8px;border:1.5px solid #10b981;font-weight:700;background:white;max-width:300px;font-size:0.82rem;';
    var opt0 = document.createElement('option'); opt0.value = ''; opt0.textContent = '📂 Duplicar un caso del aula...'; sel.appendChild(opt0);
    (window.BANCO_CASOS_ENFERMERIA || new Array()).forEach(function(c, i) {
        var o = document.createElement('option'); o.value = i; o.textContent = c.titulo; sel.appendChild(o);
    });
    sel.onchange = function() {
        if (this.value === '') return;
        var obj = JSON.parse(JSON.stringify(window.BANCO_CASOS_ENFERMERIA.at(parseInt(this.value))));
        obj.id = 'dup_' + Date.now();
        obj.titulo = obj.titulo + ' (Copia)';
        window.cargarEnEditorDocente(obj);
    };

    var bToggleIA = document.createElement('button');
    bToggleIA.type = 'button';
    bToggleIA.textContent = '🤖 Asistente IA (Opcional)';
    bToggleIA.style.cssText = 'background:#e0f2fe;color:#0369a1;border:1.5px solid #7dd3fc;padding:0.48rem 0.85rem;border-radius:8px;font-weight:800;cursor:pointer;font-size:0.82rem;';
    leftTools.append(bNew, sel, bToggleIA);

    var rightTools = document.createElement('div');
    rightTools.style.cssText = 'display:flex;gap:0.5rem;flex-wrap:wrap;';
    var bPub = document.createElement('button'); bPub.type = 'button'; bPub.className = 'btn-action'; bPub.style.margin = '0'; bPub.textContent = '📌 Publicar en Aula';
    bPub.onclick = function() { window.publicarCasoEnAula(); };
    var bDl = document.createElement('button'); bDl.type = 'button'; bDl.className = 'btn-action'; bDl.style.cssText = 'margin:0;background:#0284c7;'; bDl.textContent = '⬇️ Descargar Ficha (.HTML)';
    bDl.onclick = function() { window.descargarFichaHTML(); };
    rightTools.append(bPub, bDl);
    accBar.append(leftTools, rightTools);

    var iaPanel = document.createElement('div');
    iaPanel.className = 'hidden';
    iaPanel.style.cssText = 'background:#0f172a;color:white;padding:1.1rem 1.3rem;border-radius:12px;margin-bottom:1.1rem;border:1.5px solid #0284c7;';
    bToggleIA.onclick = function() { iaPanel.classList.toggle('hidden'); };

    var iaRow1 = document.createElement('div');
    iaRow1.style.cssText = 'display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.75rem;';
    var iaTema = document.createElement('input');
    iaTema.placeholder = 'Enfermedad o situación clínica (ej: Policondritis recidivante, Vasculitis ANCA)...';
    iaTema.style.cssText = 'flex:2;min-width:220px;padding:0.55rem 0.8rem;border-radius:8px;border:1px solid #334155;background:#1e293b;color:white;font-size:0.84rem;';
    var iaKey = document.createElement('input');
    iaKey.type = 'password';
    iaKey.placeholder = 'API Key Gemini (Opcional)';
    iaKey.value = localStorage.getItem('gemini_key_reuma') || '';
    iaKey.onchange = function() { localStorage.setItem('gemini_key_reuma', this.value); };
    iaKey.style.cssText = 'flex:1;min-width:170px;padding:0.55rem 0.8rem;border-radius:8px;border:1px solid #334155;background:#1e293b;color:white;font-size:0.84rem;';
    var bRunIA = document.createElement('button');
    bRunIA.type = 'button';
    bRunIA.textContent = '⚡ Generar con API';
    bRunIA.style.cssText = 'background:#10b981;color:white;border:none;padding:0.55rem 1rem;border-radius:8px;font-weight:800;cursor:pointer;font-size:0.82rem;';
    bRunIA.onclick = function() { window.generarConGeminiAPI(iaTema.value, iaKey.value, bRunIA); };
    iaRow1.append(iaTema, iaKey, bRunIA);

    var iaRow2 = document.createElement('div');
    iaRow2.style.cssText = 'display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;border-top:1px solid #334155;padding-top:0.75rem;';
    var bCopyPrompt = document.createElement('button');
    bCopyPrompt.type = 'button';
    bCopyPrompt.textContent = '1. Copiar Prompt para Chat IA';
    bCopyPrompt.style.cssText = 'background:#334155;color:#e2e8f0;border:1px solid #475569;padding:0.5rem 0.85rem;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.8rem;';
    bCopyPrompt.onclick = function() {
        var t = iaTema.value.trim() || 'Patología reumatológica';
        var p = 'Actúa como docente universitario de Enfermería Reumatológica. Crea un caso clínico sobre "' + t + '" (100% rol autónomo enfermero). Devuelve SOLO JSON válido: {"categoria":"...","titulo":"...","pac":"...","ale":"...","ant":"...","pat":"...","con":"TA: ... | FC: ... | Tª: ... | SatO2: ...","cli":"...","ana":"...","img":"...","med":"...","nan":"...","cui":"...","des1":"...","sol1":"...","des2":"...","sol2":"...","test":[{"q":"1. ...","ops":["...","...","...","..."],"ok":0},{"q":"2. [TRAMPA] ...","ops":["...","...","...","..."],"ok":1},{"q":"3. ...","ops":["...","...","...","..."],"ok":2},{"q":"4. ...","ops":["...","...","...","..."],"ok":0},{"q":"5. ...","ops":["...","...","...","..."],"ok":1}]}';
        navigator.clipboard.writeText(p);
        alert('📋 Prompt copiado. Pégalo en tu chat de IA y luego pega aquí el JSON resultante.');
    };

    var inpJson = document.createElement('input');
    inpJson.placeholder = '2. Pega aquí el JSON devuelto por el chat IA...';
    inpJson.style.cssText = 'flex:1;min-width:220px;padding:0.5rem 0.8rem;border-radius:8px;border:1px solid #475569;background:#1e293b;color:white;font-size:0.82rem;';
    var bImportJson = document.createElement('button');
    bImportJson.type = 'button';
    bImportJson.textContent = '📥 Cargar JSON';
    bImportJson.style.cssText = 'background:#0284c7;color:white;border:none;padding:0.5rem 0.9rem;border-radius:8px;font-weight:800;cursor:pointer;font-size:0.8rem;';
    bImportJson.onclick = function() {
        try {
            var clean = inpJson.value.replace(/```json/gi, '').replace(/```/g, '').trim();
            var obj = JSON.parse(clean);
            obj.id = 'imp_' + Date.now();
            obj.adjuntoNombre = ''; obj.adjuntoTipo = ''; obj.adjuntoData = '';
            window.cargarEnEditorDocente(obj);
            inpJson.value = '';
        } catch (e) { alert('❌ El texto pegado no es un JSON válido.'); }
    };
    iaRow2.append(bCopyPrompt, inpJson, bImportJson);
    iaPanel.append(iaRow1, iaRow2);
    var grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1.2fr 1fr;gap:1.4rem;align-items:start;';
    var colLeft = document.createElement('div');

    var cardForm = document.createElement('div');
    cardForm.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:1.2rem;margin-bottom:1.1rem;';
    var hF = document.createElement('h3'); hF.textContent = '1. Historia Clínica, Pruebas Adjuntas y Cuidados'; hF.style.marginTop = '0';
    cardForm.appendChild(hF);

    var campos = new Array(
        new Array('titulo', 'Título del Caso Clínico', 'input'),
        new Array('pac', 'Paciente (Iniciales, Edad, Sexo, Profesión)', 'input'),
        new Array('ale', 'Alerta de Alergias', 'input'),
        new Array('ant', 'Antecedentes Personales Relevantes', 'input'),
        new Array('pat', 'Diagnóstico / Situación Clínica', 'input'),
        new Array('con', 'Constantes y Escalas (separadas por |)', 'input'),
        new Array('cli', 'Valoración Clínica de Enfermería', 'textarea'),
        new Array('ana', 'Resultados de Analítica e Inmunología', 'input'),
        new Array('img', 'Pruebas de Imagen / Técnicas Complementarias', 'input'),
        new Array('med', 'Tratamiento Prescrito', 'input')
    );

    campos.forEach(function(par) {
        var lbl = document.createElement('label');
        lbl.textContent = par.at(1);
        lbl.style.cssText = 'font-size:0.72rem;font-weight:700;color:#475569;text-transform:uppercase;display:block;';
        var el = document.createElement(par.at(2));
        el.id = 'ed-' + par.at(0);
        el.style.cssText = 'width:100%;padding:0.5rem 0.7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:white;font-size:0.85rem;margin:0.2rem 0 0.65rem;';
        if (par.at(2) === 'textarea') el.rows = 2;
        el.oninput = function() {
            if (window.CASO_DOC_ACTUAL) window.CASO_DOC_ACTUAL[par.at(0)] = this.value;
            window.refrescarMonitorPrevia();
        };
        cardForm.append(lbl, el);
    });

    var upBox = document.createElement('div');
    upBox.style.cssText = 'background:#f0f9ff;border:1.5px dashed #0284c7;border-radius:10px;padding:0.85rem;margin:0.5rem 0 0.9rem;';
    var upLbl = document.createElement('label');
    upLbl.textContent = '📎 ADJUNTAR ANALÍTICA O PRUEBA DIAGNÓSTICA (Imagen JPG/PNG o PDF)';
    upLbl.style.cssText = 'font-size:0.74rem;font-weight:800;color:#0369a1;display:block;margin-bottom:0.4rem;';
    var upInp = document.createElement('input');
    upInp.type = 'file'; upInp.accept = 'image/*,.pdf'; upInp.style.cssText = 'font-size:0.82rem;width:100%;';
    var upInfo = document.createElement('div');
    upInfo.id = 'ed-adjunto-info';
    upInfo.style.cssText = 'font-size:0.78rem;color:#0f172a;margin-top:0.35rem;font-weight:600;';

    upInp.onchange = function(e) {
        var file = e.target.files.item(0);
        if (!file || !window.CASO_DOC_ACTUAL) return;
        var reader = new FileReader();
        reader.onload = function(ev) {
            window.CASO_DOC_ACTUAL.adjuntoNombre = file.name;
            window.CASO_DOC_ACTUAL.adjuntoTipo = file.type;
            window.CASO_DOC_ACTUAL.adjuntoData = ev.target.result;
            upInfo.textContent = '✅ Archivo adjuntado: ' + file.name;
            window.refrescarMonitorPrevia();
        };
        reader.readAsDataURL(file);
    };
    upBox.append(upLbl, upInp, upInfo);
    cardForm.appendChild(upBox);

    var lblNan = document.createElement('label'); lblNan.textContent = 'DIAGNÓSTICOS NANDA PRIORITARIOS (Clic para insertar)';
    lblNan.style.cssText = 'font-size:0.72rem;font-weight:700;color:#475569;display:block;';
    var chipsN = document.createElement('div'); chipsN.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.3rem;margin:0.3rem 0;';
    window.CHIPS_NANDA.forEach(function(ch) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = '+ ' + ch;
        b.style.cssText = 'font-size:0.7rem;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:2px 7px;border-radius:6px;cursor:pointer;font-weight:700;';
        b.onclick = function() {
            var inp = document.getElementById('ed-nan');
            inp.value = inp.value ? (inp.value + ' | ' + ch) : ch;
            window.CASO_DOC_ACTUAL.nan = inp.value;
            window.refrescarMonitorPrevia();
        };
        chipsN.appendChild(b);
    });
    var inpNan = document.createElement('input'); inpNan.id = 'ed-nan';
    inpNan.style.cssText = 'width:100%;padding:0.5rem 0.7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:white;font-size:0.85rem;margin-bottom:0.65rem;';
    inpNan.oninput = function() { window.CASO_DOC_ACTUAL.nan = this.value; window.refrescarMonitorPrevia(); };

    var lblNic = document.createElement('label'); lblNic.textContent = 'INTERVENCIONES NIC CLAVE (Clic para insertar)';
    lblNic.style.cssText = 'font-size:0.72rem;font-weight:700;color:#475569;display:block;';
    var chipsC = document.createElement('div'); chipsC.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.3rem;margin:0.3rem 0;';
    window.CHIPS_NIC.forEach(function(ch) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = '+ ' + ch;
        b.style.cssText = 'font-size:0.7rem;background:#e0f2fe;color:#0369a1;border:1px solid #bae6fd;padding:2px 7px;border-radius:6px;cursor:pointer;font-weight:700;';
        b.onclick = function() {
            var inp = document.getElementById('ed-cui');
            inp.value = inp.value ? (inp.value + ' | ' + ch) : ch;
            window.CASO_DOC_ACTUAL.cui = inp.value;
            window.refrescarMonitorPrevia();
        };
        chipsC.appendChild(b);
    });
    var inpCui = document.createElement('input'); inpCui.id = 'ed-cui';
    inpCui.style.cssText = 'width:100%;padding:0.5rem 0.7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:white;font-size:0.85rem;margin-bottom:0.65rem;';
    inpCui.oninput = function() { window.CASO_DOC_ACTUAL.cui = this.value; window.refrescarMonitorPrevia(); };
    cardForm.append(lblNan, chipsN, inpNan, lblNic, chipsC, inpCui);

    new Array(
        new Array('des1', 'Pregunta Desarrollo Enfermero 1', 'input'),
        new Array('sol1', 'Criterios de Corrección 1', 'textarea'),
        new Array('des2', 'Pregunta Desarrollo Enfermero 2', 'input'),
        new Array('sol2', 'Criterios de Corrección 2', 'textarea')
    ).forEach(function(par) {
        var lbl = document.createElement('label'); lbl.textContent = par.at(1);
        lbl.style.cssText = 'font-size:0.72rem;font-weight:700;color:#475569;text-transform:uppercase;display:block;';
        var el = document.createElement(par.at(2)); el.id = 'ed-' + par.at(0);
        el.style.cssText = 'width:100%;padding:0.5rem 0.7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:white;font-size:0.85rem;margin:0.2rem 0 0.65rem;';
        if (par.at(2) === 'textarea') el.rows = 2;
        el.oninput = function() { window.CASO_DOC_ACTUAL[par.at(0)] = this.value; window.refrescarMonitorPrevia(); };
        cardForm.append(lbl, el);
    });

    var cardTest = document.createElement('div');
    cardTest.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:1.2rem;';
    var hT = document.createElement('h3'); hT.textContent = '2. Preguntas Tipo Test (Marca el círculo de la correcta)'; hT.style.marginTop = '0';
    var boxTest = document.createElement('div'); boxTest.id = 'ed-test-list';
    cardTest.append(hT, boxTest);
    colLeft.append(cardForm, cardTest);

    var colRight = document.createElement('div');
    colRight.style.cssText = 'position:sticky;top:5rem;background:white;border:2px solid #10b981;border-radius:14px;padding:1.2rem;';
    var titPrev = document.createElement('div');
    titPrev.textContent = '👁️ MONITOR CLÍNICO EN VIVO (VISTA ALUMNO)';
    titPrev.style.cssText = 'font-size:0.78rem;font-weight:800;color:#065f46;margin-bottom:0.75rem;';
    var prevBody = document.createElement('div');
    prevBody.id = 'ed-prev-monitor';
    prevBody.style.cssText = 'max-height:74vh;overflow-y:auto;';
    colRight.append(titPrev, prevBody);

    grid.append(colLeft, colRight);
    p1.append(accBar, iaPanel, grid);
    var hdrA = document.createElement('div');
    hdrA.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;margin-bottom:1rem;';
    var h3A = document.createElement('h3'); h3A.textContent = '⚡ Autocorrector de Entregas y Registro de Notas'; h3A.style.cssText = 'margin:0;border:none;background:none;padding:0;';
    var bCsv = document.createElement('button'); bCsv.type = 'button'; bCsv.className = 'btn-action'; bCsv.style.cssText = 'margin:0;background:#059669;'; bCsv.textContent = '📊 Exportar Actas Excel (.CSV)';
    bCsv.onclick = function() { window.exportarCsvActas(); };
    hdrA.append(h3A, bCsv);

    var txtEnt = document.createElement('textarea'); txtEnt.id = 'auto-raw'; txtEnt.rows = 4;
    txtEnt.placeholder = 'Pega aquí la entrega copiada por el alumno desde su simulador...';
    txtEnt.style.cssText = 'width:100%;padding:0.75rem;border:1.5px solid #10b981;border-radius:10px;margin-bottom:0.75rem;font-family:monospace;font-size:0.82rem;';

    var bAuto = document.createElement('button'); bAuto.type = 'button'; bAuto.className = 'btn-action'; bAuto.style.margin = '0 0 1rem 0'; bAuto.textContent = '⚡ Evaluar Entrega y Guardar en Acta';
    var resBox = document.createElement('div'); resBox.id = 'auto-res';
    resBox.style.cssText = 'background:#ecfdf5;border-left:4px solid #10b981;padding:0.9rem 1.1rem;border-radius:8px;margin-bottom:1.1rem;font-weight:700;color:#065f46;white-space:pre-wrap;';
    resBox.textContent = 'Pendiente de analizar entrega...';

    var tbl = document.createElement('table');
    var thead = document.createElement('thead');
    var trH = document.createElement('tr');
    new Array('Alumno', 'Grupo', 'Caso Clínico', 'Seguridad', 'Nota', 'Observaciones').forEach(function(col) {
        var th = document.createElement('th'); th.textContent = col; trH.appendChild(th);
    });
    thead.appendChild(trH);
    var tbody = document.createElement('tbody'); tbody.id = 'actas-tb';
    tbl.append(thead, tbody);

    bAuto.onclick = function() {
        var raw = txtEnt.value; if (!raw.trim()) { alert('Pega primero el texto entregado por el alumno.'); return; }
        var mAl = raw.match(/ALUMNO:\s*(.*)/i), mGrp = raw.match(/GRUPO:\s*(.*)/i), mTest = raw.match(/TEST:\s*(.*)/i);
        var tStr = mTest ? mTest.at(1) : '';
        var okCount = (tStr.match(/\(OK\)/g) || new Array()).length;
        var trampa = tStr.indexOf('FALLO_TRAMPA') !== -1;
        var ptsTest = (okCount / 5) * 4.0;
        var ptsDev = raw.length > 260 ? 5.5 : (raw.length > 140 ? 4.0 : 2.0);
        var nota = Math.min(10, ptsTest + ptsDev);
        if (trampa && nota > 3.0) nota = 3.0;

        var al = mAl ? mAl.at(1).trim() : 'Alumno';
        var grp = mGrp ? mGrp.at(1).trim() : 'General';
        var nl = String.fromCharCode(10);
        var fb = 'Test clínico: ' + okCount + '/5 aciertos.' + (trampa ? ' ALERTA CRÍTICA: Fallo en seguridad del paciente (nota limitada a 3.0).' : ' Criterios de seguridad y cuidados adecuados.');

        resBox.textContent = '✅ EVALUACIÓN COMPLETADA:' + nl + '• Alumno/a: ' + al + ' (' + grp + ')' + nl + '• Calificación Final: ' + nota.toFixed(2) + ' / 10' + nl + '• Dictamen: ' + fb;

        var rawL = localStorage.getItem('actas_reuma');
        var lista = rawL ? JSON.parse(rawL) : new Array();
        lista.push({ al: al, grp: grp, caso: (window.CASO_DOC_ACTUAL ? window.CASO_DOC_ACTUAL.titulo : 'Caso Clínico'), seg: trampa ? '🚨 Crítico' : '✔ Segura', nota: nota.toFixed(2), fb: fb });
        localStorage.setItem('actas_reuma', JSON.stringify(lista));
        window.pintarActasDocente();
    };

    p2.append(hdrA, txtEnt, bAuto, resBox, tbl);
    box.append(top, p1, p2);
    cont.appendChild(box);

    window.cargarEnEditorDocente(window.crearFichaVacia());
    window.pintarActasDocente();
};
window.cargarEnEditorDocente = function(obj) {
    window.CASO_DOC_ACTUAL = obj;
    new Array('titulo', 'pac', 'ale', 'ant', 'pat', 'con', 'cli', 'ana', 'img', 'med', 'nan', 'cui', 'des1', 'sol1', 'des2', 'sol2').forEach(function(k) {
        var el = document.getElementById('ed-' + k);
        if (el) el.value = obj[k] || '';
    });
    var infoAdj = document.getElementById('ed-adjunto-info');
    if (infoAdj) infoAdj.textContent = obj.adjuntoNombre ? ('✅ Archivo adjuntado: ' + obj.adjuntoNombre) : '';

    var tList = document.getElementById('ed-test-list');
    if (tList && obj.test) {
        tList.innerHTML = '';
        obj.test.forEach(function(qObj, idx) {
            var card = document.createElement('div');
            card.style.cssText = 'background:white;border:1px solid #cbd5e1;border-radius:8px;padding:0.75rem;margin-bottom:0.65rem;';
            var qInp = document.createElement('input');
            qInp.value = qObj.q;
            qInp.style.cssText = 'width:100%;padding:0.4rem 0.6rem;border:1.5px solid #10b981;border-radius:6px;font-weight:700;font-size:0.82rem;margin-bottom:0.45rem;';
            qInp.oninput = function() { qObj.q = this.value; window.refrescarMonitorPrevia(); };
            card.appendChild(qInp);

            qObj.ops.forEach(function(opTxt, j) {
                var row = document.createElement('div');
                row.style.cssText = 'display:flex;align-items:center;gap:0.4rem;margin-bottom:0.3rem;';
                var rad = document.createElement('input');
                rad.type = 'radio'; rad.name = 'rad-q-' + idx; rad.checked = (j === qObj.ok);
                rad.onchange = function() { qObj.ok = j; window.refrescarMonitorPrevia(); };
                var oInp = document.createElement('input');
                oInp.value = opTxt;
                oInp.style.cssText = 'flex:1;padding:0.35rem 0.55rem;border:1px solid #cbd5e1;border-radius:6px;font-size:0.8rem;';
                oInp.oninput = function() { qObj.ops[j] = this.value; window.refrescarMonitorPrevia(); };
                row.append(rad, oInp);
                card.appendChild(row);
            });
            tList.appendChild(card);
        });
    }
    window.refrescarMonitorPrevia();
};

window.refrescarMonitorPrevia = function() {
    var c = window.CASO_DOC_ACTUAL;
    var prev = document.getElementById('ed-prev-monitor');
    if (!c || !prev) return;

    var adjHTML = '';
    if (c.adjuntoData) {
        if (c.adjuntoTipo && c.adjuntoTipo.indexOf('image/') === 0) {
            adjHTML = '<div style="margin:0.6rem 0;padding:0.5rem;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;"><div style="font-size:0.72rem;font-weight:800;color:#0369a1;margin-bottom:0.3rem;">📎 PRUEBA ADJUNTA: ' + c.adjuntoNombre + '</div><img src="' + c.adjuntoData + '" style="max-width:100%;border-radius:6px;border:1px solid #e2e8f0;"></div>';
        } else {
            adjHTML = '<div style="margin:0.6rem 0;padding:0.6rem;background:#f0f9ff;border:1px solid #bae6fd;border-radius:8px;font-size:0.78rem;font-weight:700;color:#0369a1;">📄 Documento PDF adjunto: ' + c.adjuntoNombre + '</div>';
        }
    }

    var vitHTML = (c.con || '').split('|').map(function(item) {
        var p = item.split(':');
        return '<div class="vital-box"><span>' + (p.at(0) || '').trim() + '</span><strong>' + (p.at(1) || '').trim() + '</strong></div>';
    }).join('');

    prev.innerHTML = '<div style="background:#0f172a;color:white;padding:0.95rem;border-radius:10px;margin-bottom:0.7rem;">' +
        '<div style="font-size:0.68rem;color:#5eead4;font-weight:800;">' + (c.categoria || 'HISTORIA CLÍNICA') + '</div>' +
        '<strong>' + (c.pac || 'Paciente sin definir') + '</strong><br>' +
        '<span style="display:inline-block;margin-top:0.35rem;background:#dc2626;padding:2px 8px;border-radius:5px;font-size:0.74rem;font-weight:700;">⚠️ ' + (c.ale || 'NAMC') + '</span></div>' +
        '<div class="vitals-bar">' + vitHTML + '</div>' +
        '<div style="font-size:0.83rem;">' +
        '<p style="margin-bottom:0.4rem;"><strong>Diagnóstico:</strong> ' + (c.pat || '') + '</p>' +
        '<p style="margin-bottom:0.4rem;"><strong>Valoración:</strong> ' + (c.cli || '') + '</p>' +
        '<p style="margin-bottom:0.4rem;"><strong>Analítica:</strong> ' + (c.ana || '') + '</p>' +
        adjHTML +
        '<div style="background:#fffbeb;padding:0.6rem;border-left:4px solid #f59e0b;border-radius:0 6px 6px 0;margin:0.5rem 0;">💊 <strong>Tratamiento:</strong> ' + (c.med || '') + '</div>' +
        '<div style="background:#ecfdf5;padding:0.6rem;border-left:4px solid #10b981;border-radius:0 6px 6px 0;font-size:0.78rem;"><strong>NANDA:</strong> ' + (c.nan || '') + '<br><strong>NIC:</strong> ' + (c.cui || '') + '</div></div>';
};

window.publicarCasoEnAula = function() {
    if (!window.CASO_DOC_ACTUAL) return;
    if (!window.CASO_DOC_ACTUAL.titulo.trim()) { alert('Escribe un título antes de publicar el caso.'); return; }
    window.BANCO_CASOS_ENFERMERIA = window.BANCO_CASOS_ENFERMERIA || new Array();
    var copia = JSON.parse(JSON.stringify(window.CASO_DOC_ACTUAL));
    copia.id = 'custom_' + Date.now();
    if (copia.adjuntoData) {
        if (copia.adjuntoTipo && copia.adjuntoTipo.indexOf('image/') === 0) {
            copia.img = (copia.img || '') + '<br><img src="' + copia.adjuntoData + '" style="max-width:100%;margin-top:0.5rem;border-radius:8px;border:1px solid #cbd5e1;">';
        } else {
            copia.img = (copia.img || '') + '<br><a href="' + copia.adjuntoData + '" download="' + copia.adjuntoNombre + '" style="display:inline-block;margin-top:0.4rem;color:#0284c7;font-weight:700;">📄 Descargar Informe Adjunto (' + copia.adjuntoNombre + ')</a>';
        }
    }
    window.BANCO_CASOS_ENFERMERIA.unshift(copia);
    alert('✅ Caso "' + copia.titulo + '" publicado en "Casos Clínicos" del aula.');
};

window.pintarActasDocente = function() {
    var raw = localStorage.getItem('actas_reuma');
    var lista = raw ? JSON.parse(raw) : new Array();
    var tb = document.getElementById('actas-tb');
    if (!tb) return;
    tb.innerHTML = '';
    lista.forEach(function(r) {
        var tr = document.createElement('tr');
        new Array(r.al, r.grp, r.caso, r.seg, r.nota, r.fb).forEach(function(v) {
            var td = document.createElement('td'); td.textContent = v; tr.appendChild(td);
        });
        tb.appendChild(tr);
    });
};

window.exportarCsvActas = function() {
    var raw = localStorage.getItem('actas_reuma');
    var lista = raw ? JSON.parse(raw) : new Array();
    var nl = String.fromCharCode(10);
    var csv = '\uFEFFAlumno;Grupo;Caso;Seguridad;Nota;Observaciones' + nl;
    lista.forEach(function(r) { csv += r.al + ';' + r.grp + ';' + r.caso + ';' + r.seg + ';' + r.nota + ';' + r.fb + nl; });
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(new Array(csv), { type: 'text/csv;charset=utf-8;' })); a.download = 'actas_enfermeria_reuma.csv'; a.click();
};

window.descargarFichaHTML = function() {
    var c = window.CASO_DOC_ACTUAL; if (!c) return;
    var doc = document.implementation.createHTMLDocument(c.titulo || 'Caso Clínico');
    doc.body.style.cssText = 'font-family:system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:2rem;background:#f8faf9;color:#0f172a;';
    var h = doc.createElement('h2'); h.textContent = c.titulo || 'Caso Clínico';
    var p1 = doc.createElement('p'); p1.textContent = 'Paciente: ' + c.pac + ' | Alergias: ' + c.ale;
    var p2 = doc.createElement('p'); p2.textContent = 'Clínica: ' + c.cli + ' | Analítica: ' + c.ana;
    doc.body.append(h, p1, p2);
    if (c.adjuntoData && c.adjuntoTipo && c.adjuntoTipo.indexOf('image/') === 0) {
        var im = doc.createElement('img'); im.src = c.adjuntoData; im.style.cssText = 'max-width:100%;border-radius:10px;margin:1rem 0;';
        doc.body.appendChild(im);
    }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(new Array('<!DOCTYPE html>' + doc.documentElement.outerHTML), { type: 'text/html;charset=utf-8' }));
    a.download = 'caso_clinico_enfermeria.html'; a.click();
};
