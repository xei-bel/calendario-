const calendar = document.getElementById('calendar');
const mainNotes = document.getElementById('mainNotes');

// 1. Cargar las notas guardadas al abrir la página
mainNotes.value = localStorage.getItem('notasGenerales') || '';

// 2. Guardar automáticamente cada vez que escribas algo
mainNotes.addEventListener('input', function() {
    localStorage.setItem('notasGenerales', mainNotes.value);
});

// Crear los días del calendario (del 1 al 31)
for (let i = 1; i <= 31; i++) {
    const dayDiv = document.createElement('div');
    dayDiv.innerText = i;
    dayDiv.style.border = "1px solid #00d4ff";
    dayDiv.style.padding = "20px";
    dayDiv.style.textAlign = "center";
    calendar.appendChild(dayDiv);
}