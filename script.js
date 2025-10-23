$(document).ready(function() {
    // Variables
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';

    // Initialize
    renderTasks();
    updateStatistics();

    // Add Task
    $('#addTaskBtn').click(function() {
        addTask();
    });

    // Press Enter to add task
    $('#taskInput').keypress(function(e) {
        if (e.which === 13) {
            addTask();
        }
    });

    // Filter Tasks
    $('.filter-btn').click(function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        currentFilter = $(this).data('filter');
        renderTasks();
    });

    // Clear Completed Tasks
    $('#clearCompleted').click(function() {
        if (confirm('Are you sure you want to delete all completed tasks?')) {
            tasks = tasks.filter(task => !task.completed);
            saveTasks();
            renderTasks();
            updateStatistics();
        }
    });

    // Task List Event Delegation
    $('#taskList').on('click', '.task-checkbox', function() {
        const taskId = $(this).closest('.task-item').data('id');
        toggleTask(taskId);
    });

    $('#taskList').on('click', '.delete-btn', function(e) {
        e.stopPropagation();
        const taskId = $(this).closest('.task-item').data('id');
        deleteTask(taskId);
    });

    $('#taskList').on('click', '.edit-btn', function(e) {
        e.stopPropagation();
        const taskId = $(this).closest('.task-item').data('id');
        editTask(taskId);
    });

    $('#taskList').on('click', '.save-btn', function(e) {
        e.stopPropagation();
        const taskId = $(this).closest('.task-item').data('id');
        saveEdit(taskId);
    });

    $('#taskList').on('click', '.cancel-btn', function(e) {
        e.stopPropagation();
        renderTasks();
    });

    $('#taskList').on('keypress', '.task-edit-input', function(e) {
        if (e.which === 13) {
            const taskId = $(this).closest('.task-item').data('id');
            saveEdit(taskId);
        }
    });

    // Functions
    function addTask() {
        const taskText = $('#taskInput').val().trim();
        
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        const task = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString()
        };

        tasks.unshift(task);
        saveTasks();
        renderTasks();
        updateStatistics();
        $('#taskInput').val('').focus();
    }

    function toggleTask(taskId) {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
            updateStatistics();
        }
    }

    function deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            tasks = tasks.filter(t => t.id !== taskId);
            saveTasks();
            renderTasks();
            updateStatistics();
        }
    }

    function editTask(taskId) {
        const taskItem = $(`.task-item[data-id="${taskId}"]`);
        const task = tasks.find(t => t.id === taskId);
        
        if (task) {
            taskItem.addClass('editing');
            const editHTML = `
                <input type="text" class="task-edit-input" value="${task.text}">
                <button class="save-btn">
                    <i class="fas fa-check"></i> Save
                </button>
                <button class="cancel-btn">
                    <i class="fas fa-times"></i> Cancel
                </button>
            `;
            taskItem.find('.task-content').append(editHTML);
            taskItem.find('.task-edit-input').focus().select();
        }
    }

    function saveEdit(taskId) {
        const taskItem = $(`.task-item[data-id="${taskId}"]`);
        const newText = taskItem.find('.task-edit-input').val().trim();
        
        if (newText === '') {
            alert('Task cannot be empty!');
            return;
        }

        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.text = newText;
            saveTasks();
            renderTasks();
        }
    }

    function renderTasks() {
        const filteredTasks = getFilteredTasks();
        const taskList = $('#taskList');
        taskList.empty();

        if (filteredTasks.length === 0) {
            const emptyMessage = getEmptyMessage();
            taskList.append(`
                <div class="empty-state">
                    <i class="fas fa-clipboard-check"></i>
                    <p>${emptyMessage}</p>
                </div>
            `);
            return;
        }

        filteredTasks.forEach(task => {
            const taskHTML = `
                <li class="list-group-item task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-content">
                        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                        <span class="task-text">${escapeHtml(task.text)}</span>
                        <div class="task-actions">
                            <button class="edit-btn" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="delete-btn" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </li>
            `;
            taskList.append(taskHTML);
        });
    }

    function getFilteredTasks() {
        switch (currentFilter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            default:
                return tasks;
        }
    }

    function getEmptyMessage() {
        switch (currentFilter) {
            case 'active':
                return 'No active tasks. Great job! 🎉';
            case 'completed':
                return 'No completed tasks yet. Get started! 💪';
            default:
                return 'No tasks yet. Add one to get started! ✨';
        }
    }

    function updateStatistics() {
        const total = tasks.length;
        const active = tasks.filter(t => !t.completed).length;
        const completed = tasks.filter(t => t.completed).length;

        // Update main statistics
        $('#totalTasks').text(total);
        $('#activeTasks').text(active);
        $('#completedTasks').text(completed);

        // Update filter badges
        $('#allCount').text(total);
        $('#activeCount').text(active);
        $('#completedCount').text(completed);
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
});
