class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
  }

  addRoute(path, component) {
    this.routes[path] = component;
  }

  async navigate(fullPath) {
    const basePath = fullPath.split('?')[0];

    if (this.routes[basePath]) {
      await this.render(basePath);
    } else {
      this.renderNotFound();
    }
  }

  async render(path) {
    const app = document.getElementById('app');
    const component = this.routes[path];

    if (!component) {
      this.renderNotFound();
      return;
    }

    if (typeof component === 'function') {
      try {
        app.innerHTML = await component();
      } catch (error) {
        app.innerHTML = '<p>Erro ao carregar página</p>';
      }
    } else {
      app.innerHTML = component;
    }

    this.currentRoute = path;
  }

  renderNotFound() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div style="text-align: center; padding: 50px;">
          <h2>404 - Página não encontrada</h2>
          <p>Rotas disponíveis:</p>
          <ul>
              <li><a href="#/login">Login</a></li>
              <li><a href="#/register">Registro</a></li>
              <li><a href="#/profile">Perfil</a></li>
          </ul>
      </div>
    `;
  }

  init() {
    window.addEventListener('hashchange', () => {
      const path = window.location.hash.slice(1) || '/';
      this.navigate(path);
    });

    const initialPath = window.location.hash.slice(1) || '/';
    this.navigate(initialPath);
  }
}

export const router = new Router();
