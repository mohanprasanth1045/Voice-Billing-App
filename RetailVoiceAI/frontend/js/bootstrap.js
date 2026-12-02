// Load server-side saved data first, then start the original frontend application.
(async function(){
  try {
    const response = await fetch('/api/data');
    if (response.ok) {
      const data = await response.json();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) localStorage.setItem(key, JSON.stringify(value));
      });
    }
  } catch (error) {
    console.info('Backend not available; using this browser local storage.');
  }
  const script = document.createElement('script');
  script.src = 'js/app.js';
  document.body.appendChild(script);
})();
