/**
 * Courses Catalog Page
 */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  const iconOpen = document.getElementById('menuIconOpen');
  const iconClose = document.getElementById('menuIconClose');
  if (toggle && menu) {
    let isOpen = false;
    toggle.addEventListener('click', () => {
      isOpen = !isOpen;
      menu.classList.toggle('open', isOpen);
      if (iconOpen) iconOpen.style.display = isOpen ? 'none' : 'block';
      if (iconClose) iconClose.style.display = isOpen ? 'block' : 'none';
    });
  }

  // Filters state
  let selectedInstrument = null;
  let selectedAge = null;
  let selectedLevel = null;
  let searchQuery = '';

  const instruments = ['Все', 'Фортепиано', 'Гитара', 'Вокал', 'Скрипка', 'Барабаны', 'Саксофон'];
  const ages = ['Все возрасты', 'Дети 5-7 лет', 'Дети 8-12 лет', 'Подростки 13-17', 'Взрослые 18+'];
  const levels = ['Все уровни', 'Начинающий', 'Средний', 'Продвинутый', 'Профессионал'];

  const courses = [
    { id:1, title:'Фортепиано для начинающих', instrument:'Фортепиано', teacher:'Мария Соколова', rating:4.9, students:156, duration:'3 месяца', lessons:24, price:12000, level:'Начинающий', age:'Все возрасты', image:'/assets/course-piano.jpg', popular:true },
    { id:2, title:'Акустическая гитара: от нуля до первой песни', instrument:'Гитара', teacher:'Алексей Волков', rating:4.8, students:203, duration:'2 месяца', lessons:16, price:9500, level:'Начинающий', age:'Подростки 13-17', image:'/assets/course-guitar.jpg', popular:true },
    { id:3, title:'Постановка голоса и вокальная техника', instrument:'Вокал', teacher:'Елена Романова', rating:4.9, students:89, duration:'4 месяца', lessons:32, price:15000, level:'Средний', age:'Взрослые 18+', image:'/assets/course-vocal.jpg', isNew:true },
    { id:4, title:'Классическая скрипка для детей', instrument:'Скрипка', teacher:'Анна Петрова', rating:5.0, students:45, duration:'6 месяцев', lessons:48, price:18000, level:'Начинающий', age:'Дети 8-12 лет', image:'/assets/course-violin.jpg' },
    { id:5, title:'Продвинутый курс фортепиано: классика', instrument:'Фортепиано', teacher:'Мария Соколова', rating:4.7, students:67, duration:'4 месяца', lessons:32, price:16000, level:'Продвинутый', age:'Взрослые 18+', image:'/assets/course-piano.jpg' },
    { id:6, title:'Электрогитара: рок и блюз', instrument:'Гитара', teacher:'Алексей Волков', rating:4.8, students:124, duration:'3 месяца', lessons:24, price:11000, level:'Средний', age:'Подростки 13-17', image:'/assets/course-guitar.jpg' },
    { id:7, title:'Детский вокал: развитие голоса', instrument:'Вокал', teacher:'Елена Романова', rating:4.9, students:78, duration:'3 месяца', lessons:24, price:10000, level:'Начинающий', age:'Дети 5-7 лет', image:'/assets/course-vocal.jpg', isNew:true },
    { id:8, title:'Скрипка: подготовка к конкурсам', instrument:'Скрипка', teacher:'Анна Петрова', rating:5.0, students:23, duration:'6 месяцев', lessons:48, price:25000, level:'Профессионал', age:'Подростки 13-17', image:'/assets/course-violin.jpg' },
  ];

  const searchInput = document.getElementById('searchInput');
  const instrumentsEl = document.getElementById('instrumentFilters');
  const ageMenu = document.getElementById('ageMenu');
  const levelMenu = document.getElementById('levelMenu');
  const ageLabel = document.getElementById('ageLabel');
  const levelLabel = document.getElementById('levelLabel');
  const clearBtn = document.getElementById('clearFilters');
  const resetAllBtn = document.getElementById('resetAllFilters');
  const grid = document.getElementById('coursesGrid');
  const countEl = document.getElementById('coursesCount');
  const emptyEl = document.getElementById('emptyState');

  // Render instrument buttons
  function renderInstruments() {
    instrumentsEl.innerHTML = instruments.map(i => {
      const isActive = (i === 'Все' && !selectedInstrument) || selectedInstrument === i;
      return `<button class="btn btn-sm ${isActive ? 'btn-default' : 'btn-outline'}" style="border-radius:9999px;" data-instrument="${i}">${i}</button>`;
    }).join('');

    instrumentsEl.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.instrument;
        selectedInstrument = val === 'Все' ? null : val;
        renderAll();
      });
    });
  }

  // Render dropdown menus
  function renderDropdowns() {
    ageMenu.innerHTML = ages.map(a => `<button class="dropdown-item" data-age="${a}">${a}</button>`).join('');
    levelMenu.innerHTML = levels.map(l => `<button class="dropdown-item" data-level="${l}">${l}</button>`).join('');

    ageMenu.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.age;
        selectedAge = val === 'Все возрасты' ? null : val;
        renderAll();
      });
    });

    levelMenu.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.level;
        selectedLevel = val === 'Все уровни' ? null : val;
        renderAll();
      });
    });
  }

  // Filter courses
  function getFiltered() {
    return courses.filter(c => {
      const matchI = !selectedInstrument || c.instrument === selectedInstrument;
      const matchA = !selectedAge || c.age === selectedAge;
      const matchL = !selectedLevel || c.level === selectedLevel;
      const matchS = !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.teacher.toLowerCase().includes(searchQuery.toLowerCase());
      return matchI && matchA && matchL && matchS;
    });
  }

  // Render course cards
  function renderCourses() {
    const filtered = getFiltered();
    countEl.textContent = filtered.length;

    if (filtered.length === 0) {
      grid.style.display = 'none';
      emptyEl.style.display = 'block';
      return;
    }

    grid.style.display = '';
    emptyEl.style.display = 'none';

    grid.innerHTML = filtered.map(c => `
      <div class="card-interactive" style="overflow:hidden;border-radius:var(--radius);">
        <div style="position:relative;aspect-ratio:4/3;overflow:hidden;">
          <img src="${c.image}" alt="${c.title}" style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'" />
          <div style="position:absolute;inset:0;background:linear-gradient(to top,hsl(var(--background)/0.9) 0%,hsl(var(--background)/0.2) 40%,transparent 100%);"></div>
          <div style="position:absolute;top:0.75rem;left:0.75rem;display:flex;gap:0.5rem;">
            ${c.popular ? '<span class="badge badge-default">Популярный</span>' : ''}
            ${c.isNew ? '<span class="badge badge-accent">Новый</span>' : ''}
          </div>
          <div style="position:absolute;bottom:0.75rem;right:0.75rem;">
            <span class="font-display" style="font-size:1.5rem;color:hsl(var(--foreground));">${c.price.toLocaleString('ru-RU')} &#8381;</span>
          </div>
        </div>
        <div style="padding:1.25rem;">
          <span class="badge badge-outline" style="margin-bottom:0.75rem;">${c.instrument}</span>
          <h3 class="font-display line-clamp-2" style="font-size:1.125rem;font-weight:600;color:hsl(var(--foreground));margin-bottom:0.5rem;">${c.title}</h3>
          <p style="font-size:0.875rem;color:hsl(var(--muted-foreground));margin-bottom:1rem;">${c.teacher}</p>
          <div style="display:flex;align-items:center;gap:1rem;font-size:0.875rem;color:hsl(var(--muted-foreground));margin-bottom:1rem;">
            <span style="display:flex;align-items:center;gap:0.25rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="hsl(43 96% 56%)" stroke="hsl(43 96% 56%)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              ${c.rating}
            </span>
            <span style="display:flex;align-items:center;gap:0.25rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              ${c.students}
            </span>
            <span style="display:flex;align-items:center;gap:0.25rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${c.lessons} уроков
            </span>
          </div>
          <div style="display:flex;gap:0.5rem;margin-bottom:1rem;">
            <span class="badge badge-secondary" style="font-size:0.75rem;">${c.level}</span>
            <span class="badge badge-secondary" style="font-size:0.75rem;">${c.age}</span>
          </div>
          <a href="/auth.html" class="btn btn-hero btn-md" style="width:100%;">Записаться</a>
        </div>
      </div>
    `).join('');
  }

  function renderAll() {
    renderInstruments();
    ageLabel.textContent = selectedAge || 'Возраст';
    levelLabel.textContent = selectedLevel || 'Уровень';
    clearBtn.style.display = (selectedInstrument || selectedAge || selectedLevel) ? 'inline-flex' : 'none';
    renderCourses();
  }

  // Search input
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCourses();
    countEl.textContent = getFiltered().length;
  });

  // Clear filters
  clearBtn.addEventListener('click', () => {
    selectedInstrument = null;
    selectedAge = null;
    selectedLevel = null;
    renderAll();
  });

  if (resetAllBtn) {
    resetAllBtn.addEventListener('click', () => {
      selectedInstrument = null;
      selectedAge = null;
      selectedLevel = null;
      searchQuery = '';
      searchInput.value = '';
      renderAll();
    });
  }

  // Responsive filter divider
  const divider = document.querySelector('.filter-divider');
  if (divider) {
    function updateDivider() { divider.style.display = window.innerWidth >= 768 ? 'block' : 'none'; }
    updateDivider();
    window.addEventListener('resize', updateDivider);
  }

  renderDropdowns();
  renderAll();
});
