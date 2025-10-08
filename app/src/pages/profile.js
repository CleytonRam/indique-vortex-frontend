import { Header } from '../components/header.js';
import { authUtils } from '../utils/auth.js';

export default function Profile() {
  const user = authUtils.getCurrentUser();
  const referralLink = `${window.location.origin}${window.location.pathname}#/register?ref=${user ? user.refCode : ''}`;

  return `

    ${Header()}

    <main class="profile-page" role="main">
      <section class="profile-content container" data-layout="two-columns">
        
        <div class="col-left">
          <div class="welcome">
            <img src="/icon.png"  class="avatar" />
            <span><span class="welcome-highlight">Bem-vindo,</span> <strong>${user ? user.name : 'Usuário'}</strong>!</span>
          </div>

          <article class="tier-card points-only" aria-label="Pontos do usuário">
            <div class="points-block">
              <span class="points-label">Pontos</span>
              <span class="points-value">${user ? user.points || 0 : 0}</span>
            </div>
          </article>

          <div class="profile-side-content">
            <span class="profile-title">Indique seus amigos </span><span class="text-highlight">e ganhe pontos</span>
            <span class="profile-subtitle">Copie o link de indicação, envie para seus amigos e acumule pontos de indicação.</span>
            <button id="logout-btn" class="btn-logout" type="button">Sair</button>
          </div>
        </div>

        <div class="col-right">
          <img src="/profileImage.png" alt="Ilustração" class="ill" />

          <div class="copy-box">
            <input
              id="referral-link"
              type="text"
              readonly
              value="${referralLink}"
              aria-label="Link de indicação"
            />
            <button id="copy-btn" type="button">Copiar</button>
          </div>

          <div id="copy-feedback" class="copy-feedback" role="status" aria-live="polite" hidden>
            ✅ Link copiado!
          </div>
        </div>

      </section>
    </main>
  `;
}
