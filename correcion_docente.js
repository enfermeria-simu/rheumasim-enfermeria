(function() {
    function montarVisorECOE() {
        var btnDesc = document.getElementById('btn-desc-html');
        if (btnDesc && !btnDesc.dataset.ecoListo) {
            btnDesc.dataset.ecoListo = '1';
            btnDesc.onclick = function() {
                var pac = document.getElementById('f-pac').value;
                var ale = document.getElementById('f-ale').value;
                var ant = document.getElementById('f-ant').value;
                var pat = document.getElementById('f-pat').value;
                var con = document.getElementById('f-con').value;
                var cli = document.getElementById('f-cli').value;
                var ana = document.getElementById('f-ana').value;
                var img = document.getElementById('f-img').value;
                var med = document.getElementById('f-med').value;
                var nan = document.getElementById('f-nan').value;
                var cui = document.getElementById('f-cui').value;
                var des1 = document.getElementById('f-des1').value;
                var sol1 = document.getElementById('f-sol1').value;
                var des2 = document.getElementById('f-des2').value;
                var sol2 = document.getElementById('f-sol2').value;

                var boxTest = document.getElementById('editor-5-test-box');
                var bloquesQ = boxTest ? Array.from(boxTest.children) : [];
                var preguntasExport = bloquesQ.map(function(b) {
                    var qTxt = b.querySelector('.ed-q-txt') ? b.querySelector('.ed-q-txt').value : '';
                    var opInps = Array.from(b.querySelectorAll('.ed-o-txt'));
                    var ops = opInps.map(function(o) { return o.value; });
                    var okIdx = opInps.findIndex(function(o) {
                        return o.style.background.indexOf('240, 253, 244') !== -1 || o.style.background === '#f0fdf4';
                    });
                    if (okIdx === -1) okIdx = 0;
                    return { q: qTxt, ops: ops, ok: okIdx };
                });

                var sinAl = ale.indexOf('NAMC') !== -1;
                var vitals = con.split('|').map(function(item) {
                    var p = item.split(':');
                    return '<div class="v-box"><span>' + (p[0] || '').trim() + '</span><strong>' + (p[1] || '').trim() + '</strong></div>';
                }).join('');

                var testHTML = '';
                preguntasExport.forEach(function(it, i) {
                    testHTML += '<div style="margin-bottom:1rem;padding-bottom:0.7rem;border-bottom:1px solid #cbd5e1;"><p><strong>' + it.q + '</strong></p>';
                    it.ops.forEach(function(opTxt, j) {
                        var esOk = (j === it.ok);
                        var trampa = it.q.indexOf('TRAMPA') !== -1 ? '1' : '0';
                        testHTML += '<button class="op" data-q="' + i + '" data-letra="' + ['A','B','C','D'][j] + '" data-ok="' + (esOk ? '1' : '0') + '" data-trampa="' + trampa + '" onclick="elegirTest(this)">' + ['A) ','B) ','C) ','D) '][j] + opTxt + '</button>';
                    });
                    testHTML += '</div>';
                });
                var scriptAl = [
                    '<scr' + 'ipt>',
                    'var respTest = ["Sin responder","Sin responder","Sin responder","Sin responder","Sin responder"];',
                    'function elegirTest(b){ var q=parseInt(b.getAttribute("data-q")); var ok=b.getAttribute("data-ok")==="1"; var letra=b.getAttribute("data-letra"); var trampa=b.getAttribute("data-trampa")==="1"; var h=b.parentNode.querySelectorAll(".op"); for(var i=0;i<h.length;i++){h[i].className="op";} b.className=ok?"op ok":"op bad"; respTest[q]="P"+(q+1)+":"+letra+(ok?"(OK)":(trampa?"(FALLO_TRAMPA)":"(FALLO)")); }',
                    'function verCriterios(){ if(document.getElementById("r1").value.trim().length<15||document.getElementById("r2").value.trim().length<15){alert("Desarrolla ambas preguntas escritas primero.");return;} document.getElementById("s1").style.display="block"; document.getElementById("s2").style.display="block"; }',
                    'function copiarEntregaCompleta(){ var nom=document.getElementById("nom").value||"Alumno sin nombre"; var grp=document.getElementById("grp").value||"General"; var bloque="=== ENTREGA SIMULACIÓN CLÍNICA ===\\nALUMNO: "+nom+"\\nGRUPO: "+grp+"\\nCASO: ' + pat.replace(/"/g, "'") + '\\nTEST: "+respTest.join(" | ")+"\\n--- DESARROLLO 1 ---\\n"+document.getElementById("r1").value+"\\n--- DESARROLLO 2 ---\\n"+document.getElementById("r2").value; navigator.clipboard.writeText(bloque); alert("¡Entrega completa copiada! Pégala para tu profesor."); }',
                    '</scr' + 'ipt>'
                ].join('\n');

                var pag = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Caso: ' + pat + '</title><style>body{font-family:Segoe UI,sans-serif;background:#f1f5f9;padding:1.5rem;color:#1e293b;line-height:1.6}.wrap{max-width:960px;margin:auto;background:white;padding:2rem;border-radius:14px;border:1px solid #cbd5e1}.ehr{background:#1e293b;color:white;padding:1.1rem 1.3rem;border-radius:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem}.v-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:0.5rem;margin:0.9rem 0}.v-box{background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:0.5rem;text-align:center}.v-box span{display:block;font-size:0.7rem;color:#64748b;font-weight:700}.g2{display:grid;grid-template-columns:1fr 1fr;gap:0.85rem}.card{border:1px solid #cbd5e1;border-radius:10px;padding:1rem;background:#fff}.op{display:block;width:100%;text-align:left;padding:0.75rem;margin:0.35rem 0;border:2px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer}.ok{background:#d1fae5;border-color:#10b981;font-weight:700}.bad{background:#fee2e2;border-color:#ef4444}textarea{width:100%;min-height:105px;padding:0.75rem;border:2px solid #94a3b8;border-radius:8px;margin-top:0.4rem;font-family:inherit}.sol{display:none;background:#eff6ff;border-left:4px solid #0284c7;padding:0.95rem;margin-top:0.6rem;color:#1e3a8a}.btn{background:#0f766e;color:white;border:none;padding:0.8rem 1.3rem;border-radius:8px;font-weight:700;cursor:pointer;margin-top:1rem}</style></head><body><div class="wrap">';
                pag += '<div style="display:flex;gap:0.7rem;margin-bottom:1rem;background:#f0fdfa;padding:0.8rem;border-radius:8px;border:1px solid #99f6e4;"><input id="nom" placeholder="Nombre y Apellidos del Alumno/a" style="flex:1;padding:0.55rem;border:1px solid #cbd5e1;border-radius:6px;"><input id="grp" placeholder="Grupo" style="padding:0.55rem;border:1px solid #cbd5e1;border-radius:6px;"></div>';
                pag += '<div class="ehr"><div><div style="font-size:0.72rem;color:#94a3b8;">HISTORIA CLÍNICA SIMULADA • REUMATOLOGÍA</div><h3 style="margin:0.2rem 0;">' + pac + '</h3><p style="font-size:0.85rem;color:#cbd5e1;"><strong>Antecedentes:</strong> ' + ant + '</p></div><span style="background:' + (sinAl ? '#059669' : '#dc2626') + ';padding:4px 10px;border-radius:6px;font-weight:800;font-size:0.82rem;">' + ale + '</span></div>';
                pag += '<div class="v-strip">' + vitals + '</div>';
                pag += '<div style="background:#f0fdfa;border:1px solid #99f6e4;padding:0.7rem 1rem;border-radius:8px;margin-bottom:0.8rem;"><strong>Diagnóstico Médico:</strong> ' + pat + '</div>';
                pag += '<div class="g2"><div class="card"><h4>Exploración y Clínica</h4><p>' + cli + '</p></div><div class="card"><h4>Analítica e Inmunología</h4><p>' + ana + '</p></div></div>';
                pag += '<div class="card" style="margin-top:0.8rem;"><h4>Pruebas de Imagen</h4><p>' + img + '</p></div>';
                pag += '<div style="background:#fef3c7;border-left:5px solid #f59e0b;padding:0.9rem;margin:1rem 0;border-radius:0 8px 8px 0;"><strong>Tratamiento Médico Prescrito:</strong> ' + med + '</div>';
                pag += '<div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:1.3rem;margin-top:1.2rem;"><h3 style="color:#115e59;margin-bottom:0.8rem;">Fase 1: Evaluación Clínica Tipo Test (5 Preguntas)</h3>' + testHTML + '</div>';
                pag += '<div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:1.3rem;margin-top:1.2rem;"><h3 style="color:#0369a1;margin-bottom:0.8rem;">Fase 2: Desarrollo Clínico y Argumentación Escrita</h3>';
                pag += '<p><strong>1. ' + des1 + '</strong></p><textarea id="r1" placeholder="Escribe aquí tu valoración clínica..."></textarea><div id="s1" class="sol"><strong>Criterios Docentes:</strong> ' + sol1 + '</div>';
                pag += '<p style="margin-top:1rem;"><strong>2. ' + des2 + '</strong></p><textarea id="r2" placeholder="Redacta aquí tus diagnósticos NANDA y educación al alta..."></textarea><div id="s2" class="sol"><strong>Criterios Docentes:</strong> ' + sol2 + '<br><br><strong>Plan NANDA:</strong> ' + nan + '<br><strong>Cuidados clave:</strong> ' + cui + '</div>';
                pag += '<div style="display:flex;gap:0.7rem;flex-wrap:wrap;"><button class="btn" onclick="verCriterios()">✅ Finalizar y Ver Criterios Docentes</button><button class="btn" style="background:#0284c7;" onclick="copiarEntregaCompleta()">📋 Copiar Entrega Completa para Profesor</button><button class="btn" style="background:#334155;" onclick="window.print()">🖨️ Guardar PDF</button></div></div>';
                pag += '</div>' + scriptAl + '</body></html>';

                var blob = new Blob([pag], { type: 'text/html;charset=utf-8' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'simulacion_reumatologia_completa.html';
                a.click();
            };
        }
        var boxCorr = document.getElementById('col-correccion');
        if (!boxCorr || document.getElementById('eco-btn-cargar')) return;

        boxCorr.innerHTML = [
            '<div style="background:white;border:1px solid #cbd5e1;border-radius:12px;padding:1.6rem;max-width:1250px;margin:auto;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;border-bottom:2px solid #ccfbf1;padding-bottom:0.7rem;margin-bottom:1.1rem;">',
            '<div><h3 style="color:#115e59;margin:0;">✅ Evaluación Clínica ECOE — Visor Comparativo Lado a Lado</h3><small style="color:#475569;">Compara el razonamiento del alumno frente a tu solución docente y aplica la rúbrica de seguridad clínica.</small></div>',
            '<div style="display:flex;gap:0.5rem;align-items:center;">',
            '<span id="eco-media-clase" style="background:#f0fdfa;border:1px solid #0f766e;color:#115e59;padding:0.45rem 0.85rem;border-radius:8px;font-weight:800;font-size:0.85rem;">Media Clase: --</span>',
            '<button type="button" id="eco-btn-csv" style="background:#059669;color:white;border:none;padding:0.6rem 1.1rem;border-radius:8px;font-weight:800;cursor:pointer;">📊 Exportar Actas Excel (.CSV)</button>',
            '</div></div>',

            '<div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:1rem;margin-bottom:1.2rem;">',
            '<label style="font-size:0.85rem;font-weight:800;color:#0f172a;">1. Pega aquí el texto entregado por el alumno:</label>',
            '<div style="display:flex;gap:0.8rem;margin-top:0.35rem;flex-wrap:wrap;">',
            '<textarea id="eco-raw-input" rows="3" placeholder="Pega aquí la entrega copiada por el alumno..." style="flex:1;min-width:280px;padding:0.6rem;border:1.5px solid #0f766e;border-radius:8px;font-family:monospace;font-size:0.82rem;"></textarea>',
            '<button type="button" id="eco-btn-cargar" style="background:#0f766e;color:white;border:none;padding:0 1.4rem;border-radius:8px;font-weight:800;cursor:pointer;min-height:48px;">📥 Cargar Entrega en Visor</button>',
            '</div></div>',

            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.3rem;">',
            '<div style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:10px;padding:1.1rem;">',
            '<div style="font-weight:800;color:#92400e;border-bottom:1px solid #fde68a;padding-bottom:0.4rem;margin-bottom:0.6rem;">🧑‍⚕️ RESPUESTA DEL ALUMNO</div>',
            '<div id="eco-visor-test" style="background:white;padding:0.55rem;border-radius:6px;border:1px solid #fde68a;font-size:0.82rem;margin-bottom:0.6rem;"><em>Test pendiente de cargar...</em></div>',
            '<div style="font-size:0.8rem;font-weight:700;color:#78350f;">Desarrollo 1 (Valoración y Riesgos):</div>',
            '<div id="eco-visor-d1" style="background:white;padding:0.65rem;border-radius:6px;border:1px solid #fde68a;font-size:0.85rem;min-height:70px;margin-bottom:0.6rem;white-space:pre-wrap;">--</div>',
            '<div style="font-size:0.8rem;font-weight:700;color:#78350f;">Desarrollo 2 (NANDA y Educación al Alta):</div>',
            '<div id="eco-visor-d2" style="background:white;padding:0.65rem;border-radius:6px;border:1px solid #fde68a;font-size:0.85rem;min-height:70px;white-space:pre-wrap;">--</div>',
            '</div>',

            '<div style="background:#f0fdfa;border:1.5px solid #5eead4;border-radius:10px;padding:1.1rem;">',
            '<div style="font-weight:800;color:#115e59;border-bottom:1px solid #99f6e4;padding-bottom:0.4rem;margin-bottom:0.6rem;">👩‍🏫 SOLUCIÓN MODELO DOCENTE (CASO ACTIVO)</div>',
            '<div id="eco-sol-alerta" style="background:#fee2e2;color:#991b1b;padding:0.45rem 0.65rem;border-radius:6px;font-size:0.8rem;font-weight:800;margin-bottom:0.6rem;"></div>',
            '<div style="font-size:0.8rem;font-weight:700;color:#115e59;">Criterios Desarrollo 1:</div>',
            '<div id="eco-sol-d1" style="background:white;padding:0.65rem;border-radius:6px;border:1px solid #99f6e4;font-size:0.85rem;min-height:70px;margin-bottom:0.6rem;"></div>',
            '<div style="font-size:0.8rem;font-weight:700;color:#115e59;">Criterios Desarrollo 2 + NANDA:</div>',
            '<div id="eco-sol-d2" style="background:white;padding:0.65rem;border-radius:6px;border:1px solid #99f6e4;font-size:0.85rem;min-height:70px;"></div>',
            '</div></div>',
            '<div style="display:grid;grid-template-columns:1.35fr 1fr;gap:1.3rem;align-items:start;">',
            '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:1.1rem;">',
            '<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:0.7rem;margin-bottom:0.8rem;">',
            '<div><label style="font-size:0.8rem;font-weight:700;">Alumno/a:</label><input id="eco-al" placeholder="Nombre y Apellidos" style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;"></div>',
            '<div><label style="font-size:0.8rem;font-weight:700;">Grupo:</label><input id="eco-grp" placeholder="Grupo" style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;"></div>',
            '</div>',

            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.7rem;margin-bottom:0.8rem;">',
            '<div><label style="font-size:0.78rem;font-weight:700;">1. Valoración y Alergias (0 - 2.5):</label><select id="eco-c1" class="eco-sel" style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;"><option value="2.5">2.50 - Excelente (Detecta riesgos)</option><option value="1.75">1.75 - Competente</option><option value="1.0">1.00 - Mejorable (Incompleto)</option><option value="0">0.00 - Insuficiente</option></select></div>',
            '<div><label style="font-size:0.78rem;font-weight:700;">2. Seguridad Farmacológica (0 - 2.5):</label><select id="eco-c2" class="eco-sel" style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;"><option value="2.5">2.50 - Excelente (Pauta segura)</option><option value="1.75">1.75 - Competente</option><option value="1.0">1.00 - Mejorable (Dudas)</option><option value="0">0.00 - Insuficiente</option></select></div>',
            '<div><label style="font-size:0.78rem;font-weight:700;">3. Plan NANDA y Cuidados (0 - 2.5):</label><select id="eco-c3" class="eco-sel" style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;"><option value="2.5">2.50 - Excelente (Priorizado)</option><option value="1.75">1.75 - Competente</option><option value="1.0">1.00 - Mejorable (Genérico)</option><option value="0">0.00 - Insuficiente</option></select></div>',
            '<div><label style="font-size:0.78rem;font-weight:700;">4. Argumentación y Alta (0 - 2.5):</label><select id="eco-c4" class="eco-sel" style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;"><option value="2.5">2.50 - Excelente (Bien razonado)</option><option value="1.75">1.75 - Competente</option><option value="1.0">1.00 - Mejorable (Superficial)</option><option value="0">0.00 - Insuficiente</option></select></div>',
            '</div>',

            '<div style="background:#fef2f2;border:1.5px solid #fca5a5;border-radius:8px;padding:0.65rem 0.85rem;margin-bottom:0.8rem;display:flex;align-items:center;gap:0.6rem;">',
            '<input type="checkbox" id="eco-error-critico" style="width:18px;height:18px;cursor:pointer;">',
            '<label for="eco-error-critico" style="font-size:0.82rem;font-weight:800;color:#991b1b;cursor:pointer;">🚨 ALERTA DE ERROR CRÍTICO DE SEGURIDAD (Limita nota máxima a 3.0 por riesgo vital al paciente)</label>',
            '</div>',

            '<label style="font-size:0.8rem;font-weight:700;">Observaciones y Feedback para el Alumno:</label>',
            '<textarea id="eco-obs" rows="2" placeholder="Escribe comentarios o pulsa un botón rápido..." style="width:100%;padding:0.5rem;border:1.5px solid #cbd5e1;border-radius:6px;margin-top:0.2rem;"></textarea>',
            '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.4rem;">',
            '<button type="button" class="eco-tag" style="background:#dcfce7;color:#166534;border:1px solid #bbf7d0;padding:0.3rem 0.6rem;border-radius:6px;font-size:0.76rem;font-weight:700;cursor:pointer;">+ Razonamiento clínico sólido</button>',
            '<button type="button" class="eco-tag" style="background:#fee2e2;color:#991b1b;border:1px solid #fecaca;padding:0.3rem 0.6rem;border-radius:6px;font-size:0.76rem;font-weight:700;cursor:pointer;">+ Error crítico: no respeta alergia/contraindicación</button>',
            '<button type="button" class="eco-tag" style="background:#fef3c7;color:#92400e;border:1px solid #fde68a;padding:0.3rem 0.6rem;border-radius:6px;font-size:0.76rem;font-weight:700;cursor:pointer;">+ Ampliar signos de alarma al alta</button>',
            '</div></div>',

            '<div style="background:#f8fafc;border:2px solid #0f766e;border-radius:12px;padding:1.4rem;text-align:center;">',
            '<div style="font-size:0.82rem;color:#64748b;font-weight:700;">CALIFICACIÓN ECOE FINAL</div>',
            '<div id="eco-nota-final" style="font-size:3.2rem;font-weight:900;color:#0f766e;margin:0.3rem 0;">10.00</div>',
            '<div id="eco-estado-badge" style="display:inline-block;background:#d1fae5;color:#065f46;padding:3px 10px;border-radius:99px;font-size:0.78rem;font-weight:800;margin-bottom:0.9rem;">APTO • COMPETENTE</div>',
            '<button type="button" id="eco-btn-guardar" style="width:100%;background:#0f766e;color:white;border:none;padding:0.8rem;border-radius:8px;font-weight:800;cursor:pointer;font-size:0.95rem;margin-bottom:0.5rem;">➕ Guardar en Acta de Clase</button>',
            '<button type="button" id="eco-btn-copiar" style="width:100%;background:#0284c7;color:white;border:none;padding:0.65rem;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.85rem;">📋 Copiar Feedback para Alumno</button>',
            '</div></div>',

            '<div style="margin-top:1.5rem;border-top:2px solid #e2e8f0;padding-top:1rem;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;">',
            '<h4 style="margin:0;">📑 Registro de Evaluaciones ECOE</h4>',
            '<button type="button" id="eco-btn-vaciar" style="background:#fee2e2;color:#991b1b;border:none;padding:0.35rem 0.7rem;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🗑️ Vaciar Registro</button>',
            '</div>',
            '<table style="width:100%;border-collapse:collapse;font-size:0.84rem;">',
            '<thead><tr style="background:#1e293b;color:white;text-align:left;"><th style="padding:0.6rem;">Alumno</th><th style="padding:0.6rem;">Grupo</th><th style="padding:0.6rem;">Caso</th><th style="padding:0.6rem;">Seguridad</th><th style="padding:0.6rem;">Nota</th><th style="padding:0.6rem;">Observaciones</th><th style="padding:0.6rem;">Borrar</th></tr></thead>',
            '<tbody id="eco-tbody"></tbody>',
            '</table></div></div>'
        ].join('');
        function calcularNotaECOE() {
            var s = parseFloat(document.getElementById('eco-c1').value) +
                    parseFloat(document.getElementById('eco-c2').value) +
                    parseFloat(document.getElementById('eco-c3').value) +
                    parseFloat(document.getElementById('eco-c4').value);
            var critico = document.getElementById('eco-error-critico').checked;
            var elNota = document.getElementById('eco-nota-final');
            var elBadge = document.getElementById('eco-estado-badge');

            if (critico && s > 3.0) s = 3.0;
            elNota.textContent = s.toFixed(2);

            if (critico) {
                elNota.style.color = '#dc2626';
                elBadge.style.background = '#fee2e2';
                elBadge.style.color = '#991b1b';
                elBadge.textContent = '🚨 SUSPENSO POR ERROR CRÍTICO DE SEGURIDAD';
            } else if (s >= 5.0) {
                elNota.style.color = '#0f766e';
                elBadge.style.background = '#d1fae5';
                elBadge.style.color = '#065f46';
                elBadge.textContent = '✔ APTO • SEGURO CLÍNICAMENTE';
            } else {
                elNota.style.color = '#d97706';
                elBadge.style.background = '#fef3c7';
                elBadge.style.color = '#92400e';
                elBadge.textContent = 'NO APTO • INSUFICIENTE';
            }
        }

        boxCorr.querySelectorAll('.eco-sel').forEach(function(sel) { sel.onchange = calcularNotaECOE; });
        document.getElementById('eco-error-critico').onchange = calcularNotaECOE;

        boxCorr.querySelectorAll('.eco-tag').forEach(function(b) {
            b.onclick = function() {
                var txt = this.textContent.replace(/^\+\s*/, '') + '. ';
                var area = document.getElementById('eco-obs');
                area.value = area.value ? area.value + ' ' + txt : txt;
                if (txt.indexOf('Error crítico') !== -1) {
                    document.getElementById('eco-error-critico').checked = true;
                    calcularNotaECOE();
                }
            };
        });

        document.getElementById('eco-btn-cargar').onclick = function() {
            var raw = document.getElementById('eco-raw-input').value;
            if (!raw.trim()) { alert('Pega primero la entrega del alumno.'); return; }

            var mAl = raw.match(/ALUMNO:\s*(.*)/i);
            var mGrp = raw.match(/GRUPO:\s*(.*)/i);
            var mTest = raw.match(/TEST:\s*(.*)/i);
            var mD1 = raw.match(/--- DESARROLLO 1 ---\s*([\s\S]*?)(?=--- DESARROLLO 2 ---|$)/i);
            var mD2 = raw.match(/--- DESARROLLO 2 ---\s*([\s\S]*)/i);

            if (mAl) document.getElementById('eco-al').value = mAl[1].trim();
            if (mGrp) document.getElementById('eco-grp').value = mGrp[1].trim();

            if (mTest) {
                var tTxt = mTest[1];
                var tieneTrampa = tTxt.indexOf('FALLO_TRAMPA') !== -1;
                document.getElementById('eco-visor-test').innerHTML = '<strong>Resultados Test:</strong> ' + tTxt +
                    (tieneTrampa ? '<br><span style="color:#dc2626;font-weight:800;">⚠️ CAYÓ EN PREGUNTA TRAMPA</span>' : '');
            } else {
                document.getElementById('eco-visor-test').textContent = 'Test no incluido en el texto pegado.';
            }

            document.getElementById('eco-visor-d1').textContent = mD1 ? mD1[1].trim() : raw;
            document.getElementById('eco-visor-d2').textContent = mD2 ? mD2[1].trim() : '(Sin respuesta 2 separada)';
        };
        window.borrarActaECOE = function(idx) {
            var lista = JSON.parse(localStorage.getItem('actas_ecoe_reuma') || '[]');
            lista.splice(idx, 1);
            localStorage.setItem('actas_ecoe_reuma', JSON.stringify(lista));
            renderTablaECOE();
        };

        function renderTablaECOE() {
            var lista = JSON.parse(localStorage.getItem('actas_ecoe_reuma') || '[]');
            var tbody = document.getElementById('eco-tbody');
            var badge = document.getElementById('eco-media-clase');

            if (!lista.length) {
                tbody.innerHTML = '<tr><td colspan="7" style="padding:1rem;text-align:center;color:#64748b;">No hay evaluaciones registradas todavía.</td></tr>';
                badge.textContent = 'Media Clase: --';
                return;
            }

            var suma = 0;
            tbody.innerHTML = lista.map(function(r, i) {
                suma += parseFloat(r.nota);
                var col = parseFloat(r.nota) >= 5 ? '#059669' : '#dc2626';
                return '<tr style="border-bottom:1px solid #cbd5e1;">' +
                    '<td style="padding:0.55rem;font-weight:700;">' + r.alumno + '</td>' +
                    '<td style="padding:0.55rem;">' + r.grupo + '</td>' +
                    '<td style="padding:0.55rem;">' + r.caso + '</td>' +
                    '<td style="padding:0.55rem;font-weight:700;color:' + (r.critico ? '#dc2626' : '#059669') + ';">' + (r.critico ? '🚨 Error Crítico' : '✔ Segura') + '</td>' +
                    '<td style="padding:0.55rem;font-weight:900;color:' + col + ';">' + r.nota + '</td>' +
                    '<td style="padding:0.55rem;">' + r.obs + '</td>' +
                    '<td style="padding:0.55rem;"><button type="button" onclick="borrarActaECOE(' + i + ')" style="background:#fee2e2;color:#991b1b;border:none;padding:2px 7px;border-radius:4px;cursor:pointer;font-weight:700;">✖</button></td>' +
                    '</tr>';
            }).join('');

            badge.textContent = 'Media Clase (' + lista.length + '): ' + (suma / lista.length).toFixed(2) + ' / 10';
        }

        document.getElementById('eco-btn-guardar').onclick = function() {
            var al = document.getElementById('eco-al').value.trim() || 'Alumno sin nombre';
            var grp = document.getElementById('eco-grp').value.trim() || 'General';
            var caso = document.getElementById('f-pat') ? document.getElementById('f-pat').value : 'Caso Reumatología';
            var crit = document.getElementById('eco-error-critico').checked;
            var nota = document.getElementById('eco-nota-final').textContent;
            var obs = document.getElementById('eco-obs').value.trim() || 'Sin observaciones';

            var lista = JSON.parse(localStorage.getItem('actas_ecoe_reuma') || '[]');
            lista.push({ alumno: al, grupo: grp, caso: caso, critico: crit, nota: nota, obs: obs });
            localStorage.setItem('actas_ecoe_reuma', JSON.stringify(lista));

            document.getElementById('eco-raw-input').value = '';
            document.getElementById('eco-al').value = '';
            document.getElementById('eco-obs').value = '';
            document.getElementById('eco-error-critico').checked = false;
            calcularNotaECOE();
            renderTablaECOE();
        };

        document.getElementById('eco-btn-copiar').onclick = function() {
            var txt = 'EVALUACIÓN ECOE — SIMULACIÓN CLÍNICA\nAlumno: ' + (document.getElementById('eco-al').value || 'Estudiante') +
                '\nCalificación Final: ' + document.getElementById('eco-nota-final').textContent + ' / 10 (' + document.getElementById('eco-estado-badge').textContent + ')' +
                '\nFeedback Docente: ' + document.getElementById('eco-obs').value;
            navigator.clipboard.writeText(txt);
            alert('Feedback copiado al portapapeles.');
        };

        document.getElementById('eco-btn-vaciar').onclick = function() {
            if (confirm('¿Vaciar todo el registro de clase?')) {
                localStorage.removeItem('actas_ecoe_reuma');
                renderTablaECOE();
            }
        };

        document.getElementById('eco-btn-csv').onclick = function() {
            var lista = JSON.parse(localStorage.getItem('actas_ecoe_reuma') || '[]');
            if (!lista.length) { alert('No hay notas guardadas.'); return; }
            var csv = '\uFEFFAlumno;Grupo;Caso;Seguridad Clinica;Nota Final (10);Observaciones\n';
            lista.forEach(function(r) {
                csv += '"' + r.alumno + '";"' + r.grupo + '";"' + r.caso + '";"' + (r.critico ? 'ERROR CRITICO' : 'SEGURA') + '";"' + r.nota.replace('.', ',') + '";"' + r.obs.replace(/"/g, "'") + '"\n';
            });
            var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'actas_ecoe_reumatologia.csv';
            a.click();
        };

        renderTablaECOE();
    }

    setInterval(function() {
        montarVisorECOE();
        if (document.getElementById('eco-sol-d1') && document.getElementById('f-sol1')) {
            document.getElementById('eco-sol-alerta').textContent = '⚠️ ALERTA CABECERA: ' + document.getElementById('f-ale').value;
            document.getElementById('eco-sol-d1').textContent = document.getElementById('f-sol1').value;
            document.getElementById('eco-sol-d2').innerHTML = document.getElementById('f-sol2').value + '<br><br><strong>NANDA:</strong> ' + document.getElementById('f-nan').value;
        }
    }, 400);
})();
