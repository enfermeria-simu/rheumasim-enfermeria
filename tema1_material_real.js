function crearTarjetaFoto(titulo, nombreBase, descripcion) {
    return `
        <div class="material-item">
            <h4>${titulo}</h4>
            <img src="imagenes/${nombreBase}.jpg"
                 data-step="0"
                 onerror="
                    const exts = ['.png', '.jpeg', '.webp', '.JPG', '.PNG'];
                    let step = parseInt(this.dataset.step);
                    if (step < exts.length) {
                        this.dataset.step = step + 1;
                        this.src = 'imagenes/${nombreBase}' + exts[step];
                    }
                 "
                 style="width:100%; height:190px; object-fit:cover; border-radius:8px; border:1px solid #cbd5e1;">
            <p>${descripcion}</p>
        </div>
    `;
}

window.ASIGNATURA.at(-1).material += `
    <h3 style="margin-top:2rem;">📸 Galería Fotográfica de Material Real en Prácticas</h3>
    <div class="material-grid">
        ${crearTarjetaFoto("1. Mesa Estéril de Artrocentesis", "mesa_artrocentesis", "<strong>Material:</strong> Paño fenestrado, gasas estériles, clorhexidina alcohólica 2%, agujas 18G-21G, jeringas y tubos (EDTA, heparina y estéril).")}
        ${crearTarjetaFoto("2. Pluma Precargada (Terapia Biológica SC)", "pluma_biologico", "<strong>Verificación:</strong> Ventana de inspección transparente sin partículas, atemperado 20-30 min fuera de nevera (2-8 ºC) y contenedor rígido.")}
        ${crearTarjetaFoto("3. Sistema IV con Filtro (Hospital de Día)", "sistema_infusion_iv", "<strong>Seguridad IV:</strong> Bomba volumétrica acoplada a filtro estéril de baja unión a proteínas (0,2 - 1,2 micras).")}
        ${crearTarjetaFoto("4. Videocapilaroscopio Periungueal", "capilaroscopia", "<strong>Preparación:</strong> Sonda óptica 200x, aceite de inmersión y sala climatizada (20-22 ºC) durante 15-20 min previos.")}
        ${crearTarjetaFoto("5. Tiras Estériles Test de Schirmer", "test_schirmer", "<strong>Lectura:</strong> Tira milimetrada en fondo de saco conjuntival inferior durante 5 minutos (patológico ≤ 5 mm).")}
        ${crearTarjetaFoto("6. Ortesis Termoplástica de Reposo", "ferula_reposo", "<strong>Cuidados:</strong> Alineación funcional nocturna. Limpiar con agua tibia/fría y jabón neutro (el calor deforma el material).")}
    </div>
`;
