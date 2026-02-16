/**
 * Toast Notification System
 */

(function () {
  // Create container on load
  let container = null;

  function ensureContainer() {
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast({ title, description, variant }) {
    const c = ensureContainer();

    const toast = document.createElement('div');
    toast.className = 'toast' + (variant === 'destructive' ? ' toast-destructive' : '');
    toast.setAttribute('role', 'alert');

    let html = '';
    if (title) html += `<div class="toast-title">${title}</div>`;
    if (description) html += `<div class="toast-description">${description}</div>`;
    toast.innerHTML = html;

    c.appendChild(toast);

    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      toast.classList.add('toast-exit');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 4000);
  }

  window.Toast = { show: showToast };
})();
