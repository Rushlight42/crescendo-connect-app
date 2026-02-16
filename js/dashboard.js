/**
 * Dashboard Page
 */
document.addEventListener('DOMContentLoaded', () => {
  // Auth guard
  const user = Auth.getCurrentUser();
  if (!user) {
    window.location.href = '/auth.html';
    return;
  }

  // Header
  document.getElementById('headerAvatar').textContent = Auth.getInitials(user.name);
  document.getElementById('welcomeTitle').textContent = 'Добро пожаловать, ' + user.name.split(' ')[0] + '!';

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    Auth.logout();
    window.location.href = '/';
  });

  // Stats
  const stats = [
    { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>', label: 'Часов практики', value: '24.5' },
    { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>', label: 'Пройдено уроков', value: '25' },
    { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>', label: 'Достижений', value: '3/12' },
    { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>', label: 'Средний балл', value: '4.8' },
  ];

  const statsGrid = document.getElementById('statsGrid');
  statsGrid.innerHTML = stats.map(s => `
    <div class="card-glass" style="padding:1rem;">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.5rem;">
        <div style="width:2.25rem;height:2.25rem;border-radius:0.5rem;background:hsl(var(--primary)/0.1);display:flex;align-items:center;justify-content:center;color:hsl(var(--primary));">${s.icon}</div>
      </div>
      <p class="font-display" style="font-size:1.5rem;color:hsl(var(--foreground));">${s.value}</p>
      <p style="font-size:0.75rem;color:hsl(var(--muted-foreground));">${s.label}</p>
    </div>
  `).join('');

  // Responsive stats grid
  function updateStatsGrid() {
    statsGrid.style.gridTemplateColumns = window.innerWidth >= 1024 ? 'repeat(4,1fr)' : 'repeat(2,1fr)';
  }
  updateStatsGrid();
  window.addEventListener('resize', updateStatsGrid);

  // Main grid responsive
  const mainGrid = document.getElementById('mainGrid');
  function updateMainGrid() {
    mainGrid.style.gridTemplateColumns = window.innerWidth >= 1024 ? '2fr 1fr' : '1fr';
  }
  updateMainGrid();
  window.addEventListener('resize', updateMainGrid);

  // Lessons
  const lessons = [
    { subject: 'Фортепиано', teacher: 'Мария Соколова', time: '15:00', date: 'Сегодня' },
    { subject: 'Теория музыки', teacher: 'Алексей Волков', time: '17:00', date: 'Завтра' },
    { subject: 'Фортепиано', teacher: 'Мария Соколова', time: '15:00', date: 'Пт, 20 дек' },
  ];

  document.getElementById('lessonsContainer').innerHTML = lessons.map(l => `
    <div style="display:flex;align-items:center;gap:1rem;padding:1rem;border-radius:0.75rem;background:hsl(var(--background)/0.5);border:1px solid hsl(var(--border)/0.5);">
      <div style="width:2.5rem;height:2.5rem;border-radius:0.5rem;background:hsl(var(--primary)/0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
      </div>
      <div style="flex:1;">
        <h4 style="font-weight:500;color:hsl(var(--foreground));">${l.subject}</h4>
        <p style="font-size:0.875rem;color:hsl(var(--muted-foreground));">${l.teacher}</p>
      </div>
      <div style="text-align:right;">
        <p style="font-weight:500;color:hsl(var(--foreground));">${l.time}</p>
        <p style="font-size:0.875rem;color:hsl(var(--muted-foreground));">${l.date}</p>
      </div>
    </div>
  `).join('');

  // Achievements
  const achievements = [
    { name: 'Первые шаги', icon: '\uD83C\uDFB5', unlocked: true },
    { name: 'Неделя практики', icon: '\uD83D\uDD25', unlocked: true },
    { name: 'Мастер гамм', icon: '\uD83C\uDFB9', unlocked: true },
    { name: 'Виртуоз', icon: '\u2B50', unlocked: false },
  ];

  document.getElementById('achievementsContainer').innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0.75rem;">
      ${achievements.map(a => `
        <div style="padding:1rem;border-radius:0.75rem;text-align:center;${a.unlocked ? 'background:hsl(var(--primary)/0.1);border:1px solid hsl(var(--primary)/0.3);' : 'background:hsl(var(--muted)/0.3);border:1px solid hsl(var(--border)/0.5);opacity:0.5;'}">
          <div style="font-size:1.5rem;margin-bottom:0.25rem;">${a.icon}</div>
          <p style="font-size:0.75rem;font-weight:500;color:hsl(var(--foreground));">${a.name}</p>
        </div>
      `).join('')}
    </div>
  `;

  // Courses progress
  const courses = [
    { name: 'Фортепиано для начинающих', progress: 65, lessons: 24, completed: 16 },
    { name: 'Теория музыки', progress: 40, lessons: 12, completed: 5 },
  ];

  const coursesContainer = document.getElementById('coursesContainer');
  coursesContainer.innerHTML = `
    <div class="grid gap-4" style="grid-template-columns:1fr;" id="coursesProgressGrid">
      ${courses.map(c => `
        <div style="padding:1.25rem;border-radius:0.75rem;background:hsl(var(--background)/0.5);border:1px solid hsl(var(--border)/0.5);">
          <h4 style="font-weight:500;color:hsl(var(--foreground));margin-bottom:0.75rem;">${c.name}</h4>
          <div style="display:flex;justify-content:space-between;font-size:0.875rem;margin-bottom:0.5rem;">
            <span style="color:hsl(var(--muted-foreground));">Прогресс</span>
            <span style="color:hsl(var(--primary));font-weight:500;">${c.progress}%</span>
          </div>
          <div class="progress-track" style="margin-bottom:0.5rem;">
            <div class="progress-bar" style="width:${c.progress}%;"></div>
          </div>
          <p style="font-size:0.75rem;color:hsl(var(--muted-foreground));">${c.completed} из ${c.lessons} уроков</p>
        </div>
      `).join('')}
    </div>
  `;

  // Responsive courses grid
  function updateCoursesGrid() {
    const g = document.getElementById('coursesProgressGrid');
    if (g) g.style.gridTemplateColumns = window.innerWidth >= 768 ? 'repeat(2,1fr)' : '1fr';
  }
  updateCoursesGrid();
  window.addEventListener('resize', updateCoursesGrid);
});
