import './App.css';

const teamMembers = [
  { name: 'Miguel', number: '16' },
  { name: 'Mike', number: '17' },
  { name: 'Nicolas', number: '19' },
  { name: 'Nyckollas', number: '21' },
  { name: 'Pedro Henrique', number: '23' },
  { name: 'Roberth', number: '26' },
];

const benefits = [
  'Reduz a contaminação do solo e da água por metais pesados.',
  'Favorece o reaproveitamento de componentes e materiais valiosos.',
  'Estimula uma cultura de consumo consciente dentro da comunidade escolar.',
];

const RecycleTechIcon = () => (
  <svg className="brand-icon" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 4 36.6 11.2v14.5L24 33 11.4 25.7V11.2L24 4Z" />
    <path d="M24 14.2v8.6l7.2 4.1" />
    <path d="M16.8 26.9 24 22.8l7.2-4.2" />
    <circle cx="24" cy="22.8" r="3.2" />
    <path d="M14 35.5h20.5" />
    <path d="M18 40h12.6" />
  </svg>
);

const HeroVisual = () => (
  <div className="hero-visual" aria-hidden="true">
    <div className="device-card device-card-primary">
      <span className="screen-line" />
      <span className="screen-line short" />
      <span className="screen-chip" />
    </div>
    <div className="device-card device-card-secondary">
      <span className="battery-top" />
      <span className="battery-fill" />
    </div>
    <div className="cycle-ring">
      <span>e</span>
    </div>
    <div className="leaf leaf-one" />
    <div className="leaf leaf-two" />
  </div>
);

const Header = () => (
  <header className="site-header">
    <a className="brand" href="#top" aria-label="Ir para o início">
      <RecycleTechIcon />
      <span>EletroRecicla</span>
    </a>

    <nav className="header-nav" aria-label="Navegacao principal">
      <a href="#sobre">Sobre</a>
      <a href="#equipe">Equipe</a>
      <span className="class-badge">INF2GM</span>
    </nav>
  </header>
);

const Hero = () => (
  <section className="hero-section" id="top">
    <div className="hero-content">
      <span className="eyebrow">Sustentabilidade + tecnologia</span>
      <h1>Transformando lixo eletrônico em consciência ambiental.</h1>
      <p className="hero-subtitle">
        O EletroRecicla apresenta orientações simples e acessíveis para o descarte
        correto de equipamentos eletrônicos, conectando informação, responsabilidade
        e cuidado com o futuro.
      </p>
      <p className="hero-impact">
        Celulares, pilhas, cabos e computadores descartados de forma incorreta podem
        liberar substâncias tóxicas e ampliar a poluição ambiental.
      </p>
      <a className="primary-button" href="#sobre">
        Conheça o Projeto
      </a>
    </div>

    <HeroVisual />
  </section>
);

const About = () => (
  <section className="about-section" id="sobre">
    <div className="section-heading">
      <span className="eyebrow">Sobre o projeto</span>
      <h2>Informação para descartar melhor</h2>
      <p>
        O lixo eletrônico cresce junto com o consumo de tecnologia. Quando esse
        descarte não segue o destino adequado, componentes químicos e metais pesados
        podem prejudicar pessoas, animais e ecossistemas.
      </p>
    </div>

    <div className="benefits-grid">
      {benefits.map((benefit, index) => (
        <article className="benefit-card" key={benefit}>
          <span className="benefit-number">0{index + 1}</span>
          <p>{benefit}</p>
        </article>
      ))}
    </div>
  </section>
);

const Team = () => (
  <section className="team-section" id="equipe">
    <div className="section-heading">
      <span className="eyebrow">Equipe INF2GM</span>
      <h2>Integrantes do TCC</h2>
    </div>

    <div className="team-grid">
      {teamMembers.map((member) => (
        <article className="member-card" key={member.number}>
          <div className="avatar" aria-hidden="true">
            <span>{member.name.charAt(0)}</span>
          </div>
          <h3>{member.name}</h3>
          <p>Nº {member.number}</p>
        </article>
      ))}
    </div>
  </section>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <strong>EletroRecicla</strong>
      <p>
        © {currentYear} INF2GM. Pequenas atitudes também reciclam o futuro.
      </p>
    </footer>
  );
};

const App = () => (
  <main className="app-shell">
    <Header />
    <Hero />
    <About />
    <Team />
    <Footer />
  </main>
);

export default App;
