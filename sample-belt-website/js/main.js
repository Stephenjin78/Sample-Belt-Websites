// This file contains the JavaScript functionality to handle the navigation bar clicks and display the corresponding name content dynamically.

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');

    // remove the display block if it exists in the HTML so it won't be visible
    const displayEl = document.getElementById('display');
    if (displayEl) displayEl.remove();

    // map each nav name to a body class that applies the correct PNG
    const bgMap = {
      "Jintoura": "bg-jintoura",
      "Loupe": "bg-loupe",
      "Daily Rehearsal": "bg-dailyrehearsal",
      "Hide on Hide": "bg-hideonhide"
    };

    // preload images (placed next to index.html)
    Object.keys(bgMap).forEach(name => {
      const file = {
        "Jintoura": "jintoura.png",
        "Loupe": "loupe.png",
        "Daily Rehearsal": "daily_rehearsal.png",
        "Hide on Hide": "hide_on_hide.png"
      }[name];
      if (!file) return;
      const img = new Image();
      img.onload = () => console.log(`${file} loaded`);
      img.onerror = () => console.warn(`Could not load ${file} — check filename/path`);
      img.src = `../${file}`; // js/ -> go up one level to index.html location
    });

    function setActive(link) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }

    function setBackgroundFor(name) {
      const classes = Object.values(bgMap);
      document.body.classList.remove(...classes);
      const cls = bgMap[name];
      if (cls) document.body.classList.add(cls);
      else document.body.classList.add('bg-clear');
    }

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const name = link.dataset.name;
        setActive(link);
        // PNG background will represent the name — no text block
        setBackgroundFor(name);
      });
    });

    // ensure default shows Jintoura (first nav item should be Jintoura in your HTML)
    if (navLinks.length) {
      navLinks[0].click();
    }
});