/**
 * Auth Page Logic
 */
document.addEventListener('DOMContentLoaded', () => {
  let isLogin = true;
  let isLoading = false;

  const form = document.getElementById('authForm');
  const nameField = document.getElementById('nameField');
  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const submitBtn = document.getElementById('submitBtn');
  const submitText = document.getElementById('submitText');
  const toggleBtn = document.getElementById('toggleMode');
  const titleEl = document.getElementById('authTitle');
  const subtitleEl = document.getElementById('authSubtitle');

  // Generate floating notes
  const notesContainer = document.getElementById('floatingNotes');
  if (notesContainer) {
    for (let i = 0; i < 6; i++) {
      const note = document.createElement('div');
      note.className = 'floating-note';
      note.textContent = '\u266A';
      note.style.left = (15 + i * 15) + '%';
      note.style.top = (20 + (i % 3) * 25) + '%';
      note.style.animationDelay = (i * 0.5) + 's';
      note.style.fontSize = (24 + i * 8) + 'px';
      note.style.color = 'hsl(var(--primary) / 0.2)';
      notesContainer.appendChild(note);
    }
  }

  function updateUI() {
    if (isLogin) {
      nameField.style.display = 'none';
      titleEl.textContent = 'Вход в Мелодию';
      subtitleEl.textContent = 'Войдите, чтобы продолжить обучение';
      submitText.textContent = 'Войти';
      toggleBtn.textContent = 'Нет аккаунта? Зарегистрируйтесь';
    } else {
      nameField.style.display = 'block';
      titleEl.textContent = 'Регистрация';
      subtitleEl.textContent = 'Создайте аккаунт и начните путь в мир музыки';
      submitText.textContent = 'Создать аккаунт';
      toggleBtn.textContent = 'Уже есть аккаунт? Войдите';
    }
  }

  toggleBtn.addEventListener('click', () => {
    isLogin = !isLogin;
    updateUI();
  });

  // Hover color for toggle
  toggleBtn.addEventListener('mouseover', () => { toggleBtn.style.color = 'hsl(var(--primary))'; });
  toggleBtn.addEventListener('mouseout', () => { toggleBtn.style.color = 'hsl(var(--muted-foreground))'; });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isLoading) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const name = nameInput.value.trim();

    if (!email || !password) {
      Toast.show({ title: 'Ошибка', description: 'Заполните все поля', variant: 'destructive' });
      return;
    }

    if (!isLogin && !name) {
      Toast.show({ title: 'Ошибка', description: 'Введите ваше имя', variant: 'destructive' });
      return;
    }

    isLoading = true;
    submitBtn.disabled = true;
    submitText.innerHTML = '<div class="spinner"></div>';

    try {
      if (isLogin) {
        const result = await Auth.login(email, password);
        if (result.success) {
          Toast.show({ title: 'Добро пожаловать!', description: 'Вы успешно вошли в систему' });
          if (email === 'admin' && password === 'admin') {
            window.location.href = '/admin.html';
          } else {
            window.location.href = '/dashboard.html';
          }
        } else {
          Toast.show({ title: 'Ошибка', description: result.error, variant: 'destructive' });
        }
      } else {
        const result = await Auth.register(email, password, name);
        if (result.success) {
          Toast.show({ title: 'Регистрация успешна!', description: 'Добро пожаловать в Мелодию' });
          window.location.href = '/dashboard.html';
        } else {
          Toast.show({ title: 'Ошибка', description: result.error, variant: 'destructive' });
        }
      }
    } finally {
      isLoading = false;
      submitBtn.disabled = false;
      submitText.textContent = isLogin ? 'Войти' : 'Создать аккаунт';
    }
  });
});
