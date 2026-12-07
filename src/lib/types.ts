/* Shapes mirror the Supabase schema (supabase/migrations). camelCase here = snake_case in Postgres. */

export type Mode = 'light' | 'dark';

/** The color roles every template paints with. */
export interface Tokens {
  bg: string;        // page ground
  surface: string;   // cards and tiles
  text: string;      // body copy and headings
  muted: string;     // captions
  brand: string;     // structural color (primary buttons, bands)
  onBrand: string;   // text on brand
  accent: string;    // the one thing the eye should catch
  onAccent: string;
  soft: string;      // tinted fills (chips, badges, icon wells)
  line: string;      // hairlines and borders
  band: string;      // deep hero bands and dark tiles (stays deep in both modes)
  onBand: string;
}

/** Individually recolorable parts of the card. Unset = follows its role token. */
export type ElementId =
  | 'pageBg' | 'cardBg' | 'name' | 'title' | 'body' | 'caption'
  | 'btnPrimaryBg' | 'btnPrimaryText' | 'btnSecondaryBg' | 'btnSecondaryText'
  | 'icons' | 'iconBg' | 'accentDetail' | 'links' | 'dockBg' | 'dividers' | 'heroBand';

export type ButtonShape = 'pill' | 'rounded' | 'soft' | 'square' | 'leaf' | 'chamfer' | 'tab' | 'arch';
export type ButtonSize = 'compact' | 'regular' | 'large';
export type ButtonStyle = 'solid' | 'soft' | 'outline' | 'glass' | 'gradient' | 'raised' | 'neumorphic' | 'ghost' | 'duotone' | 'inset' | 'neon' | 'hud';
export type ButtonTexture = 'none' | 'grain' | 'linen' | 'brushed' | 'paper' | 'satin' | 'carbon' | 'dots' | 'scanline' | 'circuit';

/** How the card sounds when tapped. */
export type SoundProfile = 'calm' | 'tech' | 'bright' | 'camera' | 'off';

export interface ButtonSpec { shape: ButtonShape; size: ButtonSize; style: ButtonStyle; texture: ButtonTexture; }

export interface FontSpec {
  display: string;            // family name
  body: string;
  customDisplayUrl?: string;  // uploaded font file from a brand kit
  customBodyUrl?: string;
}

export interface Theme {
  modeDefault: Mode | 'auto';   // what visitors see first
  tokens: Record<Mode, Tokens>;
  overrides: Record<Mode, Partial<Record<ElementId, string>>>;
  fonts: FontSpec;
  button: ButtonSpec;
  cornerScale: number;          // 0 to 1.5, multiplies card radii
  kit: string[];
  sound?: SoundProfile;         // default calm                // brand kit swatches (from logo, pasted hex codes or an imported kit)
}

export type TemplateId =
  | 'cover' | 'arch' | 'header' | 'bizcard' | 'app'
  | 'rail' | 'radial' | 'swiss' | 'bento' | 'journey'
  // niche layouts
  | 'realestate' | 'photo' | 'foodtruck' | 'apparel' | 'mechanic'
  | 'handyman' | 'esthetics' | 'creator' | 'retail' | 'tech'
  | 'barber' | 'church' | 'fitness' | 'advisor' | 'bistro' | 'stage'
  // signature collection
  | 'quantum' | 'terminal' | 'cyber' | 'aurora' | 'radar' | 'circuit' | 'blueprint'
  | 'velvet' | 'fade' | 'oldschool' | 'blush' | 'vanity' | 'silk' | 'gloss'
  | 'marquee' | 'passport' | 'estate' | 'garden' | 'scoreboard' | 'signature'
  // collection two
  | 'hologram' | 'mission' | 'poster' | 'liquid' | 'starfield' | 'cmdk' | 'synthwave'
  | 'pole' | 'goldleaf' | 'lash' | 'rosegold' | 'swatch' | 'nowserving' | 'perfume'
  | 'vinyl' | 'boarding' | 'recipe' | 'toolbelt' | 'stained' | 'trading'
  | 'turntable' | 'waveform' | 'confetti' | 'invitation' | 'monogram' | 'inbox' | 'planner'
  // collection three: barber, nails, salon, massage
  | 'razor' | 'chalkboard' | 'neonsign' | 'clipper' | 'polish' | 'shimmer' | 'tips'
  | 'blowout' | 'stations' | 'magazine' | 'stones' | 'lotus' | 'bamboo'
  // collection four
  | 'casefile' | 'contactsheet' | 'flash' | 'orderticket' | 'hangtag' | 'bag' | 'postcard'
  | 'floorplan' | 'ledger' | 'hymnboard' | 'cluster' | 'stopwatch' | 'diner' | 'yardsign'
  // worship collection
  | 'santuario' | 'celestial' | 'vitral' | 'frecuencia' | 'constelacion' | 'escenario' | 'salmo'
  // glam collection (beauty consultants)
  | 'halo' | 'leaf' | 'coversplit' | 'plum' | 'neonpulse' | 'roseglass' | 'swatchbar' | 'runway' | 'silkcurve' | 'boldblock' | 'sunset' | 'glamrail' | 'growth'
  | 'aperture' | 'viewfinder' | 'lensring' | 'rangefinder' | 'safelight' | 'carbonpro' | 'modedial' | 'pianoblack' | 'filmstrip' | 'softbox' | 'railbleed' | 'railcircle' | 'railarch' | 'railoval' | 'railmark' | 'railblob'
  // agent collection (realtors)
  | 'noir' | 'coastal' | 'edit' | 'crest' | 'swissgrid' | 'merlot' | 'linen' | 'roofline' | 'agentprofile'
  // EOS collection (photographers, pro DSLR)
  | 'topplate' | 'focuslock' | 'seamless' | 'playback'
  // Gold Ring collection (photographers who shoot Nikon)
  | 'goldring' | 'redgrip' | 'tracking' | 'mymenu' | 'heritage'
  // Square Format collection (medium-format / Hasselblad shooters)
  | 'mediumformat' | 'digitalback' | 'colortarget' | 'waistlevel' | 'filmback' | 'lunar'
  // Farmasi collection (direct sellers): her line, then his line
  | 'rougeedit' | 'blushatelier' | 'noirlash' | 'botanical'
  | 'blacklabel' | 'barberclub' | 'copperforge' | 'cedarsmoke' | 'voltsport'
  // Mirrorless collection (Sony-style mirrorless shooters)
  | 'eyeaf' | 'zebras' | 'peaking' | 'slog' | 'sensor' | 'bokeh'
  // X-Series collection (Fuji-style retro mirrorless shooters)
  | 'filmsim' | 'xdials' | 'hybridvf' | 'filmrecipe' | 'instaprint' | 'monostrip'
  // Cinema collection (cinematographers)
  | 'cinescreen' | 'cinebrain' | 'focusguide' | 'punchin' | 'slate'
  // Hacker collection (developers and tech pros, Hollywood style)
  | 'hackide' | 'bioscan' | 'accessgranted' | 'globetrace' | 'dossier' | 'warroom' | 'coderain' | 'enhance' | 'vault'
  // Handyman collection (handymen and contractors)
  | 'tapemeasure' | 'spiritlevel' | 'workorder' | 'sitebadge' | 'paintfan'
  // Construction collection (general contractors and builders)
  | 'permit' | 'hivis' | 'ironworks' | 'concrete' | 'lumberstamp'
  // Redo collection (photo-led replacements from the Oct 2026 audit)
  | 'reellive' | 'goldenhour' | 'vellum' | 'glossbar' | 'stillwater' | 'glowedit'
  // Redo alternates (the second look for each Redo design)
  | 'headliner' | 'listingsheet' | 'letterpress' | 'lacquer' | 'eucalyptus' | 'frosted'
  // Spa collection (massage therapists and day spas, first made for Dali)
  | 'spalinen' | 'spahotstone' | 'spaeuca' | 'spamarble' | 'spaonyx' | 'spablush' | 'spabordeaux' | 'spawashi' | 'sparecovery' | 'spahinoki'
  // Vocalist collection (singers)
  | 'voiceprint' | 'lyricbook' | 'vocalrange' | 'spotlight' | 'nowplaying'
  // Bling collection (jewelry and accessory sellers)
  | 'velvetnoir' | 'blushsatin' | 'rubygloss' | 'champtoast' | 'amethyst' | 'leopard' | 'pearlstrand' | 'vanitylights'
  // Saxophone collection (saxophonists)
  | 'midnightset' | 'velvetroom' | 'blacktie'
  // Band collection (worship bands and ministry groups)
  | 'reverb' | 'selah' | 'admitone' | 'linernotes'
  // Author collection (speakers, life coaches and authors)
  | 'coverstory' | 'backcover' | 'fullfeature' | 'colorblock' | 'signedprint' | 'proofsheet'
  // OKUNAMI Studio: the configurable base for done-for-you custom cards (not listed in the public gallery)
  | 'studio'
  // Wellness collection (wellness and network-marketing sellers, first made for a U-MUVO couple)
  | 'freshleaf' | 'forestband' | 'thepack' | 'executive' | 'limeglass'
  | 'wdlounge' | 'wdduo' | 'wdseal' | 'wdcurve'
  | 'wgeditorial' | 'wgspotlight' | 'wgpolaroid' | 'wgarch' | 'wgbold' | 'wgglass'
  // Daylight collection (light designs for photographers and creative founders, first made for Angel Gerena)
  | 'dllens' | 'dlsheet' | 'dlcover' | 'dlglass' | 'dlswiss' | 'dlgallery' | 'dlbrowser' | 'dlcandy' | 'dllive' | 'dlprints' | 'dlstamp' | 'dltiles' | 'dlhorizon'
  // photo-led collection (sig25)
  | 'sheet' | 'monostudio' | 'intro' | 'duotone' | 'trust' | 'local' | 'menu' | 'status' | 'chat';

export interface SocialLink { id: string; network: string; value: string; }   // value = handle or full URL
export interface Highlight { id: string; icon: string; title: string; subtitle: string; }

export interface Address { street: string; city: string; region: string; zip: string; country: string; }

export interface CardData {
  slug: string;
  fullName: string;
  credentials: string;     // e.g. PMHNP-BC
  jobTitle: string;
  business: string;
  tagline: string;
  photoUrl: string;
  logoUrl: string;
  phone: string;
  whatsapp: string;        // WhatsApp Business number, digits with country code
  email: string;
  website: string;
  bookingUrl: string;
  hasLocation: boolean;    // brick and mortar
  address: Address;
  socials: SocialLink[];
  highlightsTitle: string;
  highlights: Highlight[];
  showCrisis: boolean;     // 988 safety card for health and counseling practices
  niche: string;           // niche id the owner picked (drives designs, suggestions)
  gallery: string[];       // up to 9 photos (work, menu, listings, lookbook)
  hours: string;           // free text, e.g. Tue-Sat 11am-8pm
  /* optional extras used by the Worship collection (any design may read them) */
  orgLogoUrl?: string;     // full logo lockup (wide), shown under the name
  kicker?: string;         // short accent line above the name
  photoVideoUrl?: string;  // living portrait: silent clip over the photo, plays once
  popoutUrl?: string;      // legacy: Top Plate's old pop-out photo. No longer shown or editable; kept so saved cards still load
  music?: { url: string; title: string; sub?: string };  // background music, starts on first tap
  studio?: StudioConfig;   // only read by the Studio design
}

/* ---------------------------------------------------------------- OKUNAMI Studio
   A custom card is the 'studio' design plus one of these settings objects, so building one is setup, not new code. */
export type StudioHero = 'ring' | 'bleed' | 'split' | 'band' | 'arch';
export type StudioMotif = 'none' | 'grain' | 'rays' | 'waves' | 'grid' | 'dots' | 'sparkle' | 'stripes';
export type StudioDivider = 'none' | 'curve' | 'slant' | 'swoop';
export type StudioSection = 'services' | 'gallery' | 'hours' | 'location' | 'social' | 'contact';
export type StudioMotion = 'still' | 'calm' | 'lively';
export type StudioMainKind = 'book' | 'call' | 'whatsapp' | 'order' | 'quote' | 'website' | 'directions' | 'give';
export interface StudioConfig {
  hero: StudioHero;
  motif: StudioMotif;
  divider: StudioDivider;
  motion: StudioMotion;
  sections: StudioSection[];        // order on the card; missing ones are hidden
  services: 'tiles' | 'rows' | 'chips' | 'numbered';
  gallery: 'grid' | 'strip' | 'masonry';
  main?: { kind: StudioMainKind; label: string; url: string };   // the one big button
}

export interface Card {
  id: string;
  template: TemplateId;
  data: CardData;
  theme: Theme;
  published: boolean;
  updatedAt: string;
  badge?: boolean;   // free plan shows "Made with" on the public page
}

/** A saved style: colors, custom element colors, fonts, buttons and corners, plus the layout it was saved with. */
export interface Look {
  id: string;
  name: string;
  theme: Theme;
  template: TemplateId;
  createdAt: string;
  updatedAt: string;
}
