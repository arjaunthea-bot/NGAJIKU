// ==================== DATA MATERI TAJWID ====================
const dataTajwid = [
  {
    id: 'izhar-halqi',
    judul: 'Izhar Halqi',
    subjudul: 'Dibaca jelas tanpa dengung',
    huruf: 'ء  هـ  ع  ح  غ  خ',
    penjelasan: 'Apabila Nun Sukun (نْ) atau Tanwin (ـً ـٍ ـٌ) bertemu dengan salah satu dari 6 huruf tenggorokan (Halqi), maka cara membacanya harus jelas dan terang tanpa mendengung.',
    contohArab: 'مَنْ آمَنَ  •  سَمِيعٌ عَلِيمٌ',
    contohLatin: 'Man aamana  •  Samii\'un \'aliim',
    surat: 'QS. Al-Baqarah',
    teksSuara: 'مَنْ آمَنَ. سَمِيعٌ عَلِيمٌ'
  },
  {
    id: 'idgham-bighunnah',
    judul: 'Idgham Bighunnah',
    subjudul: 'Dimasukkan dengan dengung (2 harakat)',
    huruf: 'ي  ن  م  و',
    penjelasan: 'Apabila Nun Sukun (نْ) atau Tanwin bertemu salah satu huruf (ي ن م و) dalam dua kata terpisah, maka bunyi nun dileburkan ke huruf berikutnya disertai dengung selama 2 harakat.',
    contohArab: 'مَنْ يَقُولُ  •  هُدًى مِنْ رَبِّهِمْ',
    contohLatin: 'May-yaquulu  •  Hudam-mirrabbihim',
    surat: 'QS. Al-Baqarah: 5 & 8',
    teksSuara: 'مَنْ يَقُولُ'
  },
  {
    id: 'idgham-bilaghunnah',
    judul: 'Idgham Bilaghunnah',
    subjudul: 'Dimasukkan tanpa dengung',
    huruf: 'ل  ر',
    penjelasan: 'Apabila Nun Sukun (نْ) atau Tanwin bertemu dengan huruf Lam (ل) atau Ra (ر), maka bunyi nun dileburkan langsung ke huruf tersebut tanpa disertai dengung (ghunnah).',
    contohArab: 'مِنْ لَدُنْهُ  •  مِنْ رَبِّهِمْ',
    contohLatin: 'Mil-ladunhu  •  Mir-rabbihim',
    surat: 'QS. Al-Kahfi: 2 & QS. Al-Baqarah: 5',
    teksSuara: 'مِنْ لَدُنْهُ. مِنْ رَبِّهِمْ'
  },
  {
    id: 'iqlab',
    judul: 'Iqlab',
    subjudul: 'Mengubah bunyi Nun menjadi Mim (م)',
    huruf: 'ب',
    penjelasan: 'Apabila Nun Sukun (نْ) atau Tanwin bertemu dengan huruf Ba (ب), maka bunyi nun sukun/tanwin berubah menjadi bunyi huruf Mim (م) yang disamarkan dan disertai dengung 2 harakat.',
    contohArab: 'مِنْ بَعْدِ  •  سَمِيعٌ بَصِيرٌ',
    contohLatin: 'Mim-ba\'di  •  Samii\'um-bashiir',
    surat: 'QS. Al-Baqarah: 27',
    teksSuara: 'مِنْ بَعْدِ. سَمِيعٌ بَصِيرٌ'
  },
  {
    id: 'ikhfa-haqiqi',
    judul: 'Ikhfa Haqiqi',
    subjudul: 'Dibaca samar-samar dengan dengung',
    huruf: 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك',
    penjelasan: 'Apabila Nun Sukun (نْ) atau Tanwin bertemu dengan salah satu dari 15 huruf Ikhfa, maka cara membacanya disamarkan antara bunyi Izhar dan Idgham disertai dengung 2 harakat.',
    contohArab: 'مِنْ شَرِّ  •  اَلْاِنْسَانُ',
    contohLatin: 'Minng-syarri  •  Al-inngsaanu',
    surat: 'QS. Al-Falaq & Al-\'Asr',
    teksSuara: 'مِنْ شَرِّ مَا خَلَقَ'
  }
];

// ==================== DATA KUIS TAJWID (DASAR & PRO) ====================
const dataKuisDasar = [
  {
    pertanyaan: '1. Hukum bacaan ketika Nun Sukun (نْ) bertemu dengan huruf Lam (ل) atau Ra (ر) tanpa dengung adalah...',
    pilihan: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Iqlab'],
    jawabanBenar: 1
  },
  {
    pertanyaan: '2. Pada potongan ayat "مَنْ آمَنَ" (Man aamana), hukum tajwidnya adalah...',
    pilihan: ['Izhar Halqi', 'Idgham Bighunnah', 'Idgham Bilaghunnah'],
    jawabanBenar: 0
  },
  {
    pertanyaan: '3. Manakah yang termasuk huruf Idgham Bighunnah?',
    pilihan: ['ع ح غ خ', 'ي ن م و', 'ل ر'],
    jawabanBenar: 1
  }
];

const dataKuisPro = [
  {
    pertanyaan: '4. [Pro] Pada bacaan "مِنْ بَعْدِ" (Mim ba\'di), Nun Sukun berubah bunyi menjadi huruf...',
    pilihan: ['Lam (ل)', 'Mim (م)', 'Nun (ن)'],
    jawabanBenar: 1
  },
  {
    pertanyaan: '5. [Pro] Berapa jumlah huruf Ikhfa Haqiqi pada hukum Nun Sukun dan Tanwin?',
    pilihan: ['6 huruf', '15 huruf', '4 huruf'],
    jawabanBenar: 1
  }
];

// ==================== STATE, KONFIGURASI PRO & LOCAL STORAGE ====================
const MAX_SANTRI_GRATIS = 5;
const KODE_AKTIVASI_VALID = ['NGAJIPRO2026', 'GURUPRO30A', 'GURUPRO30B'];
const DURASI_PRO_MS = 30 * 24 * 60 * 60 * 1000; // 30 hari (1 bulan)

let proExpiredAt = Number(localStorage.getItem('ngajiku_pro_expired')) || 0;
let isGuruPro = Date.now() < proExpiredAt;

if (!isGuruPro && proExpiredAt > 0) {
  localStorage.removeItem('ngajiku_pro_expired');
  localStorage.setItem('ngajiku_is_pro', JSON.stringify(false));
  proExpiredAt = 0;
} else {
  localStorage.setItem('ngajiku_is_pro', JSON.stringify(isGuruPro));
}

let kodeTerpakai = JSON.parse(localStorage.getItem('ngajiku_used_codes')) || [];
let daftarSantri = JSON.parse(localStorage.getItem('ngajiku_santri')) || [];
let riwayatSetoran = JSON.parse(localStorage.getItem('ngajiku_riwayat')) || [];
let tajwidAktif = null;
let skorKuis = 0;
let soalTerjawab = {};

function getSemuaKuisAktif() {
  return isGuruPro ? [...dataKuisDasar, ...dataKuisPro] : dataKuisDasar;
}

function updateBadgeSkorKuis() {
  const badge = document.getElementById('quiz-score-badge');
  if (!badge) return;
  const totalSoal = getSemuaKuisAktif().length;
  badge.textContent = `Skor: ${skorKuis}/${totalSoal}`;
}

function formatTanggalBerakhir(timestamp) {
  return new Date(timestamp).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

// ==================== INISIALISASI APLIKASI ====================
document.addEventListener('DOMContentLoaded', () => {
  perbaruiTampilanStatusPro();
  renderKartuTajwid();
  renderKuis();
  renderDaftarSantri();
  renderRiwayatSetoran();
});

// ==================== NAVIGASI TAB ====================
function gantiTab(namaTab) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.add('hidden');
    tab.classList.remove('active');
  });

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active', 'text-emerald-700');
    btn.classList.add('text-slate-400');
  });

  const targetTab = document.getElementById(`tab-${namaTab}`);
  if (targetTab) {
    targetTab.classList.remove('hidden');
    targetTab.classList.add('active');
  }

  const targetNav = document.getElementById(`nav-${namaTab}`);
  if (targetNav) {
    targetNav.classList.add('active', 'text-emerald-700');
    targetNav.classList.remove('text-slate-400');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== FITUR TAB 1: TAJWID & KUIS ====================
function renderKartuTajwid() {
  const container = document.getElementById('tajwid-list');
  if (!container) return;

  container.innerHTML = dataTajwid.map((item, index) => `
    <div onclick="bukaModalTajwid('${item.id}')" 
         class="bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-4 shadow-xs hover:shadow-md transition cursor-pointer flex items-center justify-between group">
      <div class="flex items-center gap-3.5">
        <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-sm flex items-center justify-center border border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white transition">
          ${index + 1}
        </div>
        <div>
          <h3 class="font-bold text-slate-800 text-base group-hover:text-emerald-700 transition">${item.judul}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${item.subjudul}</p>
        </div>
      </div>
      <div class="w-8 h-8 rounded-full bg-slate-50 text-slate-400 group-hover:bg-amber-100 group-hover:text-amber-700 flex items-center justify-center transition">
        <i class="fa-solid fa-chevron-right text-xs"></i>
      </div>
    </div>
  `).join('');
}

function bukaModalTajwid(id) {
  const item = dataTajwid.find(t => t.id === id);
  if (!item) return;

  tajwidAktif = item;
  document.getElementById('modal-judul').textContent = item.judul;
  document.getElementById('modal-huruf').textContent = item.huruf;
  document.getElementById('modal-penjelasan').textContent = item.penjelasan;
  document.getElementById('modal-arab').textContent = item.contohArab;
  document.getElementById('modal-latin').textContent = item.contohLatin;
  document.getElementById('modal-surat').textContent = item.surat;

  const modal = document.getElementById('tajwid-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function tutupModalTajwid() {
  const modal = document.getElementById('tajwid-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function putarSuaraTajwid() {
  if (!tajwidAktif) return;

  const btnText = document.getElementById('btn-audio-text');
  btnText.textContent = 'Memutar Pelafalan...';

  mainkanNadaNotifikasi();

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(tajwidAktif.teksSuara);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;

    utterance.onend = () => {
      btnText.textContent = 'Putar Contoh Suara';
    };
    utterance.onerror = () => {
      btnText.textContent = 'Putar Contoh Suara';
    };

    window.speechSynthesis.speak(utterance);

    setTimeout(() => {
      btnText.textContent = 'Putar Contoh Suara';
    }, 3000);
  } else {
    setTimeout(() => {
      btnText.textContent = 'Putar Contoh Suara';
    }, 1200);
  }
}

function mainkanNadaNotifikasi() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {
    // Abaikan jika browser memblokir AudioContext
  }
}

function buatHtmlSoal(soal, qIdx) {
  return `
    <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
      <p class="text-xs font-bold text-slate-800 mb-2.5 leading-relaxed">${soal.pertanyaan}</p>
      <div class="space-y-1.5" id="opsi-soal-${qIdx}">
        ${soal.pilihan.map((opsi, oIdx) => `
          <button type="button" onclick="jawabKuis(${qIdx}, ${oIdx})" id="btn-q${qIdx}-o${oIdx}"
            class="w-full text-left text-xs font-medium px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-emerald-500 text-slate-700 transition flex items-center justify-between">
            <span>${opsi}</span>
            <span class="status-icon"></span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderKuis() {
  const containerDasar = document.getElementById('quiz-container');
  const containerPro = document.getElementById('quiz-pro-container');
  const statusPro = document.getElementById('quiz-pro-status');

  if (containerDasar) {
    containerDasar.innerHTML = dataKuisDasar.map((soal, qIdx) => buatHtmlSoal(soal, qIdx)).join('');
  }

  if (containerPro && statusPro) {
    if (isGuruPro) {
      statusPro.textContent = 'Terbuka (Pro)';
      statusPro.className = 'text-[11px] font-bold text-emerald-700';
      const offset = dataKuisDasar.length;
      containerPro.innerHTML = dataKuisPro.map((soal, idx) => buatHtmlSoal(soal, offset + idx)).join('');
    } else {
      statusPro.textContent = 'Khusus Guru Pro';
      statusPro.className = 'text-[11px] font-semibold text-amber-700';
      containerPro.innerHTML = `
        <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 text-center space-y-2">
          <p class="text-xs font-semibold text-slate-700">
            <i class="fa-solid fa-lock text-amber-500 mr-1"></i> +${dataKuisPro.length} Soal Kuis Tambahan Guru Pro
          </p>
          <p class="text-[11px] text-slate-500">
            Aktifkan paket Guru Pro di tab <strong>Pro / Info</strong> untuk membuka seluruh soal kuis interaktif tambahan.
          </p>
          <button type="button" onclick="gantiTab('pro')" class="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-[11px] px-3 py-1.5 rounded-lg transition">
            <i class="fa-solid fa-crown"></i> Buka Kuis Pro
          </button>
        </div>
      `;
    }
  }

  updateBadgeSkorKuis();
}

function jawabKuis(qIdx, oIdx) {
  if (soalTerjawab[qIdx] !== undefined) return;

  const semuaSoal = getSemuaKuisAktif();
  const soal = semuaSoal[qIdx];
  if (!soal) return;

  soalTerjawab[qIdx] = oIdx;
  const benar = soal.jawabanBenar === oIdx;
  const btnDipilih = document.getElementById(`btn-q${qIdx}-o${oIdx}`);
  const btnBenar = document.getElementById(`btn-q${qIdx}-o${soal.jawabanBenar}`);

  if (benar) {
    skorKuis++;
    if (btnDipilih) {
      btnDipilih.classList.remove('bg-white', 'border-slate-200', 'text-slate-700');
      btnDipilih.classList.add('bg-emerald-600', 'border-emerald-600', 'text-white', 'font-bold');
      const icon = btnDipilih.querySelector('.status-icon');
      if (icon) icon.innerHTML = '<i class="fa-solid fa-check"></i>';
    }
    tampilkanToast('MasyaAllah, jawaban benar!');
  } else {
    if (btnDipilih) {
      btnDipilih.classList.remove('bg-white', 'border-slate-200', 'text-slate-700');
      btnDipilih.classList.add('bg-rose-600', 'border-rose-600', 'text-white');
      const icon = btnDipilih.querySelector('.status-icon');
      if (icon) icon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }

    if (btnBenar) {
      btnBenar.classList.remove('bg-white', 'border-slate-200', 'text-slate-700');
      btnBenar.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-900', 'font-bold');
    }
  }

  updateBadgeSkorKuis();
}

function resetQuiz() {
  skorKuis = 0;
  soalTerjawab = {};
  renderKuis();
  tampilkanToast('Kuis berhasil direset');
}

// ==================== FITUR TAB 2: SANTRI & SETORAN ====================
document.getElementById('form-santri').addEventListener('submit', (e) => {
  e.preventDefault();
  const inputNama = document.getElementById('input-nama-santri');
  const nama = inputNama.value.trim();

  if (!nama) return;

  if (!isGuruPro && daftarSantri.length >= MAX_SANTRI_GRATIS) {
    bukaModalLimit();
    return;
  }

  if (daftarSantri.some(s => s.toLowerCase() === nama.toLowerCase())) {
    tampilkanToast('Nama santri sudah terdaftar!');
    return;
  }

  daftarSantri.push(nama);
  simpanDataLokal();
  renderDaftarSantri();
  inputNama.value = '';
  tampilkanToast(`Santri "${nama}" ditambahkan`);
});

function hapusSantri(index) {
  const namaTerhapus = daftarSantri[index];
  daftarSantri.splice(index, 1);
  simpanDataLokal();
  renderDaftarSantri();
  tampilkanToast(`Santri "${namaTerhapus}" dihapus`);
}

function renderDaftarSantri() {
  const counterEl = document.getElementById('santri-counter');
  const chipsEl = document.getElementById('santri-chips');
  const selectEl = document.getElementById('select-santri');

  if (counterEl) {
    if (isGuruPro) {
      counterEl.textContent = `${daftarSantri.length} Santri • Unlimited`;
      counterEl.className = 'text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full';
    } else {
      counterEl.textContent = `${daftarSantri.length} / ${MAX_SANTRI_GRATIS} Santri`;
      if (daftarSantri.length >= MAX_SANTRI_GRATIS) {
        counterEl.className = 'text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full';
      } else {
        counterEl.className = 'text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full';
      }
    }
  }

  if (chipsEl) {
    if (daftarSantri.length === 0) {
      chipsEl.innerHTML = `<p class="text-xs text-slate-400 italic">Belum ada santri. Tambahkan nama santri di atas.</p>`;
    } else {
      chipsEl.innerHTML = daftarSantri.map((nama, idx) => `
        <span class="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold px-3 py-1.5 rounded-full">
          ${escapeHTML(nama)}
          <button type="button" onclick="hapusSantri(${idx})" class="text-emerald-500 hover:text-rose-600 ml-0.5" title="Hapus santri">
            <i class="fa-solid fa-circle-xmark"></i>
          </button>
        </span>
      `).join('');
    }
  }

  if (selectEl) {
    const nilaiSebelumnya = selectEl.value;
    selectEl.innerHTML = `<option value="">-- Pilih Nama Santri --</option>` +
      daftarSantri.map(nama => `<option value="${escapeHTML(nama)}">${escapeHTML(nama)}</option>`).join('');
    if (daftarSantri.includes(nilaiSebelumnya)) {
      selectEl.value = nilaiSebelumnya;
    }
  }
}

document.getElementById('form-setoran').addEventListener('submit', (e) => {
  e.preventDefault();

  const namaSantri = document.getElementById('select-santri').value;
  const bacaan = document.getElementById('select-bacaan').value;
  const halaman = document.getElementById('input-halaman').value.trim();
  const status = document.querySelector('input[name="status-setoran"]:checked').value;
  const catatan = document.getElementById('input-catatan').value.trim() || 'Alhamdulillah, terus semangat mengaji.';

  if (!namaSantri) {
    tampilkanToast('Pilih nama santri terlebih dahulu!');
    return;
  }

  const tanggalSekarang = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const dataBaru = {
    id: Date.now(),
    namaSantri,
    bacaan,
    halaman,
    status,
    catatan,
    tanggal: tanggalSekarang
  };

  riwayatSetoran.unshift(dataBaru);
  simpanDataLokal();
  renderRiwayatSetoran();

  document.getElementById('input-halaman').value = '';
  document.getElementById('input-catatan').value = '';
  tampilkanToast('Setoran mengaji berhasil dicatat!');
});

function renderRiwayatSetoran() {
  const listEl = document.getElementById('riwayat-list');
  const actionsEl = document.getElementById('riwayat-actions') || document.getElementById('btn-clear-history');

  if (!listEl) return;

  if (riwayatSetoran.length === 0) {
    if (actionsEl) actionsEl.classList.add('hidden');
    listEl.innerHTML = `
      <div class="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-6 text-center">
        <i class="fa-solid fa-book-open-reader text-2xl text-slate-300 mb-2"></i>
        <p class="text-xs text-slate-500 font-medium">Belum ada riwayat setoran mengaji.</p>
      </div>
    `;
    return;
  }

  if (actionsEl) actionsEl.classList.remove('hidden');

  listEl.innerHTML = riwayatSetoran.map(item => {
    let badgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (item.status === 'Kurang Lancar') badgeClass = 'bg-amber-100 text-amber-800 border-amber-200';
    if (item.status === 'Ulangi') badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';

    const pesanWA = `*LAPORAN SETORAN MENGAJI - NGAJIKU* 📖✨%0A%0A` +
      `Assalamu'alaikum Wr. Wb. Berikut laporan perkembangan mengaji ananda:%0A%0A` +
      `👤 *Nama Santri:* ${encodeURIComponent(item.namaSantri)}%0A` +
      `📅 *Tanggal:* ${encodeURIComponent(item.tanggal)}%0A` +
      `📘 *Bacaan:* ${encodeURIComponent(item.bacaan)}%0A` +
      `🔖 *Halaman/Ayat:* ${encodeURIComponent(item.halaman)}%0A` +
      `⭐ *Status:* *${encodeURIComponent(item.status)}*%0A` +
      `📝 *Catatan Guru:* _"${encodeURIComponent(item.catatan)}"_%0A%0A` +
      `Terima kasih atas perhatian Ayah/Bunda. Wassalamu'alaikum Wr. Wb.`;

    const linkWA = `https://wa.me/?text=${pesanWA}`;

    return `
      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[11px] text-slate-400 font-medium block">${escapeHTML(item.tanggal)}</span>
            <h4 class="font-bold text-slate-800 text-base">${escapeHTML(item.namaSantri)}</h4>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full border ${badgeClass}">
            ${escapeHTML(item.status)}
          </span>
        </div>

        <div class="bg-slate-50 rounded-xl p-2.5 text-xs space-y-1 border border-slate-100">
          <div class="flex justify-between">
            <span class="text-slate-500">Materi Bacaan:</span>
            <span class="font-bold text-emerald-900">${escapeHTML(item.bacaan)} (${escapeHTML(item.halaman)})</span>
          </div>
          <div class="pt-1 border-t border-slate-200/70 text-slate-600">
            <span class="font-semibold text-slate-700">Catatan:</span> "${escapeHTML(item.catatan)}"
          </div>
        </div>

        <div class="flex items-center gap-2 pt-0.5">
          <a href="${linkWA}" target="_blank" rel="noopener noreferrer"
             class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs">
            <i class="fa-brands fa-whatsapp text-sm"></i> Kirim ke WhatsApp
          </a>
          <button type="button" onclick="hapusSatuRiwayat(${item.id})" class="w-9 h-9 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center transition" title="Hapus catatan">
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHTML(teks) {
  return String(teks)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function simpanRiwayatKePDF() {
  if (riwayatSetoran.length === 0) {
    tampilkanToast('Tidak ada riwayat setoran untuk disimpan ke PDF!');
    return;
  }

  try {
    const tanggalCetak = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const barisTabel = riwayatSetoran.map((item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escapeHTML(item.tanggal)}</td>
        <td><strong>${escapeHTML(item.namaSantri)}</strong></td>
        <td>${escapeHTML(item.bacaan)} (${escapeHTML(item.halaman)})</td>
        <td>${escapeHTML(item.status)}</td>
        <td>${escapeHTML(item.catatan)}</td>
      </tr>
    `).join('');

    const kontenHTML = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Laporan Setoran Mengaji - NgajiKu</title>
  <style>
    body {
      font-family: Arial, Helvetica, sans-serif;
      color: #0f172a;
      margin: 20px;
      background: #ffffff;
    }
    .header {
      border-bottom: 3px solid #047857;
      padding-bottom: 10px;
      margin-bottom: 16px;
    }
    .header h1 {
      margin: 0;
      color: #065f46;
      font-size: 18px;
    }
    .header p {
      margin: 4px 0 0;
      font-size: 12px;
      color: #475569;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 8px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background-color: #ecfdf5;
      color: #064e3b;
    }
    .btn-print {
      margin-top: 16px;
      padding: 10px 16px;
      background: #047857;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
    }
    .footer {
      margin-top: 20px;
      font-size: 11px;
      color: #64748b;
    }
    @media print {
      .btn-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Laporan Riwayat Setoran Mengaji — NgajiKu</h1>
    <p>Dicetak pada: ${escapeHTML(tanggalCetak)} • Total Catatan: ${riwayatSetoran.length}</p>
  </div>
  <table>
    <thead>
      <tr>
        <th>No</th>
        <th>Tanggal</th>
        <th>Nama Santri</th>
        <th>Jilid / Surat &amp; Hal/Ayat</th>
        <th>Status</th>
        <th>Catatan Guru</th>
      </tr>
    </thead>
    <tbody>
      ${barisTabel}
    </tbody>
  </table>
  <button class="btn-print" onclick="window.print()">Cetak / Simpan ke PDF</button>
  <div class="footer">NgajiKu — Pendamping Belajar &amp; Mengajar Al-Qur'an</div>
</body>
</html>`;

    const blob = new Blob([kontenHTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const linkUnduh = document.createElement('a');
    linkUnduh.href = url;
    linkUnduh.download = 'Laporan-Setoran-NgajiKu.html';
    document.body.appendChild(linkUnduh);
    linkUnduh.click();
    document.body.removeChild(linkUnduh);

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1500);

    tampilkanToast('File laporan diunduh! Buka di browser lalu pilih Cetak / Simpan PDF.');
  } catch (err) {
    tampilkanToast('Gagal membuat file laporan di perangkat ini.');
  }
}

function hapusSatuRiwayat(id) {
  riwayatSetoran = riwayatSetoran.filter(item => item.id !== id);
  simpanDataLokal();
  renderRiwayatSetoran();
  tampilkanToast('Catatan setoran dihapus');
}

function hapusSemuaRiwayat() {
  if (confirm('Hapus semua riwayat setoran mengaji?')) {
    riwayatSetoran = [];
    simpanDataLokal();
    renderRiwayatSetoran();
    tampilkanToast('Semua riwayat berhasil dibersihkan');
  }
}

// ==================== FITUR TAB 3: PEMBAYARAN & AKTIVASI PRO ====================
function salinNomorPembayaran() {
  const elNomor = document.getElementById('nomor-pembayaran');
  const nomor = elNomor ? elNomor.textContent.trim() : '085770976376';

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(nomor).then(() => {
      tampilkanToast(`Nomor ${nomor} berhasil disalin!`);
    }).catch(() => {
      tampilkanToast(`Nomor: ${nomor}`);
    });
  } else {
    tampilkanToast(`Nomor: ${nomor}`);
  }
}

document.getElementById('form-aktivasi').addEventListener('submit', (e) => {
  e.preventDefault();
  const inputKode = document.getElementById('input-kode-pro');
  const kode = inputKode.value.trim().toUpperCase();

  if (!KODE_AKTIVASI_VALID.includes(kode)) {
    tampilkanToast('Kode aktivasi tidak valid. Hubungi Admin!');
    return;
  }

  if (kodeTerpakai.includes(kode)) {
    tampilkanToast('Kode ini sudah pernah digunakan di perangkat ini.');
    return;
  }

  kodeTerpakai.push(kode);
  localStorage.setItem('ngajiku_used_codes', JSON.stringify(kodeTerpakai));

  proExpiredAt = Date.now() + DURASI_PRO_MS;
  isGuruPro = true;

  localStorage.setItem('ngajiku_pro_expired', String(proExpiredAt));
  localStorage.setItem('ngajiku_is_pro', JSON.stringify(true));

  inputKode.value = '';
  skorKuis = 0;
  soalTerjawab = {};
  perbaruiTampilanStatusPro();
  renderKuis();
  renderDaftarSantri();
  tampilkanToast(`Alhamdulillah! Guru Pro aktif hingga ${formatTanggalBerakhir(proExpiredAt)}.`);
});

function perbaruiTampilanStatusPro() {
  if (!isGuruPro) return;

  const headerBadge = document.getElementById('header-badge');
  if (headerBadge) {
    headerBadge.innerHTML = '<i class="fa-solid fa-crown mr-1"></i> Guru Pro';
    headerBadge.className = 'inline-block bg-amber-400 text-emerald-950 text-xs font-extrabold px-3 py-1 rounded-full shadow-xs';
  }

  const tajwidBadge = document.getElementById('tajwid-access-badge');
  if (tajwidBadge) {
    tajwidBadge.innerHTML = '<i class="fa-solid fa-circle-check mr-1"></i> Akses Penuh';
    tajwidBadge.className = 'text-[10px] font-bold bg-emerald-600 text-white px-2.5 py-1 rounded-lg shrink-0';
  }

  const infoBerakhir = proExpiredAt > 0
    ? `<p class="text-[11px] text-emerald-700 font-semibold mt-1">Aktif sampai: ${formatTanggalBerakhir(proExpiredAt)}</p>`
    : '';

  const statusCard = document.getElementById('status-paket-card');
  if (statusCard) {
    statusCard.className = 'bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-4';
  }

  const namaPaketEl = document.getElementById('nama-paket-aktif');
  if (namaPaketEl) {
    namaPaketEl.innerHTML = `NgajiKu Guru Pro (Aktif)${infoBerakhir}`;
  }

  const ikonPaketEl = document.getElementById('ikon-paket-aktif');
  if (ikonPaketEl) {
    ikonPaketEl.className = 'w-11 h-11 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center shadow-xs';
    ikonPaketEl.innerHTML = '<i class="fa-solid fa-crown text-lg"></i>';
  }

  const listFiturEl = document.getElementById('list-fitur-aktif');
  if (listFiturEl) {
    listFiturEl.innerHTML = `
      <li class="flex items-center gap-2 text-emerald-900 font-semibold">
        <i class="fa-solid fa-circle-check text-emerald-600"></i> Kuota Santri Unlimited (Tanpa Batas)
      </li>
      <li class="flex items-center gap-2 text-emerald-900 font-semibold">
        <i class="fa-solid fa-circle-check text-emerald-600"></i> Akses penuh materi Tajwid & Kuis interaktif (+Soal Pro)
      </li>
      <li class="flex items-center gap-2">
        <i class="fa-solid fa-circle-check text-emerald-600"></i> Simpan riwayat setoran ke PDF & kirim via WhatsApp
      </li>
    `;
  }

  const penawaranCard = document.getElementById('penawaran-pro-card');
  if (penawaranCard) penawaranCard.classList.add('hidden');

  const aktivasiBox = document.getElementById('aktivasi-box');
  if (aktivasiBox) aktivasiBox.classList.add('hidden');

  const navDot = document.getElementById('pro-nav-dot');
  if (navDot) navDot.classList.add('hidden');
}

// ==================== MODAL LIMIT & UTILITAS ====================
function bukaModalLimit() {
  const modal = document.getElementById('limit-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function tutupModalLimit() {
  const modal = document.getElementById('limit-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function bukaTabProDariModal() {
  tutupModalLimit();
  gantiTab('pro');
}

function simpanDataLokal() {
  localStorage.setItem('ngajiku_santri', JSON.stringify(daftarSantri));
  localStorage.setItem('ngajiku_riwayat', JSON.stringify(riwayatSetoran));
}

function tampilkanToast(pesan) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = pesan;
  toast.classList.remove('opacity-0');
  toast.classList.add('opacity-100');

  setTimeout(() => {
    toast.classList.remove('opacity-100');
    toast.classList.add('opacity-0');
  }, 2500);
}
