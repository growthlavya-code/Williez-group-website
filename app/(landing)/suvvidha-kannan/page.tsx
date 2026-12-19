
const IMG = 'images/suvvidha/';

const GALLERY = [
  { src: 'stage1.jpg', alt: 'On stage at a Williez Educrew forum', pos: '50% 45%' },
  { src: 'kids.jpg', alt: 'With children at Williez Education', pos: '60% 55%' },
  { src: 'award.jpg', alt: 'Receiving an award', pos: '48% 40%' },
  { src: 'meeting.jpg', alt: 'In a meeting', pos: '58% 50%' },
  { src: 'stage2.jpg', alt: 'With delegates at a forum', pos: '50% 50%' },
  { src: 'cert.jpg', alt: 'At Williez Foundation', pos: '70% 35%' },
  { src: 'portrait.jpg', alt: 'At an event', pos: '50% 25%' },
];

const I = {
  check: <path d="M5 12.5 10 17 19 7" />,
  cap: (
    <>
      <path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" />
      <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
    </>
  ),
  people: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M6.5 19c0-3.4 2.5-5.5 5.5-5.5s5.5 2.1 5.5 5.5" />
      <circle cx="5" cy="10" r="2.2" />
      <path d="M1.5 18c0-2.5 1.5-4 3.5-4" />
      <circle cx="19" cy="10" r="2.2" />
      <path d="M22.5 18c0-2.5-1.5-4-3.5-4" />
    </>
  ),
  heart: (
    <>
      <path d="M12 10c-1-2.6-5.6-3-6 .5-.4 3 6 6.5 6 6.5s6.4-3.5 6-6.5c-.4-3.5-5-3.1-6-.5Z" />
      <path d="M2 17h3.5l4 2.5h6l5-3.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" />
    </>
  ),
  child: (
    <>
      <circle cx="12" cy="6" r="2.6" />
      <path d="M12 9.5v6M8 11l4 1.5 4-1.5M9.5 21l2.5-5.5 2.5 5.5" />
    </>
  ),
  case: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V5.5h6v2M3 13h18" />
    </>
  ),
  door: (
    <>
      <path d="M5 21V4h10v17M15 6h4v15M3 21h18" />
      <circle cx="12" cy="13" r=".9" />
    </>
  ),
  tree: (
    <>
      <path d="M12 21v-7M12 14l-3-3M12 15l3.5-3.5" />
      <path d="M12 3c3.9 0 7 2.9 7 6.5 0 2.6-1.7 4.3-4 5H9c-2.3-.7-4-2.4-4-5C5 5.9 8.1 3 12 3Z" />
    </>
  ),
};

const Ico = ({ d }: { d: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {d}
  </svg>
);

/** Section heading with the large faint word behind it, as in the reference theme. */
const Head = ({ mark, kicker, children, left }: { mark: string; kicker: string; children: React.ReactNode; left?: boolean }) => (
  <div className={`head${left ? ' left' : ''}`} data-r>
    <span className="mark" aria-hidden="true">{mark}</span>
    <span className="kicker">{kicker}</span>
    <h2>{children}</h2>
  </div>
);

export default function SuvvidhaKannan() {
  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <div className="tb-in">
          <span className="tb-ic">
            <Ico d={I.check} />
          </span>
          <span className="tb-t">An Entrepreneurial Journey Since 2005.</span>
          <span className="tb-r">Mumbai · India</span>
        </div>
      </div>

      {/* HEADER */}
      <header className="hdr">
        <a href="#top" className="logo-tile" aria-label="Williez Group">
          <img src={`${IMG}logo.svg`} alt="Williez Group" />
        </a>
        <nav className="menu">
          <a href="#top" className="on">Home</a>
          <a href="#about">About</a>
          <a href="#ventures">Ventures</a>
          <a href="#educrew">Educrew</a>
          <a href="#foundation">Foundation</a>
          <a href="#legacy">Legacy</a>
        </nav>
        <a href="./" className="hdr-sq" aria-label="Williez Group website">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </a>
      </header>

      <main id="top">
        {/* HERO — the whole portrait, uncropped, blended into a light background */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" style={{ backgroundImage: `url(${IMG}stage1.jpg)` }} />
          <img className="hero-person" src={`${IMG}portrait.jpg`} alt="Suvvidha Kannan" />
          <div className="hero-in">
            <div className="hero-copy" data-r>
              <span className="kicker">Leadership Profile</span>
              <h1>
                Suvvidha <span className="g">Kannan</span>
              </h1>
              <p className="hero-titles">
                Entrepreneur. Educationist. <span className="g">Institution Builder.</span>
              </p>
              <p className="hero-line">An Entrepreneurial Journey Since 2005.</p>
              <a href="#about" className="btn-ck">
                Her Journey
                <span>
                  <Ico d={I.check} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* AT A GLANCE — roles card + about block */}
        <section id="about" className="sec glance">
          <Head mark="vision" kicker="Suvvidha Kannan">
            The Woman Behind
            <br />
            the Vision
          </Head>
          <div className="wrap glance-grid">
            <div className="roles-card" data-r>
              <div className="rc-ph" style={{ backgroundImage: `url(${IMG}stage1.jpg)` }} />
              <div className="rc-in">
                <div className="role">
                  <i>
                    <Ico d={I.cap} />
                  </i>
                  <div>
                    <b>Founder &amp; Director</b>
                    <span>Williez Education</span>
                  </div>
                </div>
                <div className="role">
                  <i>
                    <Ico d={I.people} />
                  </i>
                  <div>
                    <b>Founder &amp; Director</b>
                    <span>Williez Educrew</span>
                  </div>
                </div>
                <div className="role">
                  <i>
                    <Ico d={I.heart} />
                  </i>
                  <div>
                    <b>Chairman</b>
                    <span>Williez Foundation</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-card" data-r>
              <div className="ac-ph">
                <img src={`${IMG}meeting.jpg`} alt="Suvvidha Kannan in a meeting" />
              </div>
              <div className="ac-in">
                <span className="kicker">Entrepreneur. Educationist.</span>
                <p className="lead">
                  Suvvidha Kannan is an entrepreneur and educationist with over two decades of experience in
                  institution building, enterprise development and social impact.
                </p>
                <p>
                  Her journey reflects independent thinking, entrepreneurial conviction and the ambition to build
                  institutions of enduring significance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IN ACTION — black & white photo slider with her cut-out portrait in the centre */}
        <section className="inaction" aria-label="Suvvidha Kannan in action">
          <div className="wrap ia-head">
            <div data-r>
              <span className="kicker">In Action</span>
              <h2>
                Leading from <span className="g">the front.</span>
              </h2>
            </div>
            <div className="ia-tools">
              <span>Drag to browse</span>
              <button type="button" id="iaBack" aria-label="Previous photograph">←</button>
              <button type="button" id="iaPause" className="ia-auto on" aria-label="Turn auto slide off" aria-pressed="true">
                <i aria-hidden="true" />
                <b>Auto slide: on</b>
              </button>
              <button type="button" id="iaNext" aria-label="Next photograph">→</button>
            </div>
          </div>
          <div className="ia-stage">
            <div className="ia-window" id="iaWindow">
              <div className="ia-track" id="iaTrack">
                {[...GALLERY, ...GALLERY].map((g, i) => (
                  <figure key={i} className="ia-item" aria-hidden={i >= GALLERY.length ? true : undefined}>
                    <img src={`${IMG}${g.src}`} alt={i < GALLERY.length ? g.alt : ''} style={{ objectPosition: g.pos }} draggable={false} />
                  </figure>
                ))}
              </div>
            </div>
            <svg className="ia-mask top" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0H1440V40C1440 40 1200 100 720 100C240 100 0 40 0 40V0Z" />
            </svg>
            <svg className="ia-mask bottom" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 100H1440V60C1440 60 1200 0 720 0C240 0 0 60 0 60V100Z" />
            </svg>
            <div className="ia-hero" aria-hidden="true">
              <span className="ia-ring" />
              <img src={`${IMG}cutout.webp`} alt="" />
            </div>
          </div>
          <p className="ia-name">Suvvidha Kannan · Entrepreneur. Educationist. Institution Builder.</p>
        </section>

        {/* MISSION-STYLE CARDS — the three ventures */}
        <section id="ventures" className="sec ventures">
          <Head mark="legacy" kicker="An Evolving Legacy">
            Distinct Ventures.
            <br />
            <span className="g">A Collective Purpose.</span>
          </Head>
          <div className="wrap cards">
            <article className="card" data-r>
              <div className="card-ph">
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
              <div className="card-ph">
                <img src={`${IMG}stage2.jpg`} alt="Williez Educrew" />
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
              <div className="card-ph">
                <img src={`${IMG}cert.jpg`} alt="Williez Foundation" style={{ objectPosition: '78% 30%' }} />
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
        </section>

        {/* GOLD STRIP with photo — like the reference's manifesto strip */}
        <section className="strip">
          <div className="wrap strip-in" data-r>
            <h2>Built on the belief that the earliest years of life deserve the greatest attention.</h2>
            <img src={`${IMG}kids.jpg`} alt="" className="strip-ph" />
          </div>
        </section>

        {/* MEET — photo + philosophy */}
        <section id="philosophy" className="sec meet">
          <div className="wrap meet-grid">
            <div className="meet-ph" data-r>
              <img src={`${IMG}award.jpg`} alt="Suvvidha Kannan receiving an award" />
            </div>
            <div className="meet-copy">
              <Head mark="beyond" kicker="The Entrepreneurial Philosophy" left>
                Beyond Business.
                <br />
                <span className="g">Beyond Boundaries.</span>
              </Head>
              <div data-r>
                <p>
                  For Suvvidha, entrepreneurship is about recognising possibilities, creating opportunities and
                  building enterprises with lasting relevance.
                </p>
                <p>
                  Her leadership brings together strategic ambition, institutional excellence and social
                  responsibility, extending beyond conventional industry boundaries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COUNTER — like the reference's big contribution figure */}
        <section className="sec counter">
          <Head mark="journey" kicker="Since 2005">
            An Entrepreneurial Journey
          </Head>
          <div className="wrap count-row" data-r>
            <div className="cnt">
              <b data-count="2005" data-from="1950">2005</b>
              <span>What began with home tuitions in 2005</span>
            </div>
            <div className="cnt-line" aria-hidden="true" />
            <div className="cnt">
              <b data-count="2009" data-from="1950">2009</b>
              <span>
                evolved into the establishment of her first educational institution in 2009, laying the
                foundation for Williez Group.
              </span>
            </div>
            <div className="cnt-line" aria-hidden="true" />
            <div className="cnt">
              <b className="word">Educrew</b>
              <span>
                <strong>Williez Educrew</strong> — Bringing Perspectives Together. Creating spaces for intellectual
                exchange, strategic collaborations and meaningful opportunities.
              </span>
            </div>
          </div>
        </section>

        {/* FULL-WIDTH PHOTO BAND — Educrew */}
        <section id="educrew" className="band" style={{ backgroundImage: `url(${IMG}stage2.jpg)` }}>
          <div className="band-panel" data-r>
            <span className="kicker light">Williez Educrew</span>
            <h2>Bringing Perspectives Together.</h2>
            <p>
              Through Global EDu Crew, the enterprise curates distinguished forums that bring together influential
              voices, business leaders, entrepreneurs, educators and decision-makers.
            </p>
            <p className="small-h">Its flagship brands include:</p>
            <ul className="brands">
              <li>
                <i>
                  <Ico d={I.globe} />
                </i>
                <span>
                  Global Education Conclave <b>(GEC)</b>
                </span>
              </li>
              <li>
                <i>
                  <Ico d={I.child} />
                </i>
                <span>
                  Early Years Education Summit <b>(EYES)</b>
                </span>
              </li>
              <li>
                <i>
                  <Ico d={I.case} />
                </i>
                <span>
                  Global Business Conclave <b>(GBC)</b>
                </span>
              </li>
            </ul>
            <p className="band-close">
              Creating spaces for intellectual exchange, strategic collaborations and meaningful opportunities.
            </p>
          </div>
        </section>

        {/* FOUNDATION */}
        <section id="foundation" className="sec found">
          <Head mark="purpose" kicker="Purpose Beyond Enterprise">
            Williez Foundation
          </Head>
          <div className="wrap found-grid">
            <div className="found-ph" data-r>
              <img src={`${IMG}cert.jpg`} alt="Suvvidha Kannan at Williez Foundation" />
            </div>
            <div className="found-copy" data-r>
              <h3>
                No Child Should Have to <span className="g">Give Up on Education.</span>
              </h3>
              <p>
                Education remains at the heart of Suvvidha’s journey, both as an entrepreneurial pursuit and a
                social responsibility.
              </p>
              <p>
                Through Williez Foundation, she works towards equitable access to education, early childhood
                development and educational continuity.
              </p>
              <p className="kiran">
                Her commitment extends beyond conventional classrooms, reaching underserved children, including
                those living within prison environments through the <b>Nanhi Kiran initiative.</b>
              </p>
            </div>
          </div>
        </section>

        {/* QUOTE BAND — like the reference's testimonial section */}
        <section className="quote">
          <span className="mark light" aria-hidden="true">belief</span>
          <div className="wrap quote-in" data-r>
            <img src={`${IMG}cert.jpg`} alt="" className="q-face" />
            <div>
              <span className="q-mk">“</span>
              <p>
                She believes that a child’s circumstances should never determine their right to education or the
                possibilities of their future.
              </p>
              <span className="q-by">Suvvidha Kannan</span>
            </div>
          </div>
        </section>

        {/* LEGACY */}
        <section id="legacy" className="sec legacy">
          <Head mark="legacy" kicker="Leadership &amp; Legacy">
            Building for Generations,
            <br />
            <span className="g">Not Just for Today.</span>
          </Head>
          <div className="wrap leg-txt" data-r>
            <p>
              Suvvidha’s vision is to build institutions that outlive their founders, enterprises that remain
              relevant across generations and initiatives that contribute meaningfully to society.
            </p>
            <p>
              For her, success is measured not merely by the scale of an enterprise, but by the opportunities it
              creates, the lives it influences and the legacy it leaves behind.
            </p>
          </div>
          <div className="wrap trio">
            <div className="t" data-r>
              <i>
                <Ico d={I.door} />
              </i>
              <span>The opportunities it creates</span>
            </div>
            <div className="t" data-r>
              <i>
                <Ico d={I.people} />
              </i>
              <span>The lives it influences</span>
            </div>
            <div className="t" data-r>
              <i>
                <Ico d={I.tree} />
              </i>
              <span>The legacy it leaves behind</span>
            </div>
          </div>
        </section>

        {/* CTA STRIP */}
        <section className="cta">
          <div className="wrap cta-in" data-r>
            <h2>
              Two Decades of Entrepreneurship. <span>A Commitment to Education.</span> A Vision Beyond Boundaries.
            </h2>
            <a href="./" className="btn-ck light">
              Williez Group
              <span>
                <Ico d={I.check} />
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="f-brand">
            <div className="f-tile">
              <img src={`${IMG}logo.svg`} alt="Williez Group" />
            </div>
            <p>Entrepreneur. Educationist. Institution Builder.</p>
          </div>
          <div>
            <h4>Ventures</h4>
            <a href="#ventures">Williez Education</a>
            <a href="#educrew">Williez Educrew</a>
            <a href="#foundation">Williez Foundation</a>
          </div>
          <div>
            <h4>Profile</h4>
            <a href="#about">The Woman Behind the Vision</a>
            <a href="#philosophy">The Entrepreneurial Philosophy</a>
            <a href="#legacy">Leadership &amp; Legacy</a>
          </div>
          <div>
            <h4>Suvvidha Kannan</h4>
            <p>Mumbai · India</p>
          </div>
        </div>
        <div className="f-bot">
          <div className="wrap">© Williez Group</div>
        </div>
      </footer>

    </>
  );
}
