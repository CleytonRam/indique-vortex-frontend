import Login from './pages/login.js';
import Register from './pages/register.js';
import Profile from './pages/profile.js';
import './styles/main.scss';
import { router } from './utils/router.js';
import { redirect } from './utils/redirect.js';
import { apiService } from './services/api.js';
import { authUtils } from './utils/auth.js';

const API_BASE_URL = 'https://localhost:7203/api';

async function loadProfileWithUpdatedData() {
  try {
    console.log('Tentando buscar dados atualizados do backend...');
    const userData = await apiService.getProfile();

    if (localStorage.getItem('token')) {
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      sessionStorage.setItem('user', JSON.stringify(userData));
    }

    console.log('✅ Dados atualizados do backend:', userData);
    return Profile();
  } catch (error) {
    console.log('❌ Não foi possível buscar dados atualizados, usando cache:', error.message);
    return Profile();
  }
}

router.addRoute('/', redirect('/login'));
router.addRoute('/login', Login);
router.addRoute('/register', Register);
router.addRoute('/profile', loadProfileWithUpdatedData);

router.init();

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM carregado - App inicializando');

  setupGlobalEventListeners();

  const currentPath = window.location.hash.slice(1);
  const isAuthenticated = authUtils.isAuthenticated();

  if ((currentPath === '/' || currentPath === '') && !isAuthenticated) {
    window.location.hash = '/login';
  } else if (isAuthenticated && (currentPath === '/login' || currentPath === '/register')) {
    window.location.hash = '/profile';
  }

  const loading = document.querySelector('.loading');
  if (loading) {
    loading.style.display = 'none';
  }
});
function setupGlobalEventListeners() {
  document.addEventListener('submit', async event => {
    if (event.target.matches('[loginForm]')) {
      event.preventDefault();
      await handleLogin(event.target);
    }

    if (event.target.matches('[registerForm]')) {
      event.preventDefault();
      await handleRegister(event.target);
    }
  });

  document.addEventListener('click', event => {
    if (event.target.id === 'copy-btn') {
      authUtils.copyReferralLink();
    }

    if (event.target.id === 'logout-btn') {
      authUtils.logout();
    }
  });
}

async function handleLogin(form) {
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  try {
    button.disabled = true;
    button.textContent = 'Entrando...';

    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');

    const result = await apiService.login(email, password);

    if (remember) {
      localStorage.setItem('token', result.token);
      if (result.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
      }
    } else {
      sessionStorage.setItem('token', result.token);
      if (result.user) {
        sessionStorage.setItem('user', JSON.stringify(result.user));
      }
    }

    window.location.hash = '#/profile';
  } catch (error) {
    alert('Erro no login: ' + error.message);
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

async function handleRegister(form) {
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  try {
    button.disabled = true;
    button.textContent = 'Registrando...';

    const formData = new FormData(form);
    const userData = {
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password')
    };

    const currentHash = window.location.hash;
    let refCode = null;

    if (currentHash.includes('?')) {
      const queryString = currentHash.split('?')[1];
      const urlParams = new URLSearchParams(queryString);
      refCode = urlParams.get('ref');
    }

    console.log('RefCode capturado:', refCode);

    let url = `${API_BASE_URL}/auth/register`;
    if (refCode) {
      url += `?refCode=${refCode}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro no registro');
    }

    const result = await response.json();

    sessionStorage.setItem('token', result.token);
    if (result.user) {
      sessionStorage.setItem('user', JSON.stringify(result.user));
    }

    window.location.hash = '#/profile';
  } catch (error) {
    console.error('Erro no registro:', error);
    alert('Erro no registro: ' + error.message);
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}
