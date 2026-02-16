/**
 * Admin Panel Page
 */
document.addEventListener('DOMContentLoaded', () => {
  const user = Auth.getCurrentUser();
  if (!user) { window.location.href = '/auth.html'; return; }
  if (user.role !== 'admin') { window.location.href = '/dashboard.html'; return; }

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    Auth.logout();
    window.location.href = '/';
  });

  // Stats
  const stats = [
    { label: 'Учеников', value: '256', change: '+12%', positive: true, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
    { label: 'Курсов', value: '18', change: '+3', positive: true, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>' },
    { label: 'Уроков сегодня', value: '34', change: '-2', positive: false, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>' },
    { label: 'Доход', value: '\u20BD847K', change: '+18%', positive: true, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>' },
  ];

  const statsGrid = document.getElementById('adminStatsGrid');
  statsGrid.innerHTML = stats.map(s => `
    <div class="card-glass" style="padding:1rem;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
        <div style="width:2.25rem;height:2.25rem;border-radius:0.5rem;background:hsl(var(--primary)/0.1);display:flex;align-items:center;justify-content:center;color:hsl(var(--primary));">${s.icon}</div>
        <div style="display:flex;align-items:center;gap:0.25rem;font-size:0.75rem;font-weight:500;color:${s.positive ? '#22c55e' : '#ef4444'};">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${s.positive ? '<line x1="7" x2="17" y1="17" y2="7"/><polyline points="7 7 17 7 17 17"/>' : '<line x1="7" x2="17" y1="7" y2="17"/><polyline points="17 7 17 17 7 17"/>'}
          </svg>
          ${s.change}
        </div>
      </div>
      <p class="font-display" style="font-size:1.5rem;color:hsl(var(--foreground));">${s.value}</p>
      <p style="font-size:0.75rem;color:hsl(var(--muted-foreground));">${s.label}</p>
    </div>
  `).join('');

  // Responsive
  function updateGrids() {
    statsGrid.style.gridTemplateColumns = window.innerWidth >= 1024 ? 'repeat(4,1fr)' : 'repeat(2,1fr)';
    document.getElementById('adminMainGrid').style.gridTemplateColumns = window.innerWidth >= 1024 ? '2fr 1fr' : '1fr';
  }
  updateGrids();
  window.addEventListener('resize', updateGrids);

  // Recent users
  const recentUsers = [
    { name: 'Анна Козлова', email: 'anna@mail.ru', role: 'Ученик', joined: '2 дня назад' },
    { name: 'Дмитрий Сидоров', email: 'dmitry@gmail.com', role: 'Ученик', joined: '3 дня назад' },
    { name: 'Елена Попова', email: 'elena@yandex.ru', role: 'Преподаватель', joined: '5 дней назад' },
  ];

  document.getElementById('usersContainer').innerHTML = recentUsers.map(u => {
    const initials = u.name.split(' ').map(n => n[0]).join('');
    return `
      <div style="display:flex;align-items:center;gap:1rem;padding:1rem;border-radius:0.75rem;background:hsl(var(--background)/0.5);border:1px solid hsl(var(--border)/0.5);">
        <div class="avatar">${initials}</div>
        <div style="flex:1;min-width:0;">
          <h4 style="font-weight:500;color:hsl(var(--foreground));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u.name}</h4>
          <p style="font-size:0.875rem;color:hsl(var(--muted-foreground));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u.email}</p>
        </div>
        <span class="badge badge-secondary">${u.role}</span>
        <span style="font-size:0.75rem;color:hsl(var(--muted-foreground));white-space:nowrap;display:none;" class="joined-text">${u.joined}</span>
        <button class="btn btn-ghost btn-icon" style="width:2rem;height:2rem;" aria-label="Действия">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
        </button>
      </div>
    `;
  }).join('');

  // Show joined text on sm+
  function updateJoined() {
    document.querySelectorAll('.joined-text').forEach(el => {
      el.style.display = window.innerWidth >= 640 ? 'block' : 'none';
    });
  }
  updateJoined();
  window.addEventListener('resize', updateJoined);

  // Activity
  const activity = [
    { action: 'Новая регистрация', user: 'Анна Козлова', time: '5 мин назад', type: 'user' },
    { action: 'Оплата курса', user: 'Михаил Иванов', time: '15 мин назад', type: 'payment' },
    { action: 'Урок завершён', user: 'Мария Соколова', time: '1 час назад', type: 'lesson' },
  ];

  const typeStyles = {
    user: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
    payment: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>' },
    lesson: { bg: 'rgba(168,85,247,0.1)', color: '#a855f7', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>' },
  };

  document.getElementById('activityContainer').innerHTML = activity.map(a => {
    const style = typeStyles[a.type];
    return `
      <div style="display:flex;align-items:flex-start;gap:0.75rem;">
        <div style="width:2rem;height:2rem;border-radius:0.5rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${style.bg};color:${style.color};">${style.icon}</div>
        <div style="flex:1;min-width:0;">
          <p style="font-size:0.875rem;font-weight:500;color:hsl(var(--foreground));">${a.action}</p>
          <p style="font-size:0.75rem;color:hsl(var(--muted-foreground));">${a.user}</p>
        </div>
        <span style="font-size:0.75rem;color:hsl(var(--muted-foreground));white-space:nowrap;">${a.time}</span>
      </div>
    `;
  }).join('');
});
