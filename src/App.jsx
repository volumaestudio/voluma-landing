import React, { useState, useEffect } from 'react';
import { SunOutline } from './assets/icons/SunOutline';
import { MoonOutline } from './assets/icons/MoonOutline';
import logotipoOscuro from './assets/logotipo-oscuro.svg';
import logotipoClaro from './assets/logotipo-claro.svg';

// Imágenes comprimidas en src/assets/
import bambuBg from './assets/bambu-a1.webp';
import makerBg from './assets/maker-portrait.jpg';
import bazarImg from './assets/bazar.jpg';
import personalizacionImg from './assets/personalizacion.jpg';
import ingenieriaImg from './assets/ingenieria.jpg';

import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('inicio');
  const [navColorIndex, setNavColorIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const palette = ['#00E0FF', '#FF007F', '#FFE200'];

  const [volumenColor, setVolumenColor] = useState('#FF007F');
  const [serviciosColor, setServiciosColor] = useState('#FFFFFF');
  const [contactoColor, setContactoColor] = useState('#FFFFFF');
  const [ubicacionColor, setUbicacionColor] = useState('#FFFFFF');

  const [themeBtnColor, setThemeBtnColor] = useState('currentColor');

  // DISPARADOR DE EVENTOS DE CONVERSIÓN PARA META ADS
  const trackWhatsAppEvent = (tipoConversion) => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', {
        content_name: tipoConversion,
        currency: 'USD'
      });
    }
  };

  useEffect(() => {
    if (theme === 'light') {
      setServiciosColor('#0F172A');
      setContactoColor('#0F172A');
      setUbicacionColor('#0F172A');
    } else {
      setServiciosColor('#FFFFFF');
      setContactoColor('#FFFFFF');
      setUbicacionColor('#FFFFFF');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  // Detector de animaciones al hacer scroll
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-visible');
          entry.target.classList.remove('scroll-hidden');
        } else {
          entry.target.classList.remove('scroll-visible');
          entry.target.classList.add('scroll-hidden');
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-30px 0px -30px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elementsToAnimate = document.querySelectorAll('.scroll-anim-left, .scroll-anim-right');
    elementsToAnimate.forEach((el) => observer.observe(el));

    return () => {
      elementsToAnimate.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Detector de sección activa
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const sections = ['inicio', 'servicios', 'contacto', 'ubicacion'];
      const scrollPosition = scrollPos + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTitleHover = (currentColor, setter) => {
    let newColor;
    do {
      newColor = palette[Math.floor(Math.random() * palette.length)];
    } while (newColor === currentColor);
    setter(newColor);
  };

  const handleThemeBtnMouseEnter = () => {
    let newColor;
    do {
      newColor = palette[Math.floor(Math.random() * palette.length)];
    } while (newColor === themeBtnColor);
    setThemeBtnColor(newColor);
  };

  const handleThemeBtnMouseLeave = () => setThemeBtnColor('currentColor');
  const handleActiveNavHover = () => setNavColorIndex((prev) => (prev + 1) % palette.length);
  const handleNavClick = () => setMobileMenuOpen(false);

  return (
    <div className={`voluma-layout ${theme}`}>
      
      {/* BOTÓN FLOTANTE MODO OSCURO / CLARO */}
      <button 
        onClick={toggleTheme} 
        className="floating-theme-btn" 
        onMouseEnter={handleThemeBtnMouseEnter}
        onMouseLeave={handleThemeBtnMouseLeave}
        title="Cambiar modo claro / oscuro"
      >
        {theme === 'dark' ? <SunOutline circleColor={themeBtnColor} /> : <MoonOutline circleColor={themeBtnColor} />}
      </button>

      {/* NAVBAR */}
      <header className="voluma-header">
        <div className="nav-container">
          <div className="brand-logo-wrapper" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <a href="#inicio" className="brand-logo" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(!mobileMenuOpen); }}>
              <img src={theme === 'dark' ? logotipoOscuro : logotipoClaro} alt="VOLUMA" className="logo-main" />
            </a>
          </div>

          <div className={`nav-right ${mobileMenuOpen ? 'open' : ''}`}>
            <nav className="nav-links">
              {[
                { id: 'inicio', label: 'Quiénes somos' },
                { id: 'servicios', label: 'Servicios' },
                { id: 'contacto', label: 'Contacto' },
                { id: 'ubicacion', label: 'Ubicación' },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`nav-link-item ${isActive ? 'active-nav' : ''}`}
                    onMouseEnter={isActive ? handleActiveNavHover : undefined}
                    style={isActive ? { color: palette[navColorIndex] } : {}}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="voluma-main">
        
        {/* INICIO */}
        <section 
          id="inicio" 
          className="content-section full-width-section hero-banner-section"
          style={{ backgroundImage: `url(${bambuBg})` }}
        >
          <div className="hero-content-wrapper scroll-anim-left">
            <h1 className="hero-title hero-forced-light">
              DE LA IDEA AL{' '}
              <span 
                style={{ color: volumenColor, transition: 'color 0.3s ease', cursor: 'pointer' }} 
                onMouseEnter={() => handleTitleHover(volumenColor, setVolumenColor)}
              >
                VOLUMEN
              </span>
            </h1>
            <p className="hero-subtitle hero-forced-light-desc">
              Somos un emprendimiento emergente especializado en impresión 3D de alta precisión. Transformamos tus ideas, proyectos y repuestos en realidades tangibles con un fuerte enfoque en la <strong>personalización total</strong>.
            </p>
          </div>
        </section>

        {/* TIENDA ONLINE EN CONSTRUCCIÓN */}
        <section 
          className="content-section full-width-section construction-banner-section"
          style={{ backgroundImage: `url(${makerBg})` }}
        >
          <div className="construction-banner-content scroll-anim-right">
            <h3 className="construction-title-pure">
              TIENDA ONLINE<br />EN CONSTRUCCIÓN
            </h3>
            <p className="construction-desc-pure">
              Pronto habilitaremos nuestra plataforma web completa. Mientras tanto, <strong>puedes realizar tus pedidos y cotizar de inmediato</strong> con atención directa a través de nuestro canal automatizado.
            </p>
            <div className="construction-btn-wrapper">
              <a 
                href="https://wa.me/584226346848?text=%C2%A1Epa,%20mi%20pana!%20Vengo%20de%20la%20web%20y%20necesito%20cotizar%20un%20proyecto%20o%20pieza%20en%20impresi%C3%B3n%203D." 
                target="_blank" 
                rel="noreferrer" 
                className="line-theme-btn"
                onClick={() => trackWhatsAppEvent('Boton Tienda Construccion')}
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* SECCIÓN NUESTRAS LÍNEAS */}
        <section id="servicios" className="content-section text-center section-title-area">
          <div className="scroll-anim-left">
            <h2 
              className="section-title"
              style={{ color: serviciosColor, transition: 'color 0.3s ease', cursor: 'pointer' }}
              onMouseEnter={() => handleTitleHover(serviciosColor, setServiciosColor)}
            >
              NUESTRAS LÍNEAS
            </h2>
            <p className="hero-subtitle center-title-sub">
              Explora cómo convertimos la tecnología 3D en soluciones prácticas, artísticas y funcionales.
            </p>
          </div>
        </section>

        {/* BANNERS DE LÍNEAS */}
        <div className="dynamic-lines-container">
          
          {/* BAZAR (Entra de izquierda a derecha) */}
          <section 
            className="content-section full-width-section line-banner align-left"
            style={{
              backgroundImage: theme === 'dark' 
                ? `linear-gradient(90deg, rgba(11, 12, 16, 0.95) 0%, rgba(11, 12, 16, 0.75) 55%, rgba(11, 12, 16, 0.2) 100%), url(${bazarImg})`
                : `linear-gradient(90deg, rgba(248, 250, 252, 0.95) 0%, rgba(248, 250, 252, 0.85) 55%, rgba(248, 250, 252, 0.3) 100%), url(${bazarImg})`
            }}
          >
            <div className="line-content scroll-anim-left">
              <h3 className="line-title">Bazar</h3>
              <p className="line-desc">
                Artículos prediseñados, figuras coleccionables, accesorios únicos y objetos listos para llevar que enamoran a primera vista.
              </p>
              <a 
                href="https://wa.me/c/584226346848" 
                target="_blank" 
                rel="noreferrer" 
                className="line-theme-btn"
                onClick={() => trackWhatsAppEvent('Catalogo Bazar')}
              >
                Ver productos
              </a>
            </div>
          </section>

          {/* PERSONALIZACIÓN (Entra de derecha a izquierda) */}
          <section 
            className="content-section full-width-section line-banner align-right"
            style={{
              backgroundImage: theme === 'dark'
                ? `linear-gradient(270deg, rgba(11, 12, 16, 0.95) 0%, rgba(11, 12, 16, 0.75) 55%, rgba(11, 12, 16, 0.2) 100%), url(${personalizacionImg})`
                : `linear-gradient(270deg, rgba(248, 250, 252, 0.95) 0%, rgba(248, 250, 252, 0.85) 55%, rgba(248, 250, 252, 0.3) 100%), url(${personalizacionImg})`
            }}
          >
            <div className="line-content scroll-anim-right">
              <h3 className="line-title">Personalización</h3>
              <p className="line-desc">
                Diseñamos y fabricamos esa idea que tienes en la cabeza. Llaveros, logos, trofeos y regalos totalmente personalizados.
              </p>
              <a 
                href="https://wa.me/584226346848?text=%C2%A1Epa,%20chamo!%20Tengo%20una%20idea%20en%20mente%20y%20quiero%20ver%20si%20la%20podemos%20montar%20en%20tu%20impresora." 
                target="_blank" 
                rel="noreferrer" 
                className="line-theme-btn"
                onClick={() => trackWhatsAppEvent('Cotizar Idea')}
              >
                Cotizar idea
              </a>
            </div>
          </section>

          {/* INGENIERÍA INVERSA (Entra de izquierda a derecha) */}
          <section 
            className="content-section full-width-section line-banner align-left"
            style={{
              backgroundImage: theme === 'dark'
                ? `linear-gradient(90deg, rgba(11, 12, 16, 0.95) 0%, rgba(11, 12, 16, 0.75) 55%, rgba(11, 12, 16, 0.2) 100%), url(${ingenieriaImg})`
                : `linear-gradient(90deg, rgba(248, 250, 252, 0.95) 0%, rgba(248, 250, 252, 0.85) 55%, rgba(248, 250, 252, 0.3) 100%), url(${ingenieriaImg})`
            }}
          >
            <div className="line-content scroll-anim-left">
              <h3 className="line-title">Ingeniería Inversa</h3>
              <p className="line-desc">
                Recreamos repuestos rotos, piezas mecánicas descontinuadas y componentes exactos adaptados a requerimientos de alta resistencia.
              </p>
              <a 
                href="https://wa.me/584226346848?text=%C2%A1Epale!%20Se%20me%20rompi%C3%B3%20una%20pieza%20/%20repuesto%20y%20necesito%20ver%20si%20la%20podemos%20replicar%20a%20medida%20con%20ustedes." 
                target="_blank" 
                rel="noreferrer" 
                className="line-theme-btn"
                onClick={() => trackWhatsAppEvent('Consultar Ingenieria')}
              >
                Consultar pieza
              </a>
            </div>
          </section>

        </div>

        {/* CONTACTO */}
        <section id="contacto" className="content-section text-center">
          <div className="scroll-anim-left">
            <h2 
              className="section-title"
              style={{ color: contactoColor, transition: 'color 0.3s ease', cursor: 'pointer' }}
              onMouseEnter={() => handleTitleHover(contactoColor, setContactoColor)}
            >
              CONTACTO Y REDES
            </h2>
            <p className="hero-subtitle centered-subtext">
              Conéctate con nosotros de forma directa para consultas rápidas o presupuestos.
            </p>
          </div>
          
          <div className="contact-grid scroll-anim-right">
            <a 
              href="https://wa.me/584226346848?text=%C2%A1Epa,%20mi%20gente!%20Vengo%20de%20la%20p%C3%A1gina%20web%20y%20quiero%20hacerles%20una%20consulta%20r%C3%A1pida." 
              target="_blank" 
              rel="noreferrer" 
              className="contact-box card-whatsapp"
              onClick={() => trackWhatsAppEvent('Contacto General')}
            >
              <div className="contact-text-center">
                <h4>WhatsApp</h4>
                <p>Consulta el catálogo</p>
              </div>
            </a>

            <a href="https://www.instagram.com/volumaestudio/" target="_blank" rel="noreferrer" className="contact-box card-instagram">
              <div className="contact-text-center">
                <h4>Instagram</h4>
                <p>@volumaestudio</p>
              </div>
            </a>

            <a href="https://www.tiktok.com/@volumaestudio" target="_blank" rel="noreferrer" className="contact-box card-tiktok">
              <div className="contact-text-center">
                <h4>TikTok</h4>
                <p>@volumaestudio</p>
              </div>
            </a>
          </div>
        </section>

        {/* UBICACIÓN */}
        <section id="ubicacion" className="content-section text-center" style={{ borderBottom: 'none' }}>
          <div className="scroll-anim-left">
            <h2 
              className="section-title"
              style={{ color: ubicacionColor, transition: 'color 0.3s ease', cursor: 'pointer' }}
              onMouseEnter={() => handleTitleHover(ubicacionColor, setUbicacionColor)}
            >
              CÓMO LLEGAR A VOLUMA
            </h2>
            <p className="hero-subtitle centered-subtext">
              Visítanos o planifica la ruta para retirar tus piezas impresas en 3D directamente.
            </p>
          </div>

          <div className="location-grid-clean scroll-anim-right">
            <div className="location-text-side">
              <div className="address-three-lines">
                <p className="address-main">Bloque C6, Urbanismos José Rafael Núñez Tenorio</p>
                <p>Av. Roosevelt</p>
                <p>Caracas 1041, Distrito Capital</p>
              </div>
            </div>

            <div className="location-map-side">
              <div className="map-responsive-container">
                <iframe 
                  title="Ubicación VOLUMA Caracas"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.2299149998507!2d-66.89972042496228!3d10.482533289648927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2a5917a13bde05%3A0xb3c04323588cd827!2sVoluma!5e0!3m2!1ses-419!2sve!4v1786863857413!5m2!1ses-419!2sve" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="strict-origin-when-cross-origin">
                </iframe>
              </div>
            </div>
          </div>
        </section>

        <footer className="voluma-footer text-center scroll-anim-left">
          <p>© 2026 VOLUMA Estudio. Todos los derechos reservados.</p>
        </footer>
      </main>

    </div>
  );
}

export default App;