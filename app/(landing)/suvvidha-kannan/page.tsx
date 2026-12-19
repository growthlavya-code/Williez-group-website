import Reveal from './Reveal';

const IMG = 'images/suvvidha/';

const Icon = {
  cap: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M4 18 24 9l20 9-20 9L4 18Z" />
      <path d="M12 22v9c0 3 5.5 6 12 6s12-3 12-6v-9" />
      <path d="M44 18v11" />
    </svg>
  ),
  people: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="15" r="6" />
      <path d="M13 38c0-7 5-11 11-11s11 4 11 11" />
      <circle cx="10" cy="19" r="4" />
      <path d="M3 36c0-5 3-8 7-8" />
      <circle cx="38" cy="19" r="4" />
      <path d="M45 36c0-5-3-8-7-8" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 20c-2-5-11-6-12 1-1 6 12 13 12 13s13-7 12-13c-1-7-10-6-12-1Z" />
      <path d="M4 34h8l8 5h12l10-7c1.5-1-.5-4-2.5-3L32 33" />
      <path d="M20 33h9" />
    </svg>
  ),
};

export default function SuvvidhaKannan() {
  return (
    <>
      <header className="sk-nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand" aria-label="Williez Group">
            <img src={`${IMG}logo.svg`} alt="Williez Group" />
          </a>
          <nav>
            <a href="#about">About</a>
            <a href="#philosophy">Philosophy</a>
            <a href="#ventures">Ventures</a>
            <a href="#foundation">Foundation</a>
            <a href="#legacy">Legacy</a>
          </nav>
          <a href="./" className="btn sm">Williez Group</a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="stripes" aria-hidden="true" />
          <div className="dots" aria-hidden="true" />
          <div className="wrap hero-in">
            <div className="hero-copy" data-r>
              <span className="eyebrow light">Leadership Profile</span>
              <h1>
                Suvvidha
                <br />
                Kannan
              </h1>
              <p className="hero-sub">Entrepreneur. Educationist. Institution Builder.</p>
              <p className="hero-line">
                <em>An Entrepreneurial Journey Since 2005.</em>
              </p>
              <div className="cta">
                <a href="#about" className="btn white">Her Journey</a>
                <a href="#ventures" className="btn ghost">Williez Ventures</a>
              </div>
            </div>
            <div className="hero-photo" data-r>
              <div className="arch">
                <img src={`${IMG}portrait.jpg`} alt="Suvvidha Kannan" />
              </div>
              <div className="since">
                <b>2005</b>
                <span>Since</span>
              </div>
            </div>
          </div>
        </section>

        {/* ROLES BAR */}
        <section className="roles wrap" data-r>
          <div className="role">
            <i>{Icon.cap}</i>
            <div>
              <b>Founder &amp; Director</b>
              <span>Williez Education Pvt. Ltd.</span>
            </div>
          </div>
          <div className="role">
            <i>{Icon.people}</i>
            <div>
              <b>Founder &amp; Director</b>
              <span>Williez Educrew Pvt. Ltd.</span>
            </div>
          </div>
          <div className="role">
            <i>{Icon.heart}</i>
            <div>
              <b>Chairman</b>
              <span>Williez Foundation</span>
            </div>
          </div>
        </section>

        {/* 01 ABOUT */}
        <section id="about" className="about wrap">
          <div className="collage" data-r>
            <img className="c1" src={`${IMG}meeting.jpg`} alt="Suvvidha Kannan in a meeting" />
            <img className="c2" src={`${IMG}kids.jpg`} alt="Suvvidha Kannan with children" />
            <div className="badge">
              <b>01</b>
            </div>
          </div>
          <div className="about-copy" data-r>
            <span className="eyebrow">01 / The Woman Behind the Vision</span>
            <h2>
              The Woman Behind <span className="g">the Vision</span>
            </h2>
            <p className="lead">
              Suvvidha Kannan is an entrepreneur and educationist with over two decades of experience in
              institution building, enterprise development and social impact.
            </p>
            <ul className="ticks">
              <li>
                <b>2005</b>
                <span>What began with home tuitions in 2005</span>
              </li>
              <li>
                <b>2009</b>
                <span>evolved into the establishment of her first educational institution in 2009, laying the foundation for Williez Group.</span>
              </li>
            </ul>
            <p>
              Her journey reflects independent thinking, entrepreneurial conviction and the ambition to build
              institutions of enduring significance.
            </p>
          </div>
        </section>

        {/* 02 PHILOSOPHY */}
        <section id="philosophy" className="philo">
          <div className="wrap" data-r>
            <span className="eyebrow">02 / The Entrepreneurial Philosophy</span>
            <h2 className="big">
              Beyond Business.
              <br />
              <span className="g">Beyond Boundaries.</span>
            </h2>
            <div className="two">
              <p>
                For Suvvidha, entrepreneurship is about recognising possibilities, creating opportunities and
                building enterprises with lasting relevance.
              </p>
              <p>
                Her leadership brings together strategic ambition, institutional excellence and social
                responsibility, extending beyond conventional industry boundaries.
              </p>
            </div>
            <div className="counters">
              <div>
                <b data-count="2005" data-from="1980">2005</b>
                <span>Home tuitions</span>
              </div>
              <div>
                <b data-count="2009" data-from="1980">2009</b>
                <span>First educational institution</span>
              </div>
              <div>
                <b>Two Decades</b>
                <span>of Entrepreneurship</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03 VENTURES */}
        <section id="ventures" className="ventures wrap">
          <div className="sec-head" data-r>
            <span className="eyebrow">03 / An Evolving Legacy</span>
            <h2>
              Distinct Ventures. <span className="g">A Collective Purpose.</span>
            </h2>
          </div>
          <div className="cards">
            <article className="card" data-r>
              <div className="ph">
                <img src={`${IMG}kids.jpg`} alt="Williez Education" />
              </div>
              <div className="card-b">
                <h3>Williez Education</h3>
                <p className="tag">Advancing the Future of Learning.</p>
                <p>
                  An education enterprise focused on early childhood education, institutional development,
                  curriculum innovation and progressive learning ecosystems.
                </p>
              </div>
            </article>
            <article className="card" data-r>
              <div className="ph">
                <img src={`${IMG}stage2.jpg`} alt="Williez Educrew forum" />
              </div>
              <div className="card-b">
                <h3>Williez Educrew</h3>
                <p className="tag">Bringing Perspectives Together.</p>
                <p>
                  Through Global EDu Crew, the enterprise curates distinguished forums that bring together
                  influential voices, business leaders, entrepreneurs, educators and decision-makers.
                </p>
              </div>
            </article>
            <article className="card" data-r>
              <div className="ph">
                <img src={`${IMG}cert.jpg`} alt="Williez Foundation" style={{ objectPosition: '75% 30%' }} />
              </div>
              <div className="card-b">
                <h3>Williez Foundation</h3>
                <p className="tag">No Child Should Have to Give Up on Education.</p>
                <p>
                  Through Williez Foundation, she works towards equitable access to education, early childhood
                  development and educational continuity.
                </p>
              </div>
            </article>
          </div>
          <blockquote className="belief" data-r>
            Built on the belief that the earliest years of life deserve the greatest attention.
          </blockquote>
        </section>

        {/* FLAGSHIP FORUMS */}
        <section className="forums">
          <div className="stripes soft" aria-hidden="true" />
          <div className="wrap forums-in">
            <div className="forums-copy" data-r>
              <span className="eyebrow light">Williez Educrew</span>
              <h2>Its flagship brands include:</h2>
              <div className="pills">
                <div className="pill">
                  <b>GEC</b>
                  <span>Global Education Conclave</span>
                </div>
                <div className="pill">
                  <b>EYES</b>
                  <span>Early Years Education Summit</span>
                </div>
                <div className="pill">
                  <b>GBC</b>
                  <span>Global Business Conclave</span>
                </div>
              </div>
              <p className="close">
                Creating spaces for intellectual exchange, strategic collaborations and meaningful opportunities.
              </p>
            </div>
            <div className="forums-photo" data-r>
              <img src={`${IMG}stage1.jpg`} alt="Williez Educrew forum on stage" />
            </div>
          </div>
        </section>

        {/* 04 FOUNDATION */}
        <section id="foundation" className="found wrap">
          <div className="found-copy" data-r>
            <span className="eyebrow">04 / Purpose Beyond Enterprise</span>
            <h3 className="kicker">Williez Foundation</h3>
            <h2>
              No Child Should Have to <span className="g">Give Up on Education.</span>
            </h2>
            <p>
              Education remains at the heart of Suvvidha’s journey, both as an entrepreneurial pursuit and a
              social responsibility.
            </p>
            <p>
              Through Williez Foundation, she works towards equitable access to education, early childhood
              development and educational continuity.
            </p>
            <div className="kiran">
              <p>
                Her commitment extends beyond conventional classrooms, reaching underserved children, including
                those living within prison environments through the <b>Nanhi Kiran initiative.</b>
              </p>
            </div>
            <p className="belief-line">
              She believes that a child’s circumstances should never determine their right to education or the
              possibilities of their future.
            </p>
          </div>
          <div className="found-photo" data-r>
            <img src={`${IMG}cert.jpg`} alt="Suvvidha Kannan at Williez Foundation" />
          </div>
        </section>

        {/* 05 LEGACY */}
        <section id="legacy" className="legacy">
          <div className="wrap legacy-in">
            <div className="legacy-photo" data-r>
              <img src={`${IMG}award.jpg`} alt="Suvvidha Kannan receiving an award" />
            </div>
            <div className="legacy-copy" data-r>
              <span className="eyebrow">05 / Leadership &amp; Legacy</span>
              <h2>
                Building for Generations, <span className="g">Not Just for Today.</span>
              </h2>
              <p>
                Suvvidha’s vision is to build institutions that outlive their founders, enterprises that remain
                relevant across generations and initiatives that contribute meaningfully to society.
              </p>
              <p>
                For her, success is measured not merely by the scale of an enterprise, but by the opportunities it
                creates, the lives it influences and the legacy it leaves behind.
              </p>
            </div>
          </div>
          <div className="wrap trio" data-r>
            <div>
              <i>01</i>
              <span>the opportunities it creates</span>
            </div>
            <div>
              <i>02</i>
              <span>the lives it influences</span>
            </div>
            <div>
              <i>03</i>
              <span>the legacy it leaves behind</span>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="closing">
          <div className="stripes" aria-hidden="true" />
          <div className="wrap" data-r>
            <span className="eyebrow light">Suvvidha Kannan</span>
            <h2>
              Two Decades of Entrepreneurship.
              <br />
              <em>A Commitment to Education.</em>
              <br />
              A Vision Beyond Boundaries.
            </h2>
            <p className="place">MUMBAI · INDIA</p>
          </div>
        </section>
      </main>

      <footer className="sk-foot">
        <div className="wrap foot-in">
          <img src={`${IMG}logo.svg`} alt="Williez Group" />
          <span>Suvvidha Kannan / Leadership Profile</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <Reveal />
    </>
  );
}
