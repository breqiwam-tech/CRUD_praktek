// State Management
let users = JSON.parse(localStorage.getItem('futura_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('futura_currentUser')) || null;
let todos = JSON.parse(localStorage.getItem('futura_todos')) || [];
let currentFilter = 'all';
let searchQuery = '';
let editingTaskId = null;

// DOM Elements
const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const taskGrid = document.getElementById('task-grid');
const emptyState = document.getElementById('empty-state');
const taskModal = document.getElementById('task-modal');
const toast = document.getElementById('toast');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    if (currentUser) {
        showApp();
    } else {
        showAuth();
    }
    renderTodos();
    updateStats();
});

// Navigation / Auth Routing
function showAuth() {
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
}

function showApp() {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    document.getElementById('display-name').textContent = currentUser.name;
    renderTodos();
    updateStats();
}

// Auth Logic
document.getElementById('go-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
});

document.getElementById('go-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});

document.getElementById('btn-register').addEventListener('click', () => {
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;

    if (!name || !email || !password) return showToast('Please fill all fields', 'warning');
    if (password.length < 6) return showToast('Password must be at least 6 characters', 'warning');
    if (!validateEmail(email)) return showToast('Please enter a valid email', 'warning');
    if (users.find(u => u.email === email)) return showToast('Email already registered', 'warning');

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('futura_users', JSON.stringify(users));
    
    showToast('Registration successful! Please login.');
    document.getElementById('go-to-login').click();
});

document.getElementById('btn-login').addEventListener('click', () => {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem('futura_currentUser', JSON.stringify(currentUser));
        showApp();
        showToast(`Welcome back, ${user.name}!`);
    } else {
        showToast('Invalid email or password', 'warning');
    }
});

document.getElementById('btn-logout').addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('futura_currentUser');
    showAuth();
});

// Todo Logic
document.getElementById('btn-add-task').addEventListener('click', () => {
    editingTaskId = null;
    document.getElementById('modal-title').textContent = 'New Task';
    document.getElementById('task-title').value = '';
    document.getElementById('task-desc').value = '';
    document.getElementById('task-deadline').value = '';
    taskModal.classList.remove('hidden');
    taskModal.classList.add('flex');
});

document.getElementById('close-modal').addEventListener('click', () => {
    taskModal.classList.add('hidden');
    taskModal.classList.remove('flex');
});

document.getElementById('btn-save-task').addEventListener('click', () => {
    const title = document.getElementById('task-title').value.trim();
    const desc = document.getElementById('task-desc').value.trim();
    const deadline = document.getElementById('task-deadline').value;

    if (!title) return showToast('Title is required', 'warning');

    if (editingTaskId) {
        const index = todos.findIndex(t => t.id === editingTaskId);
        todos[index] = { ...todos[index], title, desc, deadline };
        showToast('Task updated!');
    } else {
        const newTask = {
            id: Date.now().toString(),
            userId: currentUser.email,
            title,
            desc,
            deadline,
            completed: false,
            createdAt: new Date().toISOString()
        };
        todos.unshift(newTask);
        showToast('Task added successfully!');
    }

    saveTodos();
    renderTodos();
    taskModal.classList.add('hidden');
    taskModal.classList.remove('flex');
});

function toggleTask(id) {
    const index = todos.findIndex(t => t.id === id);
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
    showToast(todos[index].completed ? 'Task completed! 🥳' : 'Task marked as pending');
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
        showToast('Task deleted', 'warning');
    }
}

function editTask(id) {
    const task = todos.find(t => t.id === id);
    editingTaskId = id;
    document.getElementById('modal-title').textContent = 'Edit Task';
    document.getElementById('task-title').value = task.title;
    document.getElementById('task-desc').value = task.desc;
    document.getElementById('task-deadline').value = task.deadline || '';
    taskModal.classList.remove('hidden');
    taskModal.classList.add('flex');
}

// Rendering
function renderTodos() {
    if (!currentUser) return;

    const userTodos = todos.filter(t => t.userId === currentUser.email);
    let filtered = userTodos;

    if (currentFilter === 'completed') filtered = userTodos.filter(t => t.completed);
    if (currentFilter === 'pending') filtered = userTodos.filter(t => !t.completed);

    if (searchQuery) {
        filtered = filtered.filter(t => 
            t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            t.desc.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    taskGrid.innerHTML = '';
    
    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        filtered.forEach(task => {
            const card = document.createElement('div');
            card.className = `task-card glass-panel p-6 rounded-2xl animate-fade-in ${task.completed ? 'completed' : ''}`;
            
            const deadlineInfo = task.deadline ? `
                <div class="flex items-center gap-2 text-xs ${isPast(task.deadline) && !task.completed ? 'text-red-400 font-bold' : 'text-gray-500'}">
                    <i class="fas fa-calendar-alt"></i>
                    <span>${formatDate(task.deadline)}</span>
                </div>
            ` : '';

            card.innerHTML = `
                <div class="flex flex-col h-full gap-4">
                    <div class="flex items-start justify-between gap-4">
                        <div class="flex items-start gap-3">
                            <div class="custom-checkbox mt-1 ${task.completed ? 'checked' : ''}" onclick="toggleTask('${task.id}')">
                                <i class="fas fa-check"></i>
                            </div>
                            <div>
                                <h4 class="task-title font-semibold leading-tight">${task.title}</h4>
                                <p class="text-sm text-gray-400 mt-1 line-clamp-2">${task.desc || 'No description'}</p>
                            </div>
                        </div>
                        <div class="flex gap-1 shrink-0">
                            <button onclick="editTask('${task.id}')" class="w-8 h-8 rounded-lg bg-white/5 hover:bg-purple-500/20 text-gray-500 hover:text-purple-400 transition-all flex items-center justify-center">
                                <i class="fas fa-pen text-xs"></i>
                            </button>
                            <button onclick="deleteTask('${task.id}')" class="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-500 hover:text-red-400 transition-all flex items-center justify-center">
                                <i class="fas fa-trash text-xs"></i>
                            </button>
                        </div>
                    </div>
                    <div class="mt-auto pt-4 border-t border-white/5">
                        ${deadlineInfo}
                    </div>
                </div>
            `;
            taskGrid.appendChild(card);
        });
    }

    updateStats();
}

// Helpers
function saveTodos() {
    localStorage.setItem('futura_todos', JSON.stringify(todos));
}

function updateStats() {
    if (!currentUser) return;
    const userTodos = todos.filter(t => t.userId === currentUser.email);
    const done = userTodos.filter(t => t.completed).length;
    const total = userTodos.length;
    const pending = total - done;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-done').textContent = done;
    document.getElementById('stat-pending').textContent = pending;
    document.getElementById('progress-percent').textContent = `${percent}%`;
    document.getElementById('progress-bar').style.width = `${percent}%`;
}

function showToast(msg, type = 'success') {
    const icon = document.getElementById('toast-icon');
    const msgEl = document.getElementById('toast-msg');
    
    msgEl.textContent = msg;
    toast.className = `fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 text-white rounded-full font-medium shadow-xl transition-all duration-300 z-[100] flex items-center gap-2 pointer-events-none translate-y-0 opacity-100 ${type === 'success' ? 'bg-purple-600' : 'bg-red-500'}`;
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';

    setTimeout(() => {
        toast.classList.add('translate-y-10');
        toast.classList.add('opacity-0');
    }, 3000);
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function isPast(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(dateStr) < today;
}

// Event Listeners for Filters & Search
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

document.getElementById('search-tasks').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTodos();
});

// Tab Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const tab = link.dataset.tab;
        
        if (tab === 'todos') {
            currentFilter = 'all';
            document.querySelector('[data-filter="all"]').click();
        }
        // Additional tab logic can be added here
    });
});
