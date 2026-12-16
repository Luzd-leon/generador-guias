import { renderGuide } from './renderer.js';
import { saveGuide, loadGuide, clearGuide } from './storage.js';

const form = document.getElementById('guide-form');
const preview = document.getElementById('guide-preview');
const btnPrint = document.getElementById('btn-print');
const btnClear = document.getElementById('btn-clear');
const activitiesList = document.getElementById('activities-list');
const btnAddActivity = document.getElementById('btn-add-activity');
const jsonInput = document.getElementById('json-input');
const btnImportJson = document.getElementById('btn-import-json');

let actividades = [
  { instruccion: '', tipo: 'lineas', lineas: 3 }
];

function getFormData() {
  return {
    institucion: document.getElementById('institucion').value,
    asignatura: document.getElementById('asignatura').value,
    grado: document.getElementById('grado').value,
    titulo: document.getElementById('titulo').value,
    objetivo: document.getElementById('objetivo').value,
    incluirRubrica: document.getElementById('incluir-rubrica').checked,
    rubricaCriterios: document.getElementById('rubrica-criterios').value,
    actividades
  };
}

function renderActivityInputs() {
  activitiesList.innerHTML = actividades
    .map((act, index) => `
      <div class="activity-card" data-index="${index}">
        <div class="activity-card-header">
          <span>Actividad ${index + 1}</span>
          <button type="button" class="btn-remove" data-index="${index}">Eliminar</button>
        </div>
        <textarea class="act-instruccion" rows="2" placeholder="Consigna o pregunta...">${act.instruccion}</textarea>
        <div class="activity-options">
          <select class="act-tipo">
            <option value="lineas" ${act.tipo === 'lineas' ? 'selected' : ''}>Líneas para escribir</option>
            <option value="recuadro" ${act.tipo === 'recuadro' ? 'selected' : ''}>Recuadro (dibujo/mapa)</option>
            <option value="solo-texto" ${act.tipo === 'solo-texto' ? 'selected' : ''}>Solo texto (lectura)</option>
          </select>
          <input type="number" class="act-lineas" min="1" max="15" value="${act.lineas}" title="Cantidad de líneas o altura">
        </div>
      </div>
    `)
    .join('');
}

function updatePreview() {
  const data = getFormData();
  preview.innerHTML = renderGuide(data);
  saveGuide(data);
}

function applyDataToForm(data) {
  if (data.institucion) document.getElementById('institucion').value = data.institucion;
  if (data.asignatura) document.getElementById('asignatura').value = data.asignatura;
  if (data.grado) document.getElementById('grado').value = data.grado;
  document.getElementById('titulo').value = data.titulo || '';
  document.getElementById('objetivo').value = data.objetivo || '';
  document.getElementById('incluir-rubrica').checked = data.incluirRubrica ?? true;
  document.getElementById('rubrica-criterios').value = Array.isArray(data.rubricaCriterios)
    ? data.rubricaCriterios.join('\n')
    : (data.rubricaCriterios || '');

  if (Array.isArray(data.actividades) && data.actividades.length > 0) {
    actividades = data.actividades;
  }
}

function loadSavedData() {
  const saved = loadGuide();
  if (saved) applyDataToForm(saved);
}

activitiesList.addEventListener('input', (e) => {
  const card = e.target.closest('.activity-card');
  if (!card) return;
  const index = Number(card.dataset.index);

  actividades[index].instruccion = card.querySelector('.act-instruccion').value;
  actividades[index].tipo = card.querySelector('.act-tipo').value;
  actividades[index].lineas = Number(card.querySelector('.act-lineas').value) || 1;

  updatePreview();
});

activitiesList.addEventListener('click', (e) => {
  if (!e.target.classList.contains('btn-remove')) return;
  const index = Number(e.target.dataset.index);
  actividades.splice(index, 1);
  renderActivityInputs();
  updatePreview();
});

btnAddActivity.addEventListener('click', () => {
  actividades.push({ instruccion: '', tipo: 'lineas', lineas: 3 });
  renderActivityInputs();
  updatePreview();
});

btnImportJson.addEventListener('click', () => {
  try {
    const parsed = JSON.parse(jsonInput.value);
    applyDataToForm(parsed);
    renderActivityInputs();
    updatePreview();
    jsonInput.value = '';
    alert('¡Guía cargada correctamente!');
  } catch (error) {
    alert('El formato JSON no es válido. Revisa que no falten llaves ni comillas.');
  }
});

btnClear.addEventListener('click', () => {
  if (!confirm('¿Seguro que quieres borrar el borrador actual e iniciar una guía nueva?')) return;
  clearGuide();
  document.getElementById('titulo').value = '';
  document.getElementById('objetivo').value = '';
  document.getElementById('rubrica-criterios').value = '';
  document.getElementById('incluir-rubrica').checked = true;
  actividades = [{ instruccion: '', tipo: 'lineas', lineas: 3 }];
  renderActivityInputs();
  updatePreview();
});

form.addEventListener('input', updatePreview);
btnPrint.addEventListener('click', () => window.print());

loadSavedData();
renderActivityInputs();
updatePreview();