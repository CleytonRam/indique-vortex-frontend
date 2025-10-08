import { Header } from '../components/header.js';
import { AuthBranding } from '../components/auth-branding.js';

export default function Login(props = { path: '/login' }) {
  const title = props.path === '/register' ? 'Registrar' : 'Entrar';
  const finalText = props.path === '/register' ? 'Voltar para login' : 'Registre-se aqui';
  return `
        <div class="auth-page"> 
            ${Header()}

            <div class="auth-container">
                <div class="auth-wrapper">
                    <div class="auth-title">
                        <h1 class="fw-medium text-3xl">${title}</h1>

                        <span class="auth-link">Caso ${props.path === '/register' ? 'já' : 'não'} tenha uma conta, </span>
                        <a href="#${props.path === '/register' ? '/login' : '/register'}" class="auth-link-primary">${finalText}</a>
                    </div>

                    <form id="auth-form" class="auth-form" ${props.path === '/register' ? 'registerForm' : 'loginForm'}>
                        ${
                          props.path === '/register'
                            ? `
                            <div class="form-group">
                                <label for="name" class="form-font">Nome</label>
                                <input type="text" id="name" name="name" placeholder="Coloque seu nome" class="input" required>
                            </div>
                        `
                            : ''
                        }

                        <div class="form-group">
                        <label for="email" class="form-font">Email</label>
                        <input type="email" id="email" name="email" placeholder="Coloque seu email" class="input" required>
                        </div>
                    
                        <div class="form-group">
                            <label for="password" class="form-font">Senha</label>
                            <input type="password" id="password" name="password" placeholder="Coloque sua senha" class="input" required minlength="8">
                        </div>
                    
                        <div class="form-options">
                            <label class="checkbox-label">
                                <input type="checkbox" name="remember">
                                <span>Mantenha-me conectado</span>
                            </label>
                        </div>
                    
                        <button type="submit" class="btn-primary mt-5">Entrar</button>
                    </form>
                </div>
            </div>
            ${AuthBranding()}
        </div>
    `;
}
