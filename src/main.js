import './style.css';
import { createNavbar } from './components/Navbar.js';
import { createFooter } from './components/Footer.js';

// create the sections and content
function createSections(){
  const container = document.createElement('main');
  container.className = 'container mx-auto px-4 py-12 space-y-24';

  // Home section (contains Akademik, Berita, Organisasi cards)
  const home = document.createElement('section');
  home.id = 'home';
  home.innerHTML = `
    <div class="text-center">
      <h1 class="text-4xl font-bold mb-2">Selamat Datang di Departemen Teknik Elektro</h1>
      <p class="text-gray-600">Platform portal mahasiswa berbasis Vanilla JS + Tailwind.</p>
    </div>
    <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-lg shadow">
        <div class="flex items-start gap-4">
          <div class="p-3 rounded-full bg-blue-50 text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 6.18L5 7.5v5.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V7.5l-7 0.68z"/></svg></div>
          <div>
            <h3 class="text-xl font-semibold">Akademik</h3>
            <p class="text-gray-600">Informasi jadwal kuliah, praktikum, dan nilai.</p>
          </div>
        </div>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <div class="flex items-start gap-4">
          <div class="p-3 rounded-full bg-yellow-50 text-yellow-600"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3 5a1 1 0 011-1h3l2-2h4l2 2h3a1 1 0 011 1v11a2 2 0 01-2 2h-2l-2 2H9l-2-2H5a2 2 0 01-2-2V5z"/></svg></div>
          <div>
            <h3 class="text-xl font-semibold">Berita Kampus</h3>
            <p class="text-gray-600">Kegiatan dan pengumuman terbaru dari jurusan.</p>
          </div>
        </div>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <div class="flex items-start gap-4">
          <div class="p-3 rounded-full bg-green-50 text-green-600"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM8 11c1.657 0 3-1.343 3-3S9.657 5 8 5 5 6.343 5 8s1.343 3 3 3zM2 17a4 4 0 014-4h12a4 4 0 014 4v1H2v-1z"/></svg></div>
          <div>
            <h3 class="text-xl font-semibold">Organisasi</h3>
            <p class="text-gray-600">Daftar UKM dan komunitas mahasiswa aktif.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  const about = document.createElement('section');
  about.id = 'about';
  about.innerHTML = `
    <h2 class="text-2xl font-bold mb-2">About</h2>
    <p class="text-gray-600">Halaman About menampilkan profil singkat departemen dan beberapa dosen pengampu.</p>
  `;

  const contact = document.createElement('section');
  contact.id = 'contact';
  contact.innerHTML = `
    <h2 class="text-2xl font-bold mb-2">Contact</h2>
    <p class="text-gray-600">Kontak administrasi: email@universitas.ac.id</p>
  `;

  container.appendChild(home);
  container.appendChild(about);
  container.appendChild(contact);

  return container;
}

// mount app
const app = document.getElementById('app');
const navbar = createNavbar();
app.appendChild(navbar);

const content = createSections();
app.appendChild(content);

const footer = createFooter();
app.appendChild(footer);

// export for debug (optional)
window.__tugas4 = { navbar, content, footer };
