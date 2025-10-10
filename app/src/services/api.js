const API_BASE_URL = 'https://localhost:7203/api';

export const apiService = {
  async login(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro no login');
    }

    return await response.json();
  },

  async getProfile() {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    console.log('Token usado no getProfile:', token);

    const response = await fetch(`${API_BASE_URL}/users/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('Status da resposta do perfil:', response.status);

    if (!response.ok) {
      let errorMessage = 'Erro ao carregar perfil';
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (e) {
        errorMessage = `${response.status} - ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const userData = await response.json();
    return userData;
  },

  async register(userData, refCode) {
    const url = `${API_BASE_URL}/auth/register${refCode ? `?ref=${encodeURIComponent(refCode)}` : ''}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'Erro no registro');
    }
    return response.json();
  }
};
