// Cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function animateCursor() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateCursor);
  })();
  document.querySelectorAll('a, button, .project-card, .process-step').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px'; cursor.style.height = '20px';
      ring.style.width = '50px'; ring.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '12px'; cursor.style.height = '12px';
      ring.style.width = '36px'; ring.style.height = '36px';
    });
  });

  // Fade in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 80);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Active nav
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
    });
  });

  // ===== IMAGE UPLOAD — PHOTO PROFIL =====
  function handlePhotoUpload(input, imgId, placeholderId) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.getElementById(imgId);
      img.src = e.target.result;
      img.classList.add('loaded');
      const ph = document.getElementById(placeholderId);
      if (ph) ph.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  // ===== IMAGE UPLOAD — THUMBNAILS PROJETS =====
  function handleThumbUpload(input, projectId) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.getElementById('thumb-img-' + projectId);
      img.src = e.target.result;
      img.style.display = 'block';
      const label = document.getElementById('thumb-label-' + projectId);
      if (label) label.style.display = 'none';
      // Sync also in modal hero if same project is open
      if (currentProjectId === projectId) {
        const heroImg = document.getElementById('modalHeroImg');
        if (!heroImg.classList.contains('loaded')) {
          heroImg.src = e.target.result;
          heroImg.classList.add('loaded');
          document.getElementById('modalHeroPlaceholder').style.display = 'none';
        }
      }
    };
    reader.readAsDataURL(file);
  }

  // ===== MODAL HERO IMAGE =====
  function handleModalHeroUpload(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.getElementById('modalHeroImg');
      img.src = e.target.result;
      img.classList.add('loaded');
      document.getElementById('modalHeroPlaceholder').style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  // ===== GALLERY UPLOAD =====
  function handleGalleryUpload(input, idx) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.getElementById('gallery-img-' + idx);
      img.src = e.target.result;
      img.classList.add('loaded');
      document.getElementById('gallery-ph-' + idx).style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  // ===== PROJECT MODAL =====
  const projectData = {
    p1: {
      label: 'PROJECT 01',
      genre: 'Narratif / Action',
      engine: 'Unreal Engine 5',
      heroImg: "Adahy/Adahy_Hero_Projet.png",
      galleryImgs: [
        "Adahy/Adahy_Miniature_1.png",
        "Adahy/Adahy_Miniature_2.png",
        "Adahy/Adahy_Miniature_3.png",
        "Adahy/Adahy_Miniature_4.png",
        "Adahy/Capture d'écran 2026-05-17 122420.png",
        "Adahy/Capture d'écran 2026-05-17 154808.png",
        "Adahy/Capture d'écran 2026-05-25 174007.png",
        "Adahy/Capture d'écran 2026-05-25 174043.png",
        "Adahy/Capture d'écran 2026-06-05 185403.png",
        "Adahy/Capture d'écran 2026-06-05 185410.png"
      ],
      title: 'Adahy Valley of Ashes',
      desc: `Adahy Valley of Ashes est un jeu d'Action infiltration à la troisième personne dans lequel vous incarnez Adahy, une jeune femme iroquoise qui a vu son village se faire détruire par un Raid viking aux alentours de l'an mille. Aidée par le grand Esprit de la nature, Adahy entame une expédition vengeresse dans le but de sauver son enfant désigné comme étant l'élu des Esprits et lueur d'espoir pour son peuple dans cette période sombre.`,
      tags: ['Jeu Solo', 'Narrative', 'Blockout', 'Playtested', 'Infiltration', 'TPS']
    },
    p2: {
      label: 'PROJECT 02',
      genre: 'Clicker / Mobile',
      engine: 'Unity',
      heroImg: "Cooking clicker/Cooking Clicker_Hero_Projet.png",
      galleryImgs: [
        "Cooking clicker/Cooking_Clicker_Miniature_1.png",
        "Cooking clicker/Cooking_Clicker_Miniature_2.png"
      ],
      title: 'Coocking Clicker',
      desc: `Coocking Clicker est un jeu mobile où le joueur gère un restaurant où il cuisine pour des animaux avec une viande assez spéciale. Un jeu idle/clicker avec une progression de restaurant et des mécaniques de gestion.`,
      tags: ['Clicker', 'Mobile', 'Idle', 'Gestion']
    },
    p3: {
      label: 'PROJECT 03',
      genre: '2D — Exploration',
      engine: 'Unity',
      heroImg: "Darkest Delight/Hero et Bannière Darkest Delight.png",
      galleryImgs: [
        "Darkest Delight/Capture d'écran 2026-06-05 161726.png"
      ],
      title: 'Darkest Delight',
      desc: `Suite à un cauchemar qui la désigne comme adulte, Choucha est envoyée pour la première fois par Baba Drioma à l'extérieur du village pour récupérer du bois, et ainsi alimenter le Foyer qui les maintient dans leur apparence pacifique. Dernier espoir de son village depuis la disparition du Vieux Domovoï lors de sa dernière excursion, Choucha doit reprendre son rôle d'éclaireuse. Affrontant sa peur de l'Obscurité et des monstres qui l'habitent, Choucha va se familiariser avec le monde extérieur et redoubler d'ingéniosité pour réchapper à ses dangers.`,
      tags: ['2D Platformer', 'Exploration', 'Terrain', 'Narrative', 'Indie']
    },
    p4: {
      label: 'PROJECT 04',
      genre: 'Narratif',
      engine: 'Unreal Engine',
      heroImg: "Velvet Express/Bannière et Hero Velvet Express.jpg",
      galleryImgs: [
        "Velvet Express/Capture d'écran 2025-05-28 141029.png",
        "Velvet Express/Capture d'écran 2025-05-28 141056.png",
        "Velvet Express/Capture d'écran 2025-05-28 141223.png",
        "Velvet Express/Capture d'écran 2025-05-28 141247.png",
        "Velvet Express/Capture d'écran 2025-05-28 141330.png",
        "Velvet Express/Capture d'écran 2025-05-28 141401.png",
        "Velvet Express/Capture d'écran 2025-06-02 151431.png",
        "Velvet Express/Capture d'écran 2025-06-02 154815.png",
        "Velvet Express/Capture d'écran 2025-06-02 155237.png",
        "Velvet Express/Capture d'écran 2025-06-03 131618.png",
        "Velvet Express/Capture d'écran 2025-06-03 131720.png"
      ],
      title: 'Velvet Express',      desc: `Velvet Express est un jeu narratif et d'exploration à défilement horizontal dans lequel le joueur incarne un petit garçon qui se réveille hors de sa cabine, à bord d'un train étrange. Ce voyage, qui devait simplement le mener chez ses grands-parents, prend une tournure plus sombre et symbolique : son doudou a disparu, il n'a pas son billet sur lui, et les contrôleurs rôdent. Ce périple devient un rêve, ou un cauchemar dans lequel l'enfant projette ses angoisses face à un monde qu'il ne comprend plus. À travers des décors oniriques, parfois absurdes, souvent troublants, le joueur explore une métaphore du passage brutal de l'enfance à l'adolescence, suite à la perte brutale des parents.`,
      tags: ['Narratif', 'Exploration', '2.5D', 'Side-Scroller', 'Unreal Engine']
    }
  };

  let currentProjectId = null;
  const projectNotes = {};

  function openProject(id) {
    const data = projectData[id];
    if (!data) return;
    currentProjectId = id;

    document.getElementById('modalLabel').textContent = data.label;
    document.getElementById('modalGenre').textContent = data.genre;
    document.getElementById('modalEngine').textContent = data.engine;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;

    // Tags
    const tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = data.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');

    // Notes
    document.getElementById('modalNotes').value = projectNotes[id] || '';
    document.getElementById('modalNotes').oninput = function() { projectNotes[id] = this.value; };

    // Hero image — use embedded image from data, fallback to thumb
    const heroImg = document.getElementById('modalHeroImg');
    const heroPh = document.getElementById('modalHeroPlaceholder');
    const thumbImg = document.getElementById('thumb-img-' + id);
    const heroSrc = data.heroImg || (thumbImg && thumbImg.style.display !== 'none' && thumbImg.src ? thumbImg.src : null);
    if (heroSrc) {
      heroImg.src = heroSrc;
      heroImg.classList.add('loaded');
      heroPh.style.display = 'none';
    } else {
      heroImg.src = '';
      heroImg.classList.remove('loaded');
      heroPh.style.display = '';
    }

    // Gallery — dynamic rendering
    const galleryEl = document.getElementById('modalGallery');
    galleryEl.innerHTML = '';
    if (data.galleryImgs && data.galleryImgs.length > 0) {
      data.galleryImgs.forEach((src, idx) => {
        const item = document.createElement('div');
        item.className = 'modal-gallery-item';
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Screenshot ' + (idx + 1);
        img.className = 'loaded';
        item.appendChild(img);
        galleryEl.appendChild(item);
      });
    }

    document.getElementById('modalOverlay').classList.add('open');
    document.getElementById('projectModal').classList.add('open');
    document.getElementById('projectModal').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.getElementById('projectModal').classList.remove('open');
    document.body.style.overflow = '';
    currentProjectId = null;
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProject();
  });
