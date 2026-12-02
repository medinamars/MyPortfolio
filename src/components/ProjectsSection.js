const projects = [
  {
    title: 'TradeSmart Connect',
    description: 'A multi-tenant, secure, highly available customer portal for Russell A. Farrow\'s customs brokerage operations, enabling customers to track and monitor shipments, generate and schedule automated reports, and proactively manage delays, exceptions, and operational issues. The platform was designed with a focus on security, reliability, scalability, and seamless access to critical shipment information.',
    tech: ['.NET 8', 'ASP.NET Boilerplate', 'Entity Framework', 'LINQ', 'Azure', 'Bootstrap', 'C#', 'SQL Server', 'Oracle', 'xUnit', 'SignalR', 'Postman'],
    category: 'backend',
    image: '/MyPortfolio/tradesmart-connect.jpg',
  },
  {
    title: 'CBSS (Class Booking & Scheduling System)',
    description: 'Handling tens of thousands of True Group customers while supporting the company\'s front desk operations. Successfully fulfilling fitness class bookings since 2013 with high availability, security, and responsiveness.',
    tech: ['ASP.NET', 'C#', 'Web Forms', 'SQL Server', 'LINQ', 'IIS', 'Model Oriented Design', 'Postman'],
    category: 'backend',
    image: '/MyPortfolio/cbss.jpg',
  },
  {
    title: 'TRUE FITNESS Singapore',
    description: 'With a 4.6-star rating on both the App Store and Google Play, this mobile app was developed as part of the fitness class booking system for True Group. It supports single sign-on (SSO), API request signature validation for enhanced security, and delivers a responsive, best-in-class user experience.',
    tech: ['Flutter/Dart', 'RPC', 'Firebase', 'Flutter Flavors', 'App Store Connect', 'Google Play Console'],
    category: 'frontend',
    image: '/MyPortfolio/true-fitness-sg.jpg',
  },
  {
    title: 'TFX Singapore',
    description: 'The TFX-branded counterpart to True Group\'s member app, this mobile application has a 4.7-star rating on the App Store and a 4.4-star rating on Google Play. Its key features include a dedicated catalog of fitness clubs, classes, and instructors, while maintaining the same top-notch user experience and security standards.',
    tech: ['Flutter/Dart', 'RPC', 'Firebase', 'Flutter Flavors', 'App Store Connect', 'Google Play Console'],
    category: 'frontend',
    image: '/MyPortfolio/tfx-sg.jpg',
  },
  {
    title: 'ESP (Electronic Sales Process)',
    description: 'Designed as an internal companion system for True Group\'s sales consultants, this application helps manage leads, calls, appointments, sales, targets, and more. It also provides a step-by-step membership sales workflow to guide consultants and members through the membership purchase process.',
    tech: ['ASP.NET', 'C#', 'MVC', 'SQL Server', 'Entity Framework', 'LINQ', 'IIS', 'Model Oriented Design'],
    category: 'backend',
    image: '/MyPortfolio/esp.jpg',
  },
  {
    title: 'GM Module',
    description: 'A supplementary ESP analytics system delivering real-time operational insights for club General Managers, with centralized tracking of sales, leads, appointments, calls, and key KPIs, using caching and AJAX for fast, responsive performance, and Material Design for a clean, modern UI.',
    tech: ['ASP.NET', 'C#', 'MVC', 'SQL Server', 'Entity Framework', 'LINQ', 'IIS', 'Model Oriented Design'],
    category: 'backend',
    image: '/MyPortfolio/gm-module.jpg',
  },
  {
    title: 'True Group IAM',
    description: 'This system will serve as the centralized identity and access management (IAM) platform for True Group employees, providing unified authentication and authorization across enterprise applications. It supports single sign-on (SSO), digital signature validation, and one-time password (OTP) verification to secure system access, while enabling centralized user provisioning, role-based access control, and audit logging.',
    tech: ['.NET Core', 'C#', 'Blazor', 'Bootstrap', 'SQL Server', 'Entity Framework', 'LINQ', 'IIS', 'Model Oriented Design', 'xUnit', 'SignalR', 'Postman'],
    category: 'backend',
    image: '/MyPortfolio/true-group-iam.jpg',
  },
  {
    title: 'True Group Events',
    description: 'A free and paid events booking platform for True Group, supporting operations in Singapore and overseas. Integrated with TruePay, it supports multiple ticket types, promotional campaigns, and barcode-based check-ins, delivering a seamless booking and attendance experience for members and guests.',
    tech: ['.NET Core', 'C#', 'Blazor', 'Bootstrap', 'SQL Server', 'Entity Framework', 'LINQ', 'IIS', 'Model Oriented Design', 'xUnit'],
    category: 'backend',
    image: '/MyPortfolio/true-group-events.jpg',
  },
  {
    title: 'True Group Sentinel',
    description: 'A system rapidly deployed during the COVID-19 pandemic to track all individuals entering facilities. It enables seamless check-in via QR code scanning and provides a real-time dashboard to monitor occupancy within buildings. The system also supports data export for regulatory compliance with Singapore government requirements.',
    tech: ['ASP.NET', 'C#', 'MVC', 'SQL Server', 'Entity Framework', 'LINQ', 'IIS', 'Model Oriented Design'],
    category: 'backend',
    image: '/MyPortfolio/true-group-sentinel.jpg',
  },
  {
    title: 'TruePay',
    description: 'The core online payment platform for True Group, integrated with RedDot, Braintree, and Stripe to support secure and seamless transactions. Featuring signature validation, request time expiration, and industry-standard encryption, it ensures robust protection against fraud while maintaining the confidentiality and integrity of payment data.',
    tech: ['ASP.NET', 'C#', 'RPC', 'SQL Server', 'Entity Framework', 'LINQ', 'IIS', 'Model Oriented Design', 'Payment Integration'],
    category: 'backend',
    image: '/MyPortfolio/truepay.jpg',
  },
  {
    title: 'Password Generator',
    description: 'Free, simple, fast, secure, and user-friendly password generator.',
    tech: ['HTML5', 'CSS', 'JavaScript', 'Hermes'],
    category: 'frontend',
    image: '/MyPortfolio/password-generator.jpg',
    link: 'https://medinamars.github.io/MyPortfolio/PasswordGenerator/',
  },
];

export function createProjectsSection() {
  const section = document.getElementById('projects');
  section.innerHTML = `
    <div class="container">
      <h2 class="section-title" style="text-align:center">Projects</h2>
      <div class="projects-grid" id="projects-grid">
        ${projects.map(p => `
          <div class="project-card" data-category="${p.category}">
            <div class="project-image">
              <img src="${p.image}" alt="${p.title}" />
            </div>
            <div class="project-info">
              <h3 class="project-title">${p.title}</h3>
              <p class="project-desc">${p.description}</p>
              <div class="project-tech">
                ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
              ${p.links ? `<div class="project-links">${p.links.map(l => `<a href="${l.url}" class="project-link" target="_blank" rel="noopener noreferrer">${l.label} →</a>`).join('')}</div>` : p.link ? `<div class="project-links"><a href="${p.link}" class="project-link" target="_blank" rel="noopener noreferrer">View Project →</a></div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Lightbox: clicking a project image shows it full-size
  const lightbox = document.createElement('div');
  lightbox.className = 'project-lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close">&times;</button>
    <img class="lightbox-img" src="" alt="" />
    <div class="lightbox-caption"></div>
  `;
  document.body.appendChild(lightbox);

  function openLightbox(src, title) {
    lightbox.querySelector('.lightbox-img').src = src;
    lightbox.querySelector('.lightbox-img').alt = title;
    lightbox.querySelector('.lightbox-caption').textContent = title;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.querySelector('.lightbox-img').removeAttribute('src');
    document.body.style.overflow = '';
  }
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
  section.querySelectorAll('.project-image img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });

  const style = document.createElement('style');
  style.textContent = `
    .section-title {
      font-family: var(--font-heading);
      font-size: 3rem;
      font-weight: 700;
      color: var(--color-atmosphere);
      margin-bottom: 1rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    .section-subtitle {
      font-size: 1.25rem;
      color: var(--color-sandy);
      margin-bottom: 2rem;
      font-weight: 300;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .project-card {
      background: var(--color-dark);
      border: 1px solid var(--color-crater);
      border-radius: 8px;
      overflow: hidden;
      transition: transform 0.3s, border-color 0.3s;
    }
    .project-card:hover {
      transform: translateY(-4px);
      border-color: var(--color-terracotta);
    }
    .project-image img {
      width: 100%;
      height: 160px;
      object-fit: cover;
      cursor: pointer;
      transition: filter 0.3s;
    }
    .project-image img:hover { filter: brightness(1.1); }
    .project-lightbox {
      position: fixed;
      inset: 0;
      z-index: var(--z-overlay);
      background: rgba(11, 13, 23, 0.92);
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    .project-lightbox.active { display: flex; animation: project-lb-fade 0.25s ease; }
    .lightbox-img {
      max-width: 90vw;
      max-height: 82vh;
      object-fit: contain;
      border-radius: 8px;
      border: 1px solid var(--color-crater);
      box-shadow: 0 0 40px rgba(226, 114, 91, 0.25);
    }
    .lightbox-caption {
      margin-top: 1rem;
      color: var(--color-star);
      font-family: var(--font-heading);
      font-size: 1.1rem;
      text-align: center;
    }
    .lightbox-close {
      position: absolute;
      top: 1rem;
      right: 1.5rem;
      background: none;
      border: none;
      color: var(--color-star);
      font-size: 2.5rem;
      line-height: 1;
      padding: 0.5rem;
      cursor: pointer;
    }
    .lightbox-close:hover { color: var(--color-terracotta); }
    @keyframes project-lb-fade { from { opacity: 0; } to { opacity: 1; } }
    .project-info { padding: 1.5rem; }
    .project-title {
      font-family: var(--font-heading);
      font-size: 1.2rem;
      color: var(--color-star);
      margin-bottom: 0.5rem;
    }
    .project-desc {
      color: var(--color-star-dim);
      font-size: 0.9rem;
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    .project-tech {
      display: none;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-bottom: 1rem;
    }
    .tech-tag {
      background: var(--color-dark);
      border: 1px solid var(--color-crater);
      padding: 0.3rem 0.8rem;
      border-radius: 4px;
      font-size: 0.8rem;
      color: var(--color-sandy);
      font-family: var(--font-mono);
    }
    .project-links {
      display: flex;
      gap: 1rem;
      margin-top: 0.5rem;
    }
    .project-link {
      color: var(--color-terracotta);
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
    }
  `;
  section.appendChild(style);
}
