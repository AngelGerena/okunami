import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Dices, Check, Palette, UserPlus, QrCode, Smartphone, Layers, Type, ArrowRight, MessageCircle, Minus, Plus } from 'lucide-react';
import type { Card } from '../lib/types';
import { sampleCard } from '../lib/seed';
import { deriveTokens, randomButton, randomSeeds, FONT_PAIRS } from '../lib/theme';
import { TEMPLATES } from '../templates';
import { ALL_DESIGNS, NICHES, applyDesign, demoCardFor, sampleFor } from '../lib/niches';
import { FEATURED, RETIRED } from '../lib/retired';
import Brand from '../components/Brand';
import heroLogo from '../assets/okunami-wordmark.png';
import { AGENT_CONTACT, AGENT_PRICE, APP_NAME, PLANS, STUDIO, STUDIO_CONTACT, TEAM, clampCards, teamTotal } from '../lib/plans';
import { sfx } from '../lib/sfx';
import { decorative } from '../lib/a11y';
import { DESIGN_COUNT, NICHE_COUNT, designsLabel } from '../lib/counts';
import { HAS_LEGAL, LEGAL } from '../lib/legal';
import { dollars, useStudioOffer } from '../lib/offers';
import CardRenderer from '../components/CardRenderer';
import { rich, useT } from '../lib/i18n';
import LangToggle from '../components/LangToggle';
import { FROM_LANDING, rememberLandingScroll, takeLandingScroll } from '../lib/demoReturn';

/* In-page jumps use scrollIntoView, not #hash links: the demo build routes by hash. */
const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Designs left out of the landing page only. They still exist in the app and on existing cards. */
const HIDE_ON_LANDING = new Set<string>(['terminal', 'inbox']);

/** The hero phone cycles through these showpiece designs until someone rolls the dice. */
const SHOWCASE = ['neonsign', 'velvet', 'turntable', 'passport', 'polish', 'synthwave', 'signature', 'stones', 'goldring'];
/** Gallery order: the Featured 12 first, then niche designs, then the generic starter layouts. */
const galleryRank = (id: string, niche?: string) => { const f = FEATURED.indexOf(id); return f >= 0 ? f : niche ? 100 : 200; };

function Ticker({ items, tone }: { items: string[]; tone: 'pink' | 'cyan' | 'orange' }) {
  const line = items.join('  ✶  ');
  return (
    <div className={`mx-ticker mx-ticker--${tone}`} aria-hidden>
      <span>{line}  ✶  {line}  ✶  </span>
    </div>
  );
}

/** Klarna Pay in 4 is offered at Stripe checkout on yearly plans up to this amount (USD). */
const KLARNA_MAX = 2000;

export default function Landing() {
  const designsLabelT = (n: number) => designsLabel(n, lang);
  const { t, lang } = useT();
  const studio = useStudioOffer();
  const founding = studio.known && studio.active;
  const base = useMemo(() => sampleCard(), []);
  const showcase = useMemo(() => SHOWCASE.map((t) => ALL_DESIGNS.find((x) => x.design.template === t)).filter(Boolean) as typeof ALL_DESIGNS, []);
  /* Four rows of the marquee: every fourth niche per row, so each row mixes categories. */
  const nicheRows = useMemo(() => [0, 1, 2, 3].map((r) => NICHES.filter((_, k) => k % 4 === r)), []);
  const [i, setI] = useState(0);
  const [rolled, setRolled] = useState<Card | null>(null);
  const [rolls, setRolls] = useState(0);
  const [yearly, setYearly] = useState(false);
  const [cardsRaw, setCardsRaw] = useState(String(TEAM.initial));   // Business: how many cards (typed text, clamped on use)
  const cards = clampCards(parseInt(cardsRaw, 10));

  useEffect(() => {
    if (rolled || reduced()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % showcase.length), 3200);
    return () => window.clearInterval(t);
  }, [rolled, showcase.length]);

  /* Coming back from a demo: put the visitor back on the design tile they opened, not the top of the page.
     Re-applied briefly while the gallery's images settle the page height. */
  useLayoutEffect(() => {
    const y = takeLandingScroll();
    if (y === null) return;
    const go = () => window.scrollTo({ top: y, behavior: 'auto' });
    go();
    const timers = [60, 200, 500].map((ms) => window.setTimeout(go, ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const cur = showcase[i];
  const heroCard = rolled ?? applyDesign(sampleFor(base, cur.niche), cur.niche, cur.design);
  const heroMode = rolled ? 'light' : cur.design.mode;

  const roll = () => {
    sfx('dice');
    const s = randomSeeds();
    const pair = FONT_PAIRS[Math.floor(Math.random() * FONT_PAIRS.length)];
    const pick = ALL_DESIGNS[Math.floor(Math.random() * ALL_DESIGNS.length)];
    const c = applyDesign(sampleFor(base, pick.niche), pick.niche, pick.design);
    setRolled({ ...c, theme: { ...c.theme, tokens: deriveTokens(s), button: randomButton(), fonts: { display: pair.display, body: pair.body } } });
    setRolls((n) => n + 1);
  };

  return (
    <div className="mx">
      {/* ---------------------------------------------------------------- nav */}
      <header className="mx-nav">
        <Brand tone="dark" />
        <nav aria-label={t("Main")}><LangToggle tone="dark" />{rich(t("<x1>Niches</x1><x2>Designs</x2><x3>Pricing</x3><x4>Studio</x4><x5>Sign in</x5><x6>Try it free</x6>"), { x1: (c) => <button type="button" className="mx-navlink" onClick={() => jump('niches')}>{c}</button>, x2: (c) => <button type="button" className="mx-navlink" onClick={() => jump('layouts')}>{c}</button>, x3: (c) => <button type="button" className="mx-navlink" onClick={() => jump('pricing')}>{c}</button>, x4: (c) => <button type="button" className="mx-navlink" onClick={() => jump('studio')}>{c}</button>, x5: (c) => <Link to="/login" className="mx-navlink">{c}</Link>, x6: (c) => <Link to="/signup" className="mx-btn mx-btn--pink mx-btn--sm">{c}</Link> })}</nav>
      </header>

      {/* ---------------------------------------------------------------- hero */}
      <section className="mx-hero">
        <div className="mx-hero__copy">
          <img src={heroLogo} alt="" aria-hidden className="mx-hero__logo mx-hero__logo--m" />
          <span className="mx-sticker mx-sticker--orange s1">{designsLabelT(DESIGN_COUNT)}</span>
          <h1 className="mx-mega">{rich(t("Make <x1>your</x1> mark."), { x1: (c) => <span className="pink">{c}</span> })}</h1>
          <p className="mx-lede">{rich(t("Digital business cards that look like <b>your</b> brand, down to the last button. Barbers, salons, DJs, realtors, churches: pick your niche and walk out with a card people actually save."), { b: (c) => <b>{c}</b> })}</p>
          <div className="mx-ctas">
            <Link to="/signup" className="mx-btn mx-btn--pink mx-btn--lg">{t("Try Pro free for 14 days")} <ArrowRight size={20} /></Link>
            <button type="button" className="mx-btn mx-btn--ghost mx-btn--lg" onClick={roll}><Dices size={20} /> {t("Roll a random look")}</button>
          </div>
          <ul className="mx-ticks">
            <li><Check size={16} /> {t("No app to download")}</li>
            <li><Check size={16} /> {t("Scan. Share. Connect. It's that simple.")}</li>
            <li><Check size={16} /> {t("Saves to any phone in one step")}</li>
          </ul>
        </div>

        <div className="mx-hero__stage">
          <img src={heroLogo} alt="" aria-hidden className="mx-hero__logo" />
          <span className="mx-sun" aria-hidden />
          <span className="mx-sticker mx-sticker--cyan s2">{t("QR ready")}</span>
          <span className="mx-sticker mx-sticker--pink s3">{t("No app needed")}</span>
          <div className="mx-phone" key={rolled ? `r${rolls}` : `s${i}`}>
            <div className="mx-phone__screen" {...decorative}><CardRenderer card={heroCard} mode={heroMode} sound={false} /></div>
          </div>
          <button type="button" className="mx-dice" onClick={roll} aria-label={t("Roll a random look")}><Dices size={28} /></button>
          <p className="mx-caption">
            {rolled
              ? <>{rich(t("Roll {rolls}: <b>{name}</b> layout. <x2>Open this demo</x2> <x3>Back to the showcase</x3>", { rolls, name: TEMPLATES.find((t) => t.id === rolled.template)?.name }), { b: (c) => <b>{c}</b>, x2: (c) => <Link className="mx-link" to={`/demo/${rolled.template}`} state={FROM_LANDING} onClick={rememberLandingScroll}>{c}</Link>, x3: (c) => <button type="button" className="mx-link" onClick={() => setRolled(null)}>{c}</button> })}</>
              : <>Now showing <b>{cur.design.name}</b> for {cur.niche.name.toLowerCase()}. <Link className="mx-link" to={`/demo/${cur.design.template}`} state={FROM_LANDING} onClick={rememberLandingScroll}>{rich(t("Open this demo<x1> of the {name} design</x1>", { name: cur.design.name }), { x1: (c) => <span className="sr">{c}</span> })}</Link></>}
          </p>
        </div>
      </section>

      <Ticker tone="pink" items={[designsLabelT(DESIGN_COUNT), t('{n} niches', { n: NICHE_COUNT }), t('Scan'), t('Save'), t('Share'), t('QR and link'), t('Made in Florida')]} />

      {/* ---------------------------------------------------------------- features */}
      <section className="mx-feats" aria-label={t("What you get")}>
        <h2 className="mx-h2">{rich(t("Loud where it counts. <x1>Easy</x1> everywhere else."), { x1: (c) => <span className="cyan">{c}</span> })}</h2>
        <div className="mx-feats__grid">
          {[
            { icon: Layers, t: 'N designs', d: 'Neon signs, straight razors, turntables, passports, wax seals. Pro members get new drops every other month.', c: 'pink' },
            { icon: Palette, t: 'Recolor anything', d: 'Select any part of your card to change its color. Contrast is checked live so it stays readable.', c: 'cyan' },
            { icon: Smartphone, t: 'Buttons that pop', d: 'Ten styles, eight shapes and eight finishes, tuned for light and dark mode.', c: 'orange' },
            { icon: Type, t: 'Your brand kit', d: 'Pull colors from your logo, paste hex codes from Canva, or upload your own fonts.', c: 'cyan' },
            { icon: UserPlus, t: 'One-step save', d: 'Adds your photo, numbers, address and links straight into their contacts.', c: 'orange' },
            { icon: QrCode, t: 'QR and link', d: 'Print it, stick it, share it. The same link works everywhere.', c: 'pink' },
          ].map((f) => (
            <article key={f.t} className={`mx-tile mx-tile--${f.c}`}>
              <span className="mx-tile__ic"><f.icon size={26} strokeWidth={2} /></span>
              <h3>{f.t === 'N designs' ? designsLabelT(DESIGN_COUNT) : t(f.t)}</h3>
              <p>{t(f.d)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- niche marquee */}
      <section className="mx-nm" id="niches" aria-labelledby="dir-h">
        <div className="mx-nm__rows" aria-hidden>
          {nicheRows.map((row, r) => (
            <div key={r} className={`mx-nm__row mx-nm__row--${r % 2 ? 'line mx-nm__row--rev' : 'fill'}`}>
              <span className="mx-nm__track" style={{ animationDelay: `-${r * 19}s`, animationDuration: `${84 + r * 12}s` }}>
                {[...row, ...row].map((n, k) => <span key={k}>{t(n.name)}<i>/</i></span>)}
              </span>
            </div>
          ))}
        </div>
        <div className="mx-nm__panel">
          {rich(t("<x1>{NICHE_COUNT} niches · {v}</x1><x2>Find your niche</x2><x3>If you have a line of work, we have a card for it.</x3>", { NICHE_COUNT, v: designsLabelT(DESIGN_COUNT) }), { x1: (c) => <p className="mx-eyebrow">{c}</p>, x2: (c) => <h2 id="dir-h" className="mx-nm__h">{c}</h2>, x3: (c) => <p className="mx-nm__sub">{c}</p> })}
          <button type="button" className="mx-btn mx-btn--pink mx-btn--lg" onClick={() => jump('layouts')}>{t("See all designs")} <ArrowRight size={20} /></button>
        </div>
        <p className="sr">{NICHES.map((n) => t(n.name)).join(', ')}</p>
      </section>

      {/* ---------------------------------------------------------------- designs strip */}
      <section className="mx-layouts" id="layouts">
        <h2 className="mx-h2">{rich(t("Swipe the <x1>wall</x1> of designs."), { x1: (c) => <span className="pink">{c}</span> })}</h2>
        <div className="mx-strip" role="region" aria-label={t("Design gallery. Scrolls sideways. Each design has an Open demo link.")} tabIndex={0}>
          {[...TEMPLATES].filter((t) => !t.hidden && !HIDE_ON_LANDING.has(t.id) && !RETIRED.has(t.id)).sort((a, b) => galleryRank(a.id, a.niche) - galleryRank(b.id, b.niche)).map((tpl) => {
            const demo = demoCardFor(base, tpl.id);
            const hit = demo.design && demo.niche ? { niche: demo.niche, design: demo.design } : null;
            return (
              <figure key={tpl.id}>
                <div className="mx-mini" {...decorative}><div className="mx-miniscale">
                  <CardRenderer card={demo.card} mode={demo.mode} sound={false} />
                </div></div>
                <figcaption>
                  <b>{hit?.design.name ?? tpl.name}</b><small>{hit ? hit.niche.name : demo.niche?.name ?? tpl.bestFor}</small>
                  <Link className="mx-demo" to={`/demo/${tpl.id}`} state={FROM_LANDING} onClick={rememberLandingScroll}>{t("Open demo")}<span className="sr">{t(" of the {v} design", { v: hit?.design.name ?? tpl.name })}</span> <ArrowRight size={14} aria-hidden /></Link>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <Ticker tone="cyan" items={[t('Barbershops'), t('Nail spas'), t('Salons'), t('Massage'), t('DJs'), t('Weddings'), t('Realtors'), t('Churches'), t('Tech')]} />

      {/* ---------------------------------------------------------------- two ways to get a card */}
      <section className="mx-paths" id="paths" aria-labelledby="paths-h">
        <div className="mx-paths__in">
          <h2 id="paths-h" className="mx-dir__h">{t("Two ways to get your card")}</h2>
          <div className="mx-paths__grid">
            <article className="mx-path">
              <p className="mx-eyebrow">{t("Make it yourself")}</p>
              <h3>{t("OKUNAMI")}</h3>
              <p>{t("Build your own card in about five minutes, and change it whenever you like.")}</p>
              <ul>
                <li><Check size={16} aria-hidden /> {t("Try Pro free for 14 days, no credit card")}</li>
                <li><Check size={16} aria-hidden /> {t("Pro is $8 a month, Care is $16 and Business is $6 a card.")}</li>
                <li><Check size={16} aria-hidden /> {t("You edit it yourself, any time")}</li>
              </ul>
              <Link to="/signup" className="mx-btn mx-btn--pink">{t("Try Pro free")} <ArrowRight size={18} aria-hidden /></Link>
            </article>
            <article className="mx-path mx-path--studio">
              <p className="mx-eyebrow">{t("Done for you")}</p>
              <h3>{t("OKUNAMI Studio")}</h3>
              <p>{t("We design and set up your card for you, starting with a free consult.")}</p>
              <ul>
                {founding
                  ? <li><Check size={16} aria-hidden /> <span>{rich(t("<b>Founding 50:</b> custom design {price} instead of {base}. {left} of {spots} spots left, ends Dec 31.", { price: dollars(studio.cents), base: dollars(studio.regular), left: studio.left, spots: studio.spots }), { b: (c) => <b>{c}</b> })}</span></li>
                  : <li><Check size={16} aria-hidden /> {t("Custom card from $149, custom team design $249")}</li>}
                <li><Check size={16} aria-hidden /> {t("Plus an OKUNAMI Pro, Care or Business subscription, which every Studio card needs")}</li>
                <li><Check size={16} aria-hidden /> {t("We handle the design, copy and setup")}</li>
              </ul>
              <button type="button" className="mx-btn mx-btn--ghost" onClick={() => jump('studio')}>{t("See what Studio includes")} <ArrowRight size={18} aria-hidden /></button>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- pricing */}
      <section className="mx-pricing" id="pricing">
        <h2 className="mx-h2 mx-h2--dark">{rich(t("Try Pro free. <x1>Go loud</x1> for $8."), { x1: (c) => <span className="pinkdeep">{c}</span> })}</h2>
        <div className="mx-bill" role="radiogroup" aria-label={t("Billing")}>
          <button type="button" role="radio" aria-checked={!yearly} className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>{t("Monthly")}</button>
          <button type="button" role="radio" aria-checked={yearly} className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>{rich(t("Yearly <x1>2 months free</x1>"), { x1: (c) => <span>{c}</span> })}</button>
        </div>
        <div className="mx-plans">
          {PLANS.map((p) => {
            const featured = !!p.featured;
            const perCard = !!p.perCard;
            const shown = p.price === 0 ? 0 : yearly ? Math.round((p.yearly / 12) * 100) / 100 : p.price;
            const total = teamTotal(cards, yearly);
            return (
              <article key={p.id} className={`mx-plan ${featured ? 'is-featured' : ''}`}>
                {featured && <span className="mx-sticker mx-sticker--orange s4">{t("Most popular")}</span>}
                <h3>{t(p.name)}</h3>
                <p className="mx-price"><b>${shown % 1 ? shown.toFixed(2) : shown}</b><span>/{p.price === 0 ? t('forever') : perCard ? t('card a month') : t('month')}</span></p>
                <p className="mx-billnote">{p.price === 0 ? t('No card needed') : yearly ? (perCard ? t('Billed ${y} per card a year', { y: p.yearly }) : t('Billed ${y} a year', { y: p.yearly })) : t('Billed monthly, cancel anytime')}</p>
                {yearly && p.price > 0 && (() => {
                  const due = perCard ? total : p.yearly;   // Klarna Pay in 4 covers $1 to $2,000
                  return due <= KLARNA_MAX ? <p className="mx-klarna">{t('or 4 payments of ${x} with Klarna', { x: (due / 4).toFixed(2) })}</p> : null;
                })()}
                <p className="mx-pitch">{t(p.pitch)}</p>
                {perCard && (
                  <div className="mx-seats">
                    <span id="seats-l">{t("How many cards?")}</span>
                    <div className="mx-seats__ctl" role="group" aria-labelledby="seats-l">
                      <button type="button" aria-label={t("Fewer cards")} disabled={cards <= TEAM.min} onClick={() => setCardsRaw(String(clampCards(cards - 1)))}><Minus size={18} /></button>
                      <input type="number" inputMode="numeric" min={TEAM.min} max={TEAM.max} value={cardsRaw} aria-label={t("Number of cards")}
                        onChange={(e) => setCardsRaw(e.target.value)} onBlur={() => setCardsRaw(String(cards))} />
                      <button type="button" aria-label={t("More cards")} disabled={cards >= TEAM.max} onClick={() => setCardsRaw(String(clampCards(cards + 1)))}><Plus size={18} /></button>
                    </div>
                    <p className="mx-seats__total" aria-live="polite">
                      {rich(yearly
                        ? t("<b>${total}</b> a year for {cards} cards (about ${m} a month)", { total: total.toLocaleString(), cards, m: Math.round(total / 12).toLocaleString() })
                        : t("<b>${total}</b> a month for {cards} cards", { total: total.toLocaleString(), cards }), { b: (c) => <b>{c}</b> })}
                    </p>
                  </div>
                )}
                <ul>{p.features.map((f) => <li key={f}><Check size={16} /> {t(f, { designs: DESIGN_COUNT })}</li>)}</ul>
                <Link to={p.price === 0 ? '/signup' : `/signup?plan=${p.id}&billing=${yearly ? 'year' : 'month'}${perCard ? `&cards=${cards}` : ''}`} className={`mx-btn ${featured ? 'mx-btn--navy' : 'mx-btn--pink'}`}>{p.price === 0 ? t('Try Pro free') : t('Choose {name}', { name: t(p.name) })}</Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------------- studio */}
      <section className="mx-studio" id="studio" aria-labelledby="studio-h">
        <div className="mx-studio__in">
          <header className="mx-studio__head">{rich(t("<x1>OKUNAMI Studio by Finesse Media</x1><x2>Want us to build it for you?</x2><x3>We're a creative studio led by a creative director and photographer. We design your card and shoot your portrait.</x3>"), { x1: (c) => <p className="mx-eyebrow">{c}</p>, x2: (c) => <h2 id="studio-h" className="mx-dir__h">{c}</h2>, x3: (c) => <p className="mx-dir__sub">{c}</p> })}</header>

          <div className="mx-studio__two">
            <section className="mx-studio__box" aria-labelledby="pay-h">
              <h3 id="pay-h">{t("What you pay")}</h3>
              <dl>
                <div>{rich(t("<x1>Studio setup</x1><x2>One time. ${from} for a custom card, or ${team} for a custom team design. Your exact price is confirmed in your free consult, before you pay.</x2>", { from: STUDIO[0].from, team: STUDIO[2].from }), { x1: (c) => <dt>{c}</dt>, x2: (c) => <dd>{c}</dd> })}
                  <dd className="mx-pay__inc"><strong>{t("What the custom card includes")}</strong>
                    <ul>{STUDIO[0].includes.map((i) => <li key={i}><Check size={16} aria-hidden /> {t(i)}</li>)}</ul>
                  </dd>
                  <dd className="mx-pay__inc">{rich(t("<b>AI agents are separate.</b> Custom AI agents start at ${price} each. See AI agents below.", { price: AGENT_PRICE }), { b: (c) => <strong>{c}</strong> })}</dd>
                </div>
                <div>{rich(t("<x1>OKUNAMI subscription</x1><x2>Required for every Studio card: Pro at ${price} a month, Care at ${price2} a month, or Business at ${price3} a card a month.</x2>", { price: PLANS[1].price, price2: PLANS[2].price, price3: PLANS[3].price }), { x1: (c) => <dt>{c}</dt>, x2: (c) => <dd>{c}</dd> })}</div>
              </dl>
              {founding && <p className="mx-founding">{rich(t("<b>Founding 50.</b> The first {spots} customers get a custom card designed for {price} instead of {base}. {left} spots left. Ends at {spots} spots or December 31, 2026, whichever comes first. Needs a Pro or Care plan. After that the price goes back to {base}. Teams on Business get the custom team design at ${team}.", { spots: studio.spots, price: dollars(studio.cents), base: dollars(studio.regular), left: studio.left, team: STUDIO[2].from }), { b: (c) => <b>{c}</b> })}</p>}
            </section>
            <section className="mx-studio__box" aria-labelledby="how-h">
              <h3 id="how-h">{t("How it works")}</h3>
              <ol>
                <li>{rich(t("<b>Request a free consult.</b> Tell us about your business."), { b: (c) => <b>{c}</b> })}</li>
                <li>{rich(t("<b>We build a private preview.</b> You review it before you pay."), { b: (c) => <b>{c}</b> })}</li>
                <li>{rich(t("<b>You approve it and pay through Stripe.</b>"), { b: (c) => <b>{c}</b> })}</li>
                <li>{rich(t("<b>We set up your live address by hand.</b> It is an address on okunami.pro that we provide. Already own a domain? We can connect it for you."), { b: (c) => <b>{c}</b> })}</li>
              </ol>
            </section>
          </div>

          <div className="mx-studio__grid">
            {STUDIO.map((s) => (
              <article key={s.id} className="mx-studio__card">
                <h3>{t(s.name)}</h3>
                {founding && s.id === 'signature'
                  ? <p className="mx-studio__from">{rich(t("founding price <b>{price}</b> <s>{base}</s>", { price: dollars(studio.cents), base: dollars(studio.regular) }), { b: (c) => <b>{c}</b>, s: (c) => <s>{c}</s> })}</p>
                  : <p className="mx-studio__from">{rich(t("from <b>${from}</b>{v}", { from: s.from, v: 'per' in s ? ' ' + t('per person') : '' }), { b: (c) => <b>{c}</b> })}</p>}
                <p>{t(s.blurb)}</p>
                <ul>{s.includes.map((x) => <li key={x}><Check size={14} aria-hidden /> {t(x)}</li>)}</ul>
                {'needs' in s && <small>{t(s.needs)}</small>}
              </article>
            ))}
          </div>
          <div className="mx-dir__foot">
            <a className="mx-btn mx-btn--pink" href={founding ? STUDIO_CONTACT.founding : STUDIO_CONTACT.whatsapp} target="_blank" rel="noopener"><MessageCircle size={18} aria-hidden /> {t("Request a free consult on WhatsApp")}</a>
            <p className="mx-studio__alt"><a href={founding ? STUDIO_CONTACT.foundingSms : STUDIO_CONTACT.sms}>{t("No WhatsApp? Send a text")}</a><a href={STUDIO_CONTACT.email}>{t("or email angel@finessemedia.pro")}</a></p>
            <span>{t("The button opens a WhatsApp chat with us. Prices are starting points; every project is quoted.")}</span>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- AI agents */}
      <section className="mx-studio mx-agents" id="agents" aria-labelledby="agents-h">
        <div className="mx-studio__in">
          <header className="mx-studio__head">
            <p className="mx-eyebrow">{t("Custom AI agents")}</p>
            <h2 id="agents-h" className="mx-dir__h">{t("Your card can work for you 24/7.")}</h2>
            <p className="mx-dir__sub">{t("We build an assistant around your business and put it right inside your card. It answers your customers, sells for you and brings you leads, in English and Spanish.")}</p>
          </header>
          <div className="mx-studio__grid">
            <article className="mx-studio__card">
              <h3>{t("Front Desk Assistant")}</h3>
              <p className="mx-studio__from">{rich(t("<b>${price}</b> one time", { price: AGENT_PRICE }), { b: (c) => <b>{c}</b> })}</p>
              <p>{t("Answers your customers' questions, even at 2 AM.")}</p>
              <ul>
                <li><Check size={14} aria-hidden /> {t("Services, hours, prices and location")}</li>
                <li><Check size={14} aria-hidden /> {t("Only uses the info you give it, never guesses")}</li>
                <li><Check size={14} aria-hidden /> {t("Sends ready-to-buy visitors straight to you")}</li>
              </ul>
            </article>
            <article className="mx-studio__card">
              <h3>{t("Sales and Enrollment Agent")}</h3>
              <p className="mx-studio__from">{rich(t("<b>${price}</b> one time", { price: AGENT_PRICE }), { b: (c) => <b>{c}</b> })}</p>
              <p>{t("Walks people through your offer and signs them up.")}</p>
              <ul>
                <li><Check size={14} aria-hidden /> {t("Answers common questions and doubts")}</li>
                <li><Check size={14} aria-hidden /> {t("Gets their number early, so no lead is lost")}</li>
                <li><Check size={14} aria-hidden /> {t("Sends finish-later reminders")}</li>
              </ul>
            </article>
            <article className="mx-studio__card">
              <h3>{t("Product and Team Recruiter")}</h3>
              <p className="mx-studio__from">{rich(t("<b>${price}</b> one time", { price: AGENT_PRICE }), { b: (c) => <b>{c}</b> })}</p>
              <p>{t("Shares your products and finds new team members.")}</p>
              <ul>
                <li><Check size={14} aria-hidden /> {t("Answers product questions")}</li>
                <li><Check size={14} aria-hidden /> {t("Shares your upcoming events")}</li>
                <li><Check size={14} aria-hidden /> {t("Runs a quick is-this-a-fit quiz for recruits")}</li>
              </ul>
            </article>
            <article className="mx-studio__card mx-agents__soon">
              <h3>{t("Lead Catcher")} <span className="mx-agents__tag">{t("Coming soon")}</span></h3>
              <p className="mx-studio__from">{rich(t("<b>${price}</b> one time", { price: AGENT_PRICE }), { b: (c) => <b>{c}</b> })}</p>
              <p>{t("Catches leads while you sleep.")}</p>
              <ul>
                <li><Check size={14} aria-hidden /> {t("Collects name, phone and what they need")}</li>
                <li><Check size={14} aria-hidden /> {t("Alerts you by WhatsApp and email")}</li>
              </ul>
            </article>
          </div>
          <p className="mx-agents__price">{rich(t("<b>${price} per agent</b>, one time, plus prepaid credits you control. No surprise bills: when credits run out, the agent pauses and your card keeps working.", { price: AGENT_PRICE }), { b: (c) => <b>{c}</b> })}</p>
          <div className="mx-dir__foot">
            <a className="mx-btn mx-btn--pink" href={AGENT_CONTACT.whatsapp} target="_blank" rel="noopener"><MessageCircle size={18} aria-hidden /> {t("Talk to us about an AI agent")}</a>
            <p className="mx-studio__alt"><a href={AGENT_CONTACT.sms}>{t("No WhatsApp? Send a text")}</a></p>
          </div>
        </div>
      </section>

      <footer className="mx-foot">
        <Brand tone="dark" />
        <span>{t("{APP_NAME} by Finesse Media LLC, Deltona, Florida", { APP_NAME })}</span>
        <span className="mx-foot__links">
          {HAS_LEGAL && <>{rich(t("<x1>Terms</x1><x2>Privacy</x2>"), { x1: (c) => <a href={LEGAL.termsUrl!} target="_blank" rel="noopener">{c}</a>, x2: (c) => <a href={LEGAL.privacyUrl!} target="_blank" rel="noopener">{c}</a> })}</>}
          <a href="https://www.finessemedia.pro">{t("finessemedia.pro")}</a>
        </span>
        {HAS_LEGAL && <small className="mx-foot__agree">{rich(t("By using okunami.pro, you agree to our <x1>Terms of Service</x1> and <x2>Privacy Policy</x2>."), { x1: (c) => <a href={LEGAL.termsUrl!} target="_blank" rel="noopener">{c}</a>, x2: (c) => <a href={LEGAL.privacyUrl!} target="_blank" rel="noopener">{c}</a> })}</small>}
      </footer>
    </div>
  );
}
