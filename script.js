// ==========================================
// 1. AMBIENT CURSOR LAMP, SPOTLIGHT & 3D TILT
// ==========================================
const cursorLamp = document.getElementById('cursor-lamp');

window.addEventListener('mousemove', (e) => {
  if (cursorLamp) {
    cursorLamp.style.setProperty('--cursor-x', `${e.clientX}px`);
    cursorLamp.style.setProperty('--cursor-y', `${e.clientY}px`);
  }
});

function attachInteractiveCardEffects() {
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      if (card.classList.contains('tilt-card')) {
        const rotateX = ((y / rect.height) - 0.5) * -8;
        const rotateY = ((x / rect.width) - 0.5) * 8;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card')) {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      }
    });
  });
}

attachInteractiveCardEffects();

// ==========================================
// 2. HERO TYPING ROLE ANIMATION
// ==========================================
const roles = [
  'Ethical Hacking',
  'Network Traffic Analysis',
  'Penetration Testing',
  'Linux Infrastructure',
  'OSINT & Reconnaissance'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-role');

function runTypingLoop() {
  if (!typingEl) return;
  const currentWord = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
    typingEl.textContent = currentWord.substring(0, charIndex);
  } else {
    charIndex++;
    typingEl.textContent = currentWord.substring(0, charIndex);
  }

  let delay = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === currentWord.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(runTypingLoop, delay);
}

runTypingLoop();

// ==========================================
// 3. SLIDING PILL NAVIGATION & SCROLL PARALLAX
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const indicator = document.getElementById('nav-indicator');
const heroContent = document.getElementById('hero-content');

function setActiveNav(sectionId) {
  let activeLink = null;

  navLinks.forEach(link => {
    if (link.dataset.section === sectionId) {
      link.classList.remove('text-[#96928A]');
      link.classList.add('text-[#111110]');
      activeLink = link;
    } else {
      link.classList.remove('text-[#111110]');
      link.classList.add('text-[#96928A]');
    }
  });

  if (activeLink && indicator) {
    indicator.style.left = `${activeLink.offsetLeft}px`;
    indicator.style.width = `${activeLink.offsetWidth}px`;
  }
}

function handleScrollEffects() {
  const scrollPos = window.scrollY + window.innerHeight / 3;
  let currentSection = 'home';

  sections.forEach(section => {
    const id = section.getAttribute('id');
    if (!['home', 'about', 'portfolio', 'contact'].includes(id)) return;
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentSection = id;
    }
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
    currentSection = 'contact';
  }

  setActiveNav(currentSection);

  // Subtle Hero Scroll Parallax
  if (heroContent && window.scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${window.scrollY * 0.22}px)`;
    heroContent.style.opacity = Math.max(0.15, 1 - window.scrollY / 650);
  }
}

window.addEventListener('load', handleScrollEffects);
window.addEventListener('resize', () => {
  handleScrollEffects();
  renderCarousel();
});
window.addEventListener('scroll', handleScrollEffects);
navLinks.forEach(link => {
  link.addEventListener('click', () => setActiveNav(link.dataset.section));
});

// ==========================================
// 4. SCROLL REVEAL OBSERVER
// ==========================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ==========================================
// 5. DATA LABS & PROJECTS
// ==========================================
const workItems = {
  labs: [
    {
      key: 'lab1',
      code: 'LAB // 01',
      tag: 'VIRTUALIZATION',
      title: 'Kali Linux & Ethical Hacking Lab',
      summary: 'Configured Kali Linux in VirtualBox to explore ethical hacking toolsets and penetration testing workflows.',
      cmd: '$ virtualbox --startvm "Kali-Lab"',
      tech: 'Kali Linux • VirtualBox',
      points: [
        'Deployed and configured a virtualized Kali Linux workstation using Oracle VirtualBox.',
        'Explored core ethical hacking toolkits, Linux terminal utilities, and system directory structures.',
        'Practiced fundamental penetration testing phases and safe lab isolation procedures.'
      ]
    },
    {
      key: 'lab2',
      code: 'LAB // 02',
      tag: 'RECONNAISSANCE',
      title: 'Open Source Intelligence (OSINT)',
      summary: 'Conducted passive information gathering and public attack-surface exploration using Shodan.io.',
      cmd: '$ shodan search --fields ip_str,port',
      tech: 'Shodan.io • OSINT',
      points: [
        'Explored Shodan.io search filters to analyze publicly exposed services, open ports, and banners.',
        'Practiced passive information gathering and reconnaissance techniques without intrusive scanning.',
        'Learned how publicly accessible metadata impacts organizational attack surfaces.'
      ]
    },
    {
      key: 'lab3',
      code: 'LAB // 03',
      tag: 'WEB SECURITY',
      title: 'WordPress Penetration Testing Lab',
      summary: 'Built an isolated local WordPress target on Ubuntu Server connected to Kali Linux over a virtual network.',
      cmd: '[Kali] ──► [Virtual Net] ──► [Ubuntu WP]',
      tech: 'Ubuntu Server • Kali • WordPress',
      points: [
        'Provisioned a local WordPress target instance running on Ubuntu Server.',
        'Configured host-only/internal virtual networking between Kali Linux and Ubuntu Server.',
        'Practiced web application security fundamentals and vulnerability assessment in a controlled sandbox.'
      ]
    },
    {
      key: 'lab4',
      code: 'LAB // 04',
      tag: 'PACKET ANALYSIS',
      title: 'Network Traffic Analysis',
      summary: 'Captured and inspected live network packets with Wireshark, focusing on DNS queries and TCP handshakes.',
      cmd: 'filter: dns || http || tcp.flags.syn==1',
      tech: 'Wireshark • DNS • TCP/IP',
      points: [
        'Captured live network packets using Wireshark across local virtual interfaces.',
        'Filtered and inspected DNS query/response packets and clear-text HTTP traffic.',
        'Analyzed protocol headers and packet flow behavior to understand network communication.'
      ]
    }
  ],
  projects: [
    {
      key: 'proj1',
      code: 'PROJECT // 01',
      tag: 'NETWORK PROGRAMMING',
      title: 'Network Client-Proxy-Web Server',
      summary: 'Multi-tier client, proxy, and web server architecture handling TCP, UDP, and HTTP communication in Python.',
      cmd: 'Client ◄──(TCP/UDP)──► Proxy ◄──► Server',
      tech: 'Python • TCP • UDP • HTTP',
      points: [
        'Built a multi-node network application consisting of a Client, Proxy Server, and Web Server.',
        'Implemented socket programming using TCP and UDP protocols to route HTTP requests and responses.',
        'Tested packet forwarding, latency, and connection handling across local ports.'
      ]
    },
    {
      key: 'proj2',
      code: 'PROJECT // 02',
      tag: 'INFRASTRUCTURE',
      title: 'Internal Server Infrastructure Simulation',
      summary: 'Simulated an internal Linux server environment on Debian Linux with secure remote SSH administration.',
      cmd: '$ ssh admin@debian-internal -p 22',
      tech: 'Debian Linux • SSH • VirtualBox',
      points: [
        'Configured an internal server environment running Debian Linux inside VirtualBox.',
        'Set up and hardened remote administrative access via OpenSSH.',
        'Managed Linux user permissions, network interfaces, and core system services.'
      ]
    },
    {
      key: 'proj3',
      code: 'PROJECT // 03',
      tag: 'WEB ENGINEERING',
      title: 'Student Management Web Application',
      summary: 'Developed a full CRUD web application for managing student academic records using Laravel and MySQL.',
      cmd: '$ php artisan serve • MySQL DB',
      tech: 'Laravel • PHP • MySQL',
      points: [
        'Designed relational database schemas in MySQL for student academic data management.',
        'Built full Create, Read, Update, and Delete (CRUD) features using Laravel MVC architecture.',
        'Implemented form validation and structured backend routing in PHP.'
      ]
    },
    {
      key: 'proj4',
      code: 'PROJECT // 04',
      tag: 'EMBEDDED & IoT',
      title: 'ESP32-Based IoT Project',
      summary: 'Designed and programmed a Wi-Fi-enabled embedded prototype integrating ESP32 and electronic sensors.',
      cmd: 'WiFi.begin(SSID, PASS); // ESP32',
      tech: 'ESP32 • Wi-Fi • Electronics',
      points: [
        'Integrated ESP32 microcontroller hardware with electronic components and sensors.',
        'Configured wireless Wi-Fi connectivity for real-time data transmission.',
        'Tested hardware-software communication and embedded system reliability.'
      ]
    }
  ]
};

let currentCategory = 'labs';
let currentViewMode = 'carousel';
let currentAngle = -18;
let isHoverPaused = false;
let isManualPaused = false;
let isDragging = false;
let dragStartX = 0;
let dragMoved = false;

// ==========================================
// 6. RENDER 3D ROTATING CYLINDER CAROUSEL
// ==========================================
const stage = document.getElementById('carousel-stage');
const viewport = document.getElementById('carousel-viewport');

function getCylinderRadius() {
  return window.innerWidth < 640 ? 205 : 285;
}

function renderCarousel() {
  if (!stage) return;
  const items = workItems[currentCategory];
  const radius = getCylinderRadius();

  stage.innerHTML = items.map((item, idx) => {
    const angle = idx * 90;
    return `
      <div onclick="if(!dragMoved) openDetailModal('${item.key}')"
           style="transform: rotateY(${angle}deg) translateZ(${radius}px);"
           class="carousel-item spotlight-card bg-[#171715]/95 backdrop-blur-md border border-[#2C2C28] hover:border-[#D4713B] rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between cursor-pointer">
        <div>
          <div class="flex items-center justify-between font-mono text-[11px] text-[#96928A] pb-3.5 border-b border-[#242420]">
            <span class="text-[#D4713B] font-semibold">${item.code}</span>
            <span>${item.tag}</span>
          </div>
          <h3 class="display-font text-lg font-bold text-[#EDE9E0] mt-4 leading-snug">${item.title}</h3>
          <p class="text-[#96928A] text-xs mt-2.5 leading-relaxed">${item.summary}</p>
          <div class="mt-4 p-2.5 rounded-lg bg-[#111110] border border-[#242420] font-mono text-[11px] text-[#B5B0A6] truncate">
            ${item.cmd}
          </div>
        </div>
        <div class="pt-3.5 border-t border-[#242420] flex items-center justify-between">
          <span class="font-mono text-[11px] text-[#96928A]">${item.tech}</span>
          <span class="font-mono text-[11px] text-[#D4713B]">Details ↗</span>
        </div>
      </div>
    `;
  }).join('');

  attachInteractiveCardEffects();
  updateStageTransform();
}

function updateStageTransform() {
  if (!stage) return;
  const radius = getCylinderRadius();
  stage.style.transform = `translateZ(-${radius}px) rotateY(${currentAngle}deg)`;
}

function animateCarousel() {
  if (currentViewMode === 'carousel' && !isHoverPaused && !isManualPaused && !isDragging) {
    currentAngle -= 0.42;
    updateStageTransform();
  }
  requestAnimationFrame(animateCarousel);
}

function rotateCarousel(direction) {
  const snapped = Math.round(currentAngle / 90) * 90;
  currentAngle = snapped + direction * 90;
  stage.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
  updateStageTransform();
  setTimeout(() => {
    if (stage) stage.style.transition = 'none';
  }, 660);
}

function toggleCarouselPause() {
  isManualPaused = !isManualPaused;
  const btn = document.getElementById('pause-toggle-btn');
  if (btn) {
    btn.textContent = isManualPaused ? 'Resume Spin' : 'Pause Spin';
  }
}

if (viewport) {
  viewport.addEventListener('mouseenter', () => { isHoverPaused = true; });
  viewport.addEventListener('mouseleave', () => { isHoverPaused = false; isDragging = false; });

  viewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    stage.style.transition = 'none';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 4) dragMoved = true;
    currentAngle += dx * 0.45;
    dragStartX = e.clientX;
    updateStageTransform();
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  viewport.addEventListener('touchstart', (e) => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.touches[0].clientX;
    stage.style.transition = 'none';
  }, { passive: true });

  viewport.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - dragStartX;
    if (Math.abs(dx) > 4) dragMoved = true;
    currentAngle += dx * 0.5;
    dragStartX = e.touches[0].clientX;
    updateStageTransform();
  }, { passive: true });

  viewport.addEventListener('touchend', () => {
    isDragging = false;
  });
}

// ==========================================
// 7. RENDER 3D TILT & 180° FLIP GRID
// ==========================================
function renderFlipGrid() {
  const grid = document.getElementById('grid-view');
  if (!grid) return;
  const items = workItems[currentCategory];

  grid.innerHTML = items.map((item) => `
    <div class="flip-wrapper" id="flip-${item.key}">
      <div class="flip-inner">
        <!-- FRONT FACE -->
        <div class="flip-face spotlight-card tilt-card bg-[#161614] border border-[#262622] hover:border-[#3A3A34] rounded-2xl p-7 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between font-mono text-xs text-[#96928A] pb-4 border-b border-[#22221F]">
              <span class="text-[#D4713B]">${item.code}</span>
              <span>${item.tag}</span>
            </div>
            <h3 class="display-font text-xl font-bold text-[#EDE9E0] mt-4">${item.title}</h3>
            <p class="text-[#96928A] text-sm mt-2.5 leading-relaxed">${item.summary}</p>
            <div class="mt-4 p-3 rounded-lg bg-[#111110] border border-[#22221F] font-mono text-xs text-[#B5B0A6]">
              ${item.cmd}
            </div>
          </div>
          <div class="pt-4 border-t border-[#22221F] flex items-center justify-between">
            <span class="font-mono text-xs text-[#96928A]">${item.tech}</span>
            <button onclick="toggleFlipCard('flip-${item.key}')" class="px-3.5 py-1.5 rounded-lg bg-[#20201D] hover:bg-[#D4713B] text-[#EDE9E0] hover:text-[#111110] font-mono text-xs font-medium transition-colors">
              Putar 180° ↻
            </button>
          </div>
        </div>

        <!-- BACK FACE (180° ROTATED) -->
        <div class="flip-face flip-back bg-[#1B1A17] border border-[#D4713B]/50 rounded-2xl p-7 flex flex-col justify-between shadow-[0_20px_50px_rgba(212,113,59,0.15)]">
          <div>
            <div class="flex items-center justify-between font-mono text-xs pb-4 border-b border-[#2A2924]">
              <span class="text-[#D4713B]">TECHNICAL BREAKDOWN</span>
              <span class="text-[#6E9E82]">${item.code}</span>
            </div>
            <h4 class="display-font text-lg font-bold text-[#EDE9E0] mt-4">${item.title}</h4>
            <ul class="mt-3 space-y-2 text-xs sm:text-sm text-[#B5B0A6] list-disc pl-4 leading-relaxed">
              ${item.points.map(pt => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
          <div class="pt-4 border-t border-[#2A2924] flex items-center justify-between">
            <button onclick="openDetailModal('${item.key}')" class="font-mono text-xs text-[#D4713B] hover:underline">
              Expand Full View ↗
            </button>
            <button onclick="toggleFlipCard('flip-${item.key}')" class="px-3.5 py-1.5 rounded-lg bg-[#EDE9E0] text-[#111110] font-mono text-xs font-semibold transition-colors">
              ↺ Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  attachInteractiveCardEffects();
}

function toggleFlipCard(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('is-flipped');
}

function switchWorkCategory(cat) {
  currentCategory = cat;
  currentAngle = -18;

  const btnLabs = document.getElementById('cat-labs');
  const btnProj = document.getElementById('cat-projects');

  if (cat === 'labs') {
    btnLabs.classList.add('bg-[#EDE9E0]', 'text-[#111110]');
    btnLabs.classList.remove('text-[#96928A]');
    btnProj.classList.remove('bg-[#EDE9E0]', 'text-[#111110]');
    btnProj.classList.add('text-[#96928A]');
  } else {
    btnProj.classList.add('bg-[#EDE9E0]', 'text-[#111110]');
    btnProj.classList.remove('text-[#96928A]');
    btnLabs.classList.remove('bg-[#EDE9E0]', 'text-[#111110]');
    btnLabs.classList.add('text-[#96928A]');
  }

  renderCarousel();
  renderFlipGrid();
}

function switchViewMode(mode) {
  currentViewMode = mode;
  const cView = document.getElementById('carousel-view');
  const gView = document.getElementById('grid-view');
  const btnC = document.getElementById('mode-carousel');
  const btnG = document.getElementById('mode-grid');

  if (mode === 'carousel') {
    cView.classList.remove('hidden');
    gView.classList.add('hidden');
    btnC.classList.add('bg-[#D4713B]', 'text-[#111110]');
    btnC.classList.remove('text-[#96928A]');
    btnG.classList.remove('bg-[#D4713B]', 'text-[#111110]');
    btnG.classList.add('text-[#96928A]');
  } else {
    cView.classList.add('hidden');
    gView.classList.remove('hidden');
    btnG.classList.add('bg-[#D4713B]', 'text-[#111110]');
    btnG.classList.remove('text-[#96928A]');
    btnC.classList.remove('bg-[#D4713B]', 'text-[#111110]');
    btnC.classList.add('text-[#96928A]');
  }
}

renderCarousel();
renderFlipGrid();
requestAnimationFrame(animateCarousel);

// ==========================================
// 8. MODALS (TECHNICAL DETAILS & ATS CV)
// ==========================================
function openDetailModal(key) {
  const allItems = [...workItems.labs, ...workItems.projects];
  const item = allItems.find(x => x.key === key);
  if (!item) return;

  document.getElementById('modal-badge').textContent = `${item.code} • ${item.tag}`;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-tech').textContent = `Stack / Tools: ${item.tech}`;

  const list = document.getElementById('modal-points');
  list.innerHTML = item.points.map(pt => `<li>${pt}</li>`).join('');

  document.getElementById('detail-modal').classList.remove('hidden');
}

function openCvModal() {
  document.getElementById('cv-modal').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

window.addEventListener('click', (e) => {
  if (e.target.id === 'detail-modal') closeModal('detail-modal');
  if (e.target.id === 'cv-modal') closeModal('cv-modal');
});

// ==========================================
// 9. DIRECT MESSAGE FORM & VISITOR NOTES
// ==========================================
async function sendMessage() {
  const name = document.getElementById('msg-name').value.trim();
  const email = document.getElementById('msg-email').value.trim();
  const body = document.getElementById('msg-body').value.trim();
  const feedback = document.getElementById('msg-feedback');
  const btn = document.getElementById('send-msg-btn');

  if (!name || !email || !body) {
    feedback.textContent = 'Please fill in all fields first.';
    feedback.classList.remove('hidden', 'text-[#6E9E82]');
    feedback.classList.add('text-[#D4713B]');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';

  try {
    const response = await fetch('https://formsubmit.co/ajax/dedysetiawibowo@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: body,
        _subject: `Portfolio Inquiry from ${name}`
      })
    });

    if (response.ok) {
      feedback.textContent = `Message sent to Dedy's inbox. Thank you, ${name}.`;
      feedback.classList.remove('hidden', 'text-[#D4713B]');
      feedback.classList.add('text-[#6E9E82]');
      document.getElementById('msg-name').value = '';
      document.getElementById('msg-email').value = '';
      document.getElementById('msg-body').value = '';
    } else {
      throw new Error('Request failed');
    }
  } catch (err) {
    window.location.href = `mailto:dedysetiawibowo@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(body)}`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }
}

function addComment() {
  const name = document.getElementById('comment-name').value.trim();
  const text = document.getElementById('comment-text').value.trim();
  if (!name || !text) return;

  const list = document.getElementById('comment-list');
  const div = document.createElement('div');
  div.className = 'p-3.5 bg-[#111110] rounded-xl border border-[#242420]';
  div.innerHTML = `<p class="font-mono text-xs text-[#D4713B]">${name}</p><p class="text-[#B5B0A6] text-xs mt-1 leading-relaxed">${text}</p>`;
  list.prepend(div);

  const count = document.getElementById('comment-count');
  count.textContent = parseInt(count.textContent) + 1;
  document.getElementById('comment-name').value = '';
  document.getElementById('comment-text').value = '';
}