/**
 * SAI BUMI RUWA JURAI — SCRIPT.JS
 * Fitur Interaktif: Filter Destinasi, Modal Informasi, Kuis Rencana Perjalanan,

 */

document.addEventListener('DOMContentLoaded', () => {

  

  /* ==========================================================================
     2. MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (mobileNavDrawer) mobileNavDrawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (mobileNavDrawer) mobileNavDrawer.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  /* ==========================================================================
     3. DESTINASI: FILTER KATEGORI & PENCARIAN REAL-TIME
     ========================================================================== */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const destinasiCards = document.querySelectorAll('.destinasi-card');
  const destinasiSearch = document.getElementById('destinasi-search');

  function applyDestinationFilters() {
    const activeTab = document.querySelector('.filter-tab.active');
    const category = activeTab ? activeTab.getAttribute('data-filter') : 'all';
    const query = destinasiSearch ? destinasiSearch.value.trim().toLowerCase() : '';

    destinasiCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      const cardKeywords = (card.getAttribute('data-keywords') || '') + ' ' + card.innerText.toLowerCase();

      const matchesCat = (category === 'all' || cardCategory === category);
      const matchesSearch = query === '' || cardKeywords.includes(query);

      if (matchesCat && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      audioSynth.playChime(659.25, 'sine', 0.4);
      applyDestinationFilters();
    });
  });

  if (destinasiSearch) {
    destinasiSearch.addEventListener('input', applyDestinationFilters);
  }

  /* ==========================================================================
     4. ADAT BUDAYA: TAB SWITCHER
     ========================================================================== */
  const budayaTabs = document.querySelectorAll('.budaya-tab');
  const budayaPanels = document.querySelectorAll('.budaya-panel');

  budayaTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');

      budayaTabs.forEach(t => t.classList.remove('active'));
      budayaPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      audioSynth.playChime(523.25, 'triangle', 0.5);
    });
  });

 
  /* ==========================================================================
     6. DETAIL MODAL DATA & HANDLERS
     ========================================================================== */
  const destinationsData = {
    'pahawang': {
      title: 'Pulau Pahawang & Pasir Timbul',
      badge: 'Pantai & Kepulauan',
      loc: 'Kec. Punduh Pedada, Kabupaten Pesawaran',
      time: '~2 Jam via Dermaga Ketapang',
      cost: 'Rp 150.000 – 250.000 / orang',
      season: 'April — Oktober (Laut Tenang)',
      img: 'images/pahawang.jpg',
      desc: 'Pulau Pahawang adalah magnet bahari utama Lampung. Terdiri dari Pahawang Besar dan Pahawang Kecil. Di bawah lautnya terdapat spot snorkeling ikonik seperti penangkaran Ikan Badut (Nemo Garden), spot candi buatan bawah laut, dan terumbu karang alami aneka warna. Saat air laut surut, terbentang jalur Pasir Timbul putih lembut yang menghubungkan pulau.',
      tips: [
        'Sewa kapal boat tradisional dari Dermaga Ketapang (banyak pemandu lokal ramah).',
        'Gunakan pelampung (life jacket) dan jangan menginjak anemon atau terumbu karang.',
        'Nikmati kelapa muda segar langsung dari pohon di pemukiman warga lokal Pahawang Besar.'
      ]
    },
    'kiluan': {
      title: 'Teluk Kiluan & Kawanan Lumba-Lumba Liar',
      badge: 'Pantai & Satwa Laut',
      loc: 'Kelumbayan Barat, Kabupaten Tanggamus',
      time: '~3.5 Jam dari Kota Bandar Lampung',
      cost: 'Rp 250.000 – 350.000 / perahu jukung',
      season: 'Sepanjang tahun (Kecuali badai angin barat)',
      img: 'images/kiluan.jpeg',
      desc: 'Teluk Kiluan terkenal di kancah mancanegara sebagai jalur migrasi lumba-lumba hidung botol (Tursiops truncatus) dan lumba-lumba paruh panjang (Stenella longirostris) liar terbesar di Asia Tenggara. Berlayar menggunakan perahu jukung sempit dengan sayap kayu tradisional saat matahari terbit memberikan sensasi magis melihat ratusan lumba-lumba melompat bebas mengiringi perahu.',
      tips: [
        'Wajib bangun pagi pukul 05.30 WIB agar tiba di perairan lepas saat lumba-lumba berburu sarapan.',
        'Kunjungi juga Laguna Gayau (kolam alami di balik tebing karang laut Samudra Hindia).',
        'Jalanan menuju Kiluan melewati perbukitan berkelok eksotis, pastikan kendaraan dalam kondisi prima.'
      ]
    },
    'gigi-hiu': {
      title: 'Pantai Gigi Hiu (Pegadungan / Batu Layar)',
      badge: 'Geowisata & Fotografi',
      loc: 'Pekon Pegadungan, Kelumbayan, Tanggamus',
      time: '~4 Jam (Dilanjutkan ojek trail lokal)',
      cost: 'HTM Rp 20.000 + Ojek Rp 50.000',
      season: 'Musim Kemarau (Akses jalur kering)',
      img: 'images/gigi hiu.jpeg',
      desc: 'Bukan untuk berenang karena ombak Samudra Hindia yang sangat besar dan hempasan karang terjal, Pantai Gigi Hiu adalah surga pemandangan alam fotografer dunia. Gugusan formasi batuan purba lancip menjulang setinggi hingga 10 meter berdiri tegak menantang deburan buih ombak putih. Sunset dan sunrise di sini menghasilkan pencahayaan siluet dramatis yang luar biasa.',
      tips: [
        'Sangat disarankan memakai sepatu outdoor atau sandal gunung dengan grip anti-selip.',
        'Gunakan jasa ojek motor trail warga lokal dari desa terakhir karena medannya bertanah curam.',
        'Waktu terbaik memotret adalah Golden Hour fajar (05.30 - 06.30 WIB) dan senja (17.00 - 18.00 WIB).'
      ]
    },
    'way-kambas': {
      title: 'Taman Nasional Way Kambas (TNWK)',
      badge: 'Konservasi Satwa Langka',
      loc: 'Labuhan Ratu, Kabupaten Lampung Timur',
      time: '~2.5 Jam dari Bandar Lampung via Lintas Timur',
      cost: 'Rp 30.000 – 50.000 / orang',
      season: 'Sepanjang tahun (Paling nyaman pagi & sore)',
      img: 'images/waykambas.jpeg',
      desc: 'Taman Nasional Way Kambas adalah suaka keanekaragaman hayati tertua seluas 125.000 hektar hutan dataran rendah Sumatera. Dikenal dengan Pusat Konservasi Gajah (PKG) dan Suaka Rhino Sumatera (Badak Bercula Dua). Di sini pengunjung dapat belajar interaksi etis dengan gajah liar yang dirawat mahout profesional, memberi makan, hingga safari edukasi hutan rawa.',
      tips: [
        'Dukung wisata ramah satwa (ethical animal tourism): hindari atraksi menunggang gajah.',
        'Bawa teropong / kamera telefoto jika kamu menyukai pengamatan burung liar (birdwatching).',
        'Jangan buang sampah plastik di area konservasi rimba demi keselamatan satwa liar.'
      ]
    },
    'krakatau': {
      title: 'Gunung Anak Krakatau & Ekspedisi Selat Sunda',
      badge: 'Geowisata Vulkanik',
      loc: 'Perairan Selat Sunda, Lampung Selatan',
      time: '~1.5 Jam kapal dari Dermaga Canti Rajabasa',
      cost: 'Paket Open Trip 2D1N Rp 450.000 – 650.000',
      season: 'Mei — September saat ombak tenang',
      img: 'images/krakatau.jpeg',
      desc: 'Kompleks Krakatau merupakan laboratorium geologi hidup paling termasyhur di dunia. Letusan 1883 mengubah iklim global. Dari reruntuhan kalderanya lahirlah Gunung Anak Krakatau yang terus bertumbuh di tengah laut. Perjalanan mencakup snorkeling di Pulau Sebesi, Pulau Sebuku Kecil, dan pantai pasir hitam legam vulkanik Pulau Rakata.',
      tips: [
        'Ikuti instruksi pemandu dan status PVMBG mengenai radius aman vulkanik sebelum mendekat.',
        'Matahari Selat Sunda cukup terik, kenakan sunblock reef-safe dan topi rimba.',
        'Menginaplah semalam di homestay Pulau Sebesi untuk merasakan kehangatan warga bahari.'
      ]
    },
    'danau-ranau': {
      title: 'Danau Ranau & Kaki Gunung Seminung',
      badge: 'Danau Pegunungan Sejuk',
      loc: 'Lumbok Seminung, Lampung Barat',
      time: '~5.5 Jam via Lintas Barat Liwa',
      cost: 'Sewa perahu keliling Rp 150.000 / trip',
      season: 'Sepanjang tahun (Udara senantiasa sejuk)',
      img: 'images/danauranau.jpeg',
      desc: 'Danau vulkanik kedua terbesar di Sumatera setelah Danau Toba. Terletak di perbatasan Lampung Barat dan OKU Selatan dengan latar belakang megah Gunung Seminung yang anggun. Air danaunya jernih kebiruan, udaranya dingin menyegarkan, dan memiliki pemandian air panas alami belerang langsung dari perut bumi.',
      tips: [
        'Cicipi kuliner khas setempat: Ikan Mujair Bakar dan Ikan Haruan segar bakar sambal tempoyak.',
        'Singgahlah di perkebunan kopi Liwa untuk mencicipi kopi robusta petik merah asli.',
        'Bawa jaket hangat karena suhu malam hari bisa turun di bawah 19° Celsius.'
      ]
    },
    'suoh': {
      title: 'Lembah Suoh & Kaldera Kawah Keramik',
      badge: 'Geowisata & Vulkanik Unik',
      loc: 'Kecamatan Suoh, Kabupaten Lampung Barat',
      time: '~2 Jam dari Kota Liwa',
      cost: 'HTM Rp 15.000 + Jasa Pemandu Rp 50.000',
      season: 'Pagi hari cerah',
      img: 'images/lembah suoh.jpeg',
      desc: 'Lembah Suoh adalah keajaiban geologis tersembunyi berupa kaldera vulkanik purba. Salah satu spot paling unik adalah Kawah Keramik, di mana endapan mineral belerang dan silika mengeras membentuk permukaan putih keras licin menyerupai lantai keramik alami. Terdapat pula danau vulkanik misterius Danau Asam dan Danau Minyak.',
      tips: [
        'Wajib dipandu pemandu lokal bersertifikat karena ada zona kerak belerang tipis yang berbahaya.',
        'Aroma belerang cukup kuat, disarankan mengenakan masker bagi yang sensitif.',
        'Jalur menuju Suoh melewati perbukitan asri Taman Nasional Bukit Barisan Selatan.'
      ]
    },
    'tanjung-setia': {
      title: 'Pantai Tanjung Setia & Ombak Krui Pro',
      badge: 'Pantai & Selancar Dunia',
      loc: 'Pesisir Barat (Krui)',
      time: '~6 Jam dari Bandar Lampung',
      cost: 'HTM Gratis (Sewa papan surf Rp 75.000 / jam)',
      season: 'Mei — Oktober (Musim Ombak Terbaik)',
      img: 'images/tanjung setia.jpeg',
      desc: 'Krui di Pesisir Barat adalah ibukota selancar kelas dunia di Indonesia Barat. Ombak kidal (left-hander) Ujung Bocor di Tanjung Setia mencapai tinggi 5-7 meter dengan barrel sempurna, menjadi tuan rumah resmi World Surf League (WSL) Krui Pro. Deretan cafe pantai santai dengan suasana santai ala peselancar dunia.',
      tips: [
        'Bagi pemula, pilih spot ombak di Pantai Labuhan Jukung yang lebih ramah belajar.',
        'Cicipi kuliner khas pesisir: Gulai Taboh Iwa Tapa dan kopi robusta Krui.',
        'Saksikan sunset luar biasa di Samudra Hindia dari atas karang Pantai Mandiri.'
      ]
    },
    'menara-siger': {
      title: 'Menara Siger & Titik Nol Sumatera',
      badge: 'Landmark Ikonik & Budaya',
      loc: 'Kecamatan Bakauheni, Lampung Selatan',
      time: '~1.5 Jam via Tol Trans Sumatera (JTTS)',
      cost: 'HTM Rp 15.000 / orang',
      season: 'Buka setiap hari',
      img: 'images/siger.jpeg',
      desc: 'Mahkota Siger raksasa setinggi 32 meter di atas buit Gamping setinggi 110 meter di atas permukaan laut. Menjadi simbol gerbang selamat datang di Pulau Sumatera dari Pulau Jawa. Dari puncaknya terhampar panorama Selat Sunda, hilir mudik kapal feri, dan gugusan pulau hijau. Di sekitarnya terdapat kawasan wisata Pantai Minang Rua.',
      tips: [
        'Sangat pas dikunjungi sesaat setelah turun dari kapal feri Bakauheni atau sebelum kembali ke Jawa.',
        'Lanjutkan perjalanan 10 menit ke Pantai Minang Rua untuk melihat penangkaran penyu dan Green Canyon alami.',
        'Tempat berfoto terbaik dengan lanskap Siger berlatar laut biru Selat Sunda.'
      ]
    },
    'putri-malu': {
      title: 'Curup Putri Malu & Hutan Rimba Way Kanan',
      badge: 'Air Terjun Rimba',
      loc: 'Kampung Juku Batu, Banjit, Way Kanan',
      time: '~4.5 Jam dari Bandar Lampung + Ojek Rimba',
      cost: 'HTM Rp 20.000 + Ojek Rp 75.000 PP',
      season: 'Pagi hingga siang hari',
      img: 'images/putri malu.jpeg',
      desc: 'Air terjun megah setinggi lebih dari 80 meter yang tersembunyi di tengah belantara asri Way Kanan. Disebut "Putri Malu" karena aliran airnya yang meliuk terpecah angin tebing menyerupai wanita anggun pemalu. Di bawahnya terdapat kubangan danau alami yang sejuk untuk berenang dan bermain air pegunungan segar.',
      tips: [
        'Pakai alas kaki khusus basah karena harus menyeberangi bebatuan sungai beberapa kali.',
        'Bawa bekal makanan dan minuman sendiri karena belum banyak warung di lokasi curup.',
        'Kunjungi juga Curup Gangsa di Way Kanan yang memiliki tirai air lebar menyerupai Niagara mini.'
      ]
    }
  };

  const infoModal = document.getElementById('info-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalMapLink = document.getElementById('modal-map-link');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalLoc = document.getElementById('modal-loc');
  const modalTravelTime = document.getElementById('modal-travel-time');
  const modalCost = document.getElementById('modal-cost');
  const modalBestSeason = document.getElementById('modal-best-season');
  const modalLongDesc = document.getElementById('modal-long-desc');
  const modalTipsList = document.getElementById('modal-tips-list');
  const modalToQuizBtn = document.getElementById('modal-to-quiz-btn');

  function openDetailModal(id) {
    const data = destinationsData[id];
    if (!data) return;

    if (modalImg) modalImg.src = data.img;
    if (modalMapLink) {
  const lokasi = `${data.title}, ${data.loc}, Lampung`;
  modalMapLink.href =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lokasi)}`;
}
    if (modalBadge) modalBadge.textContent = data.badge;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalLoc) modalLoc.textContent = data.loc;
    if (modalTravelTime) modalTravelTime.textContent = data.time;
    if (modalCost) modalCost.textContent = data.cost;
    if (modalBestSeason) modalBestSeason.textContent = data.season;
    if (modalLongDesc) modalLongDesc.textContent = data.desc;

    if (modalTipsList) {
      modalTipsList.innerHTML = '';
      data.tips.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t;
        modalTipsList.appendChild(li);
      });
    }

    if (infoModal) {
      infoModal.classList.add('active');
      infoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    audioSynth.playChime(659.25, 'triangle', 0.5);
  }

  function closeDetailModal() {
    if (infoModal) {
      infoModal.classList.remove('active');
      infoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.btn-detail-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      openDetailModal(id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDetailModal);
  if (infoModal) {
    infoModal.addEventListener('click', (e) => {
      if (e.target === infoModal) closeDetailModal();
    });
  }
  if (modalToQuizBtn) {
    modalToQuizBtn.addEventListener('click', closeDetailModal);
  }

 
/* ==========================================================
   7. TRIP PLANNER BERDASARKAN DESTINASI & KULINER WEBSITE
   ========================================================== */

const tripForm = document.getElementById('trip-planner-form');
const plannerResult = document.getElementById('planner-result');
const editTripBtn = document.getElementById('edit-trip-btn');

const visitorName = document.getElementById('visitor-name');
const departureDate = document.getElementById('departure-date');
const visitorCount = document.getElementById('visitor-count');
const travelDuration = document.getElementById('travel-duration');
const travelCategory = document.getElementById('travel-category');
const travelFood = document.getElementById('travel-food');
const travelBudget = document.getElementById('travel-budget');
const travelTransport = document.getElementById('travel-transport');
const travelNeeds = document.getElementById('travel-needs');

const resultTitle = document.getElementById('result-title');
const resultSubtitle = document.getElementById('result-subtitle');
const tripSummary = document.getElementById('trip-summary');
const resultDestinations = document.getElementById('result-destinations');
const resultFood = document.getElementById('result-food');


/* MENGAMBIL DATA DESTINASI DARI WEBSITE */

const getWebsiteDestinations = () => {
    return Array.from(document.querySelectorAll('.destinasi-card'))
        .map(card => {
            const title = card.querySelector('.card-title');
            const description = card.querySelector('.card-excerpt');
            const location = card.querySelector('.badge-loc');
            const category = card.querySelector('.badge-cat');
            const detailButton = card.querySelector('.btn-detail-modal');

            return {
                title: title?.textContent.trim() || '',
                description: description?.textContent.trim() || '',
                location: location?.textContent.trim() || '',
                category: card.dataset.category || '',
                categoryName: category?.textContent.trim() || '',
                detailId: detailButton?.dataset.id || ''
            };
        })
        .filter(destination => destination.title);
};


/* MENGAMBIL DATA KULINER DARI WEBSITE */

const getWebsiteFoods = () => {
    return Array.from(document.querySelectorAll('.kuliner-card'))
        .map(card => ({
            name: card.querySelector('.food-name')?.textContent.trim() || '',
            description: card.querySelector('.food-desc')?.textContent.trim() || '',
            flavor: card.querySelector('.food-flavor')?.textContent.trim() || ''
        }))
        .filter(food => food.name);
};


/* MENGISI PILIHAN KULINER */

function loadTripFoodOptions() {
    if (!travelFood) return;

    const foods = getWebsiteFoods();
    travelFood.replaceChildren();

    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Pilih kuliner yang ingin dicoba';
    placeholder.disabled = true;
    placeholder.selected = true;

    travelFood.appendChild(placeholder);

    foods.forEach(food => {
        const option = document.createElement('option');
        option.value = food.name;
        option.textContent = food.name;
        travelFood.appendChild(option);
    });
}

loadTripFoodOptions();


/* TANGGAL KEBERANGKATAN MINIMAL HARI INI */

if (departureDate) {
    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0];

    departureDate.min = localToday;
}


/* MEMBUAT RINGKASAN PERJALANAN */

function createSummaryItem(label, value) {
    const item = document.createElement('p');
    const strong = document.createElement('strong');

    strong.textContent = label + ': ';
    item.appendChild(strong);
    item.appendChild(document.createTextNode(value || '-'));

    return item;
}


/* PROSES FORMULIR TRIP PLANNER */

if (tripForm) {
    tripForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = visitorName.value.trim();
        const date = departureDate.value;
        const people = Number(visitorCount.value);
        const duration = Number(travelDuration.value);
        const category = travelCategory.value;
        const foodName = travelFood.value;

        const companion = document.querySelector(
            'input[name="travel-companion"]:checked'
        )?.value || 'Teman / Komunitas';


        /* VALIDASI FORM */

        if (!name) {
            alert('Silakan masukkan nama pengunjung.');
            visitorName.focus();
            return;
        }

        if (!date || date < departureDate.min) {
            alert('Silakan pilih tanggal keberangkatan yang benar.');
            departureDate.focus();
            return;
        }

        if (!Number.isInteger(people) || people < 1 || people > 50) {
            alert('Jumlah peserta harus antara 1 sampai 50 orang.');
            visitorCount.focus();
            return;
        }

        if (!foodName) {
            alert('Silakan pilih kuliner yang ingin dicoba.');
            travelFood.focus();
            return;
        }


        /* MENGAMBIL DESTINASI BERDASARKAN KATEGORI */

        const allDestinations = getWebsiteDestinations();

        let matchingDestinations = allDestinations;

        if (category !== 'all') {
            matchingDestinations = allDestinations.filter(
                destination => destination.category === category
            );
        }

        if (matchingDestinations.length === 0) {
            alert('Belum ada destinasi pada kategori tersebut.');
            return;
        }


        /* JUMLAH REKOMENDASI SESUAI DURASI */

        const destinationLimit = {
            2: 2,
            3: 3,
            5: 5
        };

        const selectedDestinations = matchingDestinations.slice(
            0,
            destinationLimit[duration]
        );


        /* MENGAMBIL KULINER YANG DIPILIH */

        const selectedFood = getWebsiteFoods().find(
            food => food.name === foodName
        );

        if (!selectedFood) {
            alert('Data kuliner tidak ditemukan. Periksa kembali bagian kuliner.');
            return;
        }


        /* FORMAT TANGGAL */

        const formattedDate = new Date(date + 'T00:00:00')
            .toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });

        const durationLabel = {
            2: '2 Hari 1 Malam',
            3: '3 Hari 2 Malam',
            5: '5 Hari 4 Malam'
        };


        /* JUDUL HASIL */

        resultTitle.textContent = 'Jelajah Lampung Bersama ' + name;

        resultSubtitle.textContent =
            `${durationLabel[duration]} • ${companion}`;


        /* RINGKASAN PERJALANAN */

        tripSummary.replaceChildren();

        const summaryTitle = document.createElement('h4');
        summaryTitle.textContent = '📋 Ringkasan Perjalanan';

        tripSummary.appendChild(summaryTitle);

        const summaryGrid = document.createElement('div');
        summaryGrid.className = 'trip-summary-grid';

        const summaryData = [
            ['Nama Pengunjung', name],
            ['Tanggal Keberangkatan', formattedDate],
            ['Jumlah Peserta', `${people} orang`],
            ['Durasi', durationLabel[duration]],
            ['Teman Perjalanan', companion],
            ['Anggaran per Orang', travelBudget.value],
            ['Transportasi', travelTransport.value],
            [
                'Kategori Wisata',
                category === 'all'
                    ? 'Semua Kategori'
                    : travelCategory.options[travelCategory.selectedIndex].text
            ],
            [
                'Catatan Tambahan',
                travelNeeds.value.trim() || 'Tidak ada catatan khusus'
            ]
        ];

        summaryData.forEach(([label, value]) => {
            summaryGrid.appendChild(createSummaryItem(label, value));
        });

        tripSummary.appendChild(summaryGrid);


        /* MENAMPILKAN DESTINASI */

        resultDestinations.replaceChildren();

        selectedDestinations.forEach((destination, index) => {
            const card = document.createElement('article');
            card.className = 'result-destination-card';

            const number = document.createElement('span');
            number.className = 'destination-number';
            number.textContent = `Pilihan ${index + 1}`;

            const heading = document.createElement('h4');
            heading.textContent = destination.title;

            const categoryText = document.createElement('span');
            categoryText.className = 'destination-category';
            categoryText.textContent = destination.categoryName;

            const location = document.createElement('p');
            location.className = 'destination-location';
            location.textContent = '📍 ' + destination.location;

            const description = document.createElement('p');
            description.textContent = destination.description;

            card.append(
                number,
                heading,
                categoryText,
                location,
                description
            );


            /* TOMBOL DETAIL DESTINASI */

            if (destination.detailId) {
                const detailButton = document.createElement('button');

                detailButton.type = 'button';
                detailButton.className = 'btn-detail-modal';
                detailButton.textContent = 'Lihat Detail Wisata →';

                detailButton.addEventListener('click', () => {
                    const originalButton = document.querySelector(
                        `.destinasi-card .btn-detail-modal[data-id="${destination.detailId}"]`
                    );

                    if (originalButton) {
                        originalButton.click();
                    }
                });

                card.appendChild(detailButton);
            }

            resultDestinations.appendChild(card);
        });


        /* MENAMPILKAN KULINER */

        resultFood.replaceChildren();

        const foodCard = document.createElement('article');
        foodCard.className = 'result-food-card';

        const foodHeading = document.createElement('h4');
        foodHeading.textContent = selectedFood.name;

        const foodDescription = document.createElement('p');
        foodDescription.textContent = selectedFood.description;

        const foodFlavor = document.createElement('span');
        foodFlavor.textContent = selectedFood.flavor;

        foodCard.append(
            foodHeading,
            foodDescription,
            foodFlavor
        );

        resultFood.appendChild(foodCard);


        /* MENAMPILKAN HASIL */

        tripForm.hidden = true;
        plannerResult.hidden = false;

        plannerResult.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        if (typeof audioSynth !== 'undefined' && audioSynth) {
            audioSynth.playTaloBalakMelody();
        }
    });
}


/* TOMBOL UBAH RENCANA */

if (editTripBtn) {
    editTripBtn.addEventListener('click', () => {
        plannerResult.hidden = true;
        tripForm.hidden = false;

        tripForm.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

 /* ==========================================================================
     8. GLOBAL QUICK SEARCH MODAL (CMD/CTRL + K & BUTTON)
     ========================================================================== */
  const searchTriggerBtn = document.getElementById('search-trigger-btn');
  const searchModal = document.getElementById('search-modal');
  const searchModalClose = document.getElementById('search-modal-close');
  const globalSearchInput = document.getElementById('global-search-input');
  const searchModalResults = document.getElementById('search-modal-results');

  const searchableIndex = [
    { title: 'Pulau Pahawang', type: 'Destinasi Bahari', link: '#destinasi', desc: 'Snorkeling ikan badut nemo, terumbu karang indah, dan pasir timbul di Pesawaran.' },
    { title: 'Teluk Kiluan', type: 'Destinasi Satwa Laut', link: '#destinasi', desc: 'Habitat lumba-lumba hidung botol liar dan kolam batu Laguna Gayau Tanggamus.' },
    { title: 'Pantai Gigi Hiu', type: 'Geowisata', link: '#destinasi', desc: 'Formasi tebing karang runcing purba di Kelumbayan Samudra Hindia.' },
    { title: 'Taman Nasional Way Kambas', type: 'Konservasi', link: '#destinasi', desc: 'Pusat konservasi gajah Sumatera, badak sumatera, dan safari rimba tertua.' },
    { title: 'Danau Ranau & Gn. Seminung', type: 'Wisata Alam', link: '#destinasi', desc: 'Danau vulkanik kedua terbesar di Sumatera dengan hawa sejuk pegunungan.' },
    { title: 'Mahkota Siger Saibatin & Pepadun', type: 'Adat & Budaya', link: '#budaya', desc: 'Perbedaan filosofis mahkota Siger lekuk 7 (Pesisir) dan lekuk 9 (Pedalaman).' },
    { title: 'Kain Tapis Lampung', type: 'Tekstil Pusaka', link: '#budaya', desc: 'Kain tenun kapas bersulam benang emas murni dengan motif kapal Jung Sarat dan hayat.' },
    { title: 'Tari Sigeh Pengaten', type: 'Tarian Adat', link: '#budaya', desc: 'Tarian sakral penyambutan tamu agung dengan persembahan sekapur sirih.' },
    { title: 'Tari Melinting', type: 'Tarian Pusaka', link: '#budaya', desc: 'Tarian bersejarah abad ke-16 karya Ratu Melinting dengan kelincahan gerak kipas.' },
    { title: 'Senjata Terapang & Badik', type: 'Senjata Pusaka', link: '#budaya', desc: 'Keris bangsawan hulu burung garuda dan badik pusaka pertahanan ksatria Lampung.' },
    { title: 'Rumah Adat Nuwou Sesat', type: 'Arsitektur Adat', link: '#budaya', desc: 'Struktur panggung kayu ulin tahan gempa dengan tangga Ijan Geladak bercatuk gajah.' },
    { title: 'Tradisi Nyeruit Lampung', type: 'Kuliner Autentik', link: '#kuliner', desc: 'Makan bersama ikan bakar dicampur sambal terasi, rampai, dan tempoyak durian.' },
    { title: 'Gulai Taboh', type: 'Kuliner Khas', link: '#kuliner', desc: 'Gulai santan kental khas dengan ikan asap iwa tapa pesisir atau rebung manis.' },
    { title: 'Kopi Robusta Liwa & Ulubelu', type: 'Kuliner & Minuman', link: '#kuliner', desc: 'Kopi robusta beraroma cokelat hitam dan rempah khas tanah vulkanik Bukit Barisan.' },
    { title: 'Kerajaan Paksi Pak Sekala Brak', type: 'Sejarah Asal Usul', link: '#sejarah', desc: 'Asal usul nenek moyang suku bangsa Lampung di kaki Gunung Pesagi.' },
    { title: 'Falsafah Piil Pesenggiri', type: 'Filosofi Hidup', link: '#filosofi', desc: '5 pilar kehormatan: Piil Pesenggiri, Juluk Adek, Nemui Nyimah, Nengah Nyappur, Sakai Sambayan.' },
    { title: 'Aksara Had Lampung (Ka-Ga-Nga)', type: 'Aksara Tradisional', link: '#aksara', desc: '20 kelabai surat huruf induk kuno Lampung turunan aksara Pallawa Brahmi.' }
  ];

  function openSearchModal() {
    if (searchModal) {
      searchModal.classList.add('active');
      searchModal.setAttribute('aria-hidden', 'false');
      if (globalSearchInput) {
        globalSearchInput.value = '';
        globalSearchInput.focus();
      }
      renderSearchResults('');
    }
  }

  function closeSearchModal() {
    if (searchModal) {
      searchModal.classList.remove('active');
      searchModal.setAttribute('aria-hidden', 'true');
    }
  }

  function renderSearchResults(query) {
    if (!searchModalResults) return;
    const cleanQ = query.trim().toLowerCase();

    if (cleanQ.length < 2) {
      searchModalResults.innerHTML = '<p class="search-placeholder-msg">Ketik minimal 2 huruf untuk mulai mencari di seluruh khazanah Lampung.</p>';
      return;
    }

    const filtered = searchableIndex.filter(item => {
      return item.title.toLowerCase().includes(cleanQ) ||
             item.desc.toLowerCase().includes(cleanQ) ||
             item.type.toLowerCase().includes(cleanQ);
    });

    if (filtered.length === 0) {
      searchModalResults.innerHTML = '<p class="search-placeholder-msg">Tidak ada hasil yang cocok dengan kata pencarianmu.</p>';
      return;
    }

    let html = '';
    filtered.forEach(f => {
      html += `
        <a href="${f.link}" class="search-result-item" data-link="${f.link}">
          <span style="font-size:0.7rem; font-weight:700; color:var(--color-gold-dark); text-transform:uppercase;">${f.type}</span>
          <h4>${f.title}</h4>
          <p>${f.desc}</p>
        </a>
      `;
    });

    searchModalResults.innerHTML = html;

    // Attach click listeners to close modal and navigate
    searchModalResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        closeSearchModal();
      });
    });
  }

  if (searchTriggerBtn) searchTriggerBtn.addEventListener('click', openSearchModal);
  if (searchModalClose) searchModalClose.addEventListener('click', closeSearchModal);

  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
  }

  // Keyboard shortcut: Cmd + K or Ctrl + K
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      closeSearchModal();
      closeDetailModal();
      closeDrawer();
    }
  });

  /* ==========================================================================
     9. SCROLL SPY & NAVBAR ACTIVE STATE
     ========================================================================== */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.pageYOffset + 180;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });

    /* Pemutar Musik MP3 Latar (On / Off) */
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const bgMusic = document.getElementById('bg-music');

  if (musicToggleBtn && bgMusic) {
    let isPlaying = false;

    // Ikon saat berputar (nyala)
    const iconPlaying = `
      <svg class="music-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </svg>
    `;

    // Ikon saat mati (pause)
    const iconPaused = `
      <svg class="music-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18V5l12-2v13"></path>
        <circle cx="6" cy="18" r="3"></circle>
        <circle cx="18" cy="16" r="3"></circle>
      </svg>
    `;

    musicToggleBtn.addEventListener('click', () => {
      if (!isPlaying) {
        bgMusic.play().then(() => {
          isPlaying = true;
          musicToggleBtn.classList.add('playing');
          musicToggleBtn.innerHTML = iconPlaying;
          musicToggleBtn.setAttribute('title', 'Matikan Musik');
        }).catch(err => {
          console.warn('Gagal memutar audio:', err);
          alert('Pastikan file MP3 bernama "musik-lampung.mp3" sudah ada di folder website kamu ya!');
        });
      } else {
        bgMusic.pause();
        isPlaying = false;
        musicToggleBtn.classList.remove('playing');
        musicToggleBtn.innerHTML = iconPaused;
        musicToggleBtn.setAttribute('title', 'Nyalakan Musik');
      }
    });
  }

    /* Switcher Gambar Siger Saibatin vs Pepadun */
  const sigerCards = document.querySelectorAll('.siger-mini-card');
  const viewSaibatin = document.getElementById('siger-view-saibatin');
  const viewPepadun = document.getElementById('siger-view-pepadun');
  const captionTitle = document.getElementById('siger-caption-title');
  const captionText = document.getElementById('siger-caption-text');

  if (sigerCards.length > 0) {
    sigerCards.forEach(card => {
      card.addEventListener('click', () => {
        const type = card.getAttribute('data-siger');

        // Pindahkan kelas aktif
        sigerCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        // Ganti tampilan gambar dan caption
        if (type === 'saibatin') {
          if (viewSaibatin) viewSaibatin.style.display = 'block';
          if (viewPepadun) viewPepadun.style.display = 'none';
          if (captionTitle) captionTitle.textContent = 'Mahkota Siger Saibatin (Pesisir):';
          if (captionText) captionText.textContent = 'Berlekuk 7 pucuk melambangkan 7 jenjang kepemimpinan adat dari Sekala Brak dengan siluet ramping dan juntaian ronce melati.';
        } else if (type === 'pepadun') {
          if (viewSaibatin) viewSaibatin.style.display = 'none';
          if (viewPepadun) viewPepadun.style.display = 'block';
          if (captionTitle) captionTitle.textContent = 'Mahkota Siger Pepadun (Pedalaman):';
          if (captionText) captionText.textContent = 'Berlekuk 9 pucuk melambangkan 9 marga agung Abung Siwo Mego dengan lekuk menyerupai perahu kuno nan megah.';
        }
      });
    });
  }

    /* Klik kartu → ganti foto (Tapis, Tarian, Senjata) */
  document.querySelectorAll('.budaya-panel').forEach(panel => {
    const img = panel.querySelector('.foto-utama');
    const judul = panel.querySelector('.foto-judul');
    const caption = panel.querySelector('.foto-caption');
    const cards = panel.querySelectorAll('[data-foto]');
    if (!img || cards.length === 0) return;

    const pilih = (card) => {
      cards.forEach(c => c.classList.remove('terpilih'));
      card.classList.add('terpilih');

      img.classList.add('ganti');            // pudar dulu
      setTimeout(() => {
        img.src = card.dataset.foto;         // ganti foto
        img.alt = card.dataset.judul || '';
        img.classList.remove('ganti');       // muncul lagi
      }, 200);

      if (judul && card.dataset.judul) judul.textContent = card.dataset.judul + ':';
      if (caption && card.dataset.caption) caption.textContent = card.dataset.caption;
    };

    cards.forEach(card => card.addEventListener('click', () => pilih(card)));
    pilih(cards[0]);
  });
});
