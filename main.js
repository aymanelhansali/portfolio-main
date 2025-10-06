import { personalInfo, socialLinks } from './js/personalInfo.js';
import { projects } from './js/projects.js';
import { skills } from './js/skills.js';
import { timeline, achievements } from './js/timeline.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadPersonalInfo();
  loadSkills();
  loadProjects();
  loadTimeline();
  loadAchievements();
  initNavigation();
  initScrollEffects();
  initContactForm();
  initTypingEffect();
});

function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

function loadPersonalInfo() {
  document.getElementById('nav-name').textContent = personalInfo.name.split(' ')[0];
  document.getElementById('hero-name').textContent = personalInfo.name;
  document.getElementById('hero-bio').textContent = personalInfo.bio;
  document.getElementById('footer-name').textContent = personalInfo.name;

  const profileImg = document.getElementById('profile-img');
  profileImg.src = `4.png`;
  profileImg.alt = personalInfo.name;

  document.getElementById('contact-email').textContent = personalInfo.email;
  document.getElementById('contact-email').href = `mailto:${personalInfo.email}`;
  document.getElementById('contact-phone').textContent = personalInfo.phone;
  document.getElementById('contact-location').textContent = personalInfo.location;

  const heroSocial = document.getElementById('hero-social');
  const footerSocial = document.getElementById('footer-social');

  socialLinks.forEach(link => {
    const iconMap = {
      FaLinkedin: 'fab fa-linkedin-in',
      FaGithub: 'fab fa-github',
      FaEnvelope: 'fas fa-envelope'
    };

    const socialLink = document.createElement('a');
    socialLink.href = link.url;
    socialLink.className = 'social-link';
    socialLink.target = '_blank';
    socialLink.rel = 'noopener noreferrer';
    socialLink.innerHTML = `<i class="${iconMap[link.icon]}"></i>`;
    socialLink.setAttribute('aria-label', link.name);

    heroSocial.appendChild(socialLink);
    footerSocial.appendChild(socialLink.cloneNode(true));
  });

  const cvButtons = [document.getElementById('nav-cv-btn'), document.getElementById('hero-cv-btn')];
  cvButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert('CV download feature - Please add your CV link in personalInfo.js');
    });
  });
}

function loadSkills() {
  const skillsGrid = document.getElementById('skills-grid');

  const categoryNames = {
    embedded: 'Systèmes Embarqués',
    programming: 'Programmation',
    iot: 'Internet of Things',
    electronics: 'Électronique',
    testing: 'Test & Validation',
    tools: 'Outils & Logiciels'
  };

  const categoryIcons = {
    embedded: 'fas fa-microchip',
    programming: 'fas fa-code',
    iot: 'fas fa-network-wired',
    electronics: 'fas fa-bolt',
    testing: 'fas fa-vial',
    tools: 'fas fa-tools'
  };

  Object.entries(skills).forEach(([category, skillsList]) => {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'skill-category fade-in';

    categoryDiv.innerHTML = `
      <h3>
        <span class="category-icon">
          <i class="${categoryIcons[category]}"></i>
        </span>
        ${categoryNames[category]}
      </h3>
      <div class="skills-list"></div>
    `;

    const skillsListDiv = categoryDiv.querySelector('.skills-list');

    skillsList.forEach(skill => {
      const skillItem = document.createElement('div');
      skillItem.className = 'skill-item';

      skillItem.innerHTML = `
        <div class="skill-header">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-level">${skill.level}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-progress" data-level="${skill.level}"></div>
        </div>
      `;

      skillsListDiv.appendChild(skillItem);
    });

    skillsGrid.appendChild(categoryDiv);
  });

  animateSkillBars();
}

function animateSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
          const level = bar.getAttribute('data-level');
          setTimeout(() => {
            bar.style.width = level + '%';
          }, 100);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skill-category').forEach(category => {
    observer.observe(category);
  });
}

function loadProjects() {
  const projectsGrid = document.getElementById('projects-grid');

  projects.forEach((project, index) => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card fade-in';
    projectCard.style.animationDelay = `${index * 0.1}s`;

    projectCard.innerHTML = `
      <div class="project-image">
        <i class="fas fa-microchip"></i>
      </div>
      <div class="project-content">
        <div class="project-header">
          <div>
            <h3 class="project-title">${project.title}</h3>
            <span class="project-category">${project.category}</span>
          </div>
          <span class="project-year">${project.year}</span>
        </div>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${project.githubUrl}" class="project-link primary" target="_blank" rel="noopener noreferrer">
            <i class="fab fa-github"></i> GitHub
          </a>
          <a href="${project.liveUrl}" class="project-link secondary" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-external-link-alt"></i> Demo
          </a>
        </div>
      </div>
    `;

    projectsGrid.appendChild(projectCard);
  });
}

function loadTimeline() {
  const timelineContainer = document.getElementById('timeline-container');

  timeline.forEach((item, index) => {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item fade-in';
    timelineItem.style.animationDelay = `${index * 0.15}s`;

    const iconMap = {
      FaGraduationCap: 'fas fa-graduation-cap',
      FaBriefcase: 'fas fa-briefcase',
      FaUsers: 'fas fa-users'
    };

    timelineItem.innerHTML = `
      <div class="timeline-content">
        <div class="timeline-icon">
          <i class="${iconMap[item.icon]}"></i>
        </div>
        <span class="timeline-period">${item.period}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-institution">
          <i class="fas fa-map-marker-alt"></i> ${item.institution}, ${item.location}
        </p>
        <p class="timeline-description">${item.description}</p>
      </div>
    `;

    timelineContainer.appendChild(timelineItem);
  });
}

function loadAchievements() {
  const achievementsGrid = document.getElementById('achievements-grid');

  achievements.forEach((achievement, index) => {
    const achievementCard = document.createElement('div');
    achievementCard.className = 'achievement-card fade-in';
    achievementCard.style.animationDelay = `${index * 0.05}s`;

    achievementCard.innerHTML = `
      <div class="achievement-icon">
        <i class="fas fa-certificate"></i>
      </div>
      <h4 class="achievement-title">${achievement.title}</h4>
      <p class="achievement-issuer">${achievement.issuer}</p>
      <span class="achievement-year">${achievement.year}</span>
    `;

    achievementsGrid.appendChild(achievementCard);
  });
}

function initNavigation() {
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      if (window.innerWidth <= 968) {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });

  const observerOptions = {
    threshold: 0.3,
    rootMargin: '-100px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll('section[id]').forEach(section => {
    observer.observe(section);
  });
}

function initScrollEffects() {
  const scrollProgress = document.getElementById('scroll-progress');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';

    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  const fadeElements = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => fadeObserver.observe(el));
}

function initContactForm() {
  const form = document.getElementById('contact-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    alert('Message envoyé avec succès!\n\nNom: ' + data.name + '\nEmail: ' + data.email + '\n\nNote: Intégrez votre backend pour gérer les soumissions de formulaires.');

    form.reset();
  });
}

function initTypingEffect() {
  const typingText = document.getElementById('typing-text');
  const texts = [
    personalInfo.title,
    personalInfo.tagline,
    'Spécialiste IoT & Robotique'
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      typingText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}
