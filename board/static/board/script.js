function getCSRFToken() {
    return document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];
}

const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');

document.querySelector('.toggle-sidebar').addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('collapsed-margin');
});

// Add project
document.querySelector('.add-project').addEventListener('click', () => {
    const name = prompt("New project name?");
    if (!name) return;

    fetch('/add-project/', {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCSRFToken(),
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `name=${name}`
    }).then(res => res.json()).then(data => {
        location.reload();
    });
});

document.querySelectorAll('.add').forEach(btn => {
    btn.addEventListener('click', () => {
        const title = prompt("Task name?");
        if (!title) return;

        const column = btn.closest('.column');
        const status = column.dataset.status;

        fetch('/add-task/', {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCSRFToken(),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `title=${title}&status=${status}&project_id=${PROJECT_ID}`
        }).then(res => res.json())
          .then(data => location.reload());
    });
});


let draggedTask = null;

document.querySelectorAll('.task').forEach(task => {
    task.addEventListener('dragstart', () => {
        draggedTask = task;
        task.style.opacity = '0.5';
    });

    task.addEventListener('dragend', () => {
        draggedTask = null;
        task.style.opacity = '1';
    });
});

document.querySelectorAll('.tasks').forEach(column => {
    column.addEventListener('dragover', e => {
        e.preventDefault();
        if (!column.classList.contains('drag-over')) {
            column.classList.add('drag-over');
        }
    });

    column.addEventListener('dragleave', e => {
        if (!column.contains(e.relatedTarget)) {
            column.classList.remove('drag-over');
        }
    });

    column.addEventListener('drop', () => {
        if (!draggedTask) return;

        column.appendChild(draggedTask);

        const newStatus = column.closest('.column').dataset.status;
        const taskId = draggedTask.dataset.id;

        fetch('/update-task/', {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCSRFToken(),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `task_id=${taskId}&status=${newStatus}`
        });
    });
});

// Edit project
document.querySelectorAll('.edit-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectId = btn.dataset.id;
        const newName = prompt("New project name?");
        if (!newName) return;

        fetch(`/edit-project/${projectId}/`, {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCSRFToken(),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `name=${newName}`
        }).then(() => location.reload());
    });
});

// Delete project
document.querySelectorAll('.delete-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectId = btn.dataset.id;
        if (!confirm("Delete this project?")) return;

        fetch(`/delete-project/${projectId}/`, {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCSRFToken(),
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }).then(res => res.json()).then(data => {
            if (data.success) {
                if (projectId == PROJECT_ID) {
                    window.location.href = '/';
                } else {
                    location.reload();
                }
            }
        });
    });
});

// Edit task
document.querySelectorAll('.edit-task').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent drag
        const taskId = btn.dataset.id;
        const newTitle = prompt("New task title?");
        if (!newTitle) return;

        fetch('/edit-task/', {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCSRFToken(),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `task_id=${taskId}&title=${newTitle}`
        }).then(() => location.reload());
    });
});

// Delete task
document.querySelectorAll('.delete-task').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent drag
        const taskId = btn.dataset.id;
        if (!confirm("Delete this task?")) return;

        fetch('/delete-task/', {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCSRFToken(),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `task_id=${taskId}`
        }).then(() => location.reload());
    });
});

// Docker build command
document.querySelector('.docker-build').addEventListener('click', () => {
    const terminal = document.querySelector('.terminal');
    terminal.value += 'docker run -p 8000:8000 scrum-board\n';
    terminal.scrollTop = terminal.scrollHeight;
});
