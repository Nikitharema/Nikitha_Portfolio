// Projects Data
const projects = [
    {
        title: "E-commerce Electronic Store",
        description: "Dynamic web application for selling electronic products with cart and order management.",
        tech: [".NET", "Angular", "HTML", "CSS"],
        techFilter: ["net", "angular"],
        role: "Team Lead – Managed full-stack development.",
        link: "#"
    },
    {
        title: "SmartScrape Web Scraper",
        description: "Python script to extract smartphone data for analysis.",
        tech: ["Python", "BeautifulSoup"],
        techFilter: ["python"],
        role: "Team Lead – Ensured data accuracy and efficiency.",
        link: "https://github.com/Nikitharema/smart-scraping"
    },
    {
        title: "64-bit Signed Magnitude Comparator (FPGA)",
        description: "Designed a 64-bit comparator for IoT devices.",
        tech: ["Verilog", "Xilinx FPGA Tools"],
        techFilter: ["verilog"],
        role: "Team Lead – Directed simulation and testing.",
        link: null
    },
    {
        title: "Unified AICTE Curriculum Portal",
        description: "Platform aligning with AICTE standards for collaborative model creation.",
        tech: ["Python", "Web tools"],
        techFilter: ["python"],
        role: "Team Member – Focused on usability and design.",
        link: null
    }
];

// Certifications Data
const certifications = [
    {
        name: "Joy of Computing using Python (Elite)",
        platform: "NPTEL",
        link: "https://drive.google.com/file/d/1eCTJVuNQKUkTPPTVA6DWg0QltkduI439/view"
    },
    {
        name: "Introduction to Networking and Cloud Computing",
        platform: "Coursera",
        link: "https://drive.google.com/file/d/1D4kKz1RLzkOST_Hg58AUFdItqpzSjLRU/view"
    },
    {
        name: "Introduction to Backend Development",
        platform: "Coursera",
        link: "https://www.coursera.org/account/accomplishments/verify/AS8YLUDDU8HW"
    },
    {
        name: "AI Associate Certification",
        platform: "Salesforce",
        link: "https://drive.google.com/file/d/1NwLhmeRva6stLwEwP7vrzX1m8jMoBnJu/view"
    },
    {
        name: "Career Edge – Young Professional",
        platform: "TCS iON",
        link: "https://drive.google.com/file/d/1EO5afr6wTZHQfXloEXNLWPXtJIufvwwI/view"
    }
];

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    renderProjects();
    renderCertifications();
    setupFilters();
    setupModal();
    setupResumeDownload();
});

// Render Projects
function renderProjects(filter = 'all') {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = '';
    
    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(p => p.techFilter.includes(filter));
    
    filteredProjects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.setAttribute('data-tech', project.techFilter.join(' '));
        
        projectCard.innerHTML = `
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <p class="project-role">${project.role}</p>
        `;
        
        projectCard.addEventListener('click', () => openModal(project));
        projectsGrid.appendChild(projectCard);
    });
}

// Render Certifications
function renderCertifications() {
    const certGrid = document.getElementById('certificationsGrid');
    certGrid.innerHTML = '';
    
    certifications.forEach(cert => {
        const certCard = document.createElement('a');
        certCard.href = cert.link;
        certCard.target = '_blank';
        certCard.className = 'cert-card';
        
        certCard.innerHTML = `
            <div class="cert-icon">
                <i class="fas fa-certificate"></i>
            </div>
            <h3 class="cert-name">${cert.name}</h3>
            <p class="cert-platform">${cert.platform}</p>
        `;
        
        certGrid.appendChild(certCard);
    });
}

// Setup Filter Buttons
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            renderProjects(filter);
        });
    });
}

// Setup Modal
function setupModal() {
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    
    modalClose.addEventListener('click', closeModal);
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

// Open Modal
function openModal(project) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTech = document.getElementById('modalTech');
    const modalRole = document.getElementById('modalRole');
    const modalLink = document.getElementById('modalLink');
    
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalTech.innerHTML = `
        <strong>Tech Stack:</strong> 
        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
    `;
    modalRole.textContent = project.role;
    
    if (project.link && project.link !== '#') {
        modalLink.href = project.link;
        modalLink.style.display = 'inline-flex';
    } else {
        modalLink.style.display = 'none';
    }
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

// Setup Resume Download
function setupResumeDownload() {
    const resumeBtn = document.getElementById('resumeBtn');
    if (!resumeBtn) return;
    resumeBtn.addEventListener('click', (e) => {
        const href = resumeBtn.getAttribute('href');
        if (!href || href === '#') {
            e.preventDefault();
            alert('Please add your resume link to the Download Resume button.');
        }
        // If a real link exists, default behavior will open it in the same tab.
        // To force a new tab, add target="_blank" to the anchor in HTML.
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

