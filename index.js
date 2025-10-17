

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