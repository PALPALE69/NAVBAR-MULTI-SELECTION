// Simple JS component that renders a sticky navbar and handles mobile toggle + active link highlighting
export function createNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'bg-blue-600 text-white sticky top-0 z-40 nav-shadow';

  nav.innerHTML = `
    <div class="container mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button id="nav-toggle" class="md:hidden p-2 rounded-md hover:bg-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <a href="#home" class="text-lg font-semibold tracking-tight">CampusPortal</a>
      </div>

      <div id="nav-menu" class="hidden md:flex md:items-center gap-6">
        <a data-link href="#home" class="hover:underline">Home</a>
        <a data-link href="#about" class="hover:underline">About</a>
        <a data-link href="#contact" class="hover:underline">Contact</a>
      </div>

      <div class="hidden md:flex md:items-center">
        <button id="theme-toggle" class="ml-4 bg-white/10 hover:bg-white/20 p-2 rounded-md">Theme</button>
      </div>
    </div>
  `;

  // mobile toggle
  setTimeout(()=>{ // wait for DOM insert
    const btn = nav.querySelector('#nav-toggle');
    const menu = nav.querySelector('#nav-menu');
    btn.addEventListener('click', ()=> menu.classList.toggle('hidden'));

    // smooth scrolling is handled by CSS; highlight active link using IntersectionObserver
    const links = Array.from(nav.querySelectorAll('[data-link]'));
    const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const id = '#' + entry.target.id;
          links.forEach(a => a.classList.toggle('underline', a.getAttribute('href') === id));
        }
      });
    }, { root: null, threshold: 0.6 });

    sections.forEach(s => observer.observe(s));
  }, 0);

  return nav;
}
