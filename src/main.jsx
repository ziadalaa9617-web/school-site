import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { content, school } from './data/school';
import './styles.css';
import './motion/moment.css';
import developPhoto from './motion/moment.js';
import * as motion from './motion/lib.js';

const routes = Object.keys(content.ar.nav);
const routeHref = (route) => route === 'home' ? '#/' : '#/' + route;
const currentRoute = () => routes.includes(location.hash.slice(2)) ? location.hash.slice(2) : 'home';
const imagePath = (id) => '/images/' + id + '.jpg';

function whatsapp(message) {
  const number = /^\d{7,15}$/.test(school.whatsappNumber) ? school.whatsappNumber : '';
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
}

function Photo({ id, alt, featured = false, className = '' }) {
  const frame = useRef(null);
  useEffect(() => {
    if (!featured) return;
    const controller = developPhoto(frame.current, { look: 'film' }, motion);
    return () => controller.destroy?.();
  }, [featured, id]);
  return <figure ref={frame} className={'photo ' + className} data-moment={featured ? 'picture-develops' : undefined}>
    <img src={imagePath(id)} alt={alt} loading={featured ? 'eager' : 'lazy'} />
  </figure>;
}

function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

function Action({ route, children, secondary = false }) {
  return <a className={'button' + (secondary ? ' secondary' : '')} href={routeHref(route)}>{children}<Arrow /></a>;
}

function Home({ t, locale }) {
  const { home } = t;
  return <>
    <section className="home-hero" data-enter>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" />{home.eyebrow}</p>
          <h1>{home.title}<br /><strong>{home.accent}</strong></h1>
          <p className="intro">{home.intro}</p>
          <div className="actions"><Action route="admissions">{t.apply}</Action><Action route="programs" secondary>{t.explore}</Action></div>
        </div>
        <div className="hero-media">
          <Photo id={school.photos.hero} alt={t.alt.hero} featured />
          <div className="hero-note"><span className="sun-symbol" aria-hidden="true">✳</span><div><b>{home.open}</b><small>{home.year} <bdi>{school.sessions}</bdi></small></div></div>
        </div>
      </div>
    </section>
    <section className="stats-band">
      <div className="wrap stats">
        {school.facts.map((value, index) => <div key={value}><strong>{new Intl.NumberFormat(locale).format(value)}</strong><span>{home.stats[index]}</span></div>)}
      </div>
    </section>
    <section className="reasons"><div className="wrap">
      <h2>{home.why}</h2>
      <div className="reasons-grid">
        {home.values.map(([title, copy], index) => <article className="reason" key={title}><Photo id={school.photos[school.reasonsPhotos[index]]} alt="" /><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
      <div className="actions"><Action route="admissions">{t.apply}</Action></div>
      </div>
    </section>
  </>;
}

function Programs({ t, locale }) {
  return <section className="wrap section">
    <h2>{t.program.title}</h2>
    <div className="program-grid">
      {school.stages.map(({ key, tuition }, index) => {
        const [name, range, description] = t.program.stages[index];
        return <article className="program-card" key={key}><p className="stage-range">{range}</p><h3>{name}</h3><p>{description}</p><p className="tuition"><strong>{new Intl.NumberFormat(locale).format(tuition)}</strong> {t.program.currency}</p></article>;
      })}
    </div>
    <p>{t.program.note}</p><Action route="admissions">{t.apply}</Action>
  </section>;
}

function Admissions({ t, locale }) {
  const copy = t.admissions;
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const parent = form.elements.parent;
    if (!parent.value.trim()) {
      parent.setCustomValidity(copy.nameError);
      parent.reportValidity();
      return;
    }
    const grade = form.elements.grade.selectedOptions[0].textContent;
    const age = new Intl.NumberFormat(locale).format(Number(form.elements.age.value));
    const details = [parent.value.trim(), age, grade].map((value, index) => copy.fields[index] + ' — ' + value);
    window.open(whatsapp([copy.message, ...details].join('\n')), '_blank', 'noopener,noreferrer');
  }
  return <section className="wrap section admissions-grid">
    <div><h2>{copy.stepsTitle}</h2>
      <ol className="steps">{copy.steps.map(([title, description], index) => <li key={title}><span aria-hidden="true">{new Intl.NumberFormat(locale).format(index + 1)}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
    </div>
    <form className="application" onSubmit={submit}>
      <h2>{copy.formTitle}</h2>
      <label>{copy.fields[0]}<input name="parent" autoComplete="name" required maxLength={100} onInput={(event) => event.currentTarget.setCustomValidity('')} /></label>
      <label>{copy.fields[1]}<input name="age" type="number" inputMode="numeric" min={school.ages.min} max={school.ages.max} step="1" required /></label>
      <label>{copy.fields[2]}<select name="grade" defaultValue="" required><option value="" disabled>{copy.choose}</option>
        {school.stages.map(({ key, grades }, index) => <optgroup label={t.program.stages[index][0]} key={key}>
          {grades.map((grade) => <option value={grade} key={grade}>{typeof grade === 'number' ? copy.grade + ' ' + new Intl.NumberFormat(locale).format(grade) : copy.kg[grade]}</option>)}
        </optgroup>)}
      </select></label>
      <button className="button" type="submit">{copy.submit}<Arrow /></button>
      {!/^\d{7,15}$/.test(school.whatsappNumber) && <small>{copy.preview}</small>}
    </form>
  </section>;
}

function Campus({ t }) {
  return <section className="wrap section"><h2>{t.campus.title}</h2><div className="gallery">
    {school.gallery.map((key) => <Photo key={key} id={school.photos[key]} alt={t.alt[key]} />)}
  </div></section>;
}

function News({ t }) {
  return <section className="wrap section"><h2>{t.news.title}</h2><div className="events">
    {t.news.items.map(([date, title, description]) => <article key={date}><p className="stage-range">{date}</p><h3>{title}</h3><p>{description}</p></article>)}
  </div></section>;
}

function Contact({ t, locale }) {
  return <section className="wrap section contact-grid">
    <div><h2>{t.contact.title}</h2><p className="district">{t.location}</p><p>{t.contact.area}</p>
      <a className="button" href={whatsapp(t.admissions.message)} target="_blank" rel="noopener noreferrer">{t.contact.whatsapp}<Arrow /></a>
      {!/^\d{7,15}$/.test(school.whatsappNumber) && <small>{t.admissions.preview}</small>}
    </div>
    <iframe title={t.contact.map} src={school.districtMap + '&hl=' + locale} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  </section>;
}

const pages = { home: Home, programs: Programs, admissions: Admissions, campus: Campus, news: News, contact: Contact };

function App() {
  const [locale, setLocale] = useState(() => localStorage.getItem('horizon-language') === 'en' ? 'en' : 'ar');
  const [route, setRoute] = useState(currentRoute);
  const [menu, setMenu] = useState(false);
  const t = content[locale];
  const Page = pages[route];
  const title = route === 'home' ? t.school : t.pages[route][0] + ' · ' + t.school;
  const description = route === 'home' ? t.description : t.pages[route][1];

  useEffect(() => {
    function changeRoute() {
      setRoute(currentRoute());
      setMenu(false);
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    window.addEventListener('hashchange', changeRoute);
    return () => window.removeEventListener('hashchange', changeRoute);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = description;
  }, [locale, title, description]);

  function toggleLanguage() {
    const next = locale === 'ar' ? 'en' : 'ar';
    localStorage.setItem('horizon-language', next);
    setLocale(next);
  }

  return <>
    <a className="skip" href="#main" onClick={(event) => {
      event.preventDefault();
      document.getElementById('main').focus();
    }}>{t.skip}</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href={routeHref('home')} onClick={() => setMenu(false)}><span className="brand-mark" aria-hidden="true"><i /></span><span><b>{t.brand}</b><small>{t.subbrand}</small></span></a>
        <nav className={menu ? 'open' : ''} aria-label={t.navigation} id="navigation">
          {routes.map((key) => <a key={key} href={routeHref(key)} aria-current={key === route ? 'page' : undefined} onClick={() => setMenu(false)}>{t.nav[key]}</a>)}
        </nav>
        <button className="locale" type="button" onClick={toggleLanguage} lang={locale === 'ar' ? 'en' : 'ar'}><span aria-hidden="true">◎</span>{t.locale}</button>
        <button className="menu" type="button" aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{t.menu}</button>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      {route !== 'home' && <section className="page-hero" key={route} data-enter>
        <div className="wrap page-grid">
          <div><p className="eyebrow"><span aria-hidden="true" />{t.school}</p><h1>{t.pages[route][0]}</h1><p className="intro">{t.pages[route][1]}</p></div>
          <Photo id={school.photos[route]} alt={t.alt[route]} featured />
        </div>
      </section>}
      <Page key={route} t={t} locale={locale} />
    </main>
    <footer><div className="wrap footer-inner"><div><strong>{t.copyright}</strong><p>{t.location}</p></div><a href={school.photoLicense} target="_blank" rel="noopener noreferrer">{t.photos}</a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);



