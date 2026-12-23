// --- PROJECTS DATA ---
const projects = [
    {
        title: "Spotify Web Player Clone",
        category: "frontend",
        description: "Responsive single-file Spotify UI clone featuring live search filtering, playback controls, progress seeking, volume slider, liked songs library, and Web Audio API sound synthesis.",
        tech: ["HTML5", "CSS3", "JavaScript", "Web Audio API"],
        github: "https://github.com",
        live: "#"
    },
    {
        title: "Personal Developer Portfolio",
        category: "frontend",
        description: "Fast, zero-dependency portfolio website with dark/light theme toggle, dynamic project filtering, email copy utility, and recruiter contact form.",
        tech: ["HTML", "CSS", "ES6 JavaScript"],
        github: "https://github.com",
        live: "#"
    },
    {
        title: "Java Full Stack Task Manager",
        category: "fullstack",
        description: "RESTful web application built with Spring Boot backend, MySQL persistence, and responsive frontend for managing daily tasks and user workflows.",
        tech: ["Java", "Spring Boot", "MySQL", "REST API"],
        github: "https://github.com",
        live: "#"
    },
    {
        title: "Core Java & DSA Practice Suite",
        category: "java",
        description: "Collection of object-oriented Java programs, Scanner-based console utilities (like Prime number checker), and Data Structures & Algorithms solutions.",
        tech: ["Java", "OOP", "DSA"],
        github: "https://github.com",
        live: "#"
    }
];

const projectsGrid = document.getElementById('projectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const toast = document.getElementById('toast');

function showToast(msg) {
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2600);
}

function renderProjects(filter = 'all') {
    const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);
    projectsGrid.innerHTML = '';
    list.forEach(p => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <span class="project-cat">${p.category}</span>
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <div class="tags">
                ${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${p.github}" target="_blank">GitHub →</a>
                <a href="${p.live}">Live Demo →</a>
            </div>
        `;
        projectsGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
    });
});

// --- THEME TOGGLE ---
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.textContent = isDark ? '🌙 Dark' : '☀️ Light';
});

// --- COPY EMAIL ---
document.getElementById('copyEmailBtn').addEventListener('click', () => {
    const email = document.getElementById('emailText').textContent;
    navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied to clipboard!');
    }).catch(() => {
        showToast('Email: ' + email);
    });
});

// --- CONTACT FORM ---
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    showToast(`Thanks ${name}! Message ready to send.`);
    e.target.reset();
});

// Init
renderProjects();