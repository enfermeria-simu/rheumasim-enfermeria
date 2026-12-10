window.ASIGNATURA[0].temario += `
    <h3>4. Interpretación Enfermera del Líquido Sinovial en Sala de Técnicas</h3>
    <p>La valoración macroscópica inmediata tras la artrocentesis orienta la prioridad en el envío de muestras y contraindicaciones de infiltración:</p>
    <table>
        <thead>
            <tr>
                <th>Parámetro</th>
                <th>Normal</th>
                <th>No Inflamatorio (Artrosis)</th>
                <th>Inflamatorio (AR / Gota)</th>
                <th>Séptico (Infeccioso)</th>
                <th>Hemorrágico (Hemartros)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Aspecto / Color</strong></td>
                <td>Transparente, amarillo claro</td>
                <td>Transparente, amarillo pajizo</td>
                <td>Turbio / translúcido, amarillo</td>
                <td>Purulento, opaco, gris/verdoso</td>
                <td>Sanguinolento rojo uniforme</td>
            </tr>
            <tr>
                <td><strong>Viscosidad (Filamento)</strong></td>
                <td>Muy alta (&gt;3 cm)</td>
                <td>Alta (&gt;3 cm)</td>
                <td>Baja (&lt;1-2 cm)</td>
                <td>Muy baja (gotea como agua)</td>
                <td>Variable</td>
            </tr>
            <tr>
                <td><strong>Leucocitos / µL</strong></td>
                <td>&lt; 200</td>
                <td>200 - 2.000</td>
                <td>2.000 - 50.000</td>
                <td><strong>&gt; 50.000</strong> (frec. &gt;100.000)</td>
                <td>Similar a sangre periférica</td>
            </tr>
            <tr>
                <td><strong>% Polimorfonucleares</strong></td>
                <td>&lt; 25%</td>
                <td>&lt; 25%</td>
                <td>50 - 75%</td>
                <td><strong>&gt; 75 - 90%</strong></td>
                <td>&lt; 50%</td>
            </tr>
            <tr>
                <td><strong>Glucosa sinovial</strong></td>
                <td>Similar a glucemia</td>
                <td>Similar a glucemia</td>
                <td>75 - 100% de glucemia</td>
                <td><strong>Muy baja (&lt;50% glucemia)</strong></td>
                <td>Similar a glucemia</td>
            </tr>
        </tbody>
    </table>
    <div class="nursing-box">
        <strong>🚨 Regla de Oro en Sala de Técnicas:</strong> Ante líquido <strong>turbio u opaco</strong>, jamás se infiltra corticoide intraarticular en el mismo acto hasta descartar artritis séptica mediante tinción de Gram y recuento celular. Si el volumen extraído es escaso (&lt;1 ml), priorizar siempre el <strong>tubo estéril sin aditivos para Microbiología</strong>.
    </div>
`;
window.ASIGNATURA[0].material += `
    <h3 style="margin-top:2rem;">💉 Protocolo Avanzado de Educación en Autoinyección Subcutánea (Biológicos / MTX SC)</h3>
    <ul>
        <li><strong>Cadena de frío (2–8 ºC):</strong> Conservar en nevera sin congelar (si se congela, desechar el dispositivo aunque se descongele). Transportar en bolsa isotérmica con acumulador sin contacto directo con el hielo.</li>
        <li><strong>Atemperado seguro:</strong> Sacar de la nevera <strong>20-30 minutos antes</strong> de la punción. Prohibido calentar con manos frotando, agua caliente o microondas (desnaturaliza la proteína).</li>
        <li><strong>Inspección previa:</strong> Comprobar fecha de caducidad y ventana transparente (líquido claro, incoloro o ligeramente amarillento, sin partículas ni turbidez).</li>
        <li><strong>Técnica y rotación:</strong> Rotar zonas semanalmente (abdomen respetando un radio de <strong>5 cm alrededor del ombligo</strong>, cara anterolateral del muslo). Pellizcar pliegue cutáneo, insertar en ángulo de 90º (45º en pacientes muy delgados), esperar 5-10 seg tras el segundo "clic" de la pluma antes de retirar y <strong>no masajear</strong> la zona tras retirar la aguja.</li>
        <li><strong>Gestión de residuos e incidencias:</strong> Desechar pluma/jeringa en <strong>contenedor amarillo rígido de residuos biosanitarios</strong> (nunca basura doméstica). Suspender temporalmente y consultar ante fiebre, infección activa, cirugía programada o embarazo.</li>
    </ul>

    <h3>🔬 Cuidados Específicos en Pruebas Diagnósticas de Consulta</h3>
    <div class="nanda-box">
        <ul>
            <li><strong>Videocapilaroscopia Periungueal:</strong> Exige uña totalmente libre de esmalte (incluidos brillos transparentes o semipermanentes, retirados &ge;48-72h antes), <strong>no realizar manicura ni cortar cutículas en las 2 semanas previas</strong> (provoca microhemorragias iatrogénicas falsas), abstinencia de <strong>cafeína y tabaco 4-6h antes</strong> y aclimatación en sala a <strong>20-22 ºC durante 15-20 minutos</strong>.</li>
            <li><strong>Test de Schirmer (Cribado de Xeroftalmia / Sjögren):</strong> Colocar tira de papel filtro milimetrado en el tercio externo del fondo de saco conjuntival inferior sin anestesia tópica previa (Schirmer I), manteniendo ojos cerrados suavemente durante <strong>5 minutos</strong>. Lectura patológica (hiposecreción lacrimal): <strong>&le; 5 mm</strong> de humectación.</li>
        </ul>
    </div>
`;
window.ASIGNATURA[0].preguntas.push(
    {
        q: "16. Analizas el informe urgente de un líquido sinovial: aspecto opaco purulento, viscosidad muy baja, 78.000 leucocitos/µL (88% PMN) y glucosa sinovial del 30% respecto a la glucemia basal. ¿Qué patrón identifica enfermería?",
        opts: ["Líquido mecánico no inflamatorio (artrosis).", "Líquido séptico (infeccioso), que exige antibioterapia IV urgente y contraindica infiltrar corticoides.", "Líquido inflamatorio leve por condrocalcinosis.", "Líquido normal traumático."],
        ok: 1,
        trap: true,
        trapMsg: "Recuento >50.000 leucocitos/µL con >75-90% PMN y consumo marcado de glucosa (<50% plasmática) es diagnóstico de artritis séptica hasta demostrar lo contrario.",
        exp: "La tríada de leucocitosis extrema (>50.000), neutrofilia (>85%) e hipoglucorraquia sinovial define el patrón séptico."
    },
    {
        q: "17. Una paciente acude a consulta para realizarse una capilaroscopia periungueal y comenta que ayer se retiró el esmalte semipermanente limándose las cutículas y se tomó un café solo hace 30 minutos. ¿Qué decisión debes tomar?",
        opts: ["Realizar la prueba tras esperar 15 minutos en sala a 22 ºC.", "Posponer y recitar la prueba: el limado reciente de cutículas causa microhemorragias falsas y la cafeína induce vasoconstricción microvascular.", "Aplicar doble capa de aceite de inmersión para compensar.", "Realizarla únicamente en los dedos pulgares."],
        ok: 1,
        trap: true,
        trapMsg: "Cualquier microtraumatismo periungueal en las 2 semanas previas invalida la lectura de microhemorragias y la cafeína altera el flujo capilar.",
        exp: "La capilaroscopia requiere uñas sin esmalte, ausencia de manicura/traumatismos en 2 semanas y abstinencia de vasoconstrictores (cafeína, nicotina) 4-6h antes."
    },
    {
        q: "18. En la educación sanitaria sobre autoinyección de una pluma precargada de terapia biológica subcutánea, ¿qué instrucción es INCORRECTA?",
        opts: ["Atemperar la pluma 20-30 minutos fuera de la nevera antes de inyectar.", "Rotar las zonas de punción respetando un margen de 5 cm alrededor del ombligo.", "Masajear vigorosamente el punto de punción tras retirar la aguja y desechar la pluma en el contenedor amarillo de envases.", "Verificar por la ventana de inspección que la solución sea transparente y sin partículas."],
        ok: 2,
        trap: true,
        trapMsg: "Nunca se masajea el punto tras inyectar un biológico SC (aumenta irritación local y altera absorción) ni se tira a envases domésticos (requiere contenedor rígido biosanitario).",
        exp: "Las plumas precargadas requieren contenedor rígido de residuos punzantes/biosanitarios y nunca deben masajearse tras la punción."
    },
    {
        q: "19. Vas a realizar un Test de Schirmer tipo I en una paciente con sospecha de Síndrome de Sjögren secundario. ¿Cómo debes ejecutar la técnica?",
        opts: ["Instilar colirio anestésico antes de colocar la tira y medir a los 15 minutos.", "Colocar la tira milimetrada en el tercio externo del párpado inferior sin anestesia previa y medir los milímetros humedecidos a los 5 minutos (patológico ≤ 5 mm).", "Colocar la tira sobre la córnea central con los ojos abiertos parpadeando rápido.", "Humedecer previamente la tira con suero fisiológico."],
        ok: 1,
        trap: false,
        exp: "El Test de Schirmer I evalúa la secreción lacrimal basal y refleja durante 5 minutos sin anestésico; ≤ 5 mm indica hiposecreción."
    },
    {
        q: "20. Un paciente guarda sus plumas de Adalimumab en el estante superior de la nevera, pero tras un corte de luz y posterior enfriamiento excesivo observa que el líquido se ha congelado. ¿Qué debe hacer?",
        opts: ["Descongelarlo a temperatura ambiente durante 2 horas e inyectarlo normalmente.", "Calentarlo al baño maría hasta que vuelva a estar líquido.", "Desechar la pluma y contactar con Farmacia Hospitalaria, ya que la congelación desnaturaliza la proteína del anticuerpo monoclonal.", "Agitarlo enérgicamente para redisolver los cristales de hielo."],
        ok: 2,
        trap: true,
        trapMsg: "Un fármaco biológico congelado pierde su estructura proteica tridimensional y eficacia, aumentando además el riesgo de inmunogenicidad.",
        exp: "Los anticuerpos monoclonales deben mantenerse entre 2 y 8 ºC; si se congelan deben desecharse siempre."
    },
    {
        q: "21. Durante la valoración del líquido sinovial, realizas el test de viscosidad (filamento) dejando caer una gota desde la jeringa. ¿Qué hallazgo orienta hacia un proceso inflamatorio agudo o séptico?",
        opts: ["Un filamento elástico largo superior a 4 centímetros.", "Pérdida de viscosidad: el líquido cae gota a gota como agua (filamento <1-2 cm) por degradación enzimática del ácido hialurónico.", "Solidificación inmediata al contacto con el aire.", "Ausencia total de proteínas."],
        ok: 1,
        trap: false,
        exp: "En los derrames inflamatorios y sépticos, las enzimas leucocitarias degradan el ácido hialurónico sinovial, reduciendo drásticamente su viscosidad."
    }
);
