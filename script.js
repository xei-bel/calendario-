const calendar = document.getElementById('calendar');
const modal = document.getElementById('taskModal');
const taskInput = document.getElementById('taskInput');
const modalTitle = document.getElementById('modalDate');
const mainNotes = document.getElementById('mainNotes');
let selectedDay = null;

let tareas = JSON.parse(localStorage.getItem('misTareas')) || {};
mainNotes.value = localStorage.getItem('notasGenerales') || '';

function createCalendar() {
    calendar.innerHTML = '';
    // Cambiado a 31 días
    for (let i = 1; i <= 31; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'day';
        dayDiv.innerHTML = `<div>${i}</div><div id="task-${i}" style="font-size:0.7rem; color:#00d4ff; margin-top:5px; overflow:hidden;">${tareas[i] || ''}</div>`;
        dayDiv.onclick = () => showModal(i);
        calendar.appendChild(dayDiv);
    }
}

function showModal(day) {
    selectedDay = day;
    modalTitle.innerText = `Día ${day}`;
    taskInput.value = tareas[day] || '';
    modal.classList.remove('hidden');
}

function closeModal() { modal.classList.add('hidden'); }

function saveTask() {
    tareas[selectedDay] = taskInput.value;
    localStorage.setItem('misTareas', JSON.stringify(tareas));
    document.getElementById(`task-${selectedDay}`).innerText = taskInput.value;
    closeModal();
}

function deleteTask() {
    delete tareas[selectedDay];
    localStorage.setItem('misTareas', JSON.stringify(tareas));
    document.getElementById(`task-${selectedDay}`).innerText = "";
    closeModal();
}

function saveNotes() {
    localStorage.setItem('notasGenerales', mainNotes.value);
    alert("¡Notas guardadas!");
}

createCalendar();