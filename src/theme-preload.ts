// Apply the saved theme before the app renders. Default to dark.
try {
  const savedTheme = window.localStorage.getItem('theme');
  document.documentElement.setAttribute('data-theme', savedTheme === 'light' ? 'light' : 'dark');
} catch {
  document.documentElement.setAttribute('data-theme', 'dark');
}
