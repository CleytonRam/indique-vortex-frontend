export const authUtils = {
  isAuthenticated() {
    return !!(localStorage.getItem('token') || sessionStorage.getItem('token'));
  },

  getCurrentUser() {
    const user = localStorage.getItem('user') || sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getToken() {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    window.location.hash = '/login';
  },

  async copyReferralLink() {
    const input = document.getElementById('referral-link');
    const feedback = document.getElementById('copy-feedback');

    if (!input) {
      console.error('Elemento referral-link não encontrado');
      return;
    }

    try {
      await navigator.clipboard.writeText(input.value);

      if (feedback) {
        feedback.style.display = 'block';
        setTimeout(() => {
          feedback.style.display = 'none';
        }, 3000);
      }

      console.log('Link copiado com sucesso');
    } catch (err) {
      console.error('Erro ao copiar link:', err);
      input.select();
      alert('Por favor, copie o link manualmente: ' + input.value);
    }
  }
};
