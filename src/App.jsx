import { useEffect } from 'react';
import './index.css';

const serviceProjectTypes = {
  'Website Development': 'Website',
  'Android App Development': 'Android App',
  'iOS App Development': 'iOS App',
  'Desktop Applications': 'Desktop Software',
  'Billing Software': 'Billing Software',
  'Custom Software': 'Business Software',
  'Digital Marketing': 'Digital Marketing',
  'SEO Optimization': 'SEO Optimization',
  'Website Transformation': 'Website Transformation',
  'Admin Panels': 'Admin Panels',
  'Inventory Systems': 'Inventory Systems',
  'Booking Systems': 'Booking Systems',
  'AI Chatbots': 'AI Chatbots',
  'AI Automation': 'AI Automation',
  'AI Data Analysis': 'AI Data Analysis',
  'AI Voice Assistants': 'AI Voice Assistants'
};

const projectDetails = {
  foundation: {
    category: 'Foundation Website',
    title: 'Foundation Website',
    overview: 'A responsive public website created for foundation awareness, information sharing and visitor engagement. It focuses on clean presentation, fast loading and simple navigation.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Netlify'],
    features: ['Professional landing page', 'Mobile-friendly layout', 'Clear sections for information', 'Fast static deployment', 'Easy visitor navigation'],
    focus: 'Build trust online and make foundation information easy to access across all devices.',
    demo: 'https://precious-griffin-2ffece.netlify.app/'
  },
  employee: {
    category: 'Business Software',
    title: 'Employee Management Software',
    overview: 'A structured employee management system for handling staff records, attendance, roles, reports and admin-level business operations.',
    tech: ['Java', 'Spring Boot', 'SQL', 'Admin Panel', 'Software Testing'],
    features: ['Employee record management', 'Attendance and status tracking', 'Role-based admin workflow', 'Searchable employee data', 'Reports and business summaries'],
    focus: 'Reduce manual HR work and centralize employee operations in one reliable system.',
    demo: '#'
  },
  travel: {
    category: 'Travel Platform',
    title: 'Travel Agency App & Website',
    overview: 'A travel agency platform concept for managing destinations, packages, enquiries and bookings across web and mobile experiences.',
    tech: ['React', 'React Native', 'Firebase', 'Booking System', 'Responsive UI'],
    features: ['Destination and package listings', 'Booking enquiry workflow', 'Mobile app experience', 'Admin-ready structure', 'Customer-friendly travel pages'],
    focus: 'Help travel businesses present packages beautifully and convert visitor interest into enquiries.',
    demo: '#'
  }
};

function App() {
  useEffect(() => {
    const cleanup = [];
    const on = (element, event, handler) => {
      if (!element) return;
      element.addEventListener(event, handler);
      cleanup.push(() => element.removeEventListener(event, handler));
    };

    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const projectPopup = document.getElementById('projectPopup');
    const projectModalClose = document.getElementById('projectModalClose');
    const projectPopupForm = document.querySelector('.project-popup-form');
    const projectTypeSelect = document.getElementById('projectTypeSelect');
    const successPopup = document.getElementById('successPopup');
    const successPopupClose = document.getElementById('successPopupClose');
    const projectDetailsModal = document.getElementById('projectDetailsModal');
    const projectDetailsClose = document.getElementById('projectDetailsClose');

    const closeSidebar = () => {
      sidebar?.classList.remove('active');
      overlay?.classList.remove('active');
    };

    const openProjectPopup = (event) => {
      event?.preventDefault();
      projectPopup?.classList.add('active');
      projectPopup?.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeProjectPopup = () => {
      projectPopup?.classList.remove('active');
      projectPopup?.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    const openSuccessPopup = () => {
      successPopup?.classList.add('active');
      successPopup?.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeSuccessPopup = () => {
      successPopup?.classList.remove('active');
      successPopup?.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    const openProjectDetails = (projectKey) => {
      const details = projectDetails[projectKey];
      if (!details) return;

      document.getElementById('projectDetailsCategory').textContent = details.category;
      document.getElementById('projectDetailsTitle').textContent = details.title;
      document.getElementById('projectDetailsOverview').textContent = details.overview;
      document.getElementById('projectDetailsTech').innerHTML = details.tech.map((item) => `<span>${item}</span>`).join('');
      document.getElementById('projectDetailsFeatures').innerHTML = details.features.map((item) => `<li>${item}</li>`).join('');
      document.getElementById('projectDetailsFocus').textContent = details.focus;
      document.getElementById('projectDetailsDemo').href = details.demo;
      projectDetailsModal?.classList.add('active');
      projectDetailsModal?.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeProjectDetails = () => {
      projectDetailsModal?.classList.remove('active');
      projectDetailsModal?.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    on(hamburger, 'click', () => {
      sidebar?.classList.toggle('active');
      overlay?.classList.toggle('active');
    });
    on(overlay, 'click', closeSidebar);
    document.querySelectorAll('.sidebar a').forEach((link) => on(link, 'click', closeSidebar));
    on(document.getElementById('startProjectBtn'), 'click', openProjectPopup);
    on(document.getElementById('sidebarStartBtn'), 'click', (event) => {
      closeSidebar();
      openProjectPopup(event);
    });
    on(document.getElementById('footerStartBtn'), 'click', openProjectPopup);
    document.querySelectorAll('.faq-project-link').forEach((link) => on(link, 'click', openProjectPopup));
    document.querySelectorAll('.enroll-btn').forEach((button) => on(button, 'click', (event) => {
      const serviceTitle = button.closest('.service-card')?.querySelector('h3')?.textContent.trim();
      const projectType = serviceProjectTypes[serviceTitle];
      if (projectType && projectTypeSelect) projectTypeSelect.value = projectType;
      openProjectPopup(event);
    }));
    on(projectModalClose, 'click', closeProjectPopup);
    on(projectPopup, 'click', (event) => {
      if (event.target === projectPopup) closeProjectPopup();
    });
    on(successPopupClose, 'click', closeSuccessPopup);
    on(successPopup, 'click', (event) => {
      if (event.target === successPopup) closeSuccessPopup();
    });
    on(projectPopupForm, 'submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(projectPopupForm);
      try {
        await fetch(projectPopupForm.action, { method: 'POST', body: formData });
        projectPopupForm.reset();
        closeProjectPopup();
        openSuccessPopup();
      } catch {
        alert('Failed to send request');
      }
    });
    document.querySelectorAll('.details-btn').forEach((button) => on(button, 'click', (event) => {
      event.preventDefault();
      openProjectDetails(button.dataset.project);
    }));
    on(projectDetailsClose, 'click', closeProjectDetails);
    on(projectDetailsModal, 'click', (event) => {
      if (event.target === projectDetailsModal) closeProjectDetails();
    });
    on(document, 'keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (projectPopup?.classList.contains('active')) closeProjectPopup();
      if (successPopup?.classList.contains('active')) closeSuccessPopup();
      if (projectDetailsModal?.classList.contains('active')) closeProjectDetails();
    });

    let slideIndex = 0;
    const showSlides = () => {
      const slides = document.getElementsByClassName('slides');
      if (!slides.length) return;
      Array.from(slides).forEach((slide) => {
        slide.style.display = 'none';
      });
      slideIndex = slideIndex >= slides.length ? 1 : slideIndex + 1;
      slides[slideIndex - 1].style.display = 'block';
    };
    showSlides();
    const slideTimer = window.setInterval(showSlides, 3000);

    return () => {
      cleanup.forEach((dispose) => dispose());
      window.clearInterval(slideTimer);
      document.body.classList.remove('modal-open');
    };
  }, []);

  return (
    <>
      <header className="navbar">
      
              <div className="left-nav">
      
                  
      
                  <div className="hamburger" id="hamburger">
      
                      <span></span>
                      <span></span>
                      <span></span>
      
                  </div>
      
                  
      
                  <div className="logo-box">
      
                      <h2><span>Q</span>oraNest</h2>
      
                  </div>
      
              </div>
      
              
      
              <nav className="desktop-menu">
      
                  <a href="#home"><span></span>Home</a>
      
                  <a href="#services"><span></span>Services</a>
      
                  <a href="#projects"><span></span>Projects</a>
      
                  <a href="#why"><span></span>Why Choose Us</a>
      
                  <a href="#about"><span></span>About</a>
      
                  <a href="#reviews"><span></span>Testimonials</a>
      
                  <a href="#faq"><span></span>FAQ</a>
      
              </nav>
      
              <a href="../workspace/workspace.html" className="w-button">
                  <span>Workspace</span>
              </a>
      
          </header>
      
          
      
          <div className="sidebar" id="sidebar">
      
              <div className="sidebar-head">
                  <strong>QORANEST</strong>
                  <span>Digital solutions studio</span>
              </div>
      
              <div className="sidebar-menu">
      
                  <a href="#home">Home</a>
      
                  <a href="#services">Services</a>
      
                  <a href="#projects">Projects</a>
      
                  <a href="#why">Why Choose Us</a>
      
                  <a href="#about">About</a>
      
                  <a href="#reviews">Testimonials</a>
      
                  <a href="#faq">FAQ</a>
      
                  <div className="sidebar-socials">
                      <a href="https://wa.me/919570748838?text=Hello%20QORANEST%2C%20I%20want%20to%20discuss%20a%20project." aria-label="WhatsApp" target="_blank" rel="noopener">
                          <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/whatsapp.svg" alt="WhatsApp logo" />
                      </a>
                      <a href="https://www.instagram.com/qoranest" className="sidebar-instagram" aria-label="Instagram" target="_blank" rel="noopener">
                          <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/instagram.svg" alt="Instagram logo" />
                      </a>
                  </div>
      
              </div>
      
              <div className="sidebar-footer">
                  <a href="#projectPopup" id="sidebarStartBtn">Start Project</a>
              </div>
      
          </div>
      
          
      
          <div className="overlay" id="overlay"></div>
      
          
      
          <section className="hero" id="home">
      
              <div className="hero-content">
      
                  <div className="hero-badge">
                      <span></span>
                      Digital solutions for modern businesses
                  </div>
      
                  <h1>
      
                      Custom <span>Websites</span>, Mobile Apps and
                      <span>Business Software</span>
      
                  </h1>
      
                  <p>
      
                      We design and develop high-performing websites, Android & iOS apps,
                      billing systems, admin panels, inventory tools and AI-powered business software.
      
                  </p>
      
                  <div className="hero-buttons">
      
                      <a href="#projectPopup" className="primary-btn" id="startProjectBtn">
                          Start Your Project
                      </a>
      
                      <a href="#services" className="secondary-btn">
                          Learn More
                      </a>
      
                  </div>
      
                  <div className="hero-proof">
                      <span>Free consultation</span>
                      <span>Fast delivery</span>
                      <span>Modern UI/UX</span>
                  </div>
      
                  <div className="hero-stats">
      
                      <div>
                          <i className="stat-visual stat-projects"></i>
                          <strong>120+</strong>
                          <span>Projects</span>
                      </div>
      
                      <div>
                          <i className="stat-visual stat-services"></i>
                          <strong>16+</strong>
                          <span>Digital Services</span>
                      </div>
      
                      <div>
                          <i className="stat-visual stat-support"></i>
                          <strong>24/7</strong>
                          <span>Client Support</span>
                      </div>
      
                  </div>
      
              </div>
      
              
      
              <div className="hero-slider">
      
                  <div className="slides fade">
      
                      <div className="hero-showcase">
      
                          <div className="macbook">
      
                              <div className="macbook-screen">
      
                                  <div className="screen-toolbar">
                                      <div>
                                          <span></span>
                                          <span></span>
                                          <span></span>
                                      </div>
                                      <p>qoranest.com</p>
                                  </div>
      
                                  <div className="screen-ad">
      
                                      <div className="phone-status">
                                          <span>9:41</span>
                                          <div>
                                              <i></i>
                                              <i></i>
                                              <i></i>
                                          </div>
                                      </div>
      
                                      <div className="ad-ribbon">Launch Offer Included</div>
      
                                      <div className="ad-copy">
      
                                          <span className="ad-label">QORANEST Studio</span>
      
                                          <h3>
                                              <span className="desktop-ad-title">Premium websites that turn visitors into customers.</span>
                                              <span className="mobile-ad-title">Launch your business app with QORANEST.</span>
                                          </h3>
      
                                          <p>
                                              <span className="desktop-ad-text">Modern UI, SEO-ready pages, secure backend, automation and business tools.</span>
                                              <span className="mobile-ad-text">Android & iOS apps, booking flows, dashboards and customer-first mobile experiences.</span>
                                          </p>
      
                                          <div className="ad-actions">
                                              <span>Start</span>
                                              <span>Launch</span>
                                              <span>Grow</span>
                                          </div>
      
                                          <div className="ad-offers">
                                              <span>1 Year Free Maintenance</span>
                                              <span>Free Business Marketing</span>
                                              <span>Free Consultation</span>
                                          </div>
      
                                      </div>
      
                                      <div className="ad-services">
      
                                          <div>
                                              <strong>Website</strong>
                                              <span>Responsive & SEO ready</span>
                                          </div>
      
                                          <div>
                                              <strong>Mobile App</strong>
                                              <span>Android & iOS</span>
                                          </div>
      
                                          <div>
                                              <strong>Software</strong>
                                              <span>Billing, admin, inventory</span>
                                          </div>
      
                                          <div>
                                              <strong>AI</strong>
                                              <span>Chatbots & automation</span>
                                          </div>
      
                                      </div>
      
                                      <div className="mobile-app-mock">
      
                                          <div className="app-phone-screen">
                                              <div className="app-wallpaper"></div>
                                              <div className="app-hero-card">
                                                  <span>Business App</span>
                                                  <strong>Sell. Book. Manage.</strong>
                                                  <small>One app for your growing business</small>
                                              </div>
                                              <div className="app-metrics">
                                                  <span>Orders</span>
                                                  <span>Clients</span>
                                                  <span>Sales</span>
                                              </div>
                                              <button className="app-cta" type="button">Get App Plan</button>
                                              <div className="app-bottom-nav">
                                                  <span></span>
                                                  <span></span>
                                                  <span></span>
                                              </div>
                                              <div className="home-indicator"></div>
                                          </div>
      
                                          <div className="app-benefits">
                                              <span>Customer App</span>
                                              <span>Admin Dashboard</span>
                                              <span>Booking & Payments</span>
                                          </div>
      
                                      </div>
      
                                  </div>
      
                              </div>
      
                          </div>
      
                      </div>
      
                  </div>
      
              </div>
      
          </section>
      
          
      
          <div className="project-modal" id="projectPopup" aria-hidden="true">
      
              <div className="project-modal-box" role="dialog" aria-modal="true" aria-labelledby="projectPopupTitle">
      
                  <button className="project-modal-close" id="projectModalClose" type="button" aria-label="Close project form">×</button>
      
                  <div className="project-modal-grid">
      
                      <aside className="project-modal-aside">
                          <span>Project Intake</span>
                          <h3>Share your idea. We will shape the right plan.</h3>
                          <p>Tell us what you need and our team will connect within 12 hours with practical next steps.</p>
      
                          <div className="project-modal-steps">
                              <div><strong>01</strong><small>Requirement review</small></div>
                              <div><strong>02</strong><small>Feature planning</small></div>
                              <div><strong>03</strong><small>Timeline guidance</small></div>
                          </div>
                      </aside>
      
                      <div className="project-modal-main">
      
                          <div className="project-modal-header">
      
                              <span>Start Your Project</span>
      
                              <h2 id="projectPopupTitle">Tell us what you want to build</h2>
      
                              <p>
                                  Fill the quick form below. We will review your request and suggest the best solution.
                              </p>
      
                          </div>
      
                          <form className="project-popup-form"
                                action="https://formsubmit.co/qoranest@gmail.com"
                                method="POST">
      
                              <input type="hidden" name="_captcha" value="false" />
                              <input type="hidden" name="_template" value="table" />
                              <input type="hidden" name="_subject" value="New Project Request" />
      
                              <input type="text" name="Full Name" placeholder="Full Name" required />
                              <input type="text" name="Mobile Number" placeholder="Mobile Number" required />
                              <input type="email" name="Email Address" placeholder="Email Address" required />
      
                              <select id="projectTypeSelect" name="Project Type" required>
      
                                  <option value="">Select Project Type</option>
      
                                  <option>Website</option>
      
                                  <option>Android App</option>
      
                                  <option>iOS App</option>
      
                                  <option>Business Software</option>
      
                                  <option>Billing Software</option>
      
                                  <option>AI Automation</option>
      
                                  <option>Digital Marketing</option>
      
                                  <option>SEO Optimization</option>
      
                                  <option>Website Transformation</option>
      
                                  <option>Admin Panels</option>
      
                                  <option>Inventory Systems</option>
      
                                  <option>Booking Systems</option>
      
                                  <option>AI Chatbots</option>
      
                                  <option>AI Data Analysis</option>
      
                                  <option>AI Voice Assistants</option>
      
                              </select>
      
                              <textarea
                                  name="Requirement"
                                  placeholder="Briefly describe your requirement"
                                  required></textarea>
      
                              <button type="submit">Send Project Request</button>
      
                          </form>
      
                      </div>
      
                  </div>
      
              </div>
      
          </div>
      
          <div className="success-modal" id="successPopup" aria-hidden="true">
      
              <div className="success-modal-box" role="dialog" aria-modal="true" aria-labelledby="successPopupTitle">
      
                  <div className="success-icon">✓</div>
      
                  <h2 id="successPopupTitle">Request Submitted Successfully</h2>
      
                  <p>
                      Thank you for starting your journey with us. Your request has been received successfully.
                      Our team will be connected to you within 12 hours.
                  </p>
      
                  <button type="button" id="successPopupClose">Done</button>
      
              </div>
      
          </div>
      
          
      
          <section className="services" id="services">
      
              <div className="section-title">
      
                  <h2>Our Services</h2>
      
                  <p>
                      Professional digital solutions for businesses.
                  </p>
      
              </div>
      
              <div className="service-grid">
      
                  <div className="service-card service-web">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Website Development</h3>
      
                      <p>
                          Modern responsive websites with premium UI/UX design.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-android">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Android App Development</h3>
      
                      <p>
                          Scalable Android applications for startups and businesses.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-ios">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>iOS App Development</h3>
      
                      <p>
                          Professional iPhone applications with smooth experience.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-desktop">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Desktop Applications</h3>
      
                      <p>
                          Powerful desktop software for offices and industries.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-billing">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Billing Software</h3>
      
                      <p>
                          Custom billing systems with invoice & report management.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-custom">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Custom Software</h3>
      
                      <p>
                          ERP, CRM, Inventory & automation software solutions.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-marketing">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Digital Marketing</h3>
      
                      <p>
                          Campaign planning, social media growth and lead generation.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-seo-card">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>SEO Optimization</h3>
      
                      <p>
                          Technical SEO, keyword strategy and ranking improvements.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-transform">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Website Transformation</h3>
      
                      <p>
                          Redesign old websites into fast, modern and mobile-friendly pages.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-admin">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Admin Panels</h3>
      
                      <p>
                          Secure dashboards to manage users, orders, content and reports.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-inventory">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Inventory Systems</h3>
      
                      <p>
                          Stock tracking, purchase entries, sales reports and alerts.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-booking">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>Booking Systems</h3>
      
                      <p>
                          Appointment, event and service booking workflows for businesses.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-chatbot">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>AI Chatbots</h3>
      
                      <p>
                          Smart website and WhatsApp chatbots for support and lead capture.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-ai-auto">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>AI Automation</h3>
      
                      <p>
                          Automate repetitive office tasks, reports, messages and workflows.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-data">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>AI Data Analysis</h3>
      
                      <p>
                          Convert business data into dashboards, summaries and useful insights.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
                  <div className="service-card service-voice">
      
                      <div className="service-head">
                          <div className="service-visual"><span></span><span></span><span></span></div>
                      </div>
      
                      <h3>AI Voice Assistants</h3>
      
                      <p>
                          Voice-based assistants for calls, FAQs, reminders and customer help.
                      </p>
      
                      <a href="#projectPopup" className="enroll-btn">Start Project</a>
      
                  </div>
      
              </div>
      
          </section>
      
          
      
          <section className="projects" id="projects">
      
              <div className="section-title">
      
                  <h2>Featured Projects</h2>
      
                  <p>
                      Some latest projects and software solutions.
                  </p>
      
              </div>
      
              <div className="project-grid">
      
                  <div className="project-card">
      
                      <div className="project-thumbnail foundation-thumb">
      
                          <span className="project-type">Website</span>
      
                          <div className="thumb-window">
                              <div className="thumb-nav"></div>
                              <div className="thumb-hero"></div>
                              <div className="thumb-lines">
                                  <span></span>
                                  <span></span>
                                  <span></span>
                              </div>
                              <div className="thumb-mini-grid">
                                  <span></span>
                                  <span></span>
                                  <span></span>
                              </div>
                          </div>
      
                      </div>
      
                      <div className="project-content">
      
                          <h3>Foundation Website</h3>
      
                          <p>
                              A modern responsive website for foundation presence, information and outreach.
                          </p>
      
                          <div className="project-tech">
                              <span>HTML</span>
                              <span>CSS</span>
                              <span>JavaScript</span>
                              <span>Netlify</span>
                          </div>
      
                          <div className="project-actions">
                              <a href="#projectDetailsModal" className="project-btn details-btn" data-project="foundation">View Details</a>
                              <a href="https://precious-griffin-2ffece.netlify.app/" className="project-btn demo-btn" target="_blank" rel="noopener">Live Demo</a>
                          </div>
      
                      </div>
      
                  </div>
      
                  <div className="project-card">
      
                      <div className="project-thumbnail employee-thumb">
      
                          <span className="project-type">Software</span>
      
                          <div className="thumb-dashboard">
                              <div className="dash-side"></div>
                              <div className="dash-main">
                                  <span></span>
                                  <span></span>
                                  <span></span>
                                  <span></span>
                              </div>
                              <div className="dash-table">
                                  <span></span>
                                  <span></span>
                                  <span></span>
                              </div>
                          </div>
      
                      </div>
      
                      <div className="project-content">
      
                          <h3>Employee Management Software</h3>
      
                          <p>
                              Business software to manage employees, records, attendance and reports.
                          </p>
      
                          <div className="project-tech">
                              <span>Java</span>
                              <span>Spring Boot</span>
                              <span>SQL</span>
                              <span>Admin Panel</span>
                          </div>
      
                          <div className="project-actions">
                              <a href="#projectDetailsModal" className="project-btn details-btn" data-project="employee">View Details</a>
                              <a href="#" className="project-btn demo-btn">Live Demo</a>
                          </div>
      
                      </div>
      
                  </div>
      
                  <div className="project-card">
      
                      <div className="project-thumbnail travel-thumb">
      
                          <span className="project-type">App & Website</span>
      
                          <div className="thumb-phone">
                              <div></div>
                              <span></span>
                              <span></span>
                          </div>
      
                          <div className="thumb-map">
                              <span></span>
                          </div>
      
                          <div className="thumb-route">
                              <span></span>
                              <span></span>
                              <span></span>
                          </div>
      
                      </div>
      
                      <div className="project-content">
      
                          <h3>Travel Agency App & Website</h3>
      
                          <p>
                              Travel booking platform for packages, enquiries, destinations and mobile users.
                          </p>
      
                          <div className="project-tech">
                              <span>React</span>
                              <span>React Native</span>
                              <span>Firebase</span>
                              <span>Booking</span>
                          </div>
      
                          <div className="project-actions">
                              <a href="#projectDetailsModal" className="project-btn details-btn" data-project="travel">View Details</a>
                              <a href="#" className="project-btn demo-btn">Live Demo</a>
                          </div>
      
                      </div>
      
                  </div>
      
              </div>
      
          </section>
      
          <div className="project-details-modal" id="projectDetailsModal" aria-hidden="true">
      
              <div className="project-details-box" role="dialog" aria-modal="true" aria-labelledby="projectDetailsTitle">
      
                  <button className="project-details-close" id="projectDetailsClose" type="button" aria-label="Close project details">×</button>
      
                  <span className="details-category" id="projectDetailsCategory">Project</span>
      
                  <h2 id="projectDetailsTitle">Project Details</h2>
      
                  <p id="projectDetailsOverview"></p>
      
                  <div className="details-grid">
      
                      <div>
                          <h3>Technologies Used</h3>
                          <div className="details-tags" id="projectDetailsTech"></div>
                      </div>
      
                      <div>
                          <h3>Key Features</h3>
                          <ul id="projectDetailsFeatures"></ul>
                      </div>
      
                  </div>
      
                  <div className="details-summary">
                      <strong>Project Focus</strong>
                      <span id="projectDetailsFocus"></span>
                  </div>
      
                  <a href="#" className="details-demo-link" id="projectDetailsDemo" target="_blank" rel="noopener">Open Live Demo</a>
      
              </div>
      
          </div>
      
          
      
      <section className="tech-section" id="tech">
      
              <div className="section-title">
      
                  <h2>Technology Stack We Work With</h2>
      
                  <p>
                      Reliable tools for websites, apps, dashboards, automation and scalable business software.
                  </p>
      
              </div>
      
              <div className="tech-grid">
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/mongodb.svg" alt="MongoDB logo" />
                          </div>
      
                          <span>DB</span>
      
                      </div>
      
                      <h3>MongoDB</h3>
      
                      <p>Flexible database for scalable apps and dashboards.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/express.svg" alt="Express.js logo" />
                          </div>
      
                          <span>API</span>
      
                      </div>
      
                      <h3>Express.js</h3>
      
                      <p>Fast backend APIs for web and mobile products.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/react.svg" alt="React.js logo" />
                          </div>
      
                          <span>UI</span>
      
                      </div>
      
                      <h3>React.js</h3>
      
                      <p>Interactive frontends with smooth user experiences.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nodedotjs.svg" alt="Node.js logo" />
                          </div>
      
                          <span>SERVER</span>
      
                      </div>
      
                      <h3>Node.js</h3>
      
                      <p>Reliable server-side runtime for modern applications.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nextdotjs.svg" alt="Next.js logo" />
                          </div>
      
                          <span>WEB</span>
      
                      </div>
      
                      <h3>Next.js</h3>
      
                      <p>High-performance websites with SEO-ready structure.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/tailwindcss.svg" alt="Tailwind CSS logo" />
                          </div>
      
                          <span>DESIGN</span>
      
                      </div>
      
                      <h3>Tailwind CSS</h3>
      
                      <p>Clean, responsive interfaces built with speed.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/firebase.svg" alt="Firebase logo" />
                          </div>
      
                          <span>CLOUD</span>
      
                      </div>
      
                      <h3>Firebase</h3>
      
                      <p>Authentication, database and hosting for fast launches.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/react.svg" alt="React Native logo" />
                          </div>
      
                          <span>APP</span>
      
                      </div>
      
                      <h3>React Native</h3>
      
                      <p>Cross-platform Android and iOS app development.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/amazonwebservices.svg" alt="AWS Cloud logo" />
                          </div>
      
                          <span>CLOUD</span>
      
                      </div>
      
                      <h3>AWS Cloud</h3>
      
                      <p>Cloud hosting, storage and scalable deployment setup.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/vercel.svg" alt="Vercel logo" />
                          </div>
      
                          <span>DEPLOY</span>
      
                      </div>
      
                      <h3>Vercel</h3>
      
                      <p>Fast frontend hosting with modern deployment workflows.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/docker.svg" alt="Docker logo" />
                          </div>
      
                          <span>DEVOPS</span>
      
                      </div>
      
                      <h3>Docker</h3>
      
                      <p>Containerized applications for stable production delivery.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/github.svg" alt="GitHub logo" />
                          </div>
      
                          <span>CODE</span>
      
                      </div>
      
                      <h3>GitHub</h3>
      
                      <p>Version control, collaboration and deployment pipelines.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/postgresql.svg" alt="PostgreSQL logo" />
                          </div>
      
                          <span>DB</span>
      
                      </div>
      
                      <h3>PostgreSQL</h3>
      
                      <p>Reliable relational database for business-critical systems.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openai.svg" alt="OpenAI logo" />
                          </div>
      
                          <span>AI</span>
      
                      </div>
      
                      <h3>OpenAI API</h3>
      
                      <p>AI chatbots, automation and intelligent business workflows.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openjdk.svg" alt="Java logo" />
                          </div>
      
                          <span>SOFTWARE</span>
      
                      </div>
      
                      <h3>Java</h3>
      
                      <p>Enterprise-grade backend and business software development.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/springboot.svg" alt="Spring Boot logo" />
                          </div>
      
                          <span>BACKEND</span>
      
                      </div>
      
                      <h3>Spring Boot</h3>
      
                      <p>Secure Java APIs and scalable backend systems for businesses.</p>
      
                  </div>
      
                  <div className="tech-box">
      
                      <div className="tech-top">
      
                          <div className="tech-logo">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/selenium.svg" alt="Software testing logo" />
                          </div>
      
                          <span>TESTING</span>
      
                      </div>
      
                      <h3>Software Testing</h3>
      
                      <p>Manual and automated testing for web, app and software quality.</p>
      
                  </div>
      
              </div>
      
          </section>
      
      
      
          <section className="why-section" id="why">
      
              <div className="why-content">
      
                  <div className="section-title why-title">
      
                      <span className="why-eyebrow">Why Choose QORANEST</span>
      
                      <h2>Why QORANEST?</h2>
      
                      <p>
                          A complete digital partner for fast, secure and scalable websites, apps, software and AI-powered growth.
                      </p>
      
                  </div>
      
                  <div className="why-points">
      
                      <article className="why-point-card fast">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>Fast Delivery</strong><p>Clear planning, quick execution and launch-focused delivery.</p></div>
                      </article>
      
                      <article className="why-point-card ui">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>Clean & Modern UI</strong><p>Professional interfaces designed for trust and conversion.</p></div>
                      </article>
      
                      <article className="why-point-card seo">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>SEO Optimized</strong><p>Search-ready pages, clean structure and performance basics.</p></div>
                      </article>
      
                      <article className="why-point-card price">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>Affordable Pricing</strong><p>Practical plans that match startups and growing businesses.</p></div>
                      </article>
      
                      <article className="why-point-card support">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>Dedicated Support</strong><p>Guidance, updates and support after your project goes live.</p></div>
                      </article>
      
                      <article className="why-point-card scale">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>Scalable Architecture</strong><p>Strong foundations for more users, features and growth.</p></div>
                      </article>
      
                      <article className="why-point-card secure">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>Secure Development</strong><p>Reliable code practices for safer websites, apps and tools.</p></div>
                      </article>
      
                      <article className="why-point-card ai">
                          <div className="why-point-visual"><i></i><i></i><i></i></div>
                          <div><strong>AI-Powered Solutions</strong><p>Automation, smart workflows and modern business intelligence.</p></div>
                      </article>
      
                  </div>
      
              </div>
      
              <div className="why-ad">
      
                  <div className="why-desktop-ad">
                      <div className="why-screen-top">
                          <span></span><span></span><span></span>
                          <p>qoranest growth system</p>
                      </div>
                      <div className="why-screen-body">
                          <div className="why-campaign">
                              <span>QORANEST Advantage</span>
                              <h3>Launch faster. Look better. Grow smarter.</h3>
                              <p>Professional delivery across websites, apps, software, SEO, support and AI automation.</p>
                              <div className="why-growth-chart">
                                  <i></i><i></i><i></i><i></i>
                              </div>
                              <div className="why-feature-cloud">
                                  <span>Fast Delivery</span>
                                  <span>Modern UI</span>
                                  <span>SEO Ready</span>
                                  <span>Secure Build</span>
                              </div>
                          </div>
                          <div className="why-metrics">
                              <div><strong>12h</strong><span>Support response</span></div>
                              <div><strong>AI</strong><span>Automation ready</span></div>
                              <div><strong>SEO</strong><span>Optimized setup</span></div>
                              <div><strong>360</strong><span>Complete solution</span></div>
                          </div>
                      </div>
                  </div>
      
                  <div className="why-mobile-ad">
                      <div className="why-mobile-head">
                          <span>QORANEST Advantage</span>
                          <h3>Everything your business needs to launch, grow and scale.</h3>
                      </div>
                      <div className="why-mobile-stats">
                          <div><strong>12h</strong><span>Response</span></div>
                          <div><strong>SEO</strong><span>Ready</span></div>
                          <div><strong>AI</strong><span>Enabled</span></div>
                      </div>
                      <div className="why-app-list">
                          <article className="why-mini-card fast">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>01</strong><h4>Fast Delivery</h4><p>Quick launch with a clear execution process.</p></div>
                          </article>
                          <article className="why-mini-card ui">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>02</strong><h4>Clean & Modern UI</h4><p>Premium layouts built for trust and clarity.</p></div>
                          </article>
                          <article className="why-mini-card seo">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>03</strong><h4>SEO Optimized</h4><p>Search-ready structure for better visibility.</p></div>
                          </article>
                          <article className="why-mini-card price">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>04</strong><h4>Affordable Pricing</h4><p>Smart packages for startups and businesses.</p></div>
                          </article>
                          <article className="why-mini-card support">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>05</strong><h4>Dedicated Support</h4><p>Helpful guidance before and after delivery.</p></div>
                          </article>
                          <article className="why-mini-card scale">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>06</strong><h4>Scalable Architecture</h4><p>Systems designed to grow with your users.</p></div>
                          </article>
                          <article className="why-mini-card secure">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>07</strong><h4>Secure Development</h4><p>Reliable code patterns and safer workflows.</p></div>
                          </article>
                          <article className="why-mini-card ai">
                              <div className="why-mini-visual"><i></i><i></i><i></i></div>
                              <div><strong>08</strong><h4>AI-Powered Solutions</h4><p>Automation and smart tools for modern growth.</p></div>
                          </article>
                      </div>
                  </div>
      
              </div>
      
          </section>
      
          
      
          <section className="about-section" id="about">
      
              <div className="section-title">
      
                  <h2>Meet Our Team</h2>
      
                  <p>
                      A focused digital solutions studio building websites, mobile apps, business software and AI-powered systems for modern businesses.
                  </p>
      
              </div>
      
              <div className="about-layout">
      
                  <div className="about-story">
                      <span>Who we are</span>
                      <h3>We turn business ideas into reliable digital products.</h3>
                      <p>
                          QORANEST helps startups, local businesses and growing teams move from manual work to modern digital systems. From a professional website to a custom admin panel, booking system, billing software or mobile app, we build with clean design, scalable logic and practical business goals in mind.
                      </p>
                      <div className="about-highlights">
                          <article className="about-solution-card web">
                              <div className="about-solution-visual"><i></i><i></i><i></i></div>
                              <div>
                                  <strong>Web</strong>
                                  <small>Conversion-focused business websites with responsive UI and SEO-ready structure.</small>
                              </div>
                          </article>
                          <article className="about-solution-card app">
                              <div className="about-solution-visual"><i></i><i></i><i></i></div>
                              <div>
                                  <strong>Apps</strong>
                                  <small>Android and iOS app experiences for customers, bookings, dashboards and operations.</small>
                              </div>
                          </article>
                          <article className="about-solution-card software">
                              <div className="about-solution-visual"><i></i><i></i><i></i></div>
                              <div>
                                  <strong>Software</strong>
                                  <small>Custom billing, admin, inventory and management systems for daily business work.</small>
                              </div>
                          </article>
                      </div>
                  </div>
      
                  <div className="team-panel">
                      <div className="team-heading">
                          <span>Meet the team</span>
                          <h3>Skilled people behind delivery</h3>
                      </div>
      
                      <div className="team-grid">
                          <article className="team-card">
                              <div className="team-photo"><span>AS</span><small>Image</small></div>
                              <h4>Aditya Sah</h4>
                              <p>Consultant, UI/UX Monitor, Personal Advisor</p>
                              <small>Qualification: BCA (Web Services) | Certified: Personality Development</small>
                          </article>
      
                          <article className="team-card">
                              <div className="team-photo"><span>SK</span><small>Image</small></div>
                              <h4>Sunny Kumar</h4>
                              <p>Backend Developer, Database and Team Leader</p>
                              <small>Qualification: BCA (Web Services)</small>
                          </article>
      
                          <article className="team-card">
                              <div className="team-photo"><span>BK</span><small>Image</small></div>
                              <h4>Bhavesh Kumar</h4>
                              <p>Frontend Developer, Sales Coordinator</p>
                              <small>Qualification: BCA (Web Services), MCA (AI & ML)</small>
                          </article>
      
                          <article className="team-card">
                              <div className="team-photo"><span>AN</span><small>Image</small></div>
                              <h4>Aditya Nishad</h4>
                              <p>Sales Executive, Digital Marketing</p>
                              <small>Qualification: BCA (Web Services)</small>
                          </article>
                      </div>
                  </div>
      
              </div>
      
              </section>
      
      
      
          <section className="reviews" id="reviews">
      
              <div className="section-title">
      
                  <h2>Testimonials</h2>
      
                  <p>
                      Curated feedback from businesses and teams who trusted QORANEST for digital delivery.
                  </p>
      
              </div>
      
              <div className="testimonial-showcase">
      
                  <div className="review-highlight">
      
                      <span>Client confidence</span>
                      <strong>5.0</strong>
                      <p>Consistent satisfaction across websites, apps, software and digital growth projects.</p>
      
                  </div>
      
                  <div className="testimonial-summary">
                      <span>What clients notice</span>
                      <h3>Clean design, clear communication and practical business solutions.</h3>
                      <div>
                          <small>Fast response</small>
                          <small>Modern UI</small>
                          <small>Reliable delivery</small>
                      </div>
                  </div>
      
              </div>
      
              
      
              <div className="review-container" id="reviewContainer">
      
                  <div className="review-card">
                      <span>★★★★★</span>
                      <h3>Ravi Kumar</h3>
                      <p>QORANEST delivered a clean business website with fast loading, professional design and clear service presentation.</p>
                      <small>Website Development</small>
                  </div>
      
                  <div className="review-card">
                      <span>★★★★★</span>
                      <h3>Aman Aggrawal</h3>
                      <p>The billing software made our daily work easier. Reports, entries and support response became much smoother.</p>
                      <small>Business Software</small>
                  </div>
      
                  <div className="review-card">
                      <span>★★★★★</span>
                      <h3>Abhishek Kumar</h3>
                      <p>Great experience for app planning, UI design and launch guidance. The process felt organized from start to finish.</p>
                      <small>Mobile App Planning</small>
                  </div>
      
              </div>
      
          </section>
      
          
      
          <section className="faq-section" id="faq">
      
              <div className="section-title">
      
                  <h2>Frequently Asked Questions</h2>
      
                  <p>
                      Quick answers about our websites, apps, software and project process.
                  </p>
      
              </div>
      
              <div className="faq-list">
      
                  <details>
                      <summary>What services does QORANEST provide?</summary>
                      <p>We build <a href="#services">websites, Android and iOS apps</a>, business software, billing systems, admin panels, AI automation, <a href="#services">SEO and digital marketing</a> solutions.</p>
                  </details>
      
                  <details>
                      <summary>How long does it take to build a website or app?</summary>
                      <p>Timelines depend on features and design complexity. A basic <a href="#services">website</a> can be planned quickly, while apps and custom software need a detailed requirement review.</p>
                  </details>
      
                  <details>
                      <summary>Do you provide maintenance after delivery?</summary>
                      <p>Yes. We can provide maintenance, updates, bug fixes, performance improvements and support after launch.</p>
                  </details>
      
                  <details>
                      <summary>Can you build custom billing or management software?</summary>
                      <p>Yes. We build custom systems for billing, inventory, employee management, booking, admin dashboards and <a href="#projects">business workflows</a>.</p>
                  </details>
      
                  <details>
                      <summary>Do you help with SEO and business marketing?</summary>
                      <p>Yes. We provide <a href="#services">SEO optimization</a>, <a href="#services">digital marketing</a> support and business growth-focused website structure.</p>
                  </details>
      
                  <details>
                      <summary>How do I start a project with QORANEST?</summary>
                      <p>Click <a href="#projectPopup" className="faq-project-link">Start Project</a>, fill in your details and requirement, and our team will connect with you to discuss the best plan.</p>
                  </details>
      
              </div>
      
          </section>
      
          
      
          <div className="social-links">
      
              <a href="https://wa.me/919570748838?text=Hello%20QORANEST%2C%20I%20want%20to%20discuss%20a%20project." className="social-link whatsapp-link" aria-label="WhatsApp" target="_blank" rel="noopener">
                  <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/whatsapp.svg" alt="WhatsApp logo" />
              </a>
      
          </div>
      
          
      
          <footer>
      
              <div className="footer-cta">
                  <div>
                      <span>Ready to build?</span>
                      <h2>Let's turn your idea into a digital product.</h2>
                  </div>
                  <a href="#projectPopup" id="footerStartBtn">Start Project</a>
              </div>
      
              <div className="footer-content">
      
                  
      
                  <div>
      
                      <h3>QORANEST</h3>
      
                      <p>
      
                          Modern websites, mobile apps, AI automation and business software
                          for startups, local businesses and growing teams.
      
                      </p>
      
                      <div className="footer-socials">
                          <a href="https://wa.me/919570748838?text=Hello%20QORANEST%2C%20I%20want%20to%20discuss%20a%20project." aria-label="WhatsApp" target="_blank" rel="noopener">
                              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/whatsapp.svg" alt="WhatsApp logo" />
                          </a>
                      </div>
      
                  </div>
      
                  
      
                  <div>
      
                      <h4>Quick Links</h4>
      
                      <a href="#home">Home</a>
      
                      <a href="#services">Services</a>
      
                      <a href="#projects">Projects</a>
      
                      <a href="#why">Why Choose Us</a>
      
                      <a href="#about">About</a>
      
                      <a href="#reviews">Testimonials</a>
      
                      <a href="#faq">FAQ</a>
      
                  </div>
      
                  <div>
      
                      <h4>Services</h4>
      
                      <a href="#services">Website Development</a>
      
                      <a href="#services">Mobile Apps</a>
      
                      <a href="#services">Business Software</a>
      
                      <a href="#services">AI Automation</a>
      
                  </div>
      
                  <div className="footer-contact">
      
                      <h4>Contact</h4>
      
                      <p>Phone: <a href="https://wa.me/919570748838?text=Hello%20QORANEST%2C%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noopener">+91 95707 48838</a></p>
      
                      
      
                      <p>Email:
                          <a href="mailto:qoranest@gmail.com">
                              qoranest@gmail.com
                          </a>
                      </p>
      
                      <p>Instagram: <a href="https://www.instagram.com/qoranest" target="_blank" rel="noopener">@qoranest</a></p>
      
                  </div>
      
              </div>
      
              
      
              <div className="copyright">
      
                  © 2026 QORANEST. All Rights Reserved.
      
              </div>
      
          </footer>
    </>
  );
}

export default App;
