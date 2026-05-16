/**
 * Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navbar Toggle
  const toggleBtn = document.getElementById('navbar-toggle');
  const menu = document.getElementById('navbar-menu');

  if (toggleBtn && menu) {
    toggleBtn.addEventListener('click', () => {
      menu.classList.toggle('is-open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !toggleBtn.contains(e.target) && menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
      }
    });

    // Close menu when a link or the Hire Me button is clicked
    const links = menu.querySelectorAll('.navbar__link, .navbar__btn');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        menu.classList.remove('is-open');

        // Specific for Home link
        if (link.getAttribute('href') === '#home') {
          e.preventDefault();
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          // Update URL hash without jumping
          history.pushState(null, null, '#home');
        }
      });
    });
  }

  // Handle Home clicks outside the mobile menu (e.g., logo or desktop links)
  document.querySelectorAll('a[href="#home"]').forEach(homeLink => {
    homeLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      history.pushState(null, null, '#home');
    });
  });

  // Prevent animation flash on window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    document.body.classList.add('resize-animation-stopper');
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      document.body.classList.remove('resize-animation-stopper');
    }, 400);
  });
});

/* 
 * Developer Identity
 */
console.log("================================")
console.log("Coded by\t: Alea Farrel")
console.log("Prodi\t\t: S1-Informatika")
console.log("Kelas\t\t: IF-03")
console.log("NIM\t\t\t: 25.11.6401")
console.log("================================")