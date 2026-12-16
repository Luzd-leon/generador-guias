const STORAGE_KEY = 'generador_guias_borrador_v1';

export function saveGuide(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadGuide() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('Error al leer el borrador guardado:', error);
    return null;
  }
}

export function clearGuide() {
  localStorage.removeItem(STORAGE_KEY);
}