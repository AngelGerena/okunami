/* =================================================================
   The Wellness Garden Collection: 6 more designs for wellness and
   network-marketing sellers, first made for a U-MUVO distributor who
   sells on her own (a third set beside sig27 and sig28).
   Editorial (a full photo fading into the page and a big name),
   Spotlight (a deep green slanted header, the name in white over the
   photo with an accent bar), Polaroid (a tilted instant print with tape
   and a script caption), Garden Arch (an arch portrait with an offset
   accent outline and pill buttons), Bold Type (the first name set tall
   down the side of the photo and app-dock buttons) and Glass Garden (a
   full photo with the name on a frosted glass panel).
   Body, Sell and booking pop-up are shared with sig24, sig27 and sig28.
   Colors are element variables (--c-*), so every palette stays readable.
   Prefixes: wg-, wge__, wgs__, wgp__, wga__, wgb__, wgg__.
   ================================================================= */
import { el } from './blocks';
import { useAuthor } from './sig24';
import { Mark, Pic } from './sig27';
import { Name, Role, Wd } from './sig28';

/* ================================================================ 1 EDITORIAL */
export function WgEditorial() {
  const a = useAuthor();
  return <Wd cls="tpl-wg tpl-wge" a={a} hero={<>
    <div className="wge__photo"><div className="au-ratio r105"><Pic a={a} cls="wge__img" /></div></div>
    <div className="wge__id">
      <Mark a={a} cls="wge__mark" />
      <Name a={a} cls="wge__name" />
      <Role a={a} />
    </div>
  </>} />;
}

/* ================================================================ 2 SPOTLIGHT */
export function WgSpotlight() {
  const a = useAuthor();
  return <Wd cls="tpl-wg tpl-wgs" a={a} hero={<>
    <div className="wgs__band" {...el('heroBand')}>
      <div className="wgs__photo"><Pic a={a} cls="wgs__img" /></div>
      <div className="wgs__id">
        <Mark a={a} cls="wgs__mark" />
        <Name a={a} cls="wgs__name" />
        <span className="wgs__bar" aria-hidden {...el('accentDetail')} />
        <Role a={a} />
      </div>
    </div>
  </>} />;
}

/* ================================================================ 3 POLAROID */
export function WgPolaroid() {
  const a = useAuthor();
  return <Wd cls="tpl-wg tpl-wgp" a={a} hero={<>
    <figure className="wgp__print">
      <span className="wgp__tape" aria-hidden {...el('accentDetail')} />
      <div className="au-ratio r105"><Pic a={a} cls="wgp__img" /></div>
      <figcaption className="wgp__cap" {...el('name')}>{a.first}</figcaption>
    </figure>
    <Mark a={a} cls="wgp__mark" />
    <Name a={a} cls="wgp__name" />
    <span className="wgp__rule" aria-hidden {...el('accentDetail')} />
    <Role a={a} />
  </>} />;
}

/* ================================================================ 4 GARDEN ARCH */
export function WgArch() {
  const a = useAuthor();
  return <Wd cls="tpl-wg tpl-wga" a={a} hero={<>
    <div className="wga__arch">
      <span className="wga__line" aria-hidden {...el('accentDetail')} />
      <div className="wga__photo"><Pic a={a} cls="wga__img" /></div>
    </div>
    <Mark a={a} cls="wga__mark" />
    <Name a={a} cls="wga__name" />
    <span className="wga__rule" aria-hidden {...el('accentDetail')} />
    <Role a={a} />
  </>} />;
}

/* ================================================================ 5 BOLD TYPE */
export function WgBold() {
  const a = useAuthor();
  return <Wd cls="tpl-wg tpl-wgb" a={a} hero={<>
    <div className="wgb__top">
      <span className="wgb__side" aria-hidden {...el('accentDetail')}>{a.first}</span>
      <div className="wgb__photo"><Pic a={a} cls="wgb__img" /></div>
    </div>
    <div className="wgb__id">
      <Mark a={a} cls="wgb__mark" />
      <Name a={a} cls="wgb__name" />
      <Role a={a} />
    </div>
  </>} />;
}

/* ================================================================ 6 GLASS GARDEN */
export function WgGlass() {
  const a = useAuthor();
  return <Wd cls="tpl-wg tpl-wgg" a={a} hero={<>
    <div className="wgg__photo"><div className="au-ratio r125"><Pic a={a} cls="wgg__img" /></div></div>
    <div className="wgg__glass">
      <Mark a={a} cls="wgg__mark" />
      <Name a={a} cls="wgg__name" />
      <span className="wgg__bar" aria-hidden {...el('accentDetail')} />
      <Role a={a} />
    </div>
  </>} />;
}
