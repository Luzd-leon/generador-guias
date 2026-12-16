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
function renderRubric(incluir, criteriosTexto) {
  if (!incluir) return '';
  const criterios = criteriosTexto
    .split('\n')
    .map(c => c.trim())
    .filter(Boolean);

  if (criterios.length === 0) return '';

  const rows = criterios
    .map(criterio => `
      <tr>
        <td style="border: 1px solid #000; padding: 6px; font-size: 0.85rem;">${criterio}</td>
        <td style="border: 1px solid #000; width: 65px;"></td>
        <td style="border: 1px solid #000; width: 65px;"></td>
        <td style="border: 1px solid #000; width: 65px;"></td>
        <td style="border: 1px solid #000; width: 65px;"></td>
      </tr>
    `)
    .join('');

  return `
    <section style="margin-top: 20px; page-break-inside: avoid;">
      <h3 style="font-size: 1rem; border-bottom: 1px solid #000; padding-bottom: 4px; margin-bottom: 8px;">
        Evaluación
      </h3>
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: #f3f4f6; font-size: 0.8rem;">
            <th style="border: 1px solid #000; padding: 6px; text-align: left;">Criterio de evaluación</th>
            <th style="border: 1px solid #000; padding: 4px;">Superior</th>
            <th style="border: 1px solid #000; padding: 4px;">Alto</th>
            <th style="border: 1px solid #000; padding: 4px;">Básico</th>
            <th style="border: 1px solid #000; padding: 4px;">Bajo</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
  `;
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

    ${renderRubric(data.incluirRubrica, data.rubricaCriterios || '')}
    <footer style="margin-top: 28px; padding-top: 8px; border-top: 1px solid #d1d5db; text-align: right; font-size: 0.75rem; color: #4b5563;">
      creado por LuzD-León
    </footer>
  `;
}
