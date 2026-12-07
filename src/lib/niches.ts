import type { ButtonShape, ButtonSize, ButtonSpec, ButtonStyle, ButtonTexture, Card, Highlight, SoundProfile, TemplateId } from './types';
import { themeFromSeeds, type Seeds } from './theme';
import { uid } from './seed';
import { RETIRED } from './retired';
import { NETWORKS } from './socials';

/* ------------------------------------------------------------------
   A niche is who the card is for (barbershop, realtor, IT pro).
   A design is one finished look for that niche: a layout plus the
   palette, type, buttons and sounds made for it. Niches can share
   layouts; each design still has its own style.
   ------------------------------------------------------------------ */
export interface Design {
  template: TemplateId;
  name: string;
  blurb: string;
  seeds: Seeds;
  mode: 'light' | 'dark';
  fonts: { display: string; body: string };
  button: ButtonSpec;
  sound: SoundProfile;
  cornerScale: number;
  isNew?: boolean;
}

export type NicheGroup = 'Tech' | 'Beauty and grooming' | 'Home and auto' | 'Wellness and fitness' | 'Food and drink' | 'Creative' | 'Professional' | 'Shops' | 'Community';
export const NICHE_GROUPS: NicheGroup[] = ['Tech', 'Beauty and grooming', 'Professional', 'Home and auto', 'Wellness and fitness', 'Food and drink', 'Creative', 'Shops', 'Community'];

export interface Niche {
  id: string;
  name: string;
  group: NicheGroup;
  icon: string;
  blurb: string;
  highlightsTitle: string;
  highlights: Omit<Highlight, 'id'>[];
  tagline: string;
  suggestedLinks: string[];
  designs: Design[];
}

/** Compact design builder: d(template, name, blurb, [brand, accent, ground], mode, [display, body], [shape, size, style, texture], sound, corners) */
function d(
  template: TemplateId, name: string, blurb: string, c: [string, string, string], mode: 'light' | 'dark',
  f: [string, string], b: [ButtonShape, ButtonSize, ButtonStyle, ButtonTexture], sound: SoundProfile, cornerScale: number, isNew = false,
): Design {
  return { template, name, blurb, seeds: { brand: c[0], accent: c[1], ground: c[2] }, mode, fonts: { display: f[0], body: f[1] }, button: { shape: b[0], size: b[1], style: b[2], texture: b[3] }, sound, cornerScale, isNew };
}

/* ----------------------------------------------------------- designs reused across niches */
/* ----------------------------------------------------------- Daylight collection (sig29): light designs for photographers and creative founders */
const DL_LENS = d('dllens', 'Daylight Lens', 'Your photo inside a lens barrel with rim text, an exposure line and a bold red Save button.', ['#D7262E', '#D7262E', '#FFFFFF'], 'light', ['Archivo', 'Inter'], ['pill', 'large', 'solid', 'none'], 'camera', 1, true);
const DL_SHEET = d('dlsheet', 'Grease Pencil', 'A contact sheet with your frame circled in orange grease pencil and big stacked type.', ['#FF6B1A', '#FF6B1A', '#E9EBEE'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'camera', 0.4, true);
const DL_COVER = d('dlcover', 'Newsstand', 'You on the cover of your own magazine, with a red masthead and cover lines from your services.', ['#E01E37', '#14151A', '#FFFFFF'], 'light', ['Oswald', 'Inter'], ['square', 'large', 'solid', 'none'], 'bright', 0, true);
const DL_GLASS = d('dlglass', 'Sunset Glass', 'Frosted glass panels over a warm sunset gradient with glossy white buttons.', ['#E0177F', '#FFB21A', '#FFF1F5'], 'light', ['Space Grotesk', 'Inter'], ['pill', 'large', 'glass', 'none'], 'bright', 1.3, true);
const DL_SWISS = d('dlswiss', 'Poster Grid', 'Swiss poster type on a strict grid, your photo in a yellow block and a numbered services list.', ['#FF3B1F', '#FFD400', '#FFFFFF'], 'light', ['Inter', 'Inter'], ['square', 'large', 'solid', 'none'], 'calm', 0, true);
const DL_GALLERY = d('dlgallery', 'Gallery Wall', 'Your portrait framed and matted on a lit gallery wall, with a museum placard.', ['#7A1F2B', '#7A1F2B', '#FFFFFF'], 'light', ['Fraunces', 'Inter'], ['square', 'large', 'solid', 'none'], 'calm', 0, true);
const DL_BROWSER = d('dlbrowser', 'Browser Window', 'The card inside a browser window with tabs, and your roles typing out beside your photo.', ['#FF6A00', '#28A745', '#F2F3F6'], 'light', ['Space Grotesk', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'tech', 0.8, true);
const DL_CANDY = d('dlcandy', 'Candy Gloss', 'A cherry and gold frame around your photo and big candy gloss buttons.', ['#FF2D55', '#FFB800', '#FFF0F3'], 'light', ['Archivo', 'Inter'], ['pill', 'large', 'raised', 'none'], 'bright', 1.3, true);
const DL_LIVE = d('dllive', 'Live View', 'A camera screen that locks focus on your face, then a clean sheet slides up with everything else.', ['#1F9D63', '#2BB673', '#FFFFFF'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'camera', 1, true);
const DL_PRINTS = d('dlprints', 'Instant Wall', 'Instant prints taped to a white wall with handwritten captions.', ['#C98F00', '#F7C948', '#FFFFFF'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.3, true);
const DL_STAMP = d('dlstamp', 'Postage Stamp', 'Your portrait as a perforated stamp on an airmail envelope, postmarked with your town.', ['#E0263A', '#2457D6', '#FFFFFF'], 'light', ['Fraunces', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.6, true);
const DL_TILES = d('dltiles', 'Color Tiles', 'An app-style tile grid with your photo, your name and every way to reach you on one screen.', ['#FF5A36', '#2F9E6E', '#F4F2EE'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 1.2, true);
const DL_HORIZON = d('dlhorizon', 'Horizon Curve', 'A warm color band that sweeps into a big smooth curve over your round photo.', ['#FF3D5A', '#FFB347', '#FFFFFF'], 'light', ['Archivo', 'Inter'], ['pill', 'large', 'solid', 'none'], 'bright', 1, true);

const MAINFRAME = d('tech', 'Mainframe', 'Amber-phosphor boot sequence, terminal grid, glitch name, holographic tilt, keyboard commands.', ['#0E0B05', '#FFB000', '#F7F1E3'], 'dark', ['Space Grotesk', 'IBM Plex Sans'], ['chamfer', 'regular', 'hud', 'scanline'], 'tech', 0.35);
const QUANTUM = d('quantum', 'Quantum', 'Orbiting rings circle your photo in 3D, particle dust, frosted glass tiles.', ['#0A0F1F', '#8B7CFF', '#F1F0FA'], 'dark', ['Syncopate', 'Manrope'], ['pill', 'regular', 'glass', 'none'], 'tech', 1, true);
const CYBER = d('cyber', 'Neon District', 'Cyberpunk panels, falling neon rain, slashed buttons and glitch type.', ['#12031F', '#FF2BD6', '#F7F0FA'], 'dark', ['Chakra Petch', 'Rajdhani'], ['chamfer', 'large', 'neon', 'none'], 'tech', 0.2, true);
const AURORA = d('aurora', 'Aurora', 'Living northern-lights color behind floating glass, like a spatial app.', ['#0E1330', '#5EEAD4', '#EEF4F7'], 'dark', ['Sora', 'Inter'], ['pill', 'large', 'glass', 'none'], 'tech', 1.3, true);
const RADAR = d('radar', 'Radar', 'A sweeping radar screen where every contact option is a blip.', ['#04130C', '#4ADE80', '#EEF5F0'], 'dark', ['Orbitron', 'Rajdhani'], ['chamfer', 'regular', 'hud', 'none'], 'tech', 0.3, true);
const SIGNATURE = d('signature', 'Signature', 'Letterpress card and a wax seal with your initials that stamps down as it opens.', ['#2A1E1A', '#8A1C2C', '#F4EDE3'], 'light', ['Cormorant Garamond', 'Manrope'], ['pill', 'regular', 'outline', 'paper'], 'calm', 0.8, true);
const VANITY = d('vanity', 'Vanity Mirror', 'Your photo in a Hollywood vanity mirror with bulbs that light up one by one.', ['#1B1416', '#F4C98B', '#F7F1EC'], 'dark', ['Bodoni Moda', 'Jost'], ['pill', 'regular', 'solid', 'satin'], 'bright', 1, true);
const GLOSS = d('gloss', 'Chrome Gloss', 'Iridescent holographic chrome, bubbly glossy buttons and sparkles.', ['#2A2350', '#FF7AC8', '#F6F2FF'], 'light', ['Unbounded', 'Outfit'], ['pill', 'large', 'raised', 'satin'], 'bright', 1.3, true);
const HOLOGRAM = d('hologram', 'Hologram', 'A 3D holographic ID card you can grab and spin.', ['#0A0E1A', '#7DF9FF', '#EEF3F8'], 'dark', ['Sora', 'Inter'], ['pill', 'regular', 'glass', 'none'], 'tech', 1, true);
const MISSION = d('mission', 'Mission Control', 'Live clock, gauges and toggle switches for every action.', ['#0B0F0D', '#FF8A00', '#EEF1EF'], 'dark', ['Rajdhani', 'IBM Plex Sans'], ['rounded', 'regular', 'inset', 'none'], 'tech', 0.5, true);
const LIQUID = d('liquid', 'Liquid Metal', 'Neon city skyline, molten chrome and a glowing chrome portrait ring.', ['#120A2E', '#FF3EA5', '#F1EEF8'], 'dark', ['Syne', 'Manrope'], ['pill', 'large', 'glass', 'satin'], 'tech', 1.3, true);
const SYNTHWAVE = d('synthwave', 'Synthwave', 'Retro sunset, neon grid and chrome type.', ['#1A0B2E', '#FF4FD8', '#F6F0FA'], 'dark', ['Monoton', 'Rajdhani'], ['pill', 'large', 'neon', 'none'], 'tech', 1, true);
const VINYL = d('vinyl', 'Vinyl Sleeve', 'Your photo as an album cover while the record slides out.', ['#141414', '#F2C14E', '#F2EFE8'], 'dark', ['Syne', 'Space Grotesk'], ['pill', 'large', 'solid', 'grain'], 'tech', 0.6, true);
const WAVEFORM = d('waveform', 'Waveform', 'A playing waveform with a scrubber and tracklist.', ['#0D0D12', '#FF5A36', '#F3F1EE'], 'dark', ['Space Grotesk', 'Inter'], ['pill', 'large', 'solid', 'none'], 'tech', 1, true);
const TURNTABLE = d('turntable', 'Turntable', 'A spinning deck, a working crossfader and light-up pads.', ['#101010', '#00E0B8', '#EFF3F2'], 'dark', ['Chakra Petch', 'Rajdhani'], ['rounded', 'regular', 'raised', 'carbon'], 'tech', 0.5, true);
const BOARDING = d('boarding', 'Boarding Pass', 'A first-class boarding pass with a barcode stub.', ['#0F2A4A', '#F2A541', '#F3F5F8'], 'light', ['Space Grotesk', 'IBM Plex Sans'], ['rounded', 'regular', 'solid', 'none'], 'bright', 0.7, true);
const CONFETTI = d('confetti', 'Confetti', 'A confetti burst and a run-of-show timeline.', ['#2B1A4A', '#FF6FB5', '#FFF7FB'], 'light', ['Bricolage Grotesque', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'bright', 1.3, true);
const INVITATION = d('invitation', 'Invitation', 'An envelope that opens to reveal your card.', ['#3E4A3D', '#C9A27E', '#F7F3EC'], 'light', ['Cormorant Garamond', 'Manrope'], ['pill', 'regular', 'solid', 'paper'], 'calm', 1, true);
const LETTERPRESS = d('letterpress', 'Letterpress', 'Gold foil initials on cotton paper, your photo as a taped print and an order of ceremony.', ['#2B3442', '#B48A45', '#F8F4EC'], 'light', ['Cormorant Garamond', 'Manrope'], ['pill', 'large', 'solid', 'paper'], 'calm', 1, true);
const VELLUM = d('vellum', 'Vellum', 'Your photo under translucent vellum, your name in script and a gold wax seal.', ['#3A2F2A', '#B0823B', '#EFE9E1'], 'light', ['Cormorant Garamond', 'Jost'], ['square', 'large', 'solid', 'none'], 'calm', 0.3, true);
const PLANNER = d('planner', 'Planner', 'A ring-bound planner with your week and a to-do list.', ['#2F3E46', '#F4A261', '#F8F4EC'], 'light', ['Fraunces', 'Figtree'], ['rounded', 'regular', 'solid', 'paper'], 'calm', 0.9, true);
const TRADING = d('trading', 'Trading Card', 'A holo trading card that flips to show your stats.', ['#12151F', '#FFD23F', '#F1F3F8'], 'dark', ['Bebas Neue', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.7, true);
const MARQUEE = d('marquee', 'Marquee', 'A theater marquee with chasing bulbs and your name in lights.', ['#1A0E08', '#FFC53D', '#F7F0E6'], 'dark', ['Limelight', 'Work Sans'], ['rounded', 'large', 'raised', 'none'], 'bright', 0.6, true);

const NICHE_LIST: Niche[] = [
  /* ================================================================ TECH */
  {
    id: 'tech', name: 'Tech and IT', group: 'Tech', icon: 'screen',
    blurb: 'Futuristic designs with motion, effects and synth sounds.',
    highlightsTitle: 'Stack',
    highlights: [
      { icon: 'screen', title: 'Web and app builds', subtitle: 'React, Next.js, native' },
      { icon: 'shield', title: 'Cloud and security', subtitle: 'AWS, audits, hardening' },
      { icon: 'sparkle', title: 'AI integrations', subtitle: 'Agents, chat, automation' },
      { icon: 'tools', title: 'IT support', subtitle: 'Networks, devices, help desk' },
    ],
    tagline: 'Building what runs your business',
    suggestedLinks: ['github', 'linkedin', 'x', 'youtube', 'discord', 'calendly'],
    designs: [
      // Hacker collection: Hollywood-style looks for developers. The Book key reads Hire me
      d('hackide', 'IDE', 'Your card as a code editor: your profile as a syntax-highlighted object with tabs and a status bar. Hit Run and the terminal saves the contact.', ['#141519', '#C792EA', '#F0EFF6'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('bioscan', 'Bio-Scan', 'A red targeting HUD over your portrait: scan line, face mesh, a rotating match ring and IDENTITY VERIFIED.', ['#080404', '#FF4D2E', '#FFE9E4'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('accessgranted', 'Access', 'The movie hack: ACCESS DENIED flashes, the password cracks one character at a time, then ACCESS GRANTED slams in and your photo un-blurs.', ['#030503', '#39FF6A', '#E7FFE9'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('globetrace', 'Trace', 'A spinning wireframe globe traces a signal hop by hop across the world until it locks onto your state. TRACE COMPLETE.', ['#070504', '#FF5A2C', '#FFEEE4'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('dossier', 'Dossier', 'A classified file on the desk: paper-clipped photo, TOP SECRET stamp and redacted lines that lift when you tap Declassify.', ['#17130F', '#C8202F', '#F4EAD8'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('warroom', 'War Room', 'A command-center wall of monitors: facial lock on your photo, intercept waveform, radar sweep, decrypt stream and a breaking ticker.', ['#08080A', '#FF6A00', '#F2F0EE'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('coderain', 'Code Rain', 'Your portrait built out of falling green code. The rain pours down and settles into your face, made from your real photo.', ['#010401', '#3BFF6E', '#D9FFE0'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('enhance', 'Enhance', 'Grainy security cam footage that zooms in and sharpens on your face, step by step, until MATCH FOUND locks on.', ['#0A0B08', '#F5D90A', '#EEF0E2'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      d('vault', 'Vault', 'A steel vault door with a gold wheel. Press the fingerprint pad, the scanner sweeps and the door swings open on you.', ['#0B0B0C', '#E8B44A', '#F0EDE6'], 'dark', ['Oxanium', 'Inter Tight'], ['rounded', 'large', 'solid', 'none'], 'tech', 1, true),
      MAINFRAME, HOLOGRAM, QUANTUM, CYBER, AURORA, MISSION, LIQUID, SYNTHWAVE, RADAR,
    ],
  },
  {
    id: 'engineering', name: 'Architects and Engineers', group: 'Tech', icon: 'tools',
    blurb: 'Drafting-table precision and hardware-grade detail.',
    highlightsTitle: 'Disciplines',
    highlights: [
      { icon: 'home', title: 'Residential design', subtitle: 'New builds and additions' },
      { icon: 'briefcase', title: 'Commercial', subtitle: 'Tenant build-outs' },
      { icon: 'tools', title: 'Structural review', subtitle: 'Inspections and reports' },
      { icon: 'shield', title: 'Permitting', subtitle: 'Drawings that pass' },
    ],
    tagline: 'Measured twice. Built once.',
    suggestedLinks: ['linkedin', 'behance', 'houzz', 'google'],
    designs: [MISSION, QUANTUM],
  },
  {
    id: 'gaming', name: 'Gamers and Streamers', group: 'Tech', icon: 'star',
    blurb: 'Neon, glitch and terminal energy for streamers and esports.',
    highlightsTitle: 'Where I play',
    highlights: [
      { icon: 'screen', title: 'Live streams', subtitle: 'Tue, Thu, Sat nights' },
      { icon: 'star', title: 'Tournaments', subtitle: 'Competitive and community' },
      { icon: 'chat', title: 'Community', subtitle: 'Join the Discord' },
      { icon: 'briefcase', title: 'Sponsorships', subtitle: 'Brand collabs welcome' },
    ],
    tagline: 'Live most nights',
    suggestedLinks: ['twitch', 'kick', 'youtube', 'discord', 'tiktok', 'x'],
    designs: [SYNTHWAVE, CYBER, MAINFRAME, RADAR,
      d('duotone', 'Duotone', 'Your photo in two brand colors with a bold condensed name.', ['#16123F', '#FF7A59', '#F3EFF8'], 'dark', ['Anton', 'Barlow'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
    ],
  },

  /* ================================================================ BEAUTY AND GROOMING */
  {
    id: 'barber', name: 'Barbershops', group: 'Beauty and grooming', icon: 'scissors',
    blurb: 'Barbershop designs, from old-school to streetwear.',
    highlightsTitle: 'Services',
    highlights: [
      { icon: 'scissors', title: 'Haircut', subtitle: '$35 · 45 min' },
      { icon: 'scissors', title: 'Skin fade', subtitle: '$40 · 50 min' },
      { icon: 'sparkle', title: 'Beard trim and lineup', subtitle: '$20 · 20 min' },
      { icon: 'star', title: 'The works', subtitle: '$60 · cut, beard, hot towel' },
    ],
    tagline: 'Walk-ins welcome, appointments preferred',
    suggestedLinks: ['instagram', 'tiktok', 'google', 'cashapp', 'facebook'],
    designs: [
      d('neonsign', 'Neon Sign', 'Your shop name as a flickering neon sign on brick.', ['#121014', '#FF3D6E', '#F2EEE9'], 'dark', ['Monoton', 'Barlow'], ['pill', 'large', 'neon', 'none'], 'bright', 1, true),
      d('razor', 'Straight Razor', 'A chrome straight razor opens over an engraved steel price plate.', ['#141517', '#C8A45A', '#EFEEEB'], 'dark', ['Playfair Display', 'Barlow'], ['rounded', 'large', 'solid', 'brushed'], 'bright', 0.4, true),
      d('chalkboard', 'Chalkboard', 'A wood-framed chalk menu with hand-written prices.', ['#2A1E14', '#E0B34A', '#F3EDE3'], 'light', ['Caveat', 'Lato'], ['rounded', 'large', 'solid', 'paper'], 'bright', 0.6, true),
      d('pole', 'Barber Pole', 'A spinning 3D barber pole beside your shop name, with a price list.', ['#15213A', '#C8102E', '#F4EFE6'], 'light', ['Abril Fatface', 'Lato'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('fade', 'Fade', 'Streetwear barber: giant stacked name, letterboard price list, razor details.', ['#0D0D0D', '#E8FF3A', '#F2F2EE'], 'dark', ['Anton', 'Archivo'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('barber', 'Chair', 'Animated barber pole, book-a-chair up front, price list and fresh cuts.', ['#111827', '#E0B34A', '#F4F1EA'], 'dark', ['Oswald', 'Karla'], ['rounded', 'large', 'solid', 'brushed'], 'bright', 0.5),
      MARQUEE,
      d('menu', 'Service Menu', 'Swipeable service cards with prices and a booking button.', ['#8C3B5E', '#B5674A', '#FAF3EF'], 'light', ['Fraunces', 'Figtree'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('duotone', 'Duotone', 'Your photo in two brand colors with a bold condensed name.', ['#16123F', '#FF7A59', '#F3EFF8'], 'dark', ['Anton', 'Barlow'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('local', 'Local', 'A map with your pin, hours and one-tap directions.', ['#C2482B', '#C2482B', '#FBF8F4'], 'light', ['DM Serif Display', 'DM Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'salon', name: 'Hair Salons', group: 'Beauty and grooming', icon: 'sparkle',
    blurb: 'Luxury salon designs: velvet and gold, vanity lights, flowing silk.',
    highlightsTitle: 'Services',
    highlights: [
      { icon: 'scissors', title: 'Cut and style', subtitle: '$65 · 60 min' },
      { icon: 'art', title: 'Color and balayage', subtitle: 'From $150' },
      { icon: 'sparkle', title: 'Silk press', subtitle: '$85 · 90 min' },
      { icon: 'heart', title: 'Bridal and events', subtitle: 'Book a consult' },
    ],
    tagline: 'Hair that turns heads',
    suggestedLinks: ['instagram', 'tiktok', 'google', 'facebook', 'pinterest'],
    designs: [
      d('magazine', 'Cover Story', 'Your salon on a fashion magazine cover, services as cover lines.', ['#141414', '#E63946', '#F5F2EE'], 'light', ['Bodoni Moda', 'Jost'], ['square', 'regular', 'solid', 'none'], 'bright', 0.2, true),
      d('blowout', 'Blowout', 'Flowing hair strands sweep across an editorial portrait.', ['#3A2433', '#D4A373', '#FAF5F1'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'satin'], 'calm', 1.2, true),
      d('stations', 'Salon Stations', 'Three lit salon mirrors, your photo in the center chair.', ['#1E1B1D', '#F2C38B', '#F6F1EC'], 'dark', ['Cormorant Garamond', 'Manrope'], ['pill', 'regular', 'solid', 'none'], 'calm', 1, true),
      d('goldleaf', 'Gold Leaf', 'Dark marble with gold flakes that settle around your photo.', ['#161311', '#D4AF37', '#F5F1EA'], 'dark', ['Cinzel', 'Montserrat'], ['pill', 'regular', 'solid', 'brushed'], 'calm', 1, true),
      d('swatch', 'Swatch Book', 'Services fan out like a colorist swatch book.', ['#3A2A40', '#C06C84', '#FAF4F5'], 'light', ['DM Serif Display', 'DM Sans'], ['pill', 'regular', 'solid', 'none'], 'bright', 1.1, true),
      d('velvet', 'Velvet', 'Deep velvet and shimmering gold foil, an arched gilded mirror and sparkles.', ['#24131F', '#E8C27A', '#F8F1F4'], 'dark', ['Cinzel', 'Montserrat'], ['pill', 'regular', 'gradient', 'satin'], 'calm', 1.2, true),
      VANITY,
      d('silk', 'Silk', 'Flowing silk waves in slow motion, serif elegance and a calm menu.', ['#5B3A4A', '#D8A7B1', '#FBF6F4'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'satin'], 'calm', 1.4, true),
      d('barber', 'Chair', 'Pole-stripe header, book up front, price list and fresh looks.', ['#2B2233', '#E6A8C0', '#F7F2F5'], 'dark', ['Oswald', 'Karla'], ['pill', 'large', 'solid', 'none'], 'bright', 1),
      d('menu', 'Service Menu', 'Swipeable service cards with prices and a booking button.', ['#8C3B5E', '#B5674A', '#FAF3EF'], 'light', ['Fraunces', 'Figtree'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('sheet', 'Profile Sheet', 'Full photo with a white panel that slides up over it, like a phone contact card.', ['#8A4B5E', '#C98A9B', '#F4F1EE'], 'light', ['Plus Jakarta Sans', 'Plus Jakarta Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
    ],
  },
  {
    id: 'nails', name: 'Nail Spas and Lashes', group: 'Beauty and grooming', icon: 'gem',
    blurb: 'Soft pastels, polaroids and Y2K chrome for nail and lash artists.',
    highlightsTitle: 'Menu',
    highlights: [
      { icon: 'gem', title: 'Gel-X full set', subtitle: '$70 · 90 min' },
      { icon: 'sparkle', title: 'Classic lashes', subtitle: '$110 · 2 hrs' },
      { icon: 'art', title: 'Nail art', subtitle: 'From $10 per nail' },
      { icon: 'heart', title: 'Fills', subtitle: '$55 · 60 min' },
    ],
    tagline: 'Booked, polished, obsessed',
    suggestedLinks: ['instagram', 'tiktok', 'google', 'cashapp', 'pinterest'],
    designs: [
      d('polish', 'Polish Shelf', 'A shelf of polish bottles; each one is a service and price.', ['#4A2340', '#FF5C8A', '#FFF5F8'], 'light', ['Playfair Display', 'DM Sans'], ['pill', 'regular', 'solid', 'none'], 'bright', 1.3, true),
      d('shimmer', 'Shimmer', 'Twinkling glitter and a glossy service menu.', ['#1A1024', '#F7A8D8', '#FBF3FA'], 'dark', ['Unbounded', 'Outfit'], ['pill', 'large', 'gradient', 'satin'], 'bright', 1.4, true),
      d('glossbar', 'Gloss Bar', 'Pick a polish shade and the whole card recolors to match, prices included.', ['#2E1A26', '#C2185B', '#FFF6F7'], 'light', ['Playfair Display', 'DM Sans'], ['pill', 'large', 'solid', 'none'], 'bright', 1.2, true),
      d('lacquer', 'Lacquer', 'Deep wine gloss, a liquid lacquer pour and glossy shade swatches with prices.', ['#2A0A17', '#C2185B', '#FFEFF4'], 'dark', ['Playfair Display', 'DM Sans'], ['pill', 'large', 'solid', 'none'], 'bright', 1.2, true),
      d('lash', 'Lash Line', 'Lashes draw themselves over your photo, one by one.', ['#2B1B2E', '#E7A4C0', '#FCF6F8'], 'light', ['Playfair Display', 'DM Sans'], ['pill', 'regular', 'solid', 'none'], 'bright', 1.4, true),
      GLOSS,
      VANITY,
      d('menu', 'Service Menu', 'Swipeable service cards with prices and a booking button.', ['#8C3B5E', '#B5674A', '#FAF3EF'], 'light', ['Fraunces', 'Figtree'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('sheet', 'Profile Sheet', 'Full photo with a white panel that slides up over it, like a phone contact card.', ['#8A4B5E', '#C98A9B', '#F4F1EE'], 'light', ['Plus Jakarta Sans', 'Plus Jakarta Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'consultant', name: 'Beauty Consultants', group: 'Beauty and grooming', icon: 'gem',
    blurb: 'The Glam Collection for beauty influencers and direct sellers: shop my picks, join my team.',
    highlightsTitle: 'Shop by category',
    highlights: [
      { icon: 'sparkle', title: 'Makeup', subtitle: 'Lips, eyes and face' },
      { icon: 'drop', title: 'Skincare', subtitle: 'Cleanse, treat and glow' },
      { icon: 'gem', title: 'Fragrance', subtitle: 'Signature scents' },
      { icon: 'heart', title: 'Join my team', subtitle: 'Build your own beauty business' },
    ],
    tagline: 'Makeup, skincare and fragrance I actually use',
    suggestedLinks: ['instagram', 'facebook', 'tiktok', 'youtube'],
    designs: [
      d('halo', 'Blush Halo', 'A glowing round portrait, soft blush ground, stacked shop and join buttons.', ['#2A1A1F', '#EE6E73', '#FBEDEC'], 'light', ['Playfair Display', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('leaf', 'The Leaf', 'A giant soft petal, a leaf-shaped portrait and big serif link rows.', ['#16121A', '#EE6E73', '#FFFFFF'], 'light', ['Abril Fatface', 'DM Sans'], ['pill', 'large', 'solid', 'none'], 'bright', 1, true),
      d('coversplit', 'Cover Split', 'A full-bleed photo cut on a slant, fashion-cover type underneath.', ['#111111', '#EE6E73', '#FFFFFF'], 'light', ['Bodoni Moda', 'Jost'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('plum', 'Velvet Plum', 'Deep plum, a curved photo edge and rose-gold buttons.', ['#6A3A58', '#E3A68C', '#F6EEF2'], 'dark', ['Cormorant Garamond', 'Jost'], ['pill', 'large', 'solid', 'satin'], 'calm', 1, true),
      d('neonpulse', 'Neon Pulse', 'A neon ring that pulses around your photo on a dark stage.', ['#FF4F8B', '#FF4F8B', '#FFF0F5'], 'dark', ['Syne', 'Jost'], ['rounded', 'large', 'neon', 'none'], 'tech', 0.8, true),
      d('glowedit', 'Glow Edit', 'You on the cover of your own beauty magazine, with cover lines that slide in.', ['#2B1A1F', '#B8306A', '#FBF3EE'], 'light', ['Playfair Display', 'Jost'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('frosted', 'Frosted', 'Frosted glass over your photo with an iridescent edge that travels around it.', ['#3A1F28', '#EE6E73', '#F3D6D8'], 'light', ['Playfair Display', 'Jost'], ['pill', 'large', 'solid', 'none'], 'bright', 1.2, true),
      d('swatchbar', 'Swatch Bar', 'A lipstick swatch stripe up top, buttons as shade cards.', ['#4A1420', '#EE6E73', '#FFFFFF'], 'light', ['Bodoni Moda', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.4, true),
      d('runway', 'Runway', 'An edge-to-edge portrait with your name running up the side.', ['#120E10', '#EE6E73', '#F2EEEE'], 'dark', ['Syne', 'Jost'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('silkcurve', 'Silk Curve', 'A soft photo top that flows into the page on one smooth curve.', ['#16121A', '#EE6E73', '#FFFFFF'], 'light', ['Playfair Display', 'DM Sans'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('boldblock', 'Bold Block', 'Huge stacked poster type over a photo block, square buttons.', ['#16121A', '#EE6E73', '#FFFFFF'], 'light', ['Anton', 'DM Sans'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('railbleed', 'Rail Coral Noir', 'Ink black rail, coral shop and join, and an edge-to-edge photo.', ['#16121A', '#EE6E73', '#FBF5F3'], 'light', ['Bodoni Moda', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('railcircle', 'Rail Blush Rose', 'A rose rail on a blush page with a big round portrait in a glowing ring.', ['#B83A4B', '#E0607E', '#FDF3F1'], 'light', ['Playfair Display', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('railarch', 'Rail Velvet Plum', 'Deep plum rail, rose-gold details and an arched portrait.', ['#4A1E3D', '#C98A6E', '#F7EFF3'], 'light', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'satin'], 'calm', 1, true),
      d('railoval', 'Rail Champagne', 'Espresso rail, champagne page and a cameo oval portrait in gold.', ['#3B2E22', '#B8904F', '#F5EDE1'], 'light', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 1, true),
      d('railmark', 'Rail Midnight Pink', 'Midnight navy rail and your photo cut into a two-petal leaf mark.', ['#0F1A2E', '#E8407A', '#F3F2F7'], 'light', ['Syne', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('railblob', 'Rail Berry Bold', 'Berry red rail, poster serif and a soft morphing photo shape.', ['#8E2234', '#EE6E73', '#FFF7F5'], 'light', ['Abril Fatface', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('glamrail', 'Rail Teal Coral', 'Deep teal rail, warm linen and a leaf-cut photo.', ['#23404A', '#E86A5E', '#F3EEE9'], 'light', ['Fraunces', 'Figtree'], ['rounded', 'large', 'solid', 'none'], 'calm', 1, true),
      d('glamrail', 'Rail Coral Noir Classic', 'Ink black rail, coral shop and join, and a leaf-cut photo.', ['#16121A', '#EE6E73', '#FBF5F3'], 'light', ['Bodoni Moda', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('glamrail', 'Rail Blush Rose Classic', 'A rose rail on a soft blush page with a leaf-cut photo.', ['#B83A4B', '#E0607E', '#FDF3F1'], 'light', ['Playfair Display', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('glamrail', 'Rail Velvet Plum Classic', 'Deep plum rail, rose-gold details and a leaf-cut photo.', ['#4A1E3D', '#C98A6E', '#F7EFF3'], 'light', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'satin'], 'calm', 1, true),
      d('glamrail', 'Rail Champagne Classic', 'Espresso rail, champagne page, gold accents and a leaf-cut photo.', ['#3B2E22', '#B8904F', '#F5EDE1'], 'light', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 1, true),
      d('glamrail', 'Rail Midnight Pink Classic', 'Midnight navy rail, a hot pink pop and a leaf-cut photo.', ['#0F1A2E', '#E8407A', '#F3F2F7'], 'light', ['Syne', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      d('glamrail', 'Rail Berry Bold Classic', 'Berry red rail, big poster serif and a leaf-cut photo.', ['#8E2234', '#EE6E73', '#FFF7F5'], 'light', ['Abril Fatface', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'bright', 1, true),
      // Farmasi collection, her line
      d('rougeedit', 'Rouge Edit', 'A wine and gold magazine cover with your name in italic, a pull quote and a table of contents.', ['#7A1430', '#B8904A', '#FBF5EE'], 'light', ['Playfair Display', 'Manrope'], ['square', 'large', 'solid', 'none'], 'calm', 0.3, true),
      d('blushatelier', 'Blush Atelier', 'An oval cameo portrait, a signed seal and your first name in script.', ['#C26B78', '#C26B78', '#FBEFEC'], 'light', ['Cormorant Garamond', 'Karla'], ['pill', 'large', 'solid', 'none'], 'calm', 1.2, true),
      d('noirlash', 'Noir Lash', 'Stacked bold type, a slanted photo cut and a scrolling hot pink tape.', ['#FF3D8B', '#FF3D8B', '#F7EEF2'], 'dark', ['Anton', 'Manrope'], ['square', 'large', 'solid', 'none'], 'bright', 0.3, true),
      d('botanical', 'Botanical', 'Sage and leaf sprigs around your photo, with an ingredients label for your tagline.', ['#5F7550', '#7E9468', '#EEF0E6'], 'light', ['Fraunces', 'Karla'], ['rounded', 'large', 'solid', 'none'], 'calm', 1, true),
      d('sunset', 'Sunset Bloom', 'A peach-to-coral sky and a round portrait on a white sheet.', ['#E2526A', '#F78F7E', '#FFFFFF'], 'light', ['Playfair Display', 'DM Sans'], ['pill', 'large', 'gradient', 'none'], 'bright', 1, true),
    ],
  },
  {
    id: 'grooming', name: "Men's Grooming", group: 'Beauty and grooming', icon: 'scissors',
    blurb: 'The Gentlemen\'s Collection for men who sell grooming and fragrance: shop my picks, build with me.',
    highlightsTitle: 'My signature picks',
    highlights: [
      { icon: 'drop', title: 'Beard care', subtitle: 'Oils, balms and wash' },
      { icon: 'sparkle', title: 'Skincare', subtitle: 'Cleanse, shave, moisturize' },
      { icon: 'gem', title: 'Fragrance', subtitle: 'Fresh, woody and bold' },
      { icon: 'heart', title: 'Build with me', subtitle: 'Start your own business' },
    ],
    tagline: 'Grooming that keeps it simple',
    suggestedLinks: ['instagram', 'facebook', 'tiktok', 'youtube'],
    designs: [
      d('blacklabel', 'Black Label', 'A luxury cologne box: gold corners, a monogram crest and a scent-notes bar.', ['#C8A45E', '#C8A45E', '#EDE6D6'], 'dark', ['Cinzel', 'Jost'], ['square', 'large', 'solid', 'brushed'], 'calm', 0.2, true),
      d('barberclub', 'Barber Club', 'Barber-pole stripes, a round portrait badge, ticket-stub links and a chair menu.', ['#1F2A44', '#7A1F27', '#F2EADB'], 'light', ['Oswald', 'Libre Baskerville'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('copperforge', 'Copper Forge', 'A copper blueprint cover, heavy condensed type and a spec sheet.', ['#22201E', '#B4683A', '#E6E3DE'], 'light', ['Big Shoulders Display', 'Manrope'], ['square', 'large', 'solid', 'none'], 'tech', 0.3, true),
      d('cedarsmoke', 'Cedar and Smoke', 'Wood grain, drifting smoke and a fragrance pyramid of top, heart and base notes.', ['#7B4A2D', '#A8693F', '#EBDDC6'], 'light', ['Young Serif', 'Work Sans'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.9, true),
      d('voltsport', 'Volt Sport', 'Volt green with speed stripes, a giant italic GO and an AM and PM routine.', ['#0D0D0D', '#D4FF3A', '#F4F5F0'], 'light', ['Archivo Black', 'Archivo'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.7, true),
    ],
  },
  {
    id: 'esthetics', name: 'Esthetics and Med Spa', group: 'Beauty and grooming', icon: 'sparkle',
    blurb: 'Glowing, calm and clinical-luxe designs for skin pros.',
    highlightsTitle: 'Treatments',
    highlights: [
      { icon: 'sparkle', title: 'Signature facial', subtitle: '60 min' },
      { icon: 'drop', title: 'Hydrafacial', subtitle: '45 min' },
      { icon: 'leaf', title: 'Brows and lashes', subtitle: '30 min' },
      { icon: 'gem', title: 'Chemical peel', subtitle: '45 min' },
    ],
    tagline: 'Skin that feels like you again',
    suggestedLinks: ['instagram', 'tiktok', 'google', 'facebook'],
    designs: [
      d('perfume', 'Perfume', 'A glass bottle with your name on the label.', ['#3B3A4F', '#C8B6E2', '#F8F6FB'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'satin'], 'calm', 1.3, true),
      d('goldleaf', 'Gold Leaf', 'Marble and gold for luxury med spas.', ['#161311', '#D4AF37', '#F5F1EA'], 'dark', ['Cinzel', 'Montserrat'], ['pill', 'regular', 'solid', 'brushed'], 'calm', 1, true),
      d('esthetics', 'Glow', 'Soft breathing aura, a halo portrait ring and a treatment menu with times.', ['#6B4A5B', '#D9A6A0', '#FBF5F2'], 'light', ['Cormorant Garamond', 'Manrope'], ['pill', 'regular', 'soft', 'satin'], 'calm', 1.3),
      d('silk', 'Silk', 'Slow silk waves and a spa-calm menu.', ['#3E5A57', '#B9D4CC', '#F5F8F6'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'none'], 'calm', 1.4, true),
      d('aurora', 'Aurora', 'Glass panels over living color, for modern med spas.', ['#1A1433', '#F0ABFC', '#F7F3FA'], 'dark', ['Sora', 'Inter'], ['pill', 'large', 'glass', 'none'], 'calm', 1.3, true),
      d('sheet', 'Profile Sheet', 'Full photo with a white panel that slides up over it, like a phone contact card.', ['#8A4B5E', '#C98A9B', '#F4F1EE'], 'light', ['Plus Jakarta Sans', 'Plus Jakarta Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('menu', 'Service Menu', 'Swipeable service cards with prices and a booking button.', ['#8C3B5E', '#B5674A', '#FAF3EF'], 'light', ['Fraunces', 'Figtree'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },

  {
    id: 'massage', name: 'Massage and Day Spas', group: 'Wellness and fitness', icon: 'leaf',
    blurb: 'Hot stones, a blooming lotus, swaying bamboo and slow silk for calm, restorative spas.',
    highlightsTitle: 'Treatments',
    highlights: [
      { icon: 'leaf', title: 'Swedish massage', subtitle: '60 or 90 min' },
      { icon: 'fitness', title: 'Deep tissue', subtitle: '60 or 90 min' },
      { icon: 'sparkle', title: 'Hot stone therapy', subtitle: '75 min' },
      { icon: 'heart', title: 'Couples massage', subtitle: '60 min' },
    ],
    tagline: 'Slow down. Breathe. Recover.',
    suggestedLinks: ['google', 'instagram', 'facebook', 'yelp'],
    designs: [
      d('spabordeaux', 'Bordeaux Silk', 'Deep wine silk, satin folds and a champagne-foil monogram.', ['#3A0B16', '#C9A062', '#F6EBE4'], 'dark', ['Cormorant Garamond', 'Jost'], ['square', 'large', 'solid', 'satin'], 'calm', 0.4, true),
      d('spamarble', 'Marble and Brass', 'White marble veining and a brushed-brass medallion.', ['#25221F', '#7F6233', '#F8F6F2'], 'light', ['Italiana', 'Jost'], ['rounded', 'large', 'solid', 'brushed'], 'calm', 0.7, true),
      d('spaonyx', 'Onyx and Gold', 'Black and gold foil inside a fine double frame.', ['#0D0C0B', '#D6B26A', '#F3ECE0'], 'dark', ['Bodoni Moda', 'Jost'], ['square', 'large', 'solid', 'brushed'], 'calm', 0.3, true),
      d('spalinen', 'Linen and Oil', 'Ivory linen and a fine double-ring monogram.', ['#3B2F27', '#7A5C48', '#F7F2EA'], 'light', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 1.1, true),
      d('spahotstone', 'Hot Stone', 'Warm basalt, stacked stones and rising steam.', ['#1D1916', '#D2B07F', '#F1E8DC'], 'dark', ['Marcellus', 'Jost'], ['rounded', 'large', 'raised', 'none'], 'calm', 0.9, true),
      d('spaeuca', 'Eucalyptus Branch', 'Sage and cream with a hand-drawn eucalyptus branch.', ['#263023', '#4C6244', '#F5F6F0'], 'light', ['DM Serif Display', 'Jost'], ['pill', 'large', 'solid', 'none'], 'calm', 1.4, true),
      d('spablush', 'Blush Glow', 'Blush and rose with a glossy oil-drop orb.', ['#432428', '#B04B5A', '#FBF1EF'], 'light', ['Pinyon Script', 'Jost'], ['pill', 'large', 'raised', 'satin'], 'calm', 1.4, true),
      d('spawashi', 'Washi', 'Zen paper, an ink brush circle and a red seal.', ['#1D1B18', '#A8372B', '#FAF8F2'], 'light', ['Shippori Mincho', 'Jost'], ['square', 'large', 'solid', 'paper'], 'calm', 0.1, true),
      d('sparecovery', 'Recovery Issue', 'A wellness magazine cover with oversized type.', ['#161311', '#8A3A20', '#F4EFE6'], 'light', ['Bodoni Moda', 'Jost'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
      d('spahinoki', 'Hinoki Wood', 'Warm cedar grain and cream, like a Nordic sauna.', ['#2E2015', '#6B4226', '#F3E9DC'], 'light', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 1, true),
      d('stillwater', 'Stillwater', 'Candlelit photo, dark stone and a live breathing guide above a spa menu.', ['#2E2620', '#A9714A', '#EFE7DC'], 'light', ['Cormorant Garamond', 'Jost'], ['pill', 'large', 'solid', 'none'], 'calm', 1.2, true),
      d('eucalyptus', 'Eucalyptus', 'A smooth eucalyptus curve and treatments on polished river stones.', ['#24302A', '#3F6B55', '#F3F1EA'], 'light', ['Cormorant Garamond', 'Jost'], ['pill', 'large', 'solid', 'none'], 'calm', 1.2, true),
      d('lotus', 'Lotus', 'A lotus blooms on a rippling pond, with a gentle breathing guide.', ['#2E3A4A', '#E7A6B8', '#F4F6F8'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'none'], 'calm', 1.4, true),
      d('silk', 'Silk', 'Slow flowing silk waves and a calm treatment menu.', ['#3E5A57', '#B9D4CC', '#F5F8F6'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'none'], 'calm', 1.4, true),
      d('perfume', 'Perfume', 'A glass bottle with your spa name on the label.', ['#3B3A4F', '#C8B6E2', '#F8F6FB'], 'light', ['Italiana', 'Mulish'], ['pill', 'regular', 'solid', 'satin'], 'calm', 1.3, true),
      d('sheet', 'Profile Sheet', 'Full photo with a white panel that slides up over it, like a phone contact card.', ['#8A4B5E', '#C98A9B', '#F4F1EE'], 'light', ['Plus Jakarta Sans', 'Plus Jakarta Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('menu', 'Service Menu', 'Swipeable service cards with prices and a booking button.', ['#8C3B5E', '#B5674A', '#FAF3EF'], 'light', ['Fraunces', 'Figtree'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },

  /* ================================================================ PROFESSIONAL */
  {
    id: 'realestate', name: 'Real Estate', group: 'Professional', icon: 'home',
    blurb: 'Listing-first designs, including a luxury slideshow.',
    highlightsTitle: 'Areas I serve',
    highlights: [
      { icon: 'home', title: 'Buying', subtitle: 'First homes to forever homes' },
      { icon: 'briefcase', title: 'Selling', subtitle: 'Pricing, staging, marketing' },
      { icon: 'gem', title: 'Luxury', subtitle: 'Waterfront and estates' },
      { icon: 'car', title: 'Relocation', subtitle: 'Moving to Central Florida' },
    ],
    tagline: 'Helping families find home',
    suggestedLinks: ['zillow', 'instagram', 'facebook', 'youtube', 'google'],
    designs: [
      d('goldenhour', 'Golden Hour', 'Your photo in warm sunset light, your last name in gold and a brushed-gold slant.', ['#14110D', '#C9A15A', '#F7EEDF'], 'dark', ['Cormorant Garamond', 'Manrope'], ['rounded', 'large', 'solid', 'none'], 'calm', 1, true),
      d('listingsheet', 'Listing Sheet', 'A luxury listing sheet where you are the listing, with a brass key tag.', ['#1F3A2E', '#A8854D', '#F6F2EA'], 'light', ['Cormorant Garamond', 'Manrope'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.4, true),
      d('realestate', 'Keystone', 'Property hero, agent card, home-value call to action, listings strip.', ['#14213D', '#B8925A', '#F6F4EF'], 'light', ['DM Serif Display', 'Work Sans'], ['rounded', 'regular', 'solid', 'none'], 'calm', 0.7),
      SIGNATURE,
      d('noir', 'Gallery Noir', 'Black gallery walls, a spotlit portrait in a gold hairline frame.', ['#0B0B0B', '#E6C46A', '#F5F1E8'], 'dark', ['Bodoni Moda', 'Manrope'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
      d('coastal', 'Coastal Estate', 'A sea-blue sky, a setting sun behind your portrait and a soft wave.', ['#1F4E5F', '#D9A55B', '#F4EEE4'], 'light', ['Fraunces', 'Jost'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('edit', 'The Edit', 'A magazine cover with your last name as the masthead and services as cover lines.', ['#111111', '#5A1A2A', '#F6F1EA'], 'light', ['Playfair Display', 'Libre Franklin'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('crest', 'Monogram Crest', 'Ivory and gold, a ringed portrait crest with your initials on a diamond seal.', ['#1A1712', '#A8823A', '#FBF8F2'], 'light', ['Cinzel', 'Mulish'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
      d('swissgrid', 'Swiss Grid', 'Bold stacked name, a color photo block and a numbered action list.', ['#0A0A0A', '#E4572E', '#FFFFFF'], 'light', ['Archivo Black', 'Archivo'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('merlot', 'Merlot and Gold', 'Deep wine, an oval gold-framed portrait and a glossy gold button.', ['#5A1A2A', '#D9B26A', '#F7EADF'], 'dark', ['Cormorant Garamond', 'Nunito Sans'], ['pill', 'large', 'solid', 'satin'], 'calm', 1.2, true),
      d('linen', 'Linen Signature', 'Soft linen, an arched photo and your first name written like a signature.', ['#2B2724', '#7A2E40', '#F5F0E8'], 'light', ['Pinyon Script', 'EB Garamond'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
      d('roofline', 'Roofline', 'Your portrait inside a house-shaped window under a drawn roofline.', ['#1F1C19', '#C8643B', '#F3EEE6'], 'light', ['Gloock', 'Outfit'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.8, true),
      d('agentprofile', 'Agent Profile', 'A premium profile sheet: market, specialties, office and featured listings.', ['#1C1B19', '#B8913E', '#E9E5DE'], 'light', ['Libre Caslon Text', 'Source Sans 3'], ['square', 'regular', 'solid', 'none'], 'calm', 0, true),
      d('trust', 'Trust Builder', 'Reviews, credentials and clear prices, built to earn the call.', ['#1F5FBF', '#1F5FBF', '#F3F5F8'], 'light', ['Source Serif 4', 'Public Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('chat', 'Conversation', 'Your card as a text thread with quick replies and a message box.', ['#0E7490', '#0E7490', '#FFFFFF'], 'light', ['Onest', 'Onest'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'advisor', name: 'Insurance and Finance', group: 'Professional', icon: 'shield',
    blurb: 'Trust-first designs with license badges and review booking.',
    highlightsTitle: 'How I help',
    highlights: [
      { icon: 'home', title: 'Home and auto', subtitle: 'Bundle and save' },
      { icon: 'heart', title: 'Life insurance', subtitle: 'Protect your family' },
      { icon: 'briefcase', title: 'Business coverage', subtitle: 'Liability, property, fleet' },
      { icon: 'shield', title: 'Annual review', subtitle: 'Make sure you are covered' },
    ],
    tagline: 'Plain answers. Real coverage.',
    suggestedLinks: ['linkedin', 'facebook', 'google', 'calendly'],
    designs: [
      d('growth', 'Growth Chart', 'A rising bar chart and trend line beside your photo, with numbered services.', ['#0F2A3D', '#1F9D63', '#F3F6F4'], 'light', ['Fraunces', 'Figtree'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.9, true),
      d('advisor', 'Advisor', 'License badge, book a review, get a quote, clear services.', ['#0B3D5C', '#2BA88A', '#F3F7F9'], 'light', ['DM Serif Display', 'Work Sans'], ['rounded', 'regular', 'solid', 'none'], 'calm', 0.8),
      SIGNATURE,
      d('aurora', 'Aurora', 'Modern glass panels for fintech and advisors who want to look ahead.', ['#0B2447', '#34D399', '#EEF6F4'], 'dark', ['Sora', 'Inter'], ['pill', 'large', 'glass', 'none'], 'calm', 1.2, true),
      d('trust', 'Trust Builder', 'Reviews, credentials and clear prices, built to earn the call.', ['#1F5FBF', '#1F5FBF', '#F3F5F8'], 'light', ['Source Serif 4', 'Public Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('intro', 'Video Intro', 'A short intro video up top, then one clear booking button.', ['#FF7A59', '#FF7A59', '#F5F3EF'], 'dark', ['Manrope', 'Manrope'], ['soft', 'large', 'solid', 'none'], 'bright', 1.1, true),
    ],
  },
  {
    id: 'legal', name: 'Legal and Consulting', group: 'Professional', icon: 'briefcase',
    blurb: 'Classic, confident designs for attorneys and consultants.',
    highlightsTitle: 'Practice areas',
    highlights: [
      { icon: 'briefcase', title: 'Business law', subtitle: 'Formation and contracts' },
      { icon: 'home', title: 'Real estate', subtitle: 'Closings and disputes' },
      { icon: 'shield', title: 'Estate planning', subtitle: 'Wills and trusts' },
      { icon: 'chat', title: 'Consultations', subtitle: 'In person or virtual' },
    ],
    tagline: 'Clear counsel when it matters',
    suggestedLinks: ['linkedin', 'google', 'calendly'],
    designs: [
      d('casefile', 'Case File', 'A manila case folder with a clipped photo and numbered practice areas.', ['#2B2A26', '#9E1B32', '#F4EFE4'], 'light', ['Libre Baskerville', 'Work Sans'], ['square', 'regular', 'solid', 'paper'], 'calm', 0.2, true),
      SIGNATURE,
      d('advisor', 'Advisor', 'Navy and brass, consultations and practice areas.', ['#1B2A41', '#B08D57', '#F5F3EF'], 'light', ['Cormorant Garamond', 'Manrope'], ['square', 'regular', 'solid', 'none'], 'calm', 0.3),
      d('trust', 'Trust Builder', 'Reviews, credentials and clear prices, built to earn the call.', ['#1F5FBF', '#1F5FBF', '#F3F5F8'], 'light', ['Source Serif 4', 'Public Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('intro', 'Video Intro', 'A short intro video up top, then one clear booking button.', ['#FF7A59', '#FF7A59', '#F5F3EF'], 'dark', ['Manrope', 'Manrope'], ['soft', 'large', 'solid', 'none'], 'bright', 1.1, true),
    ],
  },
  {
    id: 'travel', name: 'Travel Agents', group: 'Professional', icon: 'car',
    blurb: 'A passport data page with visa stamps that land as it opens.',
    highlightsTitle: 'Trips I plan',
    highlights: [
      { icon: 'heart', title: 'Honeymoons', subtitle: 'Caribbean and Europe' },
      { icon: 'star', title: 'Cruises', subtitle: 'All major lines' },
      { icon: 'home', title: 'Family resorts', subtitle: 'Parks and all-inclusives' },
      { icon: 'briefcase', title: 'Group travel', subtitle: 'Churches, reunions, teams' },
    ],
    tagline: 'Your next trip, handled',
    suggestedLinks: ['instagram', 'facebook', 'tiktok', 'google'],
    designs: [
      d('postcard', 'Postcard', 'A picture postcard from your favorite destination.', ['#14254A', '#E4572E', '#F4F1E8'], 'light', ['Caveat', 'Nunito Sans'], ['pill', 'regular', 'solid', 'paper'], 'bright', 1, true),
      BOARDING,
      d('passport', 'Passport', 'Passport cover, data page with your details and animated visa stamps.', ['#14254A', '#C9A04C', '#F4F1E8'], 'light', ['Cinzel', 'IBM Plex Sans'], ['rounded', 'regular', 'solid', 'paper'], 'bright', 0.6, true),
      SIGNATURE,
      d('chat', 'Conversation', 'Your card as a text thread with quick replies and a message box.', ['#0E7490', '#0E7490', '#FFFFFF'], 'light', ['Onest', 'Onest'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },

  /* ================================================================ HOME AND AUTO */
  {
    id: 'mechanic', name: 'Auto and Mechanics', group: 'Home and auto', icon: 'car',
    blurb: 'Rugged shop layouts with a giant call button.',
    highlightsTitle: 'Services',
    highlights: [
      { icon: 'tools', title: 'Diagnostics', subtitle: 'Check engine, electrical' },
      { icon: 'car', title: 'Brakes and tires', subtitle: 'Same-day most jobs' },
      { icon: 'drop', title: 'Oil and fluids', subtitle: 'All makes and models' },
      { icon: 'shield', title: 'AC and cooling', subtitle: 'Florida-ready' },
    ],
    tagline: 'Honest work. Fair prices.',
    suggestedLinks: ['google', 'facebook', 'yelp', 'instagram'],
    designs: [
      d('cluster', 'Dashboard', 'A car instrument cluster; gauges sweep up and warning lights are your buttons.', ['#0C0E10', '#FF3B30', '#EEF0F2'], 'dark', ['Orbitron', 'Rajdhani'], ['rounded', 'large', 'solid', 'carbon'], 'tech', 0.4, true),
      d('toolbelt', 'Toolbelt', 'A leather tool belt for mobile mechanics.', ['#2A2A2A', '#FF6A13', '#F1EFEA'], 'dark', ['Oswald', 'Source Sans 3'], ['rounded', 'large', 'solid', 'carbon'], 'bright', 0.6, true),
      d('mechanic', 'Garage', 'Hazard stripe, giant call button, services grid, shop hours.', ['#C2410C', '#FFB000', '#F1EFEA'], 'dark', ['Oswald', 'Source Sans 3'], ['chamfer', 'large', 'solid', 'carbon'], 'bright', 0.3),
      d('trust', 'Trust Builder', 'Reviews, credentials and clear prices, built to earn the call.', ['#1F5FBF', '#1F5FBF', '#F3F5F8'], 'light', ['Source Serif 4', 'Public Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('local', 'Local', 'A map with your pin, hours and one-tap directions.', ['#C2482B', '#C2482B', '#FBF8F4'], 'light', ['DM Serif Display', 'DM Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('status', 'Live Status', 'An availability badge, hours and service area up front.', ['#2E5BFF', '#16A34A', '#F2F4F7'], 'light', ['Sora', 'Sora'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'handyman', name: 'Handyman and Contractors', group: 'Home and auto', icon: 'hammer',
    blurb: 'Call-first checklists and a drafted blueprint for builders.',
    highlightsTitle: 'Jobs I take',
    highlights: [
      { icon: 'hammer', title: 'Repairs', subtitle: 'Doors, drywall, trim' },
      { icon: 'tools', title: 'Installs', subtitle: 'Fans, fixtures, TVs' },
      { icon: 'art', title: 'Painting', subtitle: 'Rooms and touch-ups' },
      { icon: 'home', title: 'Remodels', subtitle: 'Kitchens and baths' },
    ],
    tagline: 'No job too small',
    suggestedLinks: ['google', 'nextdoor', 'facebook', 'thumbtack', 'yelp'],
    designs: [
      d('tapemeasure', 'Tape', 'A tape measure with your photo in the case; pull the blade out across the card.', ['#111110', '#FFC72C', '#F4F2EE'], 'dark', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9, true),
      d('spiritlevel', 'Level', 'A crooked photo above a spirit level; level it with a press or a tilt of the phone.', ['#0E1210', '#7BE04A', '#F4F2EE'], 'dark', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9, true),
      d('workorder', 'Work Order', 'A carbon-copy work order that checks off your jobs and signs itself.', ['#1D2433', '#1F3B73', '#F1EDE3'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9, true),
      d('sitebadge', 'Site Badge', 'A hi-vis vest and an ID badge that flips over to a QR code.', ['#121210', '#FF6B00', '#F4F2EE'], 'dark', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9, true),
      d('paintfan', 'Paint Fan', 'A paint fan deck whose swatches are your contact buttons.', ['#1C1B19', '#D94F2B', '#F6F4F0'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9, true),
      d('yardsign', 'Yard Sign', 'A lawn sign with your number big enough to read from the street.', ['#1F3A5F', '#F2A900', '#F3F5F8'], 'light', ['Archivo Black', 'Hanken Grotesk'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('toolbelt', 'Toolbelt', 'A leather belt with a pocket for every action.', ['#3B2A1E', '#F2A900', '#F5F0E8'], 'dark', ['Oswald', 'Source Sans 3'], ['rounded', 'large', 'solid', 'linen'], 'bright', 0.6, true),
      d('handyman', 'Toolbox', 'Call or text first, job checklist, licensed badge, before and after.', ['#1F4D3A', '#F2A900', '#F7F5EE'], 'light', ['Bricolage Grotesque', 'Hanken Grotesk'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9),
      d('trust', 'Trust Builder', 'Reviews, credentials and clear prices, built to earn the call.', ['#1F5FBF', '#1F5FBF', '#F3F5F8'], 'light', ['Source Serif 4', 'Public Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('status', 'Live Status', 'An availability badge, hours and service area up front.', ['#2E5BFF', '#16A34A', '#F2F4F7'], 'light', ['Sora', 'Sora'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'construction', name: 'Construction and General Contractors', group: 'Home and auto', icon: 'hammer',
    blurb: 'Photo-led cards on real materials: a posted permit, hi-vis tape, steel, concrete and lumber.',
    highlightsTitle: 'Work I do',
    highlights: [
      { icon: 'home', title: 'Home additions', subtitle: 'Rooms, lanais, second stories' },
      { icon: 'tools', title: 'Kitchen and bath remodels', subtitle: 'Down to the studs and back' },
      { icon: 'hammer', title: 'Concrete and driveways', subtitle: 'Slabs, pavers, footings' },
      { icon: 'shield', title: 'Hurricane repair', subtitle: 'Roof, windows, water damage' },
    ],
    tagline: 'Built right since 2011',
    suggestedLinks: ['google', 'facebook', 'nextdoor', 'instagram'],
    designs: [
      d('permit', 'Permit', 'A posted building permit: license fields, an APPROVED stamp and inspections that passed.', ['#1B1A16', '#F26B1D', '#FBF8EE'], 'light', ['Archivo', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('hivis', 'Hi-Vis', 'Full-screen photo finished with reflective vest tape and credential badges.', ['#111214', '#CFEA00', '#F3F1EA'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('ironworks', 'Ironworks', 'Black-and-white photo, steel-yard type and a load chart of your jobs.', ['#15171A', '#F2B705', '#EEF0F2'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('concrete', 'Concrete', 'Spray-stenciled name on raw concrete with your start year pressed into the slab.', ['#1E1F1F', '#FF6A13', '#C4C3BE'], 'light', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.4, true),
      d('lumberstamp', 'Lumber Stamp', 'A mill grade stamp on pine, your photo pinned up and a penciled cut list.', ['#2B1A0E', '#A33A22', '#F6EBD6'], 'light', ['Archivo', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('sitebadge', 'Site Badge', 'A hi-vis vest and an ID badge that flips over to a QR code.', ['#121210', '#FF6B00', '#F4F2EE'], 'dark', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9),
      d('workorder', 'Work Order', 'A carbon-copy work order that checks off your jobs and signs itself.', ['#1D2433', '#1F3B73', '#F1EDE3'], 'light', ['Archivo', 'Inter'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.9),
    ],
  },
  {
    id: 'homeservices', name: 'Cleaning and Lawn Care', group: 'Home and auto', icon: 'leaf',
    blurb: 'Fresh, friendly designs, including a growing garden.',
    highlightsTitle: 'Services',
    highlights: [
      { icon: 'home', title: 'Home cleaning', subtitle: 'Weekly, biweekly, one-time' },
      { icon: 'sparkle', title: 'Deep clean', subtitle: 'Move-in and move-out' },
      { icon: 'leaf', title: 'Lawn care', subtitle: 'Mow, edge, blow' },
      { icon: 'tools', title: 'Pressure washing', subtitle: 'Driveways and siding' },
    ],
    tagline: 'Spotless, on schedule',
    suggestedLinks: ['google', 'nextdoor', 'facebook', 'thumbtack', 'yelp'],
    designs: [
      d('yardsign', 'Yard Sign', 'Your company on a lawn sign with a giant phone number.', ['#0E6E3A', '#FFD23F', '#F2F8F2'], 'light', ['Archivo Black', 'Hanken Grotesk'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      d('handyman', 'Toolbox', 'Fresh teal: call, text, services and before-and-after.', ['#0E6E6E', '#7ED957', '#F2F8F6'], 'light', ['Bricolage Grotesque', 'Hanken Grotesk'], ['pill', 'large', 'solid', 'none'], 'bright', 1.2),
      d('garden', 'Garden', 'A vine that grows and blooms down the page as you scroll.', ['#1F4332', '#E98A9E', '#F6F3EA'], 'light', ['Fraunces', 'Figtree'], ['pill', 'regular', 'solid', 'paper'], 'calm', 1.2, true),
      d('trust', 'Trust Builder', 'Reviews, credentials and clear prices, built to earn the call.', ['#1F5FBF', '#1F5FBF', '#F3F5F8'], 'light', ['Source Serif 4', 'Public Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('status', 'Live Status', 'An availability badge, hours and service area up front.', ['#2E5BFF', '#16A34A', '#F2F4F7'], 'light', ['Sora', 'Sora'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },

  /* ================================================================ WELLNESS AND FITNESS */
  {
    id: 'fitness', name: 'Fitness and Coaching', group: 'Wellness and fitness', icon: 'fitness',
    blurb: 'High-energy designs, including an LED stadium scoreboard.',
    highlightsTitle: 'Programs',
    highlights: [
      { icon: 'fitness', title: '1:1 training', subtitle: 'In person or online' },
      { icon: 'leaf', title: 'Nutrition coaching', subtitle: 'Plans that fit your life' },
      { icon: 'star', title: '12-week transformation', subtitle: 'Accountability built in' },
      { icon: 'heart', title: 'Small group', subtitle: 'Train with your crew' },
    ],
    tagline: 'Stronger every week',
    suggestedLinks: ['instagram', 'tiktok', 'youtube', 'calendly', 'cashapp'],
    designs: [
      d('stopwatch', 'Stopwatch', 'A running stopwatch, with your programs as laps.', ['#101214', '#FF6B00', '#F2F2F0'], 'dark', ['Bebas Neue', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      TRADING,
      d('scoreboard', 'Scoreboard', 'Stadium LED scoreboard, floodlight glow and a lineup of programs.', ['#0B0F14', '#FF9F1C', '#EEF0F2'], 'dark', ['Bebas Neue', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.4, true),
      d('fitness', 'Pulse', 'Pulsing rings, programs, book a session, transformations.', ['#0E0E10', '#C6FF3D', '#F2F4EE'], 'dark', ['Unbounded', 'Outfit'], ['pill', 'large', 'solid', 'none'], 'bright', 1),
      d('duotone', 'Duotone', 'Your photo in two brand colors with a bold condensed name.', ['#16123F', '#FF7A59', '#F3EFF8'], 'dark', ['Anton', 'Barlow'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
      d('intro', 'Video Intro', 'A short intro video up top, then one clear booking button.', ['#FF7A59', '#FF7A59', '#F5F3EF'], 'dark', ['Manrope', 'Manrope'], ['soft', 'large', 'solid', 'none'], 'bright', 1.1, true),
    ],
  },
  {
    id: 'wellness', name: 'Wellness Sellers', group: 'Wellness and fitness', icon: 'leaf',
    blurb: 'The Wellness Collection for patch, supplement and skin care sellers: catalog, order on WhatsApp, join my team and a free consultation calendar.',
    highlightsTitle: 'Products',
    highlights: [
      { icon: 'leaf', title: 'Wellness patches', subtitle: 'Energy, rest and relief' },
      { icon: 'drop', title: 'Skin care', subtitle: 'Collagen and anti-aging' },
      { icon: 'pill', title: 'Supplements', subtitle: 'Daily wellness' },
      { icon: 'heart', title: 'Join my team', subtitle: 'Build your own business' },
    ],
    tagline: 'Feel the difference, naturally.',
    suggestedLinks: ['facebook', 'instagram', 'tiktok', 'youtube'],
    designs: [
      d('freshleaf', 'Fresh Leaf', 'A round photo on a glowing lime disk with a leaf and candy gloss buttons.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1, true),
      d('forestband', 'Forest Band', 'A deep green header on a big curve and a round photo with a lime ring.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1, true),
      d('thepack', 'The Pack', 'Bold green shapes like product packaging over a photo window.', ['#14532D', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'bright', 1, true),
      d('executive', 'Executive', 'A serif name beside a small round photo, a thin lime rule and lots of white space.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Fraunces', 'Outfit'], ['rounded', 'large', 'raised', 'none'], 'calm', 0.7, true),
      d('limeglass', 'Lime Glass', 'Soft lime light, a framed photo and your name on frosted glass.', ['#0F3D22', '#8DC63F', '#F6FBF1'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1.2, true),
      d('wdlounge', 'Lounge', 'A gold-framed photo, a serif name with a script ampersand and gold gloss buttons.', ['#6D1A2B', '#B48A3C', '#FBF7F0'], 'light', ['Fraunces', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1, true),
      d('wdduo', 'Duo', 'A deep green slanted header and a contact row with round WhatsApp, Call and Text buttons.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1, true),
      d('wdseal', 'Gold Seal', 'A round photo in a slowly turning engraved gold ring, buttons stacked as a list.', ['#0F3D22', '#B48A3C', '#FFFDF7'], 'light', ['Fraunces', 'Outfit'], ['rounded', 'large', 'raised', 'none'], 'calm', 0.8, true),
      d('wdcurve', 'Script Curve', 'A wide photo, a smooth lime curve and your name stacked big with a script ampersand.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['rounded', 'large', 'raised', 'none'], 'bright', 0.9, true),
      d('wgeditorial', 'Editorial', 'A full photo fading into the page and your name set big underneath.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1, true),
      d('wgspotlight', 'Spotlight', 'A deep green slanted header, your name in white over the photo and a lime accent bar.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'bright', 1, true),
      d('wgpolaroid', 'Polaroid', 'A tilted instant print with lime tape, your first name in script and a serif name.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Fraunces', 'Outfit'], ['rounded', 'large', 'raised', 'none'], 'bright', 1, true),
      d('wgarch', 'Garden Arch', 'An arch portrait with an offset lime outline and round pill buttons.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1, true),
      d('wgbold', 'Bold Type', 'Your first name set tall down the side of the photo and app-style round buttons.', ['#0F3D22', '#8DC63F', '#FFFFFF'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'bright', 1, true),
      d('wgglass', 'Glass Garden', 'A full photo with your name on a frosted glass panel and soft lime light.', ['#0F3D22', '#8DC63F', '#F6FBF1'], 'light', ['Outfit', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'calm', 1.1, true),
    ],
  },

  /* ================================================================ FOOD AND DRINK */
  {
    id: 'bistro', name: 'Restaurants and Cafes', group: 'Food and drink', icon: 'coffee',
    blurb: 'A real menu card with prices, reserve and order online.',
    highlightsTitle: 'From the menu',
    highlights: [
      { icon: 'coffee', title: 'Cafe con leche', subtitle: '$4 · Cuban roast' },
      { icon: 'food', title: 'Ropa vieja', subtitle: '$18 · rice, beans, maduros' },
      { icon: 'food', title: 'Pastelitos', subtitle: '$2 · guava and cheese' },
      { icon: 'star', title: 'Weekend brunch', subtitle: 'Sat and Sun, 9am-2pm' },
    ],
    tagline: 'Made from scratch, every day',
    suggestedLinks: ['instagram', 'google', 'yelp', 'ubereats', 'doordash', 'tripadvisor'],
    designs: [
      d('diner', 'Diner', 'A retro diner sign, checkered floor and a specials board.', ['#B3202A', '#2EC4B6', '#FFF6EA'], 'light', ['Righteous', 'Nunito Sans'], ['pill', 'large', 'raised', 'none'], 'bright', 1, true),
      d('recipe', 'Recipe Card', 'A handwritten recipe card taped under your photo.', ['#5A2A1E', '#D9480F', '#FBF6EE'], 'light', ['Caveat', 'Figtree'], ['pill', 'regular', 'solid', 'paper'], 'bright', 1, true),
      d('bistro', 'Bistro', 'Menu card with prices, reserve, order online, dining room.', ['#5A2A1E', '#C9A227', '#FBF6EE'], 'light', ['Fraunces', 'Figtree'], ['pill', 'regular', 'solid', 'paper'], 'bright', 1),
      MARQUEE,
      d('local', 'Local', 'A map with your pin, hours and one-tap directions.', ['#C2482B', '#C2482B', '#FBF8F4'], 'light', ['DM Serif Display', 'DM Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'foodtruck', name: 'Food Trucks', group: 'Food and drink', icon: 'food',
    blurb: 'Where we are today, the menu and order-ahead links, loud and hungry.',
    highlightsTitle: 'Menu',
    highlights: [
      { icon: 'food', title: 'Birria tacos', subtitle: '$14 · three with consomme' },
      { icon: 'food', title: 'Cuban sandwich', subtitle: '$12 · pressed to order' },
      { icon: 'coffee', title: 'Horchata', subtitle: '$5 · house made' },
      { icon: 'star', title: 'Loaded fries', subtitle: '$9 · the fan favorite' },
    ],
    tagline: 'Rolling flavor across Central Florida',
    suggestedLinks: ['instagram', 'tiktok', 'ubereats', 'doordash', 'google', 'cashapp'],
    designs: [
      d('orderticket', 'Order Ticket', 'A kitchen order ticket that prints your menu, stamped Order Up.', ['#1D1D1B', '#E4572E', '#FFF8EC'], 'light', ['Space Mono', 'Outfit'], ['rounded', 'large', 'raised', 'none'], 'bright', 0.6, true),
      d('recipe', 'Recipe Card', 'A handwritten recipe card for caterers and home chefs.', ['#1D1D1B', '#FFB400', '#FFF6E5'], 'light', ['Caveat', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'bright', 1.1, true),
      d('foodtruck', 'Street Menu', 'Marquee sign, where-we-are-today, priced menu, order-ahead buttons.', ['#1D1D1B', '#FFB400', '#FFF6E5'], 'light', ['Unbounded', 'Outfit'], ['pill', 'large', 'raised', 'none'], 'bright', 1.1),
      d('local', 'Local', 'A map with your pin, hours and one-tap directions.', ['#C2482B', '#C2482B', '#FBF8F4'], 'light', ['DM Serif Display', 'DM Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },

  /* ================================================================ CREATIVE */
  {
    id: 'creator', name: 'Creators and Influencers', group: 'Creative', icon: 'star',
    blurb: 'Link-in-bio energy, chrome gloss and neon.',
    highlightsTitle: 'Work with me',
    highlights: [
      { icon: 'camera', title: 'UGC content', subtitle: 'Reels, TikToks, shorts' },
      { icon: 'star', title: 'Sponsorships', subtitle: 'Integrations and reviews' },
      { icon: 'chat', title: 'Events and hosting', subtitle: 'Launches and panels' },
      { icon: 'sparkle', title: 'Coaching', subtitle: 'Grow your audience' },
    ],
    tagline: 'Creator · Speaker · Your next collab',
    suggestedLinks: ['instagram', 'tiktok', 'youtube', 'threads', 'x', 'spotify'],
    designs: [
      d('reellive', 'Reel Live', 'An auto-playing story with your services as captions and a Call, DM, Email side rail.', ['#0D0A11', '#FF4FA3', '#F6F1F8'], 'dark', ['Bricolage Grotesque', 'Outfit'], ['pill', 'large', 'solid', 'none'], 'bright', 1, true),
      d('headliner', 'Headliner', 'A concert poster with slanted marquee ribbons and a spinning Book me badge.', ['#120B10', '#FF4FA3', '#FFF3F8'], 'dark', ['Bricolage Grotesque', 'Outfit'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.6, true),
      HOLOGRAM,
      GLOSS,
      SYNTHWAVE,
      CYBER,
      AURORA,
      d('intro', 'Video Intro', 'A short intro video up top, then one clear booking button.', ['#FF7A59', '#FF7A59', '#F5F3EF'], 'dark', ['Manrope', 'Manrope'], ['soft', 'large', 'solid', 'none'], 'bright', 1.1, true),
      d('chat', 'Conversation', 'Your card as a text thread with quick replies and a message box.', ['#0E7490', '#0E7490', '#FFFFFF'], 'light', ['Onest', 'Onest'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
      DL_COVER, DL_GLASS, DL_CANDY, DL_TILES, DL_HORIZON,
    ],
  },
  {
    id: 'photo', name: 'Photo and Video', group: 'Creative', icon: 'camera',
    blurb: 'The Darkroom Collection: black and red camera gear, gloss, chrome and carbon fiber, with your portfolio below.',
    highlightsTitle: 'Sessions',
    highlights: [
      { icon: 'camera', title: 'Portraits', subtitle: 'Headshots and families' },
      { icon: 'heart', title: 'Weddings', subtitle: 'Full-day coverage' },
      { icon: 'briefcase', title: 'Brand shoots', subtitle: 'For businesses and creators' },
      { icon: 'star', title: 'Events', subtitle: 'Galas, launches, worship' },
    ],
    tagline: 'Light, story and a little magic',
    suggestedLinks: ['instagram', 'pinterest', 'behance', 'tiktok', 'google'],
    designs: [
      d('aperture', 'Aperture', 'Carbon fiber and a turning lens iris around your photo, chrome pull buttons with red knobs.', ['#0B0B0B', '#E10600', '#F4F2F2'], 'dark', ['Barlow Condensed', 'Manrope'], ['pill', 'large', 'solid', 'none'], 'camera', 1, true),
      d('viewfinder', 'Viewfinder', 'Your photo as a live camera screen with focus brackets and exposure readouts, and a red shutter button.', ['#0B0B0B', '#FF2A2A', '#F4F2F2'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'solid', 'none'], 'camera', 1, true),
      d('lensring', 'Red Ring Lens', 'Your photo seen through a pro lens: knurled grip, red ring, glass reflections and rim text.', ['#0B0B0B', '#D7141A', '#F4F2F2'], 'dark', ['Michroma', 'Manrope'], ['pill', 'large', 'solid', 'none'], 'camera', 1, true),
      d('rangefinder', 'Rangefinder', 'Brushed chrome top plate, black leather and a black-and-white framed portrait.', ['#0B0B0B', '#E31B23', '#F4F2F2'], 'dark', ['Cormorant Garamond', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'camera', 0.6, true),
      d('safelight', 'Safelight', 'A red darkroom glow with your print hanging on the line.', ['#0B0B0B', '#E01E1E', '#F4F2F2'], 'dark', ['Bodoni Moda', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'camera', 0.6, true),
      d('carbonpro', 'Carbon Pro', 'Carbon fiber, red racing stripes, a slanted full-bleed photo and glowing toggle switches.', ['#0B0B0B', '#E10600', '#F4F2F2'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'solid', 'carbon'], 'camera', 0.6, true),
      d('modedial', 'Mode Dial', 'A glossy camera mode dial around your photo, with M, A, S and P keys for each action.', ['#0B0B0B', '#FF3B30', '#F4F2F2'], 'dark', ['Rajdhani', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('pianoblack', 'Piano Black', 'High-gloss black with your photo reflected below and a red light line.', ['#0B0B0B', '#E5141B', '#F4F2F2'], 'dark', ['Italiana', 'Jost'], ['rounded', 'large', 'solid', 'satin'], 'camera', 1, true),
      d('filmstrip', 'Film Strip', 'A tilted 35mm strip with your frame in red, poster type and film-leader buttons.', ['#0B0B0B', '#E10600', '#F4F2F2'], 'dark', ['Anton', 'Manrope'], ['square', 'large', 'solid', 'none'], 'camera', 0, true),
      d('softbox', 'Studio Softbox', 'A glowing softbox lights you on a red seamless backdrop.', ['#0B0B0B', '#E3141B', '#F4F2F2'], 'dark', ['Syne', 'Manrope'], ['rounded', 'large', 'solid', 'none'], 'camera', 1, true),
      // EOS collection: pro DSLR designs with a shutter Save button, high-gloss keys and a booking sheet
      d('topplate', 'Top Plate', 'A pro camera body: your photo in a red-ring lens behind opening aperture blades, a green top LCD and a shutter that saves your contact.', ['#0E0E0F', '#C8102E', '#F1EFE9'], 'dark', ['Archivo', 'Archivo'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('focuslock', 'Focus Lock', 'Through the viewfinder: AF points lock onto your face over a green exposure readout.', ['#060606', '#E2392C', '#ECECEC'], 'dark', ['Archivo', 'Archivo'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('seamless', 'Seamless', 'A clean studio seamless, huge stacked name and glossy black keys with a red Book key.', ['#141416', '#C8102E', '#E6E7E9'], 'light', ['Archivo', 'Archivo'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('playback', 'Playback', 'The rear camera screen: your shot with a live color histogram, and contact options as a quick-control grid.', ['#111112', '#F0A21F', '#F3F3F3'], 'dark', ['Archivo', 'Archivo'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      // Gold Ring collection: for Nikon shooters, yellow accent, shutter release in an ON/OFF collar
      d('goldring', 'Gold Ring', 'Your photo inside a pro zoom lens: knurled zoom ring, a gold ring, a yellow focus scale and a zoom bar.', ['#0B0B0C', '#FFD400', '#F3F1EA'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('redgrip', 'Red Grip', 'The camera from the top: mode dial, a top LCD that lights up and a red grip line under your name.', ['#101012', '#D2232A', '#F2F2F2'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('tracking', 'Tracking', 'Through the viewfinder: a yellow eye-tracking box locks onto your face over an exposure readout.', ['#050505', '#FFD400', '#EDEDED'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('mymenu', 'My Menu', 'Your card as the camera menu: tab icons, a yellow selected row and a quick-menu grid for every action.', ['#0A0A0A', '#FFD400', '#F4F4F4'], 'dark', ['Barlow Condensed', 'Barlow'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('heritage', 'Heritage', 'A chrome film body with a speed dial and frame counter, and your photo as a print on black leatherette.', ['#1A1918', '#F2C200', '#E9E6DF'], 'light', ['Fraunces', 'Barlow'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      // Square Format collection: for medium-format (Hasselblad) shooters. Modern: orange shutter; classic: chrome winding knob
      d('mediumformat', 'Medium Format', 'A brushed aluminum body with a slim top display, an orange shutter that saves you and your photo in wide 4:3.', ['#151515', '#FF6A1A', '#E6E5E2'], 'light', ['Instrument Serif', 'Instrument Sans'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('digitalback', 'Digital Back', 'A modular digital back with a square screen, framing guides, a 16-bit readout and a chrome mount plate.', ['#0E0E0F', '#FF6A1A', '#F2F1EE'], 'dark', ['Instrument Sans', 'Instrument Sans'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('colortarget', 'Color Target', 'A clean white gallery look with a color-calibration card tucked into the corner of your portrait.', ['#161616', '#FF6A1A', '#F7F6F3'], 'light', ['Instrument Serif', 'Instrument Sans'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('waistlevel', 'Waist Level', 'Looking down into a waist-level finder: chrome hood, opened flaps, a focusing grid and your photo on the ground glass.', ['#121110', '#7FA6D9', '#F1EDE6'], 'dark', ['Cormorant Garamond', 'Instrument Sans'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('filmback', 'Film Back', 'A film magazine: a dark slide rises with your name engraved, above a 120 film strip and a frame counter.', ['#0F0F10', '#E8B04B', '#F0EEE9'], 'dark', ['Cormorant Garamond', 'Instrument Sans'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('lunar', 'Lunar', 'The moon camera: black space, Earthrise, mission data and your photo marked with reseau crosses.', ['#030304', '#F2A33A', '#ECEBE8'], 'dark', ['Michroma', 'Instrument Sans'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      // Mirrorless collection: for Sony-style mirrorless shooters. Half-press shutter Save with a green focus lock
      d('eyeaf', 'Eye AF', 'Through the electronic viewfinder: a tracking box finds your face and locks green, with a half-press shutter that beeps twice.', ['#0A0A0B', '#F2711C', '#F2F2F0'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('zebras', 'Zebras', 'Real exposure zebras striped over the brightest parts of your own photo, with an on and off switch.', ['#0A0A0B', '#F2711C', '#F2F2F0'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('peaking', 'Peaking', 'Manual focus mode: red focus peaking traces the sharp edges of your photo as the focus distance settles.', ['#0A0A0B', '#F2711C', '#F2F2F0'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('slog', 'S-Log', 'A cinema rig: a flat log image that grades into full color, a red record frame, tally light and running timecode.', ['#0B0B0C', '#F2711C', '#F2F2F0'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('sensor', 'Sensor', 'Lens off: a chrome mount with an accent ring and your portrait reflected in the shimmering full-frame sensor.', ['#060607', '#F2711C', '#F2F2F0'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('bokeh', 'Bokeh', 'Warm bokeh orbs drift over your portrait, with a wide-open lens tag and your name set over the fade.', ['#0D0907', '#F2711C', '#F4EEE8'], 'dark', ['Sora', 'Manrope'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      // X-Series collection: for Fuji-style retro mirrorless shooters. Threaded silver shutter Save
      d('filmsim', 'Film Sim', 'Your portrait under a film simulation menu: tap Chrome, Vivid, Neg, Cine or Mono and the photo regrades live.', ['#0C0C0B', '#D93A2B', '#F3EFE6'], 'dark', ['Fraunces', 'Figtree'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('xdials', 'Dials', 'A machined silver top plate with working ISO, shutter and exposure dials. Turn them and the meter and photo respond.', ['#121110', '#D93A2B', '#F3EFE6'], 'dark', ['Fraunces', 'Figtree'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('hybridvf', 'Viewfinder', 'A hybrid viewfinder: bright frame lines in optical mode, then flip the lever to the electronic view.', ['#0A0B0B', '#D93A2B', '#F3EFE6'], 'dark', ['Fraunces', 'Figtree'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('filmrecipe', 'Recipe', 'Clean and editorial: your signature film recipe printed like a trading card, with a red signature stamp.', ['#1D1B17', '#D93A2B', '#EFE9DC'], 'light', ['Fraunces', 'Figtree'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('instaprint', 'Instant', 'An instant print slides out of the slot and develops on screen, signed with your name. Tap it to shake.', ['#1C1A16', '#2F6F5E', '#E9E4DA'], 'light', ['Fraunces', 'Figtree'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('monostrip', 'Mono', 'Grainy black and white on a film strip with edge markings, a big serif name and yellow, red and green filters.', ['#050505', '#D9A63A', '#F2F2F2'], 'dark', ['Fraunces', 'Figtree'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      // Cinema collection: for cinematographers. Record-button Save; a YouTube or Vimeo social becomes Watch my reel
      d('cinescreen', 'Cine Screen', 'A cinema camera touchscreen with a live histogram, audio meters and false color from your photo. Hit REC and the timecode rolls.', ['#0D0E0F', '#E5322D', '#F2F2F0'], 'dark', ['Big Shoulders Display', 'Inter Tight'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('cinebrain', 'Cine Brain', 'A machined black cinema body with a red-rimmed monitor, live histogram, clipping posts and swappable frame guides.', ['#050505', '#D7141A', '#F2F2F0'], 'dark', ['Big Shoulders Display', 'Inter Tight'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('focusguide', 'Focus Guide', 'Hybrid cinema mode: a dual pixel focus guide closes in and turns green as your shot racks into focus.', ['#0A0A0A', '#E32630', '#F2F2F0'], 'dark', ['Big Shoulders Display', 'Inter Tight'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('punchin', '8K Punch', 'Your full 8K frame on a thirds grid. Punch in 5x on the eyes to show every detail, then pull back out.', ['#0C0B09', '#F2A93B', '#F4EFE6'], 'dark', ['Big Shoulders Display', 'Inter Tight'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('slate', 'Slate', 'A clapperboard with your production name, a take that counts up on every clap and running LED timecode.', ['#0B0B0B', '#F2C200', '#F2F2F0'], 'dark', ['Big Shoulders Display', 'Inter Tight'], ['rounded', 'large', 'raised', 'none'], 'camera', 1, true),
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
      // Daylight collection: light designs for photographers and creative founders
      DL_LENS, DL_LIVE, DL_SHEET, DL_GALLERY, DL_PRINTS, DL_STAMP, DL_COVER, DL_SWISS, DL_BROWSER, DL_GLASS, DL_CANDY, DL_TILES, DL_HORIZON,
    ],
  },
  {
    id: 'stage', name: 'DJs and Musicians', group: 'Creative', icon: 'music',
    blurb: 'Turntables, waveforms, vinyl and neon for DJs, bands and producers.',
    highlightsTitle: 'Book me for',
    highlights: [
      { icon: 'music', title: 'Weddings', subtitle: 'Ceremony to last dance' },
      { icon: 'star', title: 'Private parties', subtitle: 'Birthdays, quinces, reunions' },
      { icon: 'briefcase', title: 'Corporate events', subtitle: 'Galas and launches' },
      { icon: 'sparkle', title: 'Clubs and venues', subtitle: 'Latin, hip-hop, open format' },
    ],
    tagline: 'Keep the floor full',
    suggestedLinks: ['instagram', 'soundcloud', 'spotify', 'youtube', 'tiktok', 'applemusic'],
    designs: [
      d('voiceprint', 'Voiceprint', 'Your voice drawn across a black-and-white portrait as a live waveform.', ['#0A0A0D', '#FF4D6D', '#F5F3F7'], 'dark', ['Unbounded', 'Inter'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('lyricbook', 'Lyric Book', 'A songwriting notebook page that lights up word by word as it sings.', ['#24201A', '#B4432F', '#EFE8DA'], 'light', ['Fraunces', 'Inter'], ['pill', 'large', 'solid', 'paper'], 'calm', 1, true),
      d('vocalrange', 'Range', 'A glowing range chart; press any note to hear it sung.', ['#110D1F', '#B69CFF', '#F3EFFC'], 'dark', ['Unbounded', 'Inter'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('spotlight', 'Spotlight', 'A follow-spot finds you on a dark stage; the setlist is your buttons.', ['#070605', '#FFB547', '#F6EFE4'], 'dark', ['Fraunces', 'Inter'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('nowplaying', 'Now Playing', 'A music player with your photo as the cover art.', ['#0E0F14', '#7FE3C4', '#F5F3F7'], 'dark', ['Inter', 'Inter'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('midnightset', 'Midnight Set', 'Hands on a gold sax fill the card; pearl sax keys are your buttons.', ['#0A0807', '#D9B26A', '#F6EFE3'], 'dark', ['Cormorant Garamond', 'Manrope'], ['pill', 'large', 'solid', 'none'], 'calm', 1.4, true),
      d('velvetroom', 'Velvet Room', 'Oxblood velvet, a gold curve and a portrait medallion under a sax photo.', ['#150608', '#D9B26A', '#F6EFE3'], 'dark', ['Cormorant Garamond', 'Manrope'], ['pill', 'large', 'solid', 'none'], 'calm', 1.4, true),
      d('blacktie', 'Black Tie', 'An engraved black invitation with a sax photo and an RSVP row.', ['#070707', '#D9B26A', '#F6EFE3'], 'dark', ['Cormorant Garamond', 'Manrope'], ['pill', 'large', 'solid', 'none'], 'calm', 1.4, true),
      TURNTABLE,
      WAVEFORM,
      VINYL,
      d('stage', 'Stage', 'Live equalizer, spinning vinyl, check my date, streaming links.', ['#140A24', '#FF3D81', '#F5F1FA'], 'dark', ['Syne', 'Space Grotesk'], ['pill', 'large', 'neon', 'none'], 'tech', 1),
      SYNTHWAVE,
      MARQUEE,
      CYBER,
      d('duotone', 'Duotone', 'Your photo in two brand colors with a bold condensed name.', ['#16123F', '#FF7A59', '#F3EFF8'], 'dark', ['Anton', 'Barlow'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
    ],
  },
  {
    id: 'events', name: 'Event Planners', group: 'Creative', icon: 'star',
    blurb: 'Confetti, boarding passes and marquee lights for planners and party pros.',
    highlightsTitle: 'What we plan',
    highlights: [
      { icon: 'star', title: 'Doors and welcome', subtitle: 'Guests arrive, drinks served' },
      { icon: 'food', title: 'Dinner service', subtitle: 'Plated or family style' },
      { icon: 'music', title: 'First dance and toasts', subtitle: 'Timed to the minute' },
      { icon: 'sparkle', title: 'Party and send-off', subtitle: 'Sparklers and a clean exit' },
    ],
    tagline: 'You enjoy it. We handle it.',
    suggestedLinks: ['instagram', 'pinterest', 'facebook', 'tiktok', 'google'],
    designs: [CONFETTI, BOARDING, MARQUEE, d('invitation', 'Invitation', 'An envelope that opens, for galas and corporate events.', ['#1B263B', '#C9A227', '#F4F3EF'], 'light', ['Cormorant Garamond', 'Manrope'], ['pill', 'regular', 'solid', 'none'], 'calm', 1, true)],
  },
  {
    id: 'wedding', name: 'Wedding Planners', group: 'Creative', icon: 'heart',
    blurb: 'An opening envelope, a floral monogram and letterpress elegance.',
    highlightsTitle: 'Our services',
    highlights: [
      { icon: 'heart', title: 'Full planning', subtitle: 'From yes to send-off' },
      { icon: 'star', title: 'Partial planning', subtitle: 'We pick up where you are' },
      { icon: 'sparkle', title: 'Day-of coordination', subtitle: 'You just show up' },
      { icon: 'leaf', title: 'Design and florals', subtitle: 'Your vision, styled' },
    ],
    tagline: 'Your day, beautifully handled',
    suggestedLinks: ['instagram', 'pinterest', 'facebook', 'tiktok', 'google'],
    designs: [VELLUM, LETTERPRESS, INVITATION, SIGNATURE, CONFETTI,
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
    ],
  },
  {
    id: 'va', name: 'Virtual Assistants', group: 'Professional', icon: 'chat',
    blurb: 'An inbox, a planner and a command palette for VAs and admins.',
    highlightsTitle: 'I can take off your plate',
    highlights: [
      { icon: 'chat', title: 'Inbox management', subtitle: 'Zero by Friday' },
      { icon: 'book', title: 'Calendar and scheduling', subtitle: 'No more back-and-forth' },
      { icon: 'briefcase', title: 'Bookkeeping support', subtitle: 'Invoices and receipts' },
      { icon: 'star', title: 'Social media', subtitle: 'Posts, captions, replies' },
    ],
    tagline: 'Your time back, handled.',
    suggestedLinks: ['linkedin', 'instagram', 'calendly', 'facebook'],
    designs: [PLANNER, SIGNATURE,
      d('chat', 'Conversation', 'Your card as a text thread with quick replies and a message box.', ['#0E7490', '#0E7490', '#FFFFFF'], 'light', ['Onest', 'Onest'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('status', 'Live Status', 'An availability badge, hours and service area up front.', ['#2E5BFF', '#16A34A', '#F2F4F7'], 'light', ['Sora', 'Sora'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
  {
    id: 'tattoo', name: 'Tattoo and Art', group: 'Creative', icon: 'art',
    blurb: 'Portfolio-first darkroom in ink and red.',
    highlightsTitle: 'Styles',
    highlights: [
      { icon: 'art', title: 'Fine line', subtitle: 'Delicate and detailed' },
      { icon: 'star', title: 'Black and grey', subtitle: 'Realism and portraits' },
      { icon: 'sparkle', title: 'Color', subtitle: 'Neo-traditional' },
      { icon: 'chat', title: 'Custom designs', subtitle: 'Start with a consult' },
    ],
    tagline: 'Custom work only',
    suggestedLinks: ['instagram', 'tiktok', 'google', 'cashapp'],
    designs: [
      d('flash', 'Flash Sheet', 'Old-school tattoo flash with your name on a ribbon banner.', ['#1B1B1B', '#C8102E', '#F1E7D4'], 'light', ['Rye', 'Karla'], ['rounded', 'large', 'solid', 'paper'], 'bright', 0.5, true),
      d('photo', 'Darkroom', 'Ink black and blood red: portfolio first, book a consult.', ['#0D0D0D', '#D7263D', '#EFECE8'], 'dark', ['Syne', 'Karla'], ['square', 'regular', 'outline', 'grain'], 'bright', 0.1),
      d('cyber', 'Neon District', 'Neon and glitch for modern tattoo studios.', ['#0D0612', '#FF3B3B', '#F6F0F0'], 'dark', ['Chakra Petch', 'Rajdhani'], ['chamfer', 'large', 'neon', 'none'], 'tech', 0.2, true),
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
    ],
  },

  /* ================================================================ SHOPS */
  {
    id: 'apparel', name: 'Apparel and Accessories', group: 'Shops', icon: 'gem',
    blurb: 'Editorial lookbook and chrome gloss for brands and boutiques.',
    highlightsTitle: 'Collections',
    highlights: [
      { icon: 'gem', title: 'New drop', subtitle: 'Limited run' },
      { icon: 'star', title: 'Best sellers', subtitle: 'Back in stock' },
      { icon: 'heart', title: 'Accessories', subtitle: 'Hats, bags, jewelry' },
      { icon: 'sparkle', title: 'Custom orders', subtitle: 'Made for you' },
    ],
    tagline: 'Wear the story',
    suggestedLinks: ['instagram', 'tiktok', 'shopify', 'etsy', 'pinterest'],
    designs: [
      d('hangtag', 'Hang Tag', 'A clothing hang tag on a string, with size chips.', ['#1A1A1A', '#D97706', '#F3EEE6'], 'light', ['Syne', 'Karla'], ['square', 'regular', 'solid', 'linen'], 'bright', 0.3, true),
      d('apparel', 'Lookbook', 'Editorial cover, swipeable lookbook, shop the collection.', ['#1A1A1A', '#E5484D', '#F4F1EC'], 'light', ['Syne', 'Karla'], ['square', 'regular', 'solid', 'grain'], 'bright', 0.2),
      GLOSS,
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
    ],
  },
  {
    id: 'jewelry', name: 'Jewelry and Accessory Sellers', group: 'Shops', icon: 'gem',
    blurb: 'The Bling Collection for jewelry consultants and party-plan sellers: shop my boutique, join my team.',
    highlightsTitle: 'Shop by category',
    highlights: [
      { icon: 'star', title: 'Live Bling Party', subtitle: 'Thursdays at 7:00 PM' },
      { icon: 'gem', title: 'Necklaces and earrings', subtitle: 'New drops every week' },
      { icon: 'sparkle', title: 'Bracelets and rings', subtitle: 'Made for stacking' },
      { icon: 'heart', title: 'Gift sets', subtitle: 'Wrapped and ready to give' },
    ],
    tagline: 'Bling for every budget',
    suggestedLinks: ['facebook', 'instagram', 'tiktok', 'youtube'],
    designs: [
      // Bling collection: the first highlight is the live party banner, the next three are category chips
      d('velvetnoir', 'Velvet Noir', 'Black velvet, a rose-gold ring around your photo and your name in shimmering foil.', ['#3A1D26', '#E7B39A', '#F7EDE8'], 'dark', ['Bodoni Moda', 'Montserrat'], ['pill', 'large', 'gradient', 'satin'], 'calm', 1, true),
      d('blushsatin', 'Blush Satin', 'Rippling pink satin and an arched portrait framed like a boudoir mirror.', ['#B8325E', '#D9577F', '#FCE8EE'], 'light', ['Playfair Display', 'Poppins'], ['rounded', 'large', 'solid', 'satin'], 'bright', 0.8, true),
      d('rubygloss', 'Ruby Gloss', 'A full-bleed portrait cut on a slant with lipstick-red gloss buttons.', ['#C10030', '#FF3355', '#FFF3F3'], 'dark', ['Playfair Display', 'Montserrat'], ['rounded', 'large', 'raised', 'none'], 'bright', 0.6, true),
      d('champtoast', 'Champagne Toast', 'Champagne bubbles rise behind a gold oval portrait and your first name in script.', ['#8A6424', '#B8893A', '#FBF1DF'], 'light', ['Cormorant Garamond', 'Montserrat'], ['pill', 'large', 'gradient', 'brushed'], 'bright', 1, true),
      d('amethyst', 'Amethyst After Dark', 'Your photo cut like a gemstone, with sparkles twinkling around it.', ['#7A3BA0', '#D68BFF', '#F7F0FF'], 'dark', ['Italiana', 'Poppins'], ['rounded', 'large', 'gradient', 'none'], 'tech', 0.7, true),
      d('leopard', 'Leopard Luxe', 'A leopard print band and a side-by-side editorial layout.', ['#1B110A', '#9A5B22', '#F4E6D2'], 'light', ['Bodoni Moda', 'Montserrat'], ['square', 'large', 'solid', 'none'], 'bright', 0.3, true),
      d('pearlstrand', 'Pearl Strand', 'A pearl necklace drapes over a round portrait on soft iridescent white.', ['#2B2530', '#9B7A8F', '#F8F4F7'], 'light', ['Cormorant Garamond', 'Montserrat'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('vanitylights', 'Vanity Lights', 'A Hollywood dressing-room mirror with glowing bulbs around your photo.', ['#3C2219', '#FFCF8A', '#FFF1E4'], 'dark', ['Playfair Display', 'Montserrat'], ['rounded', 'large', 'solid', 'satin'], 'bright', 0.7, true),
    ],
  },
  {
    id: 'retail', name: 'Retail and Boutiques', group: 'Shops', icon: 'briefcase',
    blurb: 'Storefront awning, hours, categories, and a flower-shop garden.',
    highlightsTitle: 'Shop by category',
    highlights: [
      { icon: 'gem', title: 'Gifts', subtitle: 'Wrapped for free' },
      { icon: 'home', title: 'Home', subtitle: 'Decor and candles' },
      { icon: 'heart', title: 'Local makers', subtitle: 'Made in Florida' },
      { icon: 'star', title: 'Sale', subtitle: 'Updated weekly' },
    ],
    tagline: 'Your neighborhood shop',
    suggestedLinks: ['instagram', 'facebook', 'google', 'shopify', 'yelp'],
    designs: [
      d('bag', 'Shopping Bag', 'A branded shopping bag with gift-tag categories.', ['#0F5257', '#F2A541', '#F7F3EC'], 'light', ['Fraunces', 'Figtree'], ['pill', 'regular', 'solid', 'paper'], 'bright', 1, true),
      d('retail', 'Storefront', 'Striped awning, hours, category tiles, visit or shop online.', ['#0F5257', '#FF6F59', '#F4F8F6'], 'light', ['Fraunces', 'Figtree'], ['soft', 'regular', 'solid', 'none'], 'bright', 1),
      d('local', 'Local', 'A map with your pin, hours and one-tap directions.', ['#C2482B', '#C2482B', '#FBF8F4'], 'light', ['DM Serif Display', 'DM Sans'], ['soft', 'large', 'solid', 'none'], 'calm', 1, true),
      d('monostudio', 'Monochrome Studio', 'Black-and-white portrait, a huge name over it and a numbered link list.', ['#111111', '#77756E', '#F3F2EE'], 'light', ['Bodoni Moda', 'Archivo'], ['square', 'large', 'solid', 'none'], 'calm', 0, true),
    ],
  },

  /* ================================================================ COMMUNITY */
  {
    id: 'church', name: 'Churches and Ministries', group: 'Community', icon: 'church',
    blurb: 'Service times first, plan your visit, watch live, give, prayer requests.',
    highlightsTitle: 'Ministries',
    highlights: [
      { icon: 'church', title: 'Sunday worship', subtitle: 'All ages welcome' },
      { icon: 'baby', title: 'Kids ministry', subtitle: 'Safe, fun, Bible-centered' },
      { icon: 'music', title: 'Worship team', subtitle: 'Join the band and choir' },
      { icon: 'heart', title: 'Outreach', subtitle: 'Serving our city' },
    ],
    tagline: 'There is a place for you here',
    suggestedLinks: ['youtube', 'facebook', 'instagram', 'spotify', 'paypal', 'cashapp', 'zelle'],
    designs: [
      d('hymnboard', 'Hymn Board', 'A royal navy and gold-leaf board with your service times under a glowing cross.', ['#14213D', '#C9A227', '#F7F4EE'], 'light', ['Cinzel', 'Mulish'], ['pill', 'regular', 'solid', 'none'], 'calm', 1, true),
      d('church', 'Sanctuary', 'Light rays, service times, watch live, give, prayer requests.', ['#3A2C6B', '#D4AF37', '#F7F5FB'], 'light', ['Marcellus', 'Mulish'], ['pill', 'regular', 'solid', 'none'], 'calm', 1.1),
      d('marquee', 'Marquee', 'Your church name in lights, for conferences and youth events.', ['#1A0E08', '#FFC53D', '#F7F0E6'], 'dark', ['Limelight', 'Work Sans'], ['rounded', 'large', 'raised', 'none'], 'bright', 0.6, true),
      d('intro', 'Video Intro', 'A short intro video up top, then one clear booking button.', ['#FF7A59', '#FF7A59', '#F5F3EF'], 'dark', ['Manrope', 'Manrope'], ['soft', 'large', 'solid', 'none'], 'bright', 1.1, true),
      d('duotone', 'Duotone', 'Your photo in two brand colors with a bold condensed name.', ['#16123F', '#FF7A59', '#F3EFF8'], 'dark', ['Anton', 'Barlow'], ['square', 'large', 'solid', 'none'], 'bright', 0, true),
    ],
  },
  {
    id: 'worship', name: 'Worship Leaders and Ministries', group: 'Community', icon: 'music',
    blurb: 'The Worship Collection: high tech meets worship, with living portraits, music and gold-and-purple light.',
    highlightsTitle: 'Ministries',
    highlights: [
      { icon: 'music', title: 'Invitations', subtitle: 'Churches, conferences and events' },
      { icon: 'church', title: 'Worship nights', subtitle: 'Live praise and prayer' },
      { icon: 'heart', title: 'Conferences', subtitle: 'Ministry and teaching' },
      { icon: 'star', title: 'Recordings', subtitle: 'Singles and live albums' },
    ],
    tagline: '"Sing to the Lord a new song; sing to the Lord, all the earth." Psalm 96:1',
    suggestedLinks: ['youtube', 'spotify', 'instagram', 'facebook', 'applemusic'],
    designs: [
      d('santuario', 'Santuario HUD', 'Chamfered HUD portrait with gold targeting brackets, a light sweep and a hex grid.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'calm', 1, true),
      d('celestial', 'Aurora Celestial', 'Drifting violet and gold light fields and a rotating ring of light.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'calm', 1, true),
      d('vitral', 'Vitral Digital', 'A cathedral-arch portrait with jewel facets over glowing circuit traces.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'calm', 1, true),
      d('frecuencia', 'Frecuencia', 'A broadcast studio: live tag, moving waveforms and a rising spectrum.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'tech', 1, true),
      d('constelacion', 'Constelación', 'Twinkling stars, a crown constellation and orbiting rings around your photo.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'calm', 1, true),
      d('escenario', 'Escenario', 'An edge-to-edge portrait under swaying stage spotlights.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'calm', 1, true),
      d('salmo', 'Salmo OS', 'Your portrait in an app window with a pixel reveal and CRT glow.', ['#5B2F86', '#FCC004', '#F4EFF8'], 'dark', ['Cinzel', 'Manrope'], ['pill', 'large', 'gradient', 'none'], 'tech', 1, true),
      d('reverb', 'Reverb', 'Your band name echoes and fades while sound rings pulse from your logo.', ['#2A0F33', '#F2B648', '#F8F0F4'], 'dark', ['Unbounded', 'DM Sans'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.8, true),
      d('selah', 'Selah', 'Warm light, your band name in script and your verse in a deep band.', ['#6E1D33', '#B5832A', '#F8F1E5'], 'light', ['Cormorant Garamond', 'Mulish'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.7, true),
      d('admitone', 'Admit One', 'A concert ticket under stage lights, with your set list as ticket stubs.', ['#140A0B', '#FF3348', '#FFF3E8'], 'dark', ['Anton', 'Barlow'], ['rounded', 'large', 'solid', 'none'], 'bright', 0.35, true),
      d('linernotes', 'Liner Notes', 'An album booklet: cover art, credits and your verse as the special thanks.', ['#2A1A12', '#D2491F', '#F3E6CF'], 'light', ['Instrument Serif', 'Bricolage Grotesque'], ['pill', 'large', 'solid', 'none'], 'calm', 0.5, true),
    ],
  },
  {
    id: 'speaker', name: 'Speakers, Coaches and Authors', group: 'Professional', icon: 'star',
    blurb: 'The Author Collection: editorial book-cover designs with a booking calendar for keynotes, coaching and events.',
    highlightsTitle: 'Speaking topics',
    highlights: [
      { icon: 'star', title: 'Leadership', subtitle: 'Keynotes and conferences' },
      { icon: 'heart', title: 'Mindset', subtitle: 'Talks and workshops' },
      { icon: 'briefcase', title: 'Entrepreneurship', subtitle: 'Business events' },
      { icon: 'book', title: 'Life coaching', subtitle: 'One on one and groups' },
    ],
    tagline: 'Your next chapter starts today.',
    suggestedLinks: ['instagram', 'facebook', 'youtube', 'linkedin'],
    designs: [
      d('coverstory', 'Cover Story', 'A magazine cover with a blush book spine, a black and white photo and your name on a black band.', ['#151313', '#E8B4B8', '#FFFFFF'], 'light', ['Oswald', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.8, true),
      d('backcover', 'Back Cover', 'The back of your book: a blurb, a framed author photo and your logo on a black band.', ['#151313', '#C99A6B', '#FFFFFF'], 'light', ['Playfair Display', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.8, true),
      d('fullfeature', 'Full Feature', 'A full-bleed black and white portrait with your name set huge, like a magazine feature.', ['#151313', '#E8B4B8', '#FFFFFF'], 'light', ['Oswald', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.8, true),
      d('colorblock', 'Color Block', 'A solid accent block with your name stacked in poster type over an arched photo.', ['#151313', '#E8B4B8', '#FFFFFF'], 'light', ['Oswald', 'Jost'], ['square', 'large', 'solid', 'none'], 'bright', 0.4, true),
      d('signedprint', 'Signed Print', 'A framed print with a colored shadow and your name signed across it in script.', ['#151313', '#E8B4B8', '#FFFFFF'], 'light', ['Playfair Display', 'Jost'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
      d('proofsheet', 'Proof Sheet', "A photographer's film strip with your best frame circled in grease pencil.", ['#151313', '#F08A99', '#FFFFFF'], 'light', ['Oswald', 'Jost'], ['rounded', 'large', 'solid', 'none'], 'calm', 0.8, true),
      d('intro', 'Video Intro', 'A short intro video up top, then one clear booking button.', ['#FF7A59', '#FF7A59', '#F5F3EF'], 'dark', ['Manrope', 'Manrope'], ['soft', 'large', 'solid', 'none'], 'bright', 1.1, true),
    ],
  },
  {
    id: 'nonprofit', name: 'Nonprofits', group: 'Community', icon: 'heart',
    blurb: 'Events, volunteer, donate and share.',
    highlightsTitle: 'Get involved',
    highlights: [
      { icon: 'heart', title: 'Volunteer', subtitle: 'Saturdays and events' },
      { icon: 'food', title: 'Food pantry', subtitle: 'Open to all families' },
      { icon: 'book', title: 'Youth programs', subtitle: 'Tutoring and mentoring' },
      { icon: 'star', title: 'Partner with us', subtitle: 'Businesses and churches' },
    ],
    tagline: 'Neighbors helping neighbors',
    suggestedLinks: ['facebook', 'instagram', 'paypal', 'cashapp', 'youtube'],
    designs: [
      d('postcard', 'Postcard', 'A picture postcard, with a handwritten note and stamp on the back.', ['#1F5E3B', '#E4572E', '#F6F1E7'], 'light', ['Caveat', 'Nunito Sans'], ['pill', 'regular', 'solid', 'paper'], 'calm', 1, true),
      d('church', 'Sanctuary', 'Warm green and orange for causes and community groups.', ['#1F5E3B', '#F28C28', '#F4F8F3'], 'light', ['Lora', 'Nunito Sans'], ['pill', 'regular', 'solid', 'none'], 'calm', 1.1),
      d('chat', 'Conversation', 'Your card as a text thread with quick replies and a message box.', ['#0E7490', '#0E7490', '#FFFFFF'], 'light', ['Onest', 'Onest'], ['pill', 'large', 'solid', 'none'], 'calm', 1, true),
    ],
  },
];

/** Niches shown in the app. A niche with no designs (for example while its new designs are being made) stays hidden. */
/* Retired designs (see retired.ts) leave every niche list, so pickers, counts and the gallery skip them.
   Their layouts stay registered, so existing cards that use one still render. */
export const NICHES: Niche[] = NICHE_LIST
  .map((n) => ({ ...n, designs: n.designs.filter((x) => !RETIRED.has(x.template)) }))
  .filter((n) => n.designs.length > 0);

/** Every distinct design, for "Browse all designs". */
/** Templates built around a camera: they play the camera sound set (shutter, studio strobe, dial clicks) unless sound is off. */
export const CAMERA_TEMPLATES = new Set<string>(NICHES.find((n) => n.id === 'photo')?.designs.map((d) => d.template) ?? []);
export const effectiveSound = (template: string, sound: SoundProfile | undefined): SoundProfile =>
  sound === 'off' ? 'off' : CAMERA_TEMPLATES.has(template) ? 'camera' : sound === 'camera' ? 'camera' : (sound ?? 'calm');

export const ALL_DESIGNS: { niche: Niche; design: Design }[] = NICHES.flatMap((n) => n.designs.map((design) => ({ niche: n, design })));
export const NEW_DESIGN_COUNT = new Set(ALL_DESIGNS.filter((x) => x.design.isNew).map((x) => x.design.template)).size;

/** Put a design on a card. Style always changes; content is only filled where the card is still empty. */
export function applyDesign(card: Card, niche: Niche, design: Design, opts: { layoutOnly?: boolean } = {}): Card {
  if (opts.layoutOnly) return { ...card, template: design.template, data: { ...card.data, niche: card.data.niche || niche.id } };
  const theme = themeFromSeeds(design.seeds, { modeDefault: design.mode, fonts: design.fonts, button: design.button, cornerScale: design.cornerScale, kit: card.theme.kit });
  const dd = card.data;
  return {
    ...card,
    template: design.template,
    theme: { ...theme, sound: design.sound },
    data: {
      ...dd,
      highlightsTitle: dd.highlights.length ? dd.highlightsTitle : niche.highlightsTitle,
      highlights: dd.highlights.length ? dd.highlights : niche.highlights.map((h) => ({ ...h, id: uid() })),
      tagline: dd.tagline || niche.tagline,
      niche: niche.id,
    },
  };
}

/** Google fonts a layout uses beyond the theme pair (mono readouts, LED type). */
export const TEMPLATE_EXTRA_FONTS: Partial<Record<TemplateId, string[]>> = {
  tech: ['IBM Plex Mono', 'Space Grotesk'],
  topplate: ['IBM Plex Mono'], focuslock: ['IBM Plex Mono'], seamless: ['IBM Plex Mono'], playback: ['IBM Plex Mono'],
  goldring: ['IBM Plex Mono'], redgrip: ['IBM Plex Mono'], tracking: ['IBM Plex Mono'], mymenu: ['IBM Plex Mono'], heritage: ['IBM Plex Mono'],
  blushatelier: ['Pinyon Script'], copperforge: ['IBM Plex Mono'],
  mediumformat: ['IBM Plex Mono'], digitalback: ['IBM Plex Mono'], colortarget: ['IBM Plex Mono'], waistlevel: ['IBM Plex Mono'], filmback: ['IBM Plex Mono'], lunar: ['IBM Plex Mono'],
  eyeaf: ['JetBrains Mono'], zebras: ['JetBrains Mono'], peaking: ['JetBrains Mono'], slog: ['JetBrains Mono'], sensor: ['JetBrains Mono'], bokeh: ['JetBrains Mono'],
  filmsim: ['DM Mono'], xdials: ['DM Mono'], hybridvf: ['DM Mono'], filmrecipe: ['DM Mono'], instaprint: ['DM Mono', 'Caveat'], monostrip: ['DM Mono'],
  hackide: ['JetBrains Mono'], bioscan: ['JetBrains Mono'], accessgranted: ['JetBrains Mono'], globetrace: ['JetBrains Mono'], dossier: ['JetBrains Mono', 'Courier Prime'],
  warroom: ['JetBrains Mono'], coderain: ['JetBrains Mono'], enhance: ['JetBrains Mono'], vault: ['JetBrains Mono'],
  tapemeasure: ['JetBrains Mono'], spiritlevel: ['JetBrains Mono'], workorder: ['JetBrains Mono', 'Caveat'], sitebadge: ['JetBrains Mono'], paintfan: ['JetBrains Mono'],
  permit: ['IBM Plex Mono'], hivis: [], ironworks: ['IBM Plex Mono'], concrete: [], lumberstamp: ['Caveat'],
  voiceprint: ['JetBrains Mono'], lyricbook: ['JetBrains Mono', 'Caveat'], vocalrange: ['JetBrains Mono'], spotlight: ['JetBrains Mono', 'Fraunces', 'Caveat'], nowplaying: ['JetBrains Mono'],
  midnightset: ['DM Mono', 'Pinyon Script'], velvetroom: ['DM Mono'], blacktie: ['DM Mono', 'Pinyon Script'],
  reverb: [], selah: ['Pinyon Script'], admitone: ['IBM Plex Mono'], linernotes: [],
  coverstory: [], backcover: [], fullfeature: [], colorblock: [], signedprint: ['Pinyon Script'], proofsheet: [],
  freshleaf: [], forestband: [], thepack: [], executive: [], limeglass: [],
  wdlounge: ['Great Vibes'], wdduo: [], wdseal: [], wdcurve: ['Great Vibes'],
  wgeditorial: [], wgspotlight: [], wgpolaroid: ['Great Vibes'], wgarch: [], wgbold: [], wgglass: [],
  dllens: ['JetBrains Mono'], dlsheet: ['JetBrains Mono', 'Caveat'], dlcover: [], dlglass: [], dlswiss: [], dlgallery: [], dlbrowser: ['JetBrains Mono'],
  dlcandy: [], dllive: ['JetBrains Mono'], dlprints: ['Caveat'], dlstamp: ['JetBrains Mono'], dltiles: [], dlhorizon: [],
  cinescreen: ['JetBrains Mono'], cinebrain: ['JetBrains Mono'], focusguide: ['JetBrains Mono'], punchin: ['JetBrains Mono'], slate: ['JetBrains Mono'],
  terminal: ['VT323', 'IBM Plex Mono'],
  radar: ['Share Tech Mono'],
  circuit: ['IBM Plex Mono'],
  blueprint: ['IBM Plex Mono'],
  cyber: ['Share Tech Mono'],
  quantum: ['IBM Plex Mono'],
  passport: ['IBM Plex Mono'],
  scoreboard: ['Bebas Neue'],
  signature: ['Pinyon Script'],
  invitation: ['Pinyon Script'],
  mission: ['Share Tech Mono'],
  cmdk: ['IBM Plex Mono'],
  boarding: ['IBM Plex Mono'],
  nowserving: ['Share Tech Mono'],
  recipe: ['Caveat'],
  planner: ['Caveat'],
  chalkboard: ['Caveat'],
  neonsign: ['Monoton'],
  casefile: ['Courier Prime'],
  orderticket: ['Space Mono'],
  ledger: ['Homemade Apple'],
  postcard: ['Caveat'],
  viewfinder: ['Share Tech Mono'], lensring: ['Michroma'], modedial: ['Rajdhani'], filmstrip: ['IBM Plex Mono'],
  santuario: ['Cinzel', 'JetBrains Mono'], celestial: ['Cinzel', 'JetBrains Mono'], vitral: ['Cinzel', 'JetBrains Mono'],
  frecuencia: ['Cinzel', 'JetBrains Mono'], constelacion: ['Cinzel', 'JetBrains Mono'], escenario: ['Cinzel', 'JetBrains Mono'], salmo: ['Cinzel', 'JetBrains Mono'],
};

export const NICHE_BY_ID = Object.fromEntries(NICHES.map((n) => [n.id, n])) as Record<string, Niche>;

/** The card's niche: the one the owner picked, or a best guess from its layout. */
export function nicheOf(card: Card): Niche | null {
  if (card.data.niche && NICHE_BY_ID[card.data.niche]) return NICHE_BY_ID[card.data.niche];
  return NICHES.find((n) => n.designs.some((d) => d.template === card.template)) ?? null;
}

/** Designs in a niche the card is not using yet, newest first. */
export function untriedDesigns(card: Card, niche: Niche): Design[] {
  const seen = new Set<string>();
  return niche.designs
    .filter((d) => d.template !== card.template)
    .filter((d) => (seen.has(d.template) ? false : (seen.add(d.template), true)))
    .sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
}

/* ------------------------------------------------------------------
   Sample content per niche, so previews read like that trade
   (a barbershop preview says "Urban Cutz", not an interior designer).
   All businesses are fictional.
   ------------------------------------------------------------------ */
export interface NicheSample { business: string; fullName: string; jobTitle: string; tagline: string; hours: string; credentials?: string; }
export const NICHE_SAMPLES: Record<string, NicheSample> = {
  tech:         { business: 'Vector Labs', fullName: 'Maya Reyes', jobTitle: 'Full-Stack Engineer', tagline: 'Building what runs your business', hours: 'Mon-Fri 9am-6pm' },
  engineering:  { business: 'Keel Structural', fullName: 'Dana Whitfield', jobTitle: 'Licensed Architect', credentials: 'AIA', tagline: 'Measured twice. Built once.', hours: 'Mon-Fri 8am-5pm' },
  gaming:       { business: 'NovaByte', fullName: 'Jade "Nova" Cruz', jobTitle: 'Streamer and Creator', tagline: 'Live most nights', hours: 'Live Tue, Thu, Sat 8pm' },
  barber:       { business: 'Urban Cutz', fullName: 'Kiara "Kay" Thomas', jobTitle: 'Master Barber', tagline: 'Walk-ins welcome, appointments preferred', hours: 'Tue-Sat 9am-7pm, Sun 10am-3pm' },
  salon:        { business: 'Maison Lumière Salon', fullName: 'Camila Ortiz', jobTitle: 'Lead Stylist and Colorist', tagline: 'Hair that turns heads', hours: 'Tue-Sat 9am-7pm' },
  nails:        { business: 'Polished Nail Spa', fullName: 'Kim Tran', jobTitle: 'Nail Artist and Owner', tagline: 'Booked, polished, obsessed', hours: 'Mon-Sat 10am-7pm' },
  esthetics:    { business: 'Glow Theory Skin Studio', fullName: 'Priya Shah', jobTitle: 'Licensed Esthetician', tagline: 'Skin that feels like you again', hours: 'Tue-Sat 10am-6pm' },
  massage:      { business: 'Stillwater Massage & Spa', fullName: 'Elena Marsh', jobTitle: 'Licensed Massage Therapist', credentials: 'LMT', tagline: 'Slow down. Breathe. Recover.', hours: 'Mon-Sat 10am-8pm, Sun 11am-5pm' },
  realestate:   { business: 'Palmetto & Oak Realty', fullName: 'Sofia Delgado', jobTitle: 'Realtor', tagline: 'Helping families find home', hours: 'By appointment, 7 days' },
  advisor:      { business: 'Harbor Point Insurance', fullName: 'Danielle Brooks', jobTitle: 'Insurance Advisor', credentials: 'Lic. W123456', tagline: 'Plain answers. Real coverage.', hours: 'Mon-Fri 9am-5pm' },
  legal:        { business: 'Whitmore Law Group', fullName: 'Rachel Whitmore', jobTitle: 'Attorney at Law', credentials: 'Esq.', tagline: 'Clear counsel when it matters', hours: 'Mon-Fri 8:30am-5:30pm' },
  travel:       { business: 'Wanderwell Travel', fullName: 'Nina Alvarez', jobTitle: 'Travel Advisor', tagline: 'Your next trip, handled', hours: 'Mon-Sat 10am-6pm' },
  va:           { business: 'Clear Desk Assist', fullName: 'Tasha Greene', jobTitle: 'Virtual Assistant', tagline: 'Your time back, handled.', hours: 'Mon-Fri 8am-4pm EST' },
  mechanic:     { business: 'Torque & Tread Auto', fullName: 'Lucia Romero', jobTitle: 'ASE Master Technician', tagline: 'Honest work. Fair prices.', hours: 'Mon-Fri 8am-6pm, Sat 8am-1pm' },
  handyman:     { business: 'Fix-It Fran Co.', fullName: 'Fran Delaney', jobTitle: 'Handyman and Contractor', credentials: 'Licensed and insured', tagline: 'No job too small', hours: 'Mon-Sat 7am-6pm' },
  construction: { business: 'Cornerstone Build Co.', fullName: 'Rafael Ortiz', jobTitle: 'General Contractor', credentials: 'Lic. CGC#0148 · Licensed and insured · OSHA 30', tagline: 'Built right since 2011', hours: 'Mon-Sat 7:00 AM-5:00 PM' },
  homeservices: { business: 'Fresh Start Cleaning', fullName: 'Maria Lopez', jobTitle: 'Owner', credentials: 'Bonded and insured', tagline: 'Spotless, on schedule', hours: 'Mon-Sat 8am-5pm' },
  fitness:      { business: 'Iron Pulse Training', fullName: 'Coach Tony Rivera', jobTitle: 'Certified Personal Trainer', tagline: 'Stronger every week', hours: 'Mon-Sat 5am-8pm' },
  bistro:       { business: 'Café Ceiba', fullName: 'Rosa Martinez', jobTitle: 'Chef and Owner', tagline: 'Made from scratch, every day', hours: 'Tue-Sun 7am-3pm' },
  foodtruck:    { business: 'Fuego Street Eats', fullName: 'Carlos Vega', jobTitle: 'Chef and Owner', tagline: 'Rolling flavor across Central Florida', hours: 'Thu-Sun 11am-9pm' },
  creator:      { business: 'Bree Daily', fullName: 'Bree Johnson', jobTitle: 'Lifestyle Creator', tagline: 'Creator · Speaker · Your next collab', hours: 'Collabs: reply within 48 hrs' },
  photo:        { business: 'Lumen & Grain Studio', fullName: 'Jordan Hale', jobTitle: 'Photographer', tagline: 'Light, story and a little magic', hours: 'Sessions by appointment' },
  stage:        { business: 'DJ Solaris', fullName: 'Mia "Solaris" Ruiz', jobTitle: 'DJ and Producer', tagline: 'Keep the floor full', hours: 'Booking weekends year-round' },
  events:       { business: 'Confetti & Co. Events', fullName: 'Alana Price', jobTitle: 'Event Planner', tagline: 'You enjoy it. We handle it.', hours: 'Consults Mon-Fri 10am-6pm' },
  wedding:      { business: 'Ever After Weddings', fullName: 'Isabel Moreno', jobTitle: 'Wedding Planner', tagline: 'Your day, beautifully handled', hours: 'Consults by appointment' },
  tattoo:       { business: 'Black Rose Tattoo', fullName: 'Rita Santana', jobTitle: 'Tattoo Artist', tagline: 'Custom work only', hours: 'Tue-Sat 12pm-9pm' },
  apparel:      { business: 'Kinfolk Supply', fullName: 'Tiana Brooks', jobTitle: 'Founder and Designer', tagline: 'Wear the story', hours: 'Online 24/7' },
  jewelry:      { business: 'Bling by Jasmine', fullName: 'Jasmine Rivera', jobTitle: 'Independent Jewelry Consultant', tagline: 'Bling for every budget', hours: 'Live parties Thursdays 7:00 PM' },
  retail:       { business: 'The Corner Nook', fullName: 'Hannah Lee', jobTitle: 'Owner', tagline: 'Your neighborhood shop', hours: 'Mon-Sat 10am-7pm' },
  grooming:     { business: 'Black Label Grooming', fullName: 'Marco Delgado', jobTitle: 'Independent Influencer', tagline: 'Grooming that keeps it simple', hours: 'Orders ship weekly' },
  wellness:     { business: 'Vital Roots Wellness', fullName: 'Daniela Cruz', jobTitle: 'Independent Wellness Distributor', tagline: 'Feel the difference, naturally.', hours: 'Orders ship weekly' },
  consultant:   { business: 'Glow Society', fullName: 'Valeria Santos', jobTitle: 'Beauty Influencer', tagline: 'Makeup, skincare and fragrance I actually use', hours: 'Orders ship weekly' },
  worship:      { business: 'Kingdom Harmony', fullName: 'Isabel Rivera', jobTitle: 'Psalmist | Worship Ministry', tagline: '"Sing to the Lord a new song; sing to the Lord, all the earth." Psalm 96:1', hours: 'Booking conferences and worship nights' },
  speaker:      { business: 'Rise & Lead', fullName: 'Elena Vaughn', jobTitle: 'Speaker · Life Coach · Author', tagline: 'Your next chapter starts today.', hours: 'Booking events year-round' },
  church:       { business: 'Grace Harbor Church', fullName: 'Pastor Joanna Allen', jobTitle: 'Lead Pastor', tagline: 'There is a place for you here', hours: 'Sundays 9am and 11am' },
  nonprofit:    { business: 'Neighbors United', fullName: 'Grace Okafor', jobTitle: 'Executive Director', tagline: 'Neighbors helping neighbors', hours: 'Mon-Fri 9am-5pm' },
};

/* Per-niche demo portraits. Drop a file named after the niche id into src/assets/demo/
   (barber.webp, grooming.webp ...) and every preview for that niche uses it.
   Niches without a file keep the shared sample portrait. */
let DEMO_PHOTOS: Record<string, string> = {};
// Vite fills this at build time; plain Node (the copy and i18n check scripts) has no glob, so it stays empty there.
try { DEMO_PHOTOS = import.meta.glob('../assets/demo/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>; } catch { /* not running under Vite */ }
export function demoPhoto(nicheId: string): string | null {
  for (const ext of ['jpg', 'jpeg', 'webp', 'png']) {
    const hit = DEMO_PHOTOS[`../assets/demo/${nicheId}.${ext}`];
    if (hit) return hit;
  }
  return null;
}

/** Sample social links that fit the niche (a DJ shows SoundCloud and Spotify, not Houzz).
    Networks that turn a handle into a link get a handle; the rest get a full sample link. */
function sampleSocials(niche: Niche, handle: string) {
  return niche.suggestedLinks.slice(0, 4).map((id, i) => {
    const net = NETWORKS.find((n) => n.id === id);
    const takesHandle = !!net && net.url(handle) !== `https://${handle}`;
    const value = id === 'google' ? `https://g.page/r/${handle}/review`
      : takesHandle ? (net!.placeholder.startsWith('@') ? `@${handle}` : handle)
      : `https://www.${id}.com/${handle}`;
    return { id: `so${i}`, network: id, value };
  });
}

/** A card dressed in a niche's sample content, for previews only. Unrelated gallery images are dropped. */
export function sampleFor(card: Card, niche: Niche): Card {
  const s = NICHE_SAMPLES[niche.id];
  if (!s) return card;
  const slug = s.business.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const handle = slug.replace(/-/g, '');
  return {
    ...card,
    data: {
      ...card.data,
      photoUrl: demoPhoto(niche.id) ?? card.data.photoUrl,
      socials: niche.suggestedLinks.length ? sampleSocials(niche, handle) : card.data.socials,
      email: `hello@${handle}.com`, website: `${handle}.com`, bookingUrl: `https://${handle}.com/book`,
      business: s.business, fullName: s.fullName, jobTitle: s.jobTitle, tagline: s.tagline, hours: s.hours, credentials: s.credentials ?? '',
      highlightsTitle: niche.highlightsTitle, highlights: niche.highlights.map((h, i) => ({ ...h, id: `s${i}` })),
      gallery: niche.id === 'realestate' ? card.data.gallery : [], niche: niche.id,
      slug,
    },
  };
}

/* Layouts that no niche lists (one-off designs) still need sample content that fits them,
   or their demos fall back to the interior designer. The starter layouts get one too, so no two share a face. */
export const LAYOUT_NICHE: Record<string, string> = {
  blueprint: 'engineering', blush: 'nails', circuit: 'tech', clipper: 'barber', cmdk: 'tech',
  contactsheet: 'photo', estate: 'realestate', floorplan: 'realestate', inbox: 'va', ledger: 'advisor',
  nowserving: 'barber', oldschool: 'barber', poster: 'creator', rosegold: 'salon', stained: 'church',
  starfield: 'tech', bamboo: 'massage', terminal: 'tech',
  // Starter layouts: each shows a business that suits it, with that niche's own portrait
  cover: 'salon', arch: 'massage', header: 'esthetics', bizcard: 'advisor', app: 'nails',
  swiss: 'photo', bento: 'bistro', journey: 'fitness',
};

/** The sample card a demo or gallery preview shows for any layout id. */
export function demoCardFor(base: Card, template: string): { card: Card; mode: 'light' | 'dark'; niche: Niche | null; design: Design | null } {
  const hit = ALL_DESIGNS.find((x) => x.design.template === template);
  if (hit) return { card: applyDesign(sampleFor(base, hit.niche), hit.niche, hit.design), mode: hit.design.mode, niche: hit.niche, design: hit.design };
  const n = NICHE_BY_ID[LAYOUT_NICHE[template]];
  const dressed = n ? sampleFor(base, n) : base;
  return { card: { ...dressed, template: template as TemplateId }, mode: 'light', niche: n ?? null, design: null };
}

/** The free Lite designs, dressed in a niche's first-design colors and fonts. */
export function liteDesigns(niche: Niche): Design[] {
  const base = niche.designs[0];
  const names: Record<string, string> = { arch: 'Lite Arch', header: 'Lite Header', swiss: 'Lite Swiss' };
  return (['arch', 'header', 'swiss'] as TemplateId[]).map((t) => ({
    ...base, template: t, name: names[t], isNew: false,
    blurb: 'Free on every plan. Clean, simple and ready to share.',
    button: { ...base.button, style: base.button.style === 'neon' || base.button.style === 'hud' ? 'solid' : base.button.style },
  }));
}
