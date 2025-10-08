export function redirect(path) {
  return function () {
    window.location.hash = path;
    return `
      <div style="text-align: center; padding: 50px;">
        <p>Redirecionando para login...</p>
      </div>
    `;
  };
}

export function shouldRedirectToLogin(path) {
  return path === '/' || path === '';
}
