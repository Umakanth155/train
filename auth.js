// Simple front-end auth using localStorage
(function(){
  const PUBLIC_PAGES = ['login.html'];
  function isLoggedIn(){
    try { return !!JSON.parse(localStorage.getItem('authUser')); } catch(e){ return false; }
  }
  function login(username){
    localStorage.setItem('authUser', JSON.stringify({ username, ts: Date.now() }));
  }
  function logout(){
    localStorage.removeItem('authUser');
    // Redirect to login
    location.href = 'login.html';
  }
  function requireAuth(){
    if (!isLoggedIn()) {
      const here = (location.pathname.split('/').pop() || '').toLowerCase();
      if (!PUBLIC_PAGES.includes(here)) {
        const ret = encodeURIComponent(location.href);
        location.replace(`login.html?return=${ret}`);
      }
    }
  }
  // Expose globals
  window.SimpleAuth = { isLoggedIn, login, logout, requireAuth };
})();
