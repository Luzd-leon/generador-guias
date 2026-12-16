function renderResponseSpace(tipo, lineas) {
  if (tipo === 'lineas') {
    let html = '<div style="margin-top: 8px;">';
    for (let i = 0; i < lineas; i++) {
      html += '<div style="border-bottom: 1px solid #4b5563; height: 24px;"></div>';
    }
    html += '</div>';
    return html;
  }

  if (tipo === 'recuadro') {
    const altura = lineas * 24;
    return `<div style="border: 1px solid #4b5563; height: ${altura}px; margin-top: 8px; border-radius: 4px;"></div>`;
  }

  return ''; // Si es "solo-texto", no dibuja espacio de respuesta
}

export function renderGuide(data) {
  const activitiesHTML = data.actividades
    .map((act, index) => `
      <div style="margin-bottom: 18px; page-break-inside: avoid;">
        <p style="font-size: 0.95rem; line-height: 1.4;">
          <strong>${index + 1}.</strong> ${act.instruccion || 'Escribe la instrucción de la actividad...'}
        </p>
        ${renderResponseSpace(act.tipo, act.lineas)}
      </div>
    `)
    .join('');

  return `
    <header style="border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 16px;">
      <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: bold;">
        <span>${data.institucion || 'Institución Educativa'}</span>
        <span>${data.asignatura || 'Asignatura'} — Grado: ${data.grado}</span>
      </div>
      <h2 style="text-align: center; margin: 12px 0 8px; font-size: 1.4rem;">
        ${data.titulo || 'Título de la guía de trabajo'}
      </h2>
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-top: 10px;">
        <span><strong>Estudiante:</strong> _______________________________________</span>
        <span><strong>Fecha:</strong> ____ / ____ / ______</span>
      </div>
    </header>

    <section style="background: #f9fafb; border: 1px solid #d1d5db; padding: 10px; margin-bottom: 16px;">
      <strong style="font-size: 0.9rem;">Objetivo de aprendizaje:</strong>
      <p style="margin-top: 4px; font-size: 0.95rem; line-height: 1.4;">
        ${data.objetivo || 'Escribe aquí el propósito de la sesión...'}
      </p>
    </section>

    <section>
      <h3 style="font-size: 1rem; border-bottom: 1px solid #000; padding-bottom: 4px; margin-bottom: 12px;">
        Actividades
      </h3>
      ${activitiesHTML}
    </section>
  `;
}