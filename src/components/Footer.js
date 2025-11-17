export function createFooter(){
  const footer = document.createElement('footer');
  footer.className = 'bg-gray-900 text-gray-200 mt-12';

  footer.innerHTML = `
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row md:justify-between gap-4">
        <div>
          <h4 class="font-semibold">Departemen Teknik Elektro</h4>
          <p class="text-sm text-gray-400">Portal mahasiswa — sumber informasi akademik dan kegiatan.</p>
        </div>
        <div class="text-sm text-gray-400">&copy; <span id="year">2025</span> • Built with ❤️</div>
      </div>
    </div>
  `;

  // update year dynamically
  const yearEl = footer.querySelector('#year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  return footer;
}
