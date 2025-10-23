

document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidad para resaltar ingredientes
    const ingredientsLists = document.querySelectorAll('.ingredients-list');

    ingredientsLists.forEach(list => {
        list.addEventListener('click', (event) => {
            // Verifica que el elemento clickeado sea un <li>
            if (event.target.tagName === 'LI') {
                // Al hacer clic, alterna la clase 'highlight-ingredient'
                event.target.classList.toggle('highlight-ingredient');
            }
        });
    });

    // 2. Funcionalidad para marcar pasos como 'Hecho'
    const stepsLists = document.querySelectorAll('.steps-list');

    stepsLists.forEach(list => {
        list.addEventListener('click', (event) => {
            // Verifica que el elemento clickeado sea un <li>
            if (event.target.tagName === 'LI') {
                // Al hacer clic, alterna la clase 'step-done'
                event.target.classList.toggle('step-done');
            }
        });
    });
});
// --- Mostrar y ocultar el formulario ---
function abrirFormulario() {
    document.getElementById('formulario-receta').style.display = 'flex';
}

function cerrarFormulario() {
    document.getElementById('formulario-receta').style.display = 'none';
}

// --- Guardar la nueva receta ---
function guardarReceta() {
    const titulo = document.getElementById('tituloReceta').value.trim();
    const imagen = document.getElementById('imagenReceta').value.trim();
    const ingredientes = document.getElementById('ingredientesReceta').value.trim().split('\n');
    const pasos = document.getElementById('preparacionReceta').value.trim().split('\n');

    if (!titulo || !imagen || ingredientes.length === 0 || pasos.length === 0) {
        alert("Por favor, completá todos los campos.");
        return;
    }

    // Crear elementos del nuevo acordeón
    const nuevaReceta = document.createElement('details');
    nuevaReceta.classList.add('recipe-accordion');
    nuevaReceta.innerHTML = `
        <summary class="recipe-title">${titulo}</summary>
        <div class="recipe-content">
            <div class="recipe-image">
                <img src="${imagen}" alt="${titulo}">
            </div>
            <div class="recipe-text">
                <h3>Ingredientes</h3>
                <ul class="ingredients-list">
                    ${ingredientes.map(i => `<li>${i}</li>`).join('')}
                </ul>
                <h3>Pasos de Preparación</h3>
                <ol class="steps-list">
                    ${pasos.map(p => `<li>${p}</li>`).join('')}
                </ol>
            </div>
        </div>
    `;

    // Agregar al final del main
    document.querySelector('main').insertBefore(nuevaReceta, document.querySelector('.agregar'));

    // Volver a aplicar la funcionalidad de clic (ingredientes/pasos)
    agregarEventosReceta(nuevaReceta);

    // Cerrar y limpiar formulario
    cerrarFormulario();
    document.getElementById('tituloReceta').value = '';
    document.getElementById('imagenReceta').value = '';
    document.getElementById('ingredientesReceta').value = '';
    document.getElementById('preparacionReceta').value = '';
}

// --- Reaplica las funciones de clic para la nueva receta ---
function agregarEventosReceta(receta) {
    const ingredientes = receta.querySelectorAll('.ingredients-list li');
    ingredientes.forEach(li => {
        li.addEventListener('click', () => li.classList.toggle('highlight-ingredient'));
    });

    const pasos = receta.querySelectorAll('.steps-list li');
    pasos.forEach(li => {
        li.addEventListener('click', () => li.classList.toggle('step-done'));
    });
}
