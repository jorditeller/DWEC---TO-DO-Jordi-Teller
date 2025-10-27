document.addEventListener('DOMContentLoaded', cargarTareas);
document.querySelector('#formulario').addEventListener('submit', agregarTarea);

function agregarTarea(e) {
    e.preventDefault();
    const tareaInput = document.querySelector('#tarea');
    const tareaTexto = tareaInput.value;
    const tareas = obtenerTareas();

    if (tareaTexto === '') {
        mostrarError('La tarea no puede estar vacía');
        return;
    }
    if (tareaTexto.length > 30) {
        mostrarError('La tarea ocupa más de 30 caracteres');
        return;
    }
    if (tareas.some(t => t.toLowerCase() === tareaTexto.toLowerCase())) {
        mostrarError('La tarea está repetida');
        return;
    }

    tareas.push(tareaTexto);
    guardarTareas(tareas);
    mostrarTarea(tareaTexto);
    tareaInput.value = '';
}

function mostrarError(mensaje) {
    const errorDiv = document.createElement('div');
    errorDiv.classList.add('error');
    errorDiv.textContent = mensaje;
    document.querySelector('#formulario').appendChild(errorDiv);

    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

function mostrarTarea(tareaTexto) {
    const lista = document.querySelector('#lista-tareas');
    const tareaDiv = document.createElement('div');
    tareaDiv.style.marginLeft = '10%';
    tareaDiv.textContent = tareaTexto;

    const borrarBtn = document.createElement('p');
    borrarBtn.textContent = 'x';
    borrarBtn.classList.add('borrar-tarea');
    borrarBtn.addEventListener('click', () => {
        eliminarTarea(tareaTexto);
        tareaDiv.remove();
    });

    tareaDiv.appendChild(borrarBtn);
    lista.appendChild(tareaDiv);
}

function eliminarTarea(tareaTexto) {
    let tareas = obtenerTareas();
    tareas = tareas.filter(t => t !== tareaTexto);
    guardarTareas(tareas);
}

function obtenerTareas() {
    return JSON.parse(localStorage.getItem('tareas')) || [];
}

function guardarTareas(tareas) {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

function cargarTareas() {
    const tareas = obtenerTareas();
    tareas.forEach(mostrarTarea);
}