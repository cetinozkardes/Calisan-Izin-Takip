// ====================================
// Çalışan İzin & Görev Takip Sistemi
// Main JavaScript Module
// ====================================

// App State
const AppState = {
    employees: [],
    leaves: [],
    tasks: [],
    notifications: [],
    activities: [],
    currentSection: 'dashboard',
    currentLeaveTab: 'pending'
};

// ====================================
// Initialization
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initializeApp();
    setupEventListeners();
    updateDashboard();
    renderAll();
});

function initializeApp() {
    // Set current date
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('tr-TR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Add sample data if empty
    if (AppState.employees.length === 0) {
        addSampleData();
    }

    // Register service worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(console.error);
    }
}

// ====================================
// Data Management
// ====================================
function loadData() {
    AppState.employees = JSON.parse(localStorage.getItem('employees') || '[]');
    AppState.leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    AppState.tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    AppState.notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    AppState.activities = JSON.parse(localStorage.getItem('activities') || '[]');
}

function saveData() {
    localStorage.setItem('employees', JSON.stringify(AppState.employees));
    localStorage.setItem('leaves', JSON.stringify(AppState.leaves));
    localStorage.setItem('tasks', JSON.stringify(AppState.tasks));
    localStorage.setItem('notifications', JSON.stringify(AppState.notifications));
    localStorage.setItem('activities', JSON.stringify(AppState.activities));
}

function addSampleData() {
    AppState.employees = [
        { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@sirket.com', phone: '0532 111 2233', department: 'Yazılım', position: 'Kıdemli Geliştirici', leaveBalance: 14, usedLeave: 3, startDate: '2022-03-15' },
        { id: 2, name: 'Ayşe Demir', email: 'ayse@sirket.com', phone: '0533 222 3344', department: 'Pazarlama', position: 'Pazarlama Uzmanı', leaveBalance: 14, usedLeave: 5, startDate: '2021-06-01' },
        { id: 3, name: 'Mehmet Kaya', email: 'mehmet@sirket.com', phone: '0534 333 4455', department: 'Muhasebe', position: 'Muhasebe Müdürü', leaveBalance: 18, usedLeave: 2, startDate: '2020-01-10' },
        { id: 4, name: 'Zeynep Arslan', email: 'zeynep@sirket.com', phone: '0535 444 5566', department: 'İnsan Kaynakları', position: 'İK Uzmanı', leaveBalance: 14, usedLeave: 7, startDate: '2023-02-20' },
        { id: 5, name: 'Can Öztürk', email: 'can@sirket.com', phone: '0536 555 6677', department: 'Satış', position: 'Satış Temsilcisi', leaveBalance: 14, usedLeave: 0, startDate: '2024-01-05' }
    ];

    AppState.leaves = [
        { id: 1, employeeId: 1, type: 'annual', startDate: '2024-12-30', endDate: '2025-01-03', reason: 'Yılbaşı tatili', status: 'pending', createdAt: new Date().toISOString() },
        { id: 2, employeeId: 2, type: 'sick', startDate: '2024-12-20', endDate: '2024-12-22', reason: 'Grip', status: 'approved', createdAt: new Date().toISOString() },
        { id: 3, employeeId: 4, type: 'excuse', startDate: '2024-12-27', endDate: '2024-12-27', reason: 'Özel işler', status: 'pending', createdAt: new Date().toISOString() }
    ];

    AppState.tasks = [
        { id: 1, title: 'Yıllık Rapor Hazırlama', description: 'Şirketin yıllık performans raporunu hazırla', assigneeId: 1, priority: 'high', status: 'in-progress', deadline: '2024-12-31', progress: 60, createdAt: new Date().toISOString() },
        { id: 2, title: 'Sosyal Medya Kampanyası', description: 'Yeni yıl kampanyası planlaması', assigneeId: 2, priority: 'urgent', status: 'in-progress', deadline: '2024-12-28', progress: 80, createdAt: new Date().toISOString() },
        { id: 3, title: 'Bütçe Planlaması', description: '2025 yılı bütçe planı', assigneeId: 3, priority: 'high', status: 'pending', deadline: '2025-01-15', progress: 0, createdAt: new Date().toISOString() },
        { id: 4, title: 'Yeni Personel Oryantasyonu', description: 'Ocak ayı işe alımları için oryantasyon hazırlığı', assigneeId: 4, priority: 'medium', status: 'pending', deadline: '2025-01-10', progress: 20, createdAt: new Date().toISOString() },
        { id: 5, title: 'Müşteri Sunumu', description: 'Büyük müşteri için sunum hazırla', assigneeId: 5, priority: 'urgent', status: 'completed', deadline: '2024-12-24', progress: 100, createdAt: new Date().toISOString() }
    ];

    AppState.activities = [
        { id: 1, type: 'leave', text: 'Ahmet Yılmaz yıllık izin talebi oluşturdu', time: new Date().toISOString() },
        { id: 2, type: 'task', text: 'Müşteri Sunumu görevi tamamlandı', time: new Date(Date.now() - 3600000).toISOString() },
        { id: 3, type: 'employee', text: 'Can Öztürk sisteme eklendi', time: new Date(Date.now() - 86400000).toISOString() }
    ];

    AppState.notifications = [
        { id: 1, type: 'leave', title: 'Yeni İzin Talebi', text: 'Ahmet Yılmaz izin talebi oluşturdu', time: new Date().toISOString(), read: false },
        { id: 2, type: 'task', title: 'Görev Tamamlandı', text: 'Müşteri Sunumu görevi tamamlandı', time: new Date(Date.now() - 3600000).toISOString(), read: false }
    ];

    saveData();
}

// ====================================
// Event Listeners
// ====================================
function setupEventListeners() {
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            switchSection(section);
        });
    });

    // Sidebar toggle
    document.getElementById('sidebarToggle')?.addEventListener('click', toggleSidebar);
    document.getElementById('mobileMenuBtn')?.addEventListener('click', toggleMobileSidebar);

    // Notification panel
    document.getElementById('notificationBtn')?.addEventListener('click', toggleNotificationPanel);
    document.getElementById('clearNotifications')?.addEventListener('click', clearNotifications);

    // Modal close buttons
    document.querySelectorAll('.modal-close, [data-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.modal;
            if (modalId) closeModal(modalId);
        });
    });

    // Forms
    document.getElementById('employeeForm')?.addEventListener('submit', handleEmployeeSubmit);
    document.getElementById('leaveForm')?.addEventListener('submit', handleLeaveSubmit);
    document.getElementById('taskForm')?.addEventListener('submit', handleTaskSubmit);

    // Add buttons
    document.getElementById('addEmployeeBtn')?.addEventListener('click', () => openModal('employeeModal'));
    document.getElementById('addLeaveBtn')?.addEventListener('click', () => openLeaveModal());
    document.getElementById('addTaskBtn')?.addEventListener('click', () => openTaskModal());

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchLeaveTab(tab);
        });
    });

    // View toggles
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            switchTaskView(view);
        });
    });

    // Filters
    document.getElementById('filterDepartment')?.addEventListener('change', renderEmployees);
    document.getElementById('searchEmployee')?.addEventListener('input', renderEmployees);
    document.getElementById('filterPriority')?.addEventListener('change', renderTasks);
    document.getElementById('filterStatus')?.addEventListener('change', renderTasks);

    // Progress slider
    document.getElementById('taskProgress')?.addEventListener('input', (e) => {
        document.getElementById('progressValue').textContent = e.target.value;
    });

    // Export report
    document.getElementById('exportReportBtn')?.addEventListener('click', exportReport);

    // Close modals on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal.id);
        });
    });
}

// ====================================
// Section Navigation
// ====================================
function switchSection(sectionName) {
    AppState.currentSection = sectionName;

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.section === sectionName);
    });

    // Update sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${sectionName}Section`)?.classList.add('active');

    // Update page title
    const titles = {
        dashboard: 'Dashboard',
        employees: 'Çalışan Yönetimi',
        leaves: 'İzin Yönetimi',
        tasks: 'Görev Yönetimi',
        reports: 'Raporlar'
    };
    document.getElementById('pageTitle').textContent = titles[sectionName] || 'Dashboard';

    // Close mobile sidebar
    document.getElementById('sidebar')?.classList.remove('mobile-open');

    // Render charts if needed
    if (sectionName === 'dashboard') {
        setTimeout(renderDashboardCharts, 100);
    } else if (sectionName === 'reports') {
        setTimeout(renderReportCharts, 100);
    }
}

function toggleSidebar() {
    document.getElementById('sidebar')?.classList.toggle('collapsed');
}

function toggleMobileSidebar() {
    document.getElementById('sidebar')?.classList.toggle('mobile-open');
}

// ====================================
// Dashboard
// ====================================
function updateDashboard() {
    document.getElementById('totalEmployees').textContent = AppState.employees.length;
    document.getElementById('pendingLeaves').textContent = AppState.leaves.filter(l => l.status === 'pending').length;
    document.getElementById('activeTasks').textContent = AppState.tasks.filter(t => t.status !== 'completed').length;
    document.getElementById('completedTasks').textContent = AppState.tasks.filter(t => t.status === 'completed').length;

    // Update notification badge
    const unreadCount = AppState.notifications.filter(n => !n.read).length;
    document.getElementById('notificationBadge').textContent = unreadCount;
    document.getElementById('pendingBadge').textContent = AppState.leaves.filter(l => l.status === 'pending').length;

    renderActivities();
    renderMiniCalendar();
}

function renderActivities() {
    const container = document.getElementById('activityList');
    if (!container) return;

    const activities = AppState.activities.slice(0, 5);

    if (activities.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><h4>Aktivite yok</h4></div>';
        return;
    }

    container.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.type}">
                <i class="fas fa-${activity.type === 'leave' ? 'calendar-alt' : activity.type === 'task' ? 'tasks' : 'user-plus'}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${formatTimeAgo(activity.time)}</div>
            </div>
        </div>
    `).join('');
}

function renderMiniCalendar() {
    const container = document.getElementById('miniCalendar');
    if (!container) return;

    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() + 1);

    const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
    let html = `
        <div class="calendar-header">
            <h4>${now.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}</h4>
        </div>
        <div class="calendar-days">
            ${days.map(d => `<div class="calendar-day">${d}</div>`).join('')}
        </div>
        <div class="calendar-days">
    `;

    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        const isToday = date.toDateString() === now.toDateString();
        const dateStr = date.toISOString().split('T')[0];
        const hasLeave = AppState.leaves.some(l => l.status === 'approved' && dateStr >= l.startDate && dateStr <= l.endDate);

        html += `<div class="calendar-date ${isToday ? 'today' : ''} ${hasLeave ? 'has-leave' : ''}">${date.getDate()}</div>`;
    }

    html += '</div>';
    container.innerHTML = html;
}

function renderDashboardCharts() {
    renderLeaveTypesChart();
    renderWeeklyTasksChart();
}

function renderLeaveTypesChart() {
    const ctx = document.getElementById('leaveTypesChart')?.getContext('2d');
    if (!ctx) return;

    const leaveTypes = { annual: 0, sick: 0, excuse: 0, marriage: 0, maternity: 0, bereavement: 0 };
    AppState.leaves.forEach(l => { if (leaveTypes[l.type] !== undefined) leaveTypes[l.type]++; });

    if (window.leaveTypesChartInstance) window.leaveTypesChartInstance.destroy();

    window.leaveTypesChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Yıllık', 'Hastalık', 'Mazeret', 'Evlilik', 'Doğum', 'Vefat'],
            datasets: [{
                data: Object.values(leaveTypes),
                backgroundColor: ['#6366f1', '#ef4444', '#f59e0b', '#ec4899', '#10b981', '#6b7280']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: '#a0a0b0' } } }
        }
    });
}

function renderWeeklyTasksChart() {
    const ctx = document.getElementById('weeklyTasksChart')?.getContext('2d');
    if (!ctx) return;

    if (window.weeklyTasksChartInstance) window.weeklyTasksChartInstance.destroy();

    window.weeklyTasksChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
            datasets: [
                { label: 'Tamamlanan', data: [3, 2, 4, 1, 3, 0, 0], backgroundColor: '#10b981' },
                { label: 'Devam Eden', data: [2, 3, 2, 4, 2, 1, 0], backgroundColor: '#6366f1' }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#a0a0b0' } },
                y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#a0a0b0' } }
            },
            plugins: { legend: { labels: { color: '#a0a0b0' } } }
        }
    });
}

// ====================================
// Employees CRUD
// ====================================
function renderEmployees() {
    const container = document.getElementById('employeesGrid');
    if (!container) return;

    let employees = [...AppState.employees];

    const deptFilter = document.getElementById('filterDepartment')?.value;
    const searchFilter = document.getElementById('searchEmployee')?.value.toLowerCase();

    if (deptFilter) employees = employees.filter(e => e.department === deptFilter);
    if (searchFilter) employees = employees.filter(e => e.name.toLowerCase().includes(searchFilter) || e.email.toLowerCase().includes(searchFilter));

    if (employees.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-users-slash"></i><h4>Çalışan bulunamadı</h4><p>Yeni çalışan ekleyin veya filtreleri değiştirin.</p></div>';
        return;
    }

    container.innerHTML = employees.map(emp => `
        <div class="employee-card" data-id="${emp.id}">
            <div class="employee-header">
                <div class="employee-avatar">${getInitials(emp.name)}</div>
                <div>
                    <div class="employee-name">${emp.name}</div>
                    <div class="employee-position">${emp.position}</div>
                </div>
            </div>
            <div class="employee-details">
                <div class="employee-detail"><i class="fas fa-building"></i> ${emp.department}</div>
                <div class="employee-detail"><i class="fas fa-envelope"></i> ${emp.email}</div>
                <div class="employee-detail"><i class="fas fa-phone"></i> ${emp.phone || '-'}</div>
            </div>
            <div class="employee-leave-info">
                <div class="leave-stat">
                    <div class="leave-stat-value">${emp.leaveBalance - emp.usedLeave}</div>
                    <div class="leave-stat-label">Kalan İzin</div>
                </div>
                <div class="leave-stat">
                    <div class="leave-stat-value">${emp.usedLeave}</div>
                    <div class="leave-stat-label">Kullanılan</div>
                </div>
                <div class="leave-stat">
                    <div class="leave-stat-value">${emp.leaveBalance}</div>
                    <div class="leave-stat-label">Toplam Hak</div>
                </div>
            </div>
            <div class="employee-actions">
                <button class="btn btn-secondary btn-sm" onclick="editEmployee(${emp.id})"><i class="fas fa-edit"></i> Düzenle</button>
                <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${emp.id})"><i class="fas fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function handleEmployeeSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('employeeId').value;
    const employee = {
        id: id ? parseInt(id) : Date.now(),
        name: document.getElementById('employeeName').value,
        email: document.getElementById('employeeEmail').value,
        phone: document.getElementById('employeePhone').value,
        department: document.getElementById('employeeDepartment').value,
        position: document.getElementById('employeePosition').value,
        leaveBalance: parseInt(document.getElementById('employeeLeaveBalance').value) || 14,
        usedLeave: 0,
        startDate: document.getElementById('employeeStartDate').value
    };

    if (id) {
        const index = AppState.employees.findIndex(e => e.id === parseInt(id));
        if (index > -1) {
            employee.usedLeave = AppState.employees[index].usedLeave;
            AppState.employees[index] = employee;
        }
        showToast('success', 'Başarılı', 'Çalışan güncellendi');
    } else {
        AppState.employees.push(employee);
        addActivity('employee', `${employee.name} sisteme eklendi`);
        showToast('success', 'Başarılı', 'Yeni çalışan eklendi');
    }

    saveData();
    renderEmployees();
    updateDashboard();
    closeModal('employeeModal');
    e.target.reset();
}

function editEmployee(id) {
    const emp = AppState.employees.find(e => e.id === id);
    if (!emp) return;

    document.getElementById('employeeModalTitle').textContent = 'Çalışan Düzenle';
    document.getElementById('employeeId').value = emp.id;
    document.getElementById('employeeName').value = emp.name;
    document.getElementById('employeeEmail').value = emp.email;
    document.getElementById('employeePhone').value = emp.phone || '';
    document.getElementById('employeeDepartment').value = emp.department;
    document.getElementById('employeePosition').value = emp.position;
    document.getElementById('employeeLeaveBalance').value = emp.leaveBalance;
    document.getElementById('employeeStartDate').value = emp.startDate;

    openModal('employeeModal');
}

function deleteEmployee(id) {
    if (!confirm('Bu çalışanı silmek istediğinize emin misiniz?')) return;

    AppState.employees = AppState.employees.filter(e => e.id !== id);
    AppState.leaves = AppState.leaves.filter(l => l.employeeId !== id);
    AppState.tasks = AppState.tasks.filter(t => t.assigneeId !== id);

    saveData();
    renderEmployees();
    updateDashboard();
    showToast('success', 'Başarılı', 'Çalışan silindi');
}

// ====================================
// Leaves CRUD
// ====================================
function renderLeaves() {
    const tbody = document.getElementById('leavesTableBody');
    if (!tbody) return;

    let leaves = [...AppState.leaves];

    if (AppState.currentLeaveTab !== 'all') {
        leaves = leaves.filter(l => l.status === AppState.currentLeaveTab);
    }

    if (leaves.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="fas fa-calendar-times"></i><h4>İzin talebi bulunamadı</h4></div></td></tr>`;
        return;
    }

    tbody.innerHTML = leaves.map(leave => {
        const emp = AppState.employees.find(e => e.id === leave.employeeId);
        const days = calculateDays(leave.startDate, leave.endDate);
        return `
            <tr>
                <td><div style="display:flex;align-items:center;gap:10px"><div class="employee-avatar" style="width:36px;height:36px;font-size:0.8rem">${emp ? getInitials(emp.name) : '?'}</div>${emp?.name || 'Bilinmiyor'}</div></td>
                <td>${getLeaveTypeBadge(leave.type)}</td>
                <td>${formatDate(leave.startDate)}</td>
                <td>${formatDate(leave.endDate)}</td>
                <td>${days} gün</td>
                <td>${getStatusBadge(leave.status)}</td>
                <td>
                    <div style="display:flex;gap:8px">
                        ${leave.status === 'pending' ? `
                            <button class="btn btn-success btn-icon" onclick="updateLeaveStatus(${leave.id}, 'approved')" title="Onayla"><i class="fas fa-check"></i></button>
                            <button class="btn btn-danger btn-icon" onclick="updateLeaveStatus(${leave.id}, 'rejected')" title="Reddet"><i class="fas fa-times"></i></button>
                        ` : ''}
                        <button class="btn btn-secondary btn-icon" onclick="deleteLeave(${leave.id})" title="Sil"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function openLeaveModal() {
    document.getElementById('leaveModalTitle').textContent = 'Yeni İzin Talebi';
    document.getElementById('leaveForm').reset();
    document.getElementById('leaveId').value = '';

    const select = document.getElementById('leaveEmployee');
    select.innerHTML = '<option value="">Seçin...</option>' +
        AppState.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('');

    openModal('leaveModal');
}

function handleLeaveSubmit(e) {
    e.preventDefault();

    const leave = {
        id: Date.now(),
        employeeId: parseInt(document.getElementById('leaveEmployee').value),
        type: document.getElementById('leaveType').value,
        startDate: document.getElementById('leaveStartDate').value,
        endDate: document.getElementById('leaveEndDate').value,
        reason: document.getElementById('leaveReason').value,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    AppState.leaves.push(leave);

    const emp = AppState.employees.find(e => e.id === leave.employeeId);
    addActivity('leave', `${emp?.name || 'Çalışan'} izin talebi oluşturdu`);
    addNotification('leave', 'Yeni İzin Talebi', `${emp?.name || 'Çalışan'} izin talebi oluşturdu`);

    saveData();
    renderLeaves();
    updateDashboard();
    closeModal('leaveModal');
    showToast('success', 'Başarılı', 'İzin talebi oluşturuldu');
}

function updateLeaveStatus(id, status) {
    const leave = AppState.leaves.find(l => l.id === id);
    if (!leave) return;

    leave.status = status;

    if (status === 'approved') {
        const emp = AppState.employees.find(e => e.id === leave.employeeId);
        if (emp) {
            const days = calculateDays(leave.startDate, leave.endDate);
            emp.usedLeave += days;
        }
    }

    const emp = AppState.employees.find(e => e.id === leave.employeeId);
    addActivity('leave', `${emp?.name || 'Çalışan'} izin talebi ${status === 'approved' ? 'onaylandı' : 'reddedildi'}`);

    saveData();
    renderLeaves();
    updateDashboard();
    showToast(status === 'approved' ? 'success' : 'warning', 'Güncellendi', `İzin talebi ${status === 'approved' ? 'onaylandı' : 'reddedildi'}`);
}

function deleteLeave(id) {
    if (!confirm('Bu izin talebini silmek istediğinize emin misiniz?')) return;

    AppState.leaves = AppState.leaves.filter(l => l.id !== id);
    saveData();
    renderLeaves();
    updateDashboard();
    showToast('success', 'Başarılı', 'İzin talebi silindi');
}

function switchLeaveTab(tab) {
    AppState.currentLeaveTab = tab;

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    renderLeaves();
}

// ====================================
// Tasks CRUD
// ====================================
function renderTasks() {
    renderKanbanBoard();
    renderTasksList();
}

function renderKanbanBoard() {
    const pending = document.getElementById('pendingTasks');
    const inProgress = document.getElementById('inProgressTasks');
    const completed = document.getElementById('completedTasks');

    if (!pending || !inProgress || !completed) return;

    let tasks = [...AppState.tasks];

    const priorityFilter = document.getElementById('filterPriority')?.value;
    const statusFilter = document.getElementById('filterStatus')?.value;

    if (priorityFilter) tasks = tasks.filter(t => t.priority === priorityFilter);
    if (statusFilter) tasks = tasks.filter(t => t.status === statusFilter);

    const renderCards = (status) => tasks.filter(t => t.status === status).map(task => {
        const emp = AppState.employees.find(e => e.id === task.assigneeId);
        const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'completed';
        return `
            <div class="task-card" onclick="editTask(${task.id})">
                <div class="task-card-header">
                    <span class="task-card-title">${task.title}</span>
                    ${getPriorityBadge(task.priority)}
                </div>
                <div class="task-card-description">${task.description || 'Açıklama yok'}</div>
                <div class="task-card-footer">
                    <div class="task-assignee">
                        <div class="task-assignee-avatar">${emp ? getInitials(emp.name) : '?'}</div>
                        ${emp?.name || 'Atanmamış'}
                    </div>
                    <div class="task-deadline ${isOverdue ? 'overdue' : ''}">
                        <i class="fas fa-clock"></i>
                        ${formatDate(task.deadline)}
                    </div>
                </div>
                <div class="task-progress-bar">
                    <div class="task-progress-bar-fill" style="width:${task.progress}%"></div>
                </div>
            </div>
        `;
    }).join('');

    pending.innerHTML = renderCards('pending') || '<div class="empty-state" style="padding:20px"><p style="color:var(--text-muted)">Görev yok</p></div>';
    inProgress.innerHTML = renderCards('in-progress') || '<div class="empty-state" style="padding:20px"><p style="color:var(--text-muted)">Görev yok</p></div>';
    completed.innerHTML = renderCards('completed') || '<div class="empty-state" style="padding:20px"><p style="color:var(--text-muted)">Görev yok</p></div>';

    document.getElementById('pendingCount').textContent = tasks.filter(t => t.status === 'pending').length;
    document.getElementById('inProgressCount').textContent = tasks.filter(t => t.status === 'in-progress').length;
    document.getElementById('completedCount').textContent = tasks.filter(t => t.status === 'completed').length;
}

function renderTasksList() {
    const tbody = document.getElementById('tasksTableBody');
    if (!tbody) return;

    tbody.innerHTML = AppState.tasks.map(task => {
        const emp = AppState.employees.find(e => e.id === task.assigneeId);
        return `
            <tr>
                <td>${task.title}</td>
                <td>${emp?.name || 'Atanmamış'}</td>
                <td>${getPriorityBadge(task.priority)}</td>
                <td>${formatDate(task.deadline)}</td>
                <td><div class="task-progress-bar" style="width:100px"><div class="task-progress-bar-fill" style="width:${task.progress}%"></div></div></td>
                <td>${getStatusBadge(task.status)}</td>
                <td>
                    <button class="btn btn-secondary btn-icon" onclick="editTask(${task.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-danger btn-icon" onclick="deleteTask(${task.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    }).join('');
}

function openTaskModal() {
    document.getElementById('taskModalTitle').textContent = 'Yeni Görev Oluştur';
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = '';
    document.getElementById('progressValue').textContent = '0';

    const select = document.getElementById('taskAssignee');
    select.innerHTML = '<option value="">Seçin...</option>' +
        AppState.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('');

    openModal('taskModal');
}

function editTask(id) {
    const task = AppState.tasks.find(t => t.id === id);
    if (!task) return;

    document.getElementById('taskModalTitle').textContent = 'Görev Düzenle';
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskDeadline').value = task.deadline;
    document.getElementById('taskStatus').value = task.status;
    document.getElementById('taskProgress').value = task.progress;
    document.getElementById('progressValue').textContent = task.progress;

    const select = document.getElementById('taskAssignee');
    select.innerHTML = '<option value="">Seçin...</option>' +
        AppState.employees.map(e => `<option value="${e.id}" ${e.id === task.assigneeId ? 'selected' : ''}>${e.name}</option>`).join('');

    openModal('taskModal');
}

function handleTaskSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('taskId').value;
    const task = {
        id: id ? parseInt(id) : Date.now(),
        title: document.getElementById('taskTitle').value,
        description: document.getElementById('taskDescription').value,
        assigneeId: parseInt(document.getElementById('taskAssignee').value),
        priority: document.getElementById('taskPriority').value,
        status: document.getElementById('taskStatus').value,
        deadline: document.getElementById('taskDeadline').value,
        progress: parseInt(document.getElementById('taskProgress').value),
        createdAt: id ? undefined : new Date().toISOString()
    };

    if (id) {
        const index = AppState.tasks.findIndex(t => t.id === parseInt(id));
        if (index > -1) {
            task.createdAt = AppState.tasks[index].createdAt;
            AppState.tasks[index] = task;
        }
        showToast('success', 'Başarılı', 'Görev güncellendi');
    } else {
        AppState.tasks.push(task);
        const emp = AppState.employees.find(e => e.id === task.assigneeId);
        addActivity('task', `${task.title} görevi ${emp?.name || 'birine'} atandı`);
        showToast('success', 'Başarılı', 'Yeni görev oluşturuldu');
    }

    saveData();
    renderTasks();
    updateDashboard();
    closeModal('taskModal');
}

function deleteTask(id) {
    if (!confirm('Bu görevi silmek istediğinize emin misiniz?')) return;

    AppState.tasks = AppState.tasks.filter(t => t.id !== id);
    saveData();
    renderTasks();
    updateDashboard();
    showToast('success', 'Başarılı', 'Görev silindi');
}

function switchTaskView(view) {
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });

    document.getElementById('kanbanBoard').classList.toggle('hidden', view !== 'kanban');
    document.getElementById('tasksListView').classList.toggle('hidden', view !== 'list');
}

// ====================================
// Reports
// ====================================
function renderReportCharts() {
    renderEmployeeLeaveChart();
    renderDepartmentTaskChart();
    renderMonthlySummary();
    renderCompletionRate();
}

function renderEmployeeLeaveChart() {
    const ctx = document.getElementById('employeeLeaveChart')?.getContext('2d');
    if (!ctx) return;

    if (window.employeeLeaveChartInstance) window.employeeLeaveChartInstance.destroy();

    const top5 = AppState.employees.slice(0, 5);

    window.employeeLeaveChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: top5.map(e => e.name),
            datasets: [{
                label: 'Kullanılan İzin',
                data: top5.map(e => e.usedLeave),
                backgroundColor: '#6366f1'
            }, {
                label: 'Kalan İzin',
                data: top5.map(e => e.leaveBalance - e.usedLeave),
                backgroundColor: '#10b981'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: { stacked: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#a0a0b0' } },
                y: { stacked: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#a0a0b0' } }
            },
            plugins: { legend: { labels: { color: '#a0a0b0' } } }
        }
    });
}

function renderDepartmentTaskChart() {
    const ctx = document.getElementById('departmentTaskChart')?.getContext('2d');
    if (!ctx) return;

    if (window.departmentTaskChartInstance) window.departmentTaskChartInstance.destroy();

    const depts = {};
    AppState.tasks.forEach(t => {
        const emp = AppState.employees.find(e => e.id === t.assigneeId);
        if (emp) {
            depts[emp.department] = (depts[emp.department] || 0) + 1;
        }
    });

    window.departmentTaskChartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(depts),
            datasets: [{
                data: Object.values(depts),
                backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'right', labels: { color: '#a0a0b0' } } }
        }
    });
}

function renderMonthlySummary() {
    const container = document.getElementById('monthlyLeaveSummary');
    if (!container) return;

    const approved = AppState.leaves.filter(l => l.status === 'approved').length;
    const pending = AppState.leaves.filter(l => l.status === 'pending').length;
    const rejected = AppState.leaves.filter(l => l.status === 'rejected').length;

    container.innerHTML = `
        <div class="summary-stat-row"><span>Onaylanan</span><span class="text-success">${approved}</span></div>
        <div class="summary-stat-row"><span>Bekleyen</span><span class="text-warning">${pending}</span></div>
        <div class="summary-stat-row"><span>Reddedilen</span><span class="text-danger">${rejected}</span></div>
        <div class="summary-stat-row"><span>Toplam</span><span>${AppState.leaves.length}</span></div>
    `;
}

function renderCompletionRate() {
    const total = AppState.tasks.length;
    const completed = AppState.tasks.filter(t => t.status === 'completed').length;
    const rate = total ? Math.round((completed / total) * 100) : 0;

    const circle = document.querySelector('.rate-circle');
    const value = document.querySelector('.rate-value');

    if (circle) circle.style.background = `conic-gradient(#10b981 ${rate}%, rgba(255,255,255,0.1) ${rate}%)`;
    if (value) value.textContent = `${rate}%`;
}

function exportReport() {
    let csv = 'Çalışan,Departman,Kullanılan İzin,Kalan İzin,Atanan Görev\n';

    AppState.employees.forEach(emp => {
        const taskCount = AppState.tasks.filter(t => t.assigneeId === emp.id).length;
        csv += `${emp.name},${emp.department},${emp.usedLeave},${emp.leaveBalance - emp.usedLeave},${taskCount}\n`;
    });

    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `rapor_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();

    showToast('success', 'Başarılı', 'Rapor indirildi');
}

// ====================================
// Notifications
// ====================================
function toggleNotificationPanel() {
    document.getElementById('notificationPanel')?.classList.toggle('active');
    renderNotifications();
}

function renderNotifications() {
    const container = document.getElementById('notificationList');
    if (!container) return;

    if (AppState.notifications.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-bell-slash"></i><h4>Bildirim yok</h4></div>';
        return;
    }

    container.innerHTML = AppState.notifications.map(n => `
        <div class="notification-item ${n.read ? '' : 'unread'}" onclick="markNotificationRead(${n.id})">
            <div class="notification-icon ${n.type}">
                <i class="fas fa-${n.type === 'leave' ? 'calendar-alt' : n.type === 'task' ? 'tasks' : 'check'}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${n.title}</div>
                <div class="notification-text">${n.text}</div>
                <div class="notification-time">${formatTimeAgo(n.time)}</div>
            </div>
        </div>
    `).join('');
}

function addNotification(type, title, text) {
    AppState.notifications.unshift({
        id: Date.now(),
        type,
        title,
        text,
        time: new Date().toISOString(),
        read: false
    });

    AppState.notifications = AppState.notifications.slice(0, 20);
    saveData();
    updateDashboard();
}

function markNotificationRead(id) {
    const n = AppState.notifications.find(n => n.id === id);
    if (n) n.read = true;
    saveData();
    updateDashboard();
    renderNotifications();
}

function clearNotifications() {
    AppState.notifications = [];
    saveData();
    updateDashboard();
    renderNotifications();
    showToast('info', 'Bilgi', 'Tüm bildirimler temizlendi');
}

// ====================================
// Activities
// ====================================
function addActivity(type, text) {
    AppState.activities.unshift({ id: Date.now(), type, text, time: new Date().toISOString() });
    AppState.activities = AppState.activities.slice(0, 50);
    saveData();
}

// ====================================
// Modals
// ====================================
function openModal(modalId) {
    document.getElementById(modalId)?.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal?.classList.remove('active');
    modal?.querySelector('form')?.reset();
}

// ====================================
// Toast Notifications
// ====================================
function showToast(type, title, text) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const icons = { success: 'check', error: 'times', warning: 'exclamation', info: 'info' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon"><i class="fas fa-${icons[type]}"></i></div>
        <div class="toast-message"><div class="toast-title">${title}</div><div class="toast-text">${text}</div></div>
        <button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }, 4000);
}

// ====================================
// Helper Functions
// ====================================
function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatTimeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Az önce';
    if (mins < 60) return `${mins} dk önce`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} saat önce`;
    const days = Math.floor(hours / 24);
    return `${days} gün önce`;
}

function calculateDays(start, end) {
    const diff = new Date(end) - new Date(start);
    return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
}

function getStatusBadge(status) {
    const labels = { pending: 'Beklemede', approved: 'Onaylandı', rejected: 'Reddedildi', 'in-progress': 'Devam Ediyor', completed: 'Tamamlandı' };
    return `<span class="status-badge ${status}">${labels[status] || status}</span>`;
}

function getPriorityBadge(priority) {
    const labels = { low: 'Düşük', medium: 'Orta', high: 'Yüksek', urgent: 'Acil' };
    return `<span class="priority-badge ${priority}">${labels[priority] || priority}</span>`;
}

function getLeaveTypeBadge(type) {
    const icons = { annual: 'umbrella-beach', sick: 'heart-pulse', excuse: 'hand', marriage: 'heart', maternity: 'baby', bereavement: 'dove' };
    const labels = { annual: 'Yıllık', sick: 'Hastalık', excuse: 'Mazeret', marriage: 'Evlilik', maternity: 'Doğum', bereavement: 'Vefat' };
    return `<span class="leave-type-badge ${type}"><i class="fas fa-${icons[type] || 'calendar'}"></i> ${labels[type] || type}</span>`;
}

// ====================================
// Render All
// ====================================
function renderAll() {
    renderEmployees();
    renderLeaves();
    renderTasks();
    setTimeout(renderDashboardCharts, 100);
}
