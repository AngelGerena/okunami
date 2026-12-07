import type { ReactElement } from 'react';
import type { TemplateId } from '../lib/types';
import { Apparel, Creator, Esthetics, FoodTruck, Handyman, Mechanic, PhotoLayout, RealEstate, Retail } from './niche';
import { Tech } from './tech';
import { Advisor, Barber, Bistro, Church, Fitness, Stage } from './niche2';
import { Aurora, Blueprint, Circuit, Cyber, Quantum, Radar, Terminal } from './sig-tech';
import { Blush, Fade, Gloss, OldSchool, Silk, Velvet, Vanity } from './sig-beauty';
import { Estate, Garden, Marquee, Passport, Scoreboard, Signature } from './sig-more';
import { Cmdk, GoldLeaf, Hologram, Lash, Liquid, Mission, NowServing, Perfume, Pole, Poster, RoseGold, Starfield, Swatch, Synthwave } from './sig2-a';
import { Celestial, Constelacion, Escenario, Frecuencia, Salmo, Santuario, Vitral } from './worship/Worship';
import { Bag, CaseFile, Cluster, ContactSheet, Diner, Flash, FloorPlan, HangTag, HymnBoard, Ledger, OrderTicket, Postcard, Stopwatch, YardSign } from './sig4';
import { Aperture, CarbonPro, FilmStrip, LensRing, ModeDial, PianoBlack, Rangefinder, Safelight, Softbox, Viewfinder } from './sig6';
import { Growth, Bamboo, Blowout, Chalkboard, Clipper, Lotus, Magazine, NeonSign, Polish, Razor, Shimmer, Stations, Stones, Tips } from './sig3';
import { BoldBlock, CoverSplit, GlamRailArch, GlamRailBleed, GlamRailBlob, GlamRailCircle, GlamRailLeaf, GlamRailMark, GlamRailOval, Halo, Leaf, NeonPulse, Plum, RoseGlass, Runway, SilkCurve, Sunset, SwatchBar } from './sig5';
import { AgentProfile, Coastal, Crest, Edit, Linen, Merlot, Noir, Roofline, SwissGrid } from './sig7';
import { FocusLock, Playback, Seamless, TopPlate } from './sig8';
import { GoldRing, Heritage, MyMenu, RedGrip, Tracking } from './sig9';
import { ColorTarget, DigitalBack, FilmBack, Lunar, MediumFormat, WaistLevel } from './sig10';
import { BarberClub, BlackLabel, BlushAtelier, Botanical, CedarSmoke, CopperForge, NoirLash, RougeEdit, VoltSport } from './sig11';
import { Bokeh, EyeAF, Peaking, SLog, Sensor, Zebras } from './sig12';
import { FilmRecipe, FilmSim, HybridVF, InstaPrint, MonoStrip, XDials } from './sig13';
import { CineBrain, CineScreen, FocusGuide, PunchIn, Slate } from './sig14';
import { AccessGranted, BioScan, CodeRain, Dossier, Enhance, GlobeTrace, HackIDE, Vault, WarRoom } from './sig15';
import { PaintFan, SiteBadge, SpiritLevel, TapeMeasure, WorkOrder } from './sig16';
import { Concrete, HiVis, Ironworks, LumberStamp, Permit } from './sig21';
import { GlossBar, GlowEdit, GoldenHour, ReelLive, Stillwater, Vellum } from './sig20';
import { Eucalyptus, Frosted, Headliner, Lacquer, Letterpress, ListingSheet } from './sig23';
import { LyricBook, NowPlaying, Spotlight, VocalRange, Voiceprint } from './sig17';
import { AmethystAfterDark, BlushSatin, ChampagneToast, LeopardLuxe, PearlStrand, RubyGloss, VanityLights, VelvetNoir } from './sig18';
import { BlackTie, MidnightSet, VelvetRoom } from './sig19';
import { AdmitOne, LinerNotes, Reverb, Selah } from './sig22';
import { BackCover, ColorBlock, CoverStory, FullFeature, ProofSheet, SignedPrint } from './sig24';
import { Studio } from './studio';
import { Boarding, Confetti, Inbox, Invitation, Monogram, Planner, Recipe, Stained, Toolbelt, Trading, Turntable, Vinyl, Waveform } from './sig2-b';
import {
  Arrow, Btn, Business, CalendarDays, ContactList, Crisis, Dock, Footer, Highlights, LocationCard, Logo, Name, Photo,
  QrBtn, SaveBtn, ShareBtn, SocialLinks, Title, el, useCard, useContactActions,
} from './blocks';
import { addressLine, mapsHref, prettyUrl, webHref } from '../lib/links';
import { Chat, Duotone, Intro, Local, MonoStudio, ServiceMenu, Sheet, Status, Trust } from './sig25';
import { SpaBlush, SpaBordeaux, SpaEucalyptus, SpaHinoki, SpaHotStone, SpaLinen, SpaMarble, SpaOnyx, SpaRecovery, SpaWashi } from './sig26';
import { Executive, ForestBand, FreshLeaf, LimeGlass, ThePack } from './sig27';
import { WdCurve, WdDuo, WdLounge, WdSeal } from './sig28';
import { WgArch, WgBold, WgEditorial, WgGlass, WgPolaroid, WgSpotlight } from './sig30';
import { DlBrowser, DlCandy, DlCover, DlGallery, DlGlass, DlHorizon, DlLens, DlLive, DlPrints, DlSheet, DlStamp, DlSwiss, DlTiles } from './sig29';

export interface TemplateMeta { id: TemplateId; name: string; blurb: string; bestFor: string; niche?: string;
  /** Not offered in galleries or counts (OKUNAMI Studio custom cards). */
  hidden?: boolean; }

export const TEMPLATES: TemplateMeta[] = [
  { id: 'cover',   name: 'Editorial Cover',  blurb: 'Full-bleed photo that fades into the page, name set large like a magazine.', bestFor: 'Personal brands, stylists, realtors' },
  { id: 'arch',    name: 'Sanctuary Arch',   blurb: 'Arched portrait, centered serif name, calm stacked buttons.', bestFor: 'Wellness, spas, counselors, churches' },
  { id: 'header',  name: 'Clinic Header',    blurb: 'Brand band with logo, round portrait overlapping it, quick-action squares.', bestFor: 'Practices and teams that lead with the business' },
  { id: 'bizcard', name: 'Business Card',    blurb: 'A real-looking card up top, grouped rows below like a settings screen.', bestFor: 'Professionals, older audiences, trades' },
  { id: 'app',     name: 'App Profile',      blurb: 'Compact profile header and a big booking panel first.', bestFor: 'Anything booking-driven' },
  { id: 'rail',    name: 'Side Rail',        blurb: 'Slim brand column with every action always in reach.', bestFor: 'Designers, architects, studios' },
  { id: 'radial',  name: 'Radial Dial',      blurb: 'Portrait in a ring with actions orbiting it, swipeable highlights.', bestFor: 'Creators, events, youth ministries' },
  { id: 'swiss',   name: 'Swiss Type',       blurb: 'Huge type, strict grid, numbered text actions.', bestFor: 'Agencies, photographers, galleries' },
  { id: 'bento',   name: 'Bento Grid',       blurb: 'A tiled mosaic that packs everything on one screen.', bestFor: 'Restaurants, shops, busy owners' },
  { id: 'journey', name: 'Care Journey',     blurb: 'A friendly numbered path from saving your contact to visiting.', bestFor: 'Clinics, coaches, onboarding-heavy services' },
  // ---- niche layouts
  { id: 'tech',       name: 'Mainframe',   niche: 'Tech and IT',                  blurb: 'Boot sequence, neon grid, glitch type, holographic tilt, keyboard commands.', bestFor: 'Developers, IT, startups, AI and gaming' },
  { id: 'realestate', name: 'Keystone',    niche: 'Real Estate',           blurb: 'Property hero, agent card, home-value call to action, listings strip.', bestFor: 'Agents, brokers, property managers' },
  { id: 'photo',      name: 'Darkroom',    niche: 'Tattoo and Art',           blurb: 'Ink black and red. Portfolio first, styles list, book a consult.', bestFor: 'Tattoo artists, illustrators, studios' },
  { id: 'foodtruck',  name: 'Street Menu', niche: 'Food Trucks',           blurb: 'Marquee sign, where-we-are-today, priced menu, order-ahead buttons.', bestFor: 'Food trucks, pop-ups, caterers' },
  { id: 'apparel',    name: 'Lookbook',    niche: 'Apparel and Accessories', blurb: 'Editorial cover, swipeable lookbook, shop the collection.', bestFor: 'Clothing brands, jewelry, boutiques' },
  { id: 'mechanic',   name: 'Garage',      niche: 'Auto and Mechanics',             blurb: 'Hazard stripe, giant call button, services grid, shop hours.', bestFor: 'Auto repair, detailing, tire shops' },
  { id: 'handyman',   name: 'Toolbox',     niche: 'Handyman',              blurb: 'Call or text first, job checklist, licensed badge, before and after.', bestFor: 'Handymen, contractors, cleaners, lawn care' },
  { id: 'esthetics',  name: 'Glow',        niche: 'Esthetics and Med Spa',             blurb: 'Soft aura, glowing portrait ring, treatment menu with times.', bestFor: 'Estheticians, lash and brow, med spas' },
  { id: 'creator',    name: 'Creator',     niche: 'Creators and Influencers',           blurb: 'Link-in-bio energy: gradient ring, big platform buttons, latest posts.', bestFor: 'Influencers, podcasters, musicians' },
  { id: 'retail',     name: 'Storefront',  niche: 'Retail and Boutiques',                blurb: 'Striped awning, hours, category tiles, visit or shop online.', bestFor: 'Boutiques, gift shops, local stores' },
  { id: 'barber',     name: 'Chair',       niche: 'Barbers and Salons',    blurb: 'Barber-pole stripe, book a chair, price list, fresh cuts.', bestFor: 'Barbers, hair salons, braiders, nail techs' },
  { id: 'church',     name: 'Sanctuary',   niche: 'Churches and Ministries', blurb: 'Service times, plan your visit, watch live, give, prayer requests.', bestFor: 'Churches, ministries, nonprofits' },
  { id: 'fitness',    name: 'Pulse',       niche: 'Fitness and Coaching',  blurb: 'Pulsing rings, programs, book a session, transformations.', bestFor: 'Trainers, gyms, coaches, yoga' },
  { id: 'advisor',    name: 'Advisor',     niche: 'Insurance and Finance', blurb: 'License badge, book a review, get a quote, clear services.', bestFor: 'Insurance, loan officers, lawyers, CPAs' },
  { id: 'bistro',     name: 'Bistro',      niche: 'Restaurants and Cafes', blurb: 'Menu card with prices, reserve, order online, dining room.', bestFor: 'Restaurants, cafes, bakeries, bars' },
  { id: 'stage',      name: 'Stage',       niche: 'DJs, Events and Music', blurb: 'Live equalizer, spinning vinyl, check my date, streaming links.', bestFor: 'DJs, bands, event planners, venues' },
  // ---- signature collection
  { id: 'quantum',    name: 'Quantum',       niche: 'Tech', blurb: 'Orbiting 3D rings around your photo, particle dust, glass tiles.', bestFor: 'AI, science, engineering' },
  { id: 'terminal',   name: 'Terminal',      niche: 'Tech', blurb: 'A CRT screen types out who you are, command by command.', bestFor: 'Developers, security, gamers' },
  { id: 'cyber',      name: 'Neon District', niche: 'Tech', blurb: 'Cyberpunk panels, neon rain, slashed buttons, glitch type.', bestFor: 'Streamers, esports, tattoo, DJs' },
  { id: 'aurora',     name: 'Aurora',        niche: 'Tech', blurb: 'Living northern-lights color behind floating glass.', bestFor: 'Startups, founders, med spas' },
  { id: 'radar',      name: 'Radar',         niche: 'Tech', blurb: 'A sweeping radar where every contact option is a blip.', bestFor: 'IT, security, drone pilots' },
  { id: 'circuit',    name: 'Circuit',       niche: 'Tech', blurb: 'Your photo on a chip with live current running to each action.', bestFor: 'Electronics, IoT, auto electrical' },
  { id: 'blueprint',  name: 'Blueprint',     niche: 'Architects and Engineers', blurb: 'A self-drawing blueprint with title block and specs.', bestFor: 'Architects, engineers, contractors' },
  { id: 'velvet',     name: 'Velvet',        niche: 'Hair Salons', blurb: 'Velvet and gold foil, a gilded arch mirror, sparkles.', bestFor: 'Luxury salons, stylists' },
  { id: 'fade',       name: 'Fade',          niche: 'Barbershops', blurb: 'Stacked streetwear type, letterboard prices, razor details.', bestFor: 'Modern barbers' },
  { id: 'oldschool',  name: 'Old School',    niche: 'Barbershops', blurb: 'Vintage badge, pole stripes, hand-lettered price card.', bestFor: 'Classic barbershops' },
  { id: 'blush',      name: 'Blush',         niche: 'Nails and Lashes', blurb: 'Morphing pastel blobs, polaroid stack, soft pill buttons.', bestFor: 'Nail techs, lash artists' },
  { id: 'vanity',     name: 'Vanity Mirror', niche: 'Beauty', blurb: 'Hollywood vanity mirror with bulbs that light in sequence.', bestFor: 'Makeup artists, salons, lashes' },
  { id: 'silk',       name: 'Silk',          niche: 'Beauty', blurb: 'Slow flowing silk waves and a calm treatment menu.', bestFor: 'Spas, massage, estheticians' },
  { id: 'gloss',      name: 'Chrome Gloss',  niche: 'Beauty', blurb: 'Iridescent chrome, glossy bubble buttons, sparkles.', bestFor: 'Nail art, beauty creators, boutiques' },
  { id: 'marquee',    name: 'Marquee',       niche: 'Events', blurb: 'Theater marquee with chasing bulbs and your name in lights.', bestFor: 'Venues, DJs, comedians, events' },
  { id: 'passport',   name: 'Passport',      niche: 'Travel Agents', blurb: 'Passport data page and visa stamps that land as it opens.', bestFor: 'Travel agents and creators' },
  { id: 'estate',     name: 'Estate',        niche: 'Real Estate', blurb: 'Full-screen cinematic slideshow with gold hairlines.', bestFor: 'Luxury realtors, photographers' },
  { id: 'garden',     name: 'Garden',        niche: 'Florists', blurb: 'A vine that grows and blooms down the page.', bestFor: 'Florists, landscapers, plant shops' },
  { id: 'scoreboard', name: 'Scoreboard',    niche: 'Fitness', blurb: 'Stadium LED scoreboard with floodlight glow.', bestFor: 'Coaches, trainers, sports' },
  { id: 'signature',  name: 'Signature',     niche: 'Professional', blurb: 'Letterpress card and a wax seal with your initials.', bestFor: 'Lawyers, advisors, luxury pros' },
  // ---- collection two
  { id: 'hologram',   name: 'Hologram',        niche: 'Tech', blurb: 'A 3D holographic ID card you can grab and spin.', bestFor: 'Tech, founders, creators' },
  { id: 'mission',    name: 'Mission Control', niche: 'Tech', blurb: 'Live clock, gauges and toggle switches for every action.', bestFor: 'IT, operations, engineers' },
  { id: 'poster',     name: 'Glitch Poster',   niche: 'Tech', blurb: 'Brutalist poster with RGB split type and a scrolling ticker.', bestFor: 'Designers, agencies, streetwear' },
  { id: 'liquid',     name: 'Liquid Metal',    niche: 'Tech', blurb: 'Neon city skyline, molten chrome and a glowing chrome portrait ring.', bestFor: 'Startups, product people' },
  { id: 'starfield',  name: 'Starfield',       niche: 'Tech', blurb: 'Warp-speed intro that settles into drifting stars.', bestFor: 'Tech, aerospace, gaming' },
  { id: 'cmdk',       name: 'Command Palette', niche: 'Tech', blurb: 'A searchable, keyboard-first card like a developer tool.', bestFor: 'Developers, product, SaaS' },
  { id: 'synthwave',  name: 'Synthwave',       niche: 'Tech', blurb: 'Retro sunset, neon grid and chrome type.', bestFor: 'DJs, gamers, creators' },
  { id: 'pole',       name: 'Barber Pole',     niche: 'Barbershops', blurb: 'A spinning 3D barber pole beside your shop name.', bestFor: 'Barbershops' },
  { id: 'goldleaf',   name: 'Gold Leaf',       niche: 'Beauty', blurb: 'Dark marble and gold flakes that settle around your photo.', bestFor: 'Luxury salons, med spas' },
  { id: 'lash',       name: 'Lash Line',       niche: 'Beauty', blurb: 'Lashes draw themselves over your photo, one by one.', bestFor: 'Lash and brow artists' },
  { id: 'rosegold',   name: 'Rose Gold',       niche: 'Beauty', blurb: 'Brushed rose-gold plate with a light sweep and engraved name.', bestFor: 'Salons, nails, jewelry' },
  { id: 'swatch',     name: 'Swatch Book',     niche: 'Beauty', blurb: 'Services fan out like a colorist swatch book.', bestFor: 'Hair colorists, nail techs' },
  { id: 'nowserving', name: 'Now Serving',     niche: 'Barbershops', blurb: 'A take-a-number machine; the ticket books the next chair.', bestFor: 'Barbershops, walk-in salons' },
  { id: 'perfume',    name: 'Perfume',         niche: 'Beauty', blurb: 'A glass bottle with your name on the label.', bestFor: 'Spas, fragrance, luxury beauty' },
  { id: 'vinyl',      name: 'Vinyl Sleeve',    niche: 'DJs', blurb: 'Your photo as an album cover, the record slides out.', bestFor: 'DJs, artists, producers' },
  { id: 'boarding',   name: 'Boarding Pass',   niche: 'Events', blurb: 'A first-class boarding pass with a barcode stub.', bestFor: 'Event planners, travel, promoters' },
  { id: 'recipe',     name: 'Recipe Card',     niche: 'Food', blurb: 'A handwritten recipe card taped under your photo.', bestFor: 'Chefs, bakers, caterers' },
  { id: 'toolbelt',   name: 'Toolbelt',        niche: 'Trades', blurb: 'A leather belt with a pocket for every action.', bestFor: 'Contractors, trades, handymen' },
  { id: 'stained',    name: 'Stained Glass',   niche: 'Churches', blurb: 'A glowing stained-glass window around your photo.', bestFor: 'Churches and ministries' },
  { id: 'trading',    name: 'Trading Card',    niche: 'Fitness', blurb: 'A holo trading card that flips to show your stats.', bestFor: 'Coaches, athletes, trainers' },
  { id: 'turntable',  name: 'Turntable',       niche: 'DJs', blurb: 'A spinning deck, a working crossfader and light-up pads.', bestFor: 'DJs' },
  { id: 'waveform',   name: 'Waveform',        niche: 'DJs', blurb: 'A playing waveform with a scrubber and tracklist.', bestFor: 'DJs, producers, podcasters' },
  { id: 'confetti',   name: 'Confetti',        niche: 'Event Planners', blurb: 'A confetti burst and a run-of-show timeline.', bestFor: 'Event planners, party rentals' },
  { id: 'invitation', name: 'Invitation',      niche: 'Wedding Planners', blurb: 'An envelope that opens to reveal your card.', bestFor: 'Wedding and event planners' },
  { id: 'monogram',   name: 'Monogram',        niche: 'Wedding Planners', blurb: 'Your initials in a blooming floral wreath.', bestFor: 'Wedding planners, florists' },
  { id: 'inbox',      name: 'Inbox',           niche: 'Virtual Assistants', blurb: 'An email inbox where every message is a way to reach you.', bestFor: 'Virtual assistants, admins' },
  { id: 'planner',    name: 'Planner',         niche: 'Virtual Assistants', blurb: 'A ring-bound planner with your week and a to-do list.', bestFor: 'Virtual assistants, coaches' },
  // ---- collection three
  { id: 'razor',      name: 'Straight Razor', niche: 'Barbershops', blurb: 'A chrome straight razor opens over an engraved steel price plate.', bestFor: 'Classic and upscale barbers' },
  { id: 'chalkboard', name: 'Chalkboard',     niche: 'Barbershops', blurb: 'A wood-framed chalk menu with hand-written prices.', bestFor: 'Neighborhood barbershops' },
  { id: 'neonsign',   name: 'Neon Sign',      niche: 'Barbershops', blurb: 'Your shop name as a flickering neon sign on brick.', bestFor: 'Modern barbershops' },
  { id: 'clipper',    name: 'Clipper Guards', niche: 'Barbershops', blurb: 'A buzzing clipper and guard sizes that label each service.', bestFor: 'Fade specialists' },
  { id: 'polish',     name: 'Polish Shelf',   niche: 'Nail Spas', blurb: 'A shelf of polish bottles; each one is a service and price.', bestFor: 'Nail salons and spas' },
  { id: 'shimmer',    name: 'Shimmer',        niche: 'Nail Spas', blurb: 'Twinkling glitter and a glossy service menu.', bestFor: 'Nail artists, lash studios' },
  { id: 'tips',       name: 'Tip Chart',      niche: 'Nail Spas', blurb: 'Your work shown inside real nail shapes: almond, coffin, stiletto.', bestFor: 'Nail artists' },
  { id: 'growth',     name: 'Growth Chart',   niche: 'Finance', blurb: 'A rising bar chart and trend line beside your photo, with numbered services.', bestFor: 'Financial advisors, insurance, loan officers' },
  { id: 'blowout',    name: 'Blowout',        niche: 'Hair Salons', blurb: 'Flowing hair strands sweep across an editorial portrait.', bestFor: 'Stylists, blowout bars' },
  { id: 'stations',   name: 'Salon Stations', niche: 'Hair Salons', blurb: 'Three lit salon mirrors, your photo in the center chair.', bestFor: 'Salons with a team' },
  { id: 'magazine',   name: 'Cover Story',    niche: 'Hair Salons', blurb: 'Your salon on a fashion magazine cover, services as cover lines.', bestFor: 'Salons, stylists, makeup artists' },
  { id: 'stones',     name: 'Hot Stones',     niche: 'Massage Spas', blurb: 'Balanced warm stones with rising steam.', bestFor: 'Massage therapists, day spas' },
  { id: 'lotus',      name: 'Lotus',          niche: 'Massage Spas', blurb: 'A lotus blooms on a rippling pond, with a gentle breathing guide.', bestFor: 'Spas, yoga, wellness' },
  { id: 'bamboo',     name: 'Bamboo',         niche: 'Massage Spas', blurb: 'Swaying bamboo and rice-paper panels, calm and zen.', bestFor: 'Massage, acupuncture, spas' },
  // ---- collection four
  { id: 'casefile',     name: 'Case File',      niche: 'Legal', blurb: 'A manila case folder with a clipped photo and numbered practice areas.', bestFor: 'Attorneys, consultants' },
  { id: 'contactsheet', name: 'Contact Sheet',  niche: 'Photo and Video', blurb: 'A film contact sheet with your pick circled in red grease pencil.', bestFor: 'Photographers, videographers' },
  { id: 'flash',        name: 'Flash Sheet',    niche: 'Tattoo', blurb: 'Old-school tattoo flash with your name on a ribbon banner.', bestFor: 'Tattoo artists and shops' },
  { id: 'orderticket',  name: 'Order Ticket',   niche: 'Food Trucks', blurb: 'A kitchen order ticket that prints your menu, stamped Order Up.', bestFor: 'Food trucks, pop-ups, caterers' },
  { id: 'hangtag',      name: 'Hang Tag',       niche: 'Apparel', blurb: 'A clothing hang tag on a string, with size chips.', bestFor: 'Clothing brands, boutiques' },
  { id: 'bag',          name: 'Shopping Bag',   niche: 'Retail', blurb: 'A branded shopping bag with gift-tag categories.', bestFor: 'Shops, boutiques, gift stores' },
  { id: 'postcard',     name: 'Postcard',       niche: 'Community', blurb: 'A picture postcard, with a handwritten note and stamp on the back.', bestFor: 'Nonprofits, travel, community groups' },
  { id: 'floorplan',    name: 'Floor Plan',     niche: 'Real Estate', blurb: 'Your services as rooms on an architectural floor plan.', bestFor: 'Realtors, builders, designers' },
  { id: 'ledger',       name: 'Ledger',         niche: 'Finance', blurb: 'A green ledger page with checked-off services and your signature.', bestFor: 'Accountants, insurance, advisors' },
  { id: 'hymnboard',    name: 'Hymn Board',     niche: 'Churches', blurb: 'A royal navy and gold-leaf board with your service times under a glowing cross.', bestFor: 'Churches and ministries' },
  { id: 'cluster',      name: 'Dashboard',      niche: 'Auto', blurb: 'A car instrument cluster; gauges sweep up and warning lights are your buttons.', bestFor: 'Mechanics, detailers, dealers' },
  { id: 'stopwatch',    name: 'Stopwatch',      niche: 'Fitness', blurb: 'A running stopwatch, with your programs as laps.', bestFor: 'Trainers, run clubs, coaches' },
  { id: 'diner',        name: 'Diner',          niche: 'Restaurants', blurb: 'A retro diner sign, checkered floor and a specials board.', bestFor: 'Diners, cafes, breakfast spots' },
  { id: 'yardsign',     name: 'Yard Sign',      niche: 'Home Services', blurb: 'Your company on a lawn sign with a giant phone number.', bestFor: 'Lawn care, cleaning, contractors' },
  // ---- worship collection
  { id: 'santuario',    name: 'Santuario HUD',    niche: 'Worship', blurb: 'Chamfered HUD portrait with gold targeting brackets, a light sweep and a hex grid.', bestFor: 'Worship leaders, psalmists' },
  { id: 'celestial',    name: 'Aurora Celestial', niche: 'Worship', blurb: 'Drifting violet and gold light fields and a rotating ring of light.', bestFor: 'Worship leaders, ministries' },
  { id: 'vitral',       name: 'Vitral Digital',   niche: 'Worship', blurb: 'A cathedral-arch portrait with jewel facets over glowing circuit traces.', bestFor: 'Ministries, churches' },
  { id: 'frecuencia',   name: 'Frecuencia',       niche: 'Worship', blurb: 'A broadcast studio: live tag, moving waveforms and a rising spectrum.', bestFor: 'Worship bands, radio, podcasts' },
  { id: 'constelacion', name: 'Constelación',     niche: 'Worship', blurb: 'Twinkling stars, a crown constellation and orbiting rings around your photo.', bestFor: 'Psalmists, ministries' },
  { id: 'escenario',    name: 'Escenario',        niche: 'Worship', blurb: 'An edge-to-edge portrait under swaying stage spotlights.', bestFor: 'Worship leaders, singers' },
  { id: 'salmo',        name: 'Salmo OS',         niche: 'Worship', blurb: 'Your portrait in an app window with a pixel reveal and CRT glow.', bestFor: 'Worship tech teams, creators' },
  // ---- darkroom collection (photographers)
  { id: 'aperture',    name: 'Aperture',      niche: 'Photo and Video', blurb: 'Carbon fiber and a turning lens iris around your photo, chrome pull buttons with red knobs.', bestFor: 'Photographers, videographers' },
  { id: 'viewfinder',  name: 'Viewfinder',    niche: 'Photo and Video', blurb: 'Your photo as a live camera screen with focus brackets and exposure readouts, and a red shutter button.', bestFor: 'Photographers, content creators' },
  { id: 'lensring',    name: 'Red Ring Lens', niche: 'Photo and Video', blurb: 'Your photo seen through a pro lens: knurled grip, red ring, glass reflections and rim text.', bestFor: 'Portrait and wedding photographers' },
  { id: 'rangefinder', name: 'Rangefinder',   niche: 'Photo and Video', blurb: 'Brushed chrome top plate, black leather and a black-and-white framed portrait.', bestFor: 'Documentary and street photographers' },
  { id: 'safelight',   name: 'Safelight',     niche: 'Photo and Video', blurb: 'A red darkroom glow with your print hanging on the line.', bestFor: 'Film and fine art photographers' },
  { id: 'carbonpro',   name: 'Carbon Pro',    niche: 'Photo and Video', blurb: 'Carbon fiber, red racing stripes, a slanted full-bleed photo and glowing toggle switches.', bestFor: 'Sports and automotive photographers' },
  { id: 'modedial',    name: 'Mode Dial',     niche: 'Photo and Video', blurb: 'A glossy camera mode dial around your photo, with M, A, S and P keys for each action.', bestFor: 'Photographers, camera creators' },
  { id: 'pianoblack',  name: 'Piano Black',   niche: 'Photo and Video', blurb: 'High-gloss black with your photo reflected below and a red light line.', bestFor: 'Editorial and fashion photographers' },
  { id: 'filmstrip',   name: 'Film Strip',    niche: 'Photo and Video', blurb: 'A tilted 35mm strip with your frame in red, poster type and film-leader buttons.', bestFor: 'Film photographers, videographers' },
  { id: 'softbox',     name: 'Studio Softbox', niche: 'Photo and Video', blurb: 'A glowing softbox lights you on a red seamless backdrop.', bestFor: 'Headshot and studio photographers' },
  // ---- glam collection
  { id: 'halo',       name: 'Blush Halo',   niche: 'Beauty Consultants', blurb: 'A glowing round portrait, soft blush ground, stacked shop and join buttons.', bestFor: 'Beauty influencers, direct sellers' },
  { id: 'leaf',       name: 'The Leaf',     niche: 'Beauty Consultants', blurb: 'A giant soft petal, a leaf-shaped portrait and big serif link rows.', bestFor: 'Beauty influencers, skincare sellers' },
  { id: 'coversplit', name: 'Cover Split',  niche: 'Beauty Consultants', blurb: 'A full-bleed photo cut on a slant, fashion-cover type underneath.', bestFor: 'Beauty influencers, stylists' },
  { id: 'plum',       name: 'Velvet Plum',  niche: 'Beauty Consultants', blurb: 'Deep plum, a curved photo edge and rose-gold buttons.', bestFor: 'Luxury beauty, fragrance' },
  { id: 'neonpulse',  name: 'Neon Pulse',   niche: 'Beauty Consultants', blurb: 'A neon ring that pulses around your photo on a dark stage.', bestFor: 'Beauty creators, nightlife, nails' },
  { id: 'roseglass',  name: 'Rose Glass',   niche: 'Beauty Consultants', blurb: 'Floating color orbs behind a frosted glass panel.', bestFor: 'Beauty influencers, wellness' },
  { id: 'swatchbar',  name: 'Swatch Bar',   niche: 'Beauty Consultants', blurb: 'A lipstick swatch stripe up top, buttons as shade cards.', bestFor: 'Makeup sellers, lip and nail brands' },
  { id: 'runway',     name: 'Runway',       niche: 'Beauty Consultants', blurb: 'An edge-to-edge portrait with your name running up the side.', bestFor: 'Influencers, models, stylists' },
  { id: 'silkcurve',  name: 'Silk Curve',   niche: 'Beauty Consultants', blurb: 'A soft photo top that flows into the page on one smooth curve.', bestFor: 'Beauty influencers, spas' },
  { id: 'boldblock',  name: 'Bold Block',   niche: 'Beauty Consultants', blurb: 'Huge stacked poster type over a photo block, square buttons.', bestFor: 'Bold personal brands, team leaders' },
  { id: 'glamrail',   name: 'Glam Rail',    niche: 'Beauty Consultants', blurb: 'A slim brand rail with shop, join, call and WhatsApp always in reach.', bestFor: 'Beauty influencers, team leaders' },
  { id: 'railbleed',  name: 'Glam Rail Full Bleed', niche: 'Beauty Consultants', blurb: 'The glam rail with an edge-to-edge photo that fades into the page.', bestFor: 'Beauty influencers, team leaders' },
  { id: 'railcircle', name: 'Glam Rail Circle',     niche: 'Beauty Consultants', blurb: 'The glam rail with a big round portrait in a glowing ring.', bestFor: 'Beauty influencers, team leaders' },
  { id: 'railarch',   name: 'Glam Rail Arch',       niche: 'Beauty Consultants', blurb: 'The glam rail with an arched portrait and a fine outline.', bestFor: 'Luxury beauty, fragrance' },
  { id: 'railoval',   name: 'Glam Rail Oval',       niche: 'Beauty Consultants', blurb: 'The glam rail with a cameo oval portrait in a double frame.', bestFor: 'Luxury beauty, skincare' },
  { id: 'railmark',   name: 'Glam Rail Leaf Mark',  niche: 'Beauty Consultants', blurb: 'The glam rail with your photo cut into a two-petal leaf mark.', bestFor: 'Farmasi influencers, beauty sellers' },
  { id: 'railblob',   name: 'Glam Rail Blob',       niche: 'Beauty Consultants', blurb: 'The glam rail with a soft organic photo shape that slowly morphs.', bestFor: 'Bold personal brands, creators' },
  { id: 'sunset',     name: 'Sunset Bloom', niche: 'Beauty Consultants', blurb: 'A peach-to-coral sky and a round portrait on a white sheet.', bestFor: 'Beauty influencers, skincare' },
  // ---- agent collection (realtors)
  { id: 'noir',         name: 'Gallery Noir',     niche: 'Real Estate', blurb: 'Black gallery walls, a spotlit portrait in a gold hairline frame.', bestFor: 'Luxury realtors, brokers' },
  { id: 'coastal',      name: 'Coastal Estate',   niche: 'Real Estate', blurb: 'A sea-blue sky, a setting sun behind your portrait and a soft wave.', bestFor: 'Beach and waterfront agents' },
  { id: 'edit',         name: 'The Edit',         niche: 'Real Estate', blurb: 'A magazine cover with your last name as the masthead and services as cover lines.', bestFor: 'Realtors, personal brands' },
  { id: 'crest',        name: 'Monogram Crest',   niche: 'Real Estate', blurb: 'Ivory and gold, a ringed portrait crest with your initials on a diamond seal.', bestFor: 'Luxury agents, advisors' },
  { id: 'swissgrid',    name: 'Swiss Grid',       niche: 'Real Estate', blurb: 'Bold stacked name, a color photo block and a numbered action list.', bestFor: 'Modern agents, teams' },
  { id: 'merlot',       name: 'Merlot and Gold',  niche: 'Real Estate', blurb: 'Deep wine, an oval gold-framed portrait and a glossy gold button.', bestFor: 'Luxury agents, feminine brands' },
  { id: 'linen',        name: 'Linen Signature',  niche: 'Real Estate', blurb: 'Soft linen, an arched photo and your first name written like a signature.', bestFor: 'Boutique agents, designers' },
  { id: 'roofline',     name: 'Roofline',         niche: 'Real Estate', blurb: 'Your portrait inside a house-shaped window under a drawn roofline.', bestFor: 'Realtors, home builders' },
  { id: 'agentprofile', name: 'Agent Profile',    niche: 'Real Estate', blurb: 'A premium profile sheet: market, specialties, office and featured listings.', bestFor: 'Realtors, brokers, loan officers' },
  // ---- EOS collection (photographers, pro DSLR)
  { id: 'topplate',  name: 'Top Plate',  niche: 'Photo and Video', blurb: 'A pro camera body: your photo in a red-ring lens behind opening aperture blades, a green top LCD and a shutter that saves your contact.', bestFor: 'Portrait and headshot photographers' },
  { id: 'focuslock', name: 'Focus Lock', niche: 'Photo and Video', blurb: 'Through the viewfinder: 61 AF points lock onto your face over a green exposure readout.', bestFor: 'Photographers, videographers' },
  { id: 'seamless',  name: 'Seamless',   niche: 'Photo and Video', blurb: 'A clean studio seamless, huge stacked name and glossy black keys with a red Book key.', bestFor: 'Headshot and studio photographers' },
  { id: 'playback',  name: 'Playback',   niche: 'Photo and Video', blurb: 'The rear camera screen: your shot with a live RGB histogram, and contact options as a quick-control grid.', bestFor: 'Photographers, camera creators' },
  // ---- Gold Ring collection (photographers who shoot Nikon)
  { id: 'goldring', name: 'Gold Ring', niche: 'Photo and Video', blurb: 'Your photo inside a pro zoom lens: knurled zoom ring, a gold ring, a yellow focus scale and a zoom bar.', bestFor: 'Nikon shooters, portrait photographers' },
  { id: 'redgrip',  name: 'Red Grip',  niche: 'Photo and Video', blurb: 'The camera from the top: mode dial, a top LCD that lights up and a red grip line under your name.', bestFor: 'Nikon shooters, event photographers' },
  { id: 'tracking', name: 'Tracking',  niche: 'Photo and Video', blurb: 'Through the viewfinder: a yellow eye-tracking box locks onto your face over an exposure readout.', bestFor: 'Nikon shooters, sports and wedding photographers' },
  { id: 'mymenu',   name: 'My Menu',   niche: 'Photo and Video', blurb: 'Your card as the camera menu: tab icons, a yellow selected row and a quick-menu grid for every action.', bestFor: 'Nikon shooters, camera creators' },
  { id: 'heritage', name: 'Heritage',  niche: 'Photo and Video', blurb: 'A chrome film body with a speed dial and frame counter, and your photo as a print on black leatherette.', bestFor: 'Film and documentary photographers' },
  // ---- Square Format collection (medium-format / Hasselblad shooters)
  { id: 'mediumformat', name: 'Medium Format', niche: 'Photo and Video', blurb: 'A brushed aluminum body with a slim top display, an orange shutter that saves you and your photo in wide 4:3.', bestFor: 'Medium-format and fine art photographers' },
  { id: 'digitalback',  name: 'Digital Back',  niche: 'Photo and Video', blurb: 'A modular digital back with a square screen, framing guides, a 16-bit readout and a chrome mount plate.', bestFor: 'Medium-format and studio photographers' },
  { id: 'colortarget',  name: 'Color Target',  niche: 'Photo and Video', blurb: 'A clean white gallery look with a color-calibration card tucked into the corner of your portrait.', bestFor: 'Portrait and product photographers' },
  { id: 'waistlevel',   name: 'Waist Level',   niche: 'Photo and Video', blurb: 'Looking down into a waist-level finder: chrome hood, opened flaps, a focusing grid and your photo on the ground glass.', bestFor: 'Film and medium-format photographers' },
  { id: 'filmback',     name: 'Film Back',     niche: 'Photo and Video', blurb: 'A film magazine: a dark slide rises with your name engraved, above a 120 film strip and a frame counter.', bestFor: 'Film photographers' },
  { id: 'lunar',        name: 'Lunar',         niche: 'Photo and Video', blurb: 'The moon camera: black space, Earthrise, mission data and your photo marked with reseau crosses.', bestFor: 'Photographers who want a showstopper' },
  // ---- Mirrorless collection (Sony-style mirrorless shooters)
  { id: 'eyeaf',   name: 'Eye AF',  niche: 'Photo and Video', blurb: 'Through the electronic viewfinder: a tracking box finds your face and locks green, with a half-press shutter that beeps twice.', bestFor: 'Mirrorless shooters, portrait and wedding photographers' },
  { id: 'zebras',  name: 'Zebras',  niche: 'Photo and Video', blurb: 'Real exposure zebras striped over the brightest parts of your own photo, with an on and off switch.', bestFor: 'Mirrorless shooters, studio and portrait photographers' },
  { id: 'peaking', name: 'Peaking', niche: 'Photo and Video', blurb: 'Manual focus mode: red focus peaking traces the sharp edges of your photo as the focus distance settles.', bestFor: 'Mirrorless shooters, manual-lens photographers' },
  { id: 'slog',    name: 'S-Log',   niche: 'Photo and Video', blurb: 'A cinema rig: a flat log image that grades into full color, a red record frame, tally light and running timecode.', bestFor: 'Hybrid photo and video shooters, filmmakers' },
  { id: 'sensor',  name: 'Sensor',  niche: 'Photo and Video', blurb: 'Lens off: a chrome mount with an accent ring and your portrait reflected in the shimmering full-frame sensor.', bestFor: 'Mirrorless shooters, camera creators' },
  { id: 'bokeh',   name: 'Bokeh',   niche: 'Photo and Video', blurb: 'Warm bokeh orbs drift over your portrait, with a wide-open lens tag and your name set over the fade.', bestFor: 'Portrait and wedding photographers' },
  // ---- X-Series collection (Fuji-style retro mirrorless shooters)
  { id: 'filmsim', name: 'Film Sim', niche: 'Photo and Video', blurb: 'Your portrait under a film simulation menu: tap Chrome, Vivid, Neg, Cine or Mono and the photo regrades live.', bestFor: 'Fuji shooters, portrait and street photographers' },
  { id: 'xdials', name: 'Dials', niche: 'Photo and Video', blurb: 'A machined silver top plate with working ISO, shutter and exposure dials. Turn them and the meter and photo respond.', bestFor: 'Fuji shooters, manual-control photographers' },
  { id: 'hybridvf', name: 'Viewfinder', niche: 'Photo and Video', blurb: 'A hybrid viewfinder: bright frame lines in optical mode, then flip the lever to the electronic view.', bestFor: 'Fuji shooters, street and documentary photographers' },
  { id: 'filmrecipe', name: 'Recipe', niche: 'Photo and Video', blurb: 'Clean and editorial: your signature film recipe printed like a trading card, with a red signature stamp.', bestFor: 'Fuji shooters who share their film recipes' },
  { id: 'instaprint', name: 'Instant', niche: 'Photo and Video', blurb: 'An instant print slides out of the slot and develops on screen, signed with your name. Tap it to shake.', bestFor: 'Event, wedding and lifestyle photographers' },
  { id: 'monostrip', name: 'Mono', niche: 'Photo and Video', blurb: 'Grainy black and white on a film strip with edge markings, a big serif name and yellow, red and green filters.', bestFor: 'Black and white, street and portrait photographers' },
  // ---- Cinema collection (cinematographers)
  { id: 'cinescreen', name: 'Cine Screen', niche: 'Photo and Video', blurb: 'A cinema camera touchscreen with a live histogram, audio meters and false color from your photo. Hit REC and the timecode rolls.', bestFor: 'Cinematographers, Blackmagic shooters' },
  { id: 'cinebrain', name: 'Cine Brain', niche: 'Photo and Video', blurb: 'A machined black cinema body with a red-rimmed monitor, live histogram, clipping posts and swappable frame guides.', bestFor: 'Cinematographers, RED shooters' },
  { id: 'focusguide', name: 'Focus Guide', niche: 'Photo and Video', blurb: 'Hybrid cinema mode: a dual pixel focus guide closes in and turns green as your shot racks into focus.', bestFor: 'Cinematographers, Canon R5 C and Cinema EOS shooters' },
  { id: 'punchin', name: '8K Punch', niche: 'Photo and Video', blurb: 'Your full 8K frame on a thirds grid. Punch in 5x on the eyes to show every detail, then pull back out.', bestFor: 'Hybrid filmmakers, Canon R5 shooters' },
  { id: 'slate', name: 'Slate', niche: 'Photo and Video', blurb: 'A clapperboard with your production name, a take that counts up on every clap and running LED timecode.', bestFor: 'Cinematographers, directors and video crews' },
  // ---- Hacker collection (developers and tech pros, Hollywood style)
  { id: 'hackide', name: 'IDE', niche: 'Tech and IT', blurb: 'Your card as a code editor: your profile as a syntax-highlighted object with tabs and a status bar. Hit Run and the terminal saves the contact.', bestFor: 'Developers and engineers' },
  { id: 'bioscan', name: 'Bio-Scan', niche: 'Tech and IT', blurb: 'A red targeting HUD over your portrait: scan line, face mesh, a rotating match ring and IDENTITY VERIFIED.', bestFor: 'Developers, security and IT pros' },
  { id: 'accessgranted', name: 'Access', niche: 'Tech and IT', blurb: 'The movie hack: ACCESS DENIED flashes, the password cracks one character at a time, then ACCESS GRANTED slams in and your photo un-blurs.', bestFor: 'Developers, security and IT pros' },
  { id: 'globetrace', name: 'Trace', niche: 'Tech and IT', blurb: 'A spinning wireframe globe traces a signal hop by hop across the world until it locks onto your state. TRACE COMPLETE.', bestFor: 'Developers, IT and network pros' },
  { id: 'dossier', name: 'Dossier', niche: 'Tech and IT', blurb: 'A classified file on the desk: paper-clipped photo, TOP SECRET stamp and redacted lines that lift when you tap Declassify.', bestFor: 'Developers, consultants and security pros' },
  { id: 'warroom', name: 'War Room', niche: 'Tech and IT', blurb: 'A command-center wall of monitors: facial lock on your photo, intercept waveform, radar sweep, decrypt stream and a breaking ticker.', bestFor: 'Developers, startups and IT teams' },
  { id: 'coderain', name: 'Code Rain', niche: 'Tech and IT', blurb: 'Your portrait built out of falling green code. The rain pours down and settles into your face, made from your real photo.', bestFor: 'Developers and AI builders' },
  { id: 'enhance', name: 'Enhance', niche: 'Tech and IT', blurb: 'Grainy security cam footage that zooms in and sharpens on your face, step by step, until MATCH FOUND locks on.', bestFor: 'Developers, security and IT pros' },
  { id: 'vault', name: 'Vault', niche: 'Tech and IT', blurb: 'A steel vault door with a gold wheel. Press the fingerprint pad, the scanner sweeps and the door swings open on you.', bestFor: 'Developers, fintech and security pros' },
  // ---- Handyman collection (handymen and contractors)
  { id: 'tapemeasure', name: 'Tape', niche: 'Handyman and Contractors', blurb: 'A big tape measure with your photo in the case. Pull the blade out and it runs across the card; your services sit on ruler tiles.', bestFor: 'Handymen, carpenters and contractors' },
  { id: 'spiritlevel', name: 'Level', niche: 'Handyman and Contractors', blurb: 'Your photo hangs crooked above a spirit level. Press Level it, or tilt your phone, and the frame swings dead straight.', bestFor: 'Handymen, installers and remodelers' },
  { id: 'workorder', name: 'Work Order', niche: 'Handyman and Contractors', blurb: 'A carbon-copy work order with your photo clipped on. Your job list checks itself off, your signature writes in and the stamp lands.', bestFor: 'Handymen, contractors and repair pros' },
  { id: 'sitebadge', name: 'Site Badge', niche: 'Handyman and Contractors', blurb: 'A hi-vis vest with your ID badge swinging on a lanyard. Press the badge and it flips over to a QR code.', bestFor: 'Contractors, crews and job-site pros' },
  { id: 'paintfan', name: 'Paint Fan', niche: 'Handyman and Contractors', blurb: 'A paint fan deck with your photo on top. Open it and every swatch is a contact button, like Call Me Coral and Book It Blue.', bestFor: 'Painters, handymen and remodelers' },
  { id: 'permit', name: 'Permit', niche: 'Construction', blurb: 'A building permit posted on plywood. Your license and insurance sit in the permit fields, an APPROVED stamp lands, and your services read as inspections that passed.', bestFor: 'General contractors and remodelers' },
  { id: 'hivis', name: 'Hi-Vis', niche: 'Construction', blurb: 'Your photo full screen with your name over it, finished with a strip of reflective vest tape. Your certifications sit right under it as badges.', bestFor: 'Crews, roofers, framers and trades' },
  { id: 'ironworks', name: 'Ironworks', niche: 'Construction', blurb: 'A cinematic black-and-white photo, heavy steel-yard type and a bolted plate. Your services read as a load chart.', bestFor: 'Commercial builders, steel and larger GCs' },
  { id: 'concrete', name: 'Concrete', niche: 'Construction', blurb: 'Your name spray-stenciled on raw concrete under a wood form board, with the year you started pressed into the slab.', bestFor: 'Concrete, pavers, driveways and masonry' },
  { id: 'lumberstamp', name: 'Lumber Stamp', niche: 'Construction', blurb: 'Your name inked in a lumber-mill grade stamp on a pine board, your photo pinned up like a print, and your services as a penciled cut list.', bestFor: 'Carpenters, framers, decks and trim' },
  { id: 'reellive', name: 'Reel Live', niche: 'Creators and Influencers', blurb: 'Your card plays like a live story: your photo cross-fades through your services with a slow camera push, and Call, DM and Email sit in the side rail.', bestFor: 'Creators, influencers and speakers' },
  { id: 'goldenhour', name: 'Golden Hour', niche: 'Real Estate', blurb: 'Your photo full screen in warm sunset light, your last name in gold italic and a brushed-gold slant leading into your listings and services.', bestFor: 'Realtors and luxury agents' },
  { id: 'vellum', name: 'Vellum', niche: 'Weddings and Events', blurb: 'Your photo under a sheet of translucent vellum with your name in script and a gold wax seal that presses down when the card opens.', bestFor: 'Wedding planners and event designers' },
  { id: 'glossbar', name: 'Gloss Bar', niche: 'Nail Spas and Lashes', blurb: 'Your photo with a wet-gloss sheen and a row of polish shades. Pick a shade and the whole card changes color to match, prices included.', bestFor: 'Nail artists and lash techs' },
  { id: 'stillwater', name: 'Stillwater', niche: 'Massage and Day Spas', blurb: 'A candlelit photo, a band of dark stone and a live breathing guide that slowly says breathe in, breathe out, above a spa-style menu.', bestFor: 'Massage therapists and day spas' },
  { id: 'glowedit', name: 'Glow Edit', niche: 'Beauty Consultants', blurb: 'You on the cover of your own beauty magazine: a big masthead, cover lines that slide in, and your categories as the table of contents.', bestFor: 'Beauty sellers and influencers' },
  { id: 'headliner', name: 'Headliner', niche: 'Creators and Influencers', blurb: 'A concert poster: your photo under a spotlight, two slanted ribbons scrolling your services and a spinning Book me badge.', bestFor: 'Creators, hosts and performers' },
  { id: 'listingsheet', name: 'Listing Sheet', niche: 'Real Estate', blurb: 'A luxury listing sheet where you are the listing: a Featured Agent ribbon, a brass key tag and your market and specialties in a spec grid.', bestFor: 'Realtors and brokers' },
  { id: 'letterpress', name: 'Letterpress', niche: 'Weddings and Events', blurb: 'Gold foil initials pressed into cotton paper with a slow light sweep, your photo taped on as a print and your services as an order of ceremony.', bestFor: 'Wedding planners and stationers' },
  { id: 'lacquer', name: 'Lacquer', niche: 'Nail Spas and Lashes', blurb: 'Deep and glossy: your studio name over your photo, a liquid lacquer pour as the divider and each service as a glossy shade swatch with its price.', bestFor: 'High-end nail and lash studios' },
  { id: 'eucalyptus', name: 'Eucalyptus', niche: 'Massage and Day Spas', blurb: 'Bright and airy: your photo opens into a smooth curve, and each treatment sits on a polished river stone with its time.', bestFor: 'Massage therapists and day spas' },
  { id: 'frosted', name: 'Frosted', niche: 'Beauty Consultants', blurb: 'Your photo full screen with a frosted glass panel over it and an iridescent edge that slowly travels around the glass.', bestFor: 'Beauty sellers and influencers' },
  // ---- Vocalist collection (singers)
  { id: 'voiceprint', name: 'Voiceprint', niche: 'DJs and Musicians', blurb: 'A black-and-white portrait with your voice drawn across it as a waveform. Press play and it sings while the wave moves.', bestFor: 'Singers and session vocalists' },
  { id: 'lyricbook', name: 'Lyric Book', niche: 'DJs and Musicians', blurb: 'A page from your songwriting notebook with your polaroid taped on. Press Sing it and each word lights up as it is sung.', bestFor: 'Singer-songwriters' },
  { id: 'vocalrange', name: 'Range', niche: 'DJs and Musicians', blurb: 'A glowing piano-roll range chart. Press any note to hear it sung, or run the whole scale.', bestFor: 'Vocalists, vocal coaches and choirs' },
  { id: 'spotlight', name: 'Spotlight', niche: 'DJs and Musicians', blurb: 'A follow-spot sweeps a dark stage and finds you. Your setlist taped to the floor is the contact buttons.', bestFor: 'Live singers and wedding vocalists' },
  { id: 'nowplaying', name: 'Now Playing', niche: 'DJs and Musicians', blurb: 'A music player where your photo is the cover art. Play sings a line about you, with Book, Stream and Share tabs.', bestFor: 'Singers and recording artists' },
  // ---- Saxophone collection (saxophonists)
  { id: 'midnightset', name: 'Midnight Set', niche: 'DJs and Musicians', blurb: 'Hands on a gold saxophone fill the card behind a thin gold frame. Mother-of-pearl sax keys are your contact buttons, and each plays a note.', bestFor: 'Saxophonists and horn players' },
  { id: 'velvetroom', name: 'Velvet Room', niche: 'DJs and Musicians', blurb: 'A saxophone photo crowns an oxblood velvet card, with a big gold curve, your portrait in a gold medallion and pearl sax keys.', bestFor: 'Wedding and event saxophonists' },
  { id: 'blacktie', name: 'Black Tie', niche: 'DJs and Musicians', blurb: 'An engraved invitation on black card stock: double gold border, a saxophone in an arched window and an RSVP row of contacts.', bestFor: 'Saxophonists for galas and weddings' },
  // ---- Band collection (worship bands and ministry groups)
  { id: 'reverb', name: 'Reverb', niche: 'Worship Leaders and Ministries', blurb: 'Your band name repeats and fades like an echo while sound rings pulse out from your logo, in deep color with a glowing accent.', bestFor: 'Worship bands and worship nights' },
  { id: 'selah', name: 'Selah', niche: 'Worship Leaders and Ministries', blurb: 'Warm light pours in over your band name in script, with your verse set in a deep band between two big curves.', bestFor: 'Church worship teams and choirs' },
  { id: 'admitone', name: 'Admit One', niche: 'Worship Leaders and Ministries', blurb: 'Your band photo under stage lights and a concert ticket with your name on it. Your set list reads as ticket stubs.', bestFor: 'Youth worship bands and conferences' },
  { id: 'linernotes', name: 'Liner Notes', niche: 'Worship Leaders and Ministries', blurb: 'An album booklet: your logo as the cover art, your ministry listed like credits and your verse as the special thanks.', bestFor: 'Worship bands with music out' },
  { id: 'coverstory', name: 'Cover Story', niche: 'Speakers, Coaches and Authors', blurb: 'A magazine cover: a blush book spine, your logo as the masthead, a black and white photo with your motto as a cover line and your name on a black band.', bestFor: 'Speakers, life coaches and authors' },
  { id: 'backcover', name: 'Back Cover', niche: 'Speakers, Coaches and Authors', blurb: 'The back of your book: a short blurb, a framed author photo with a colored shadow and your logo on the black band.', bestFor: 'Authors and coaches with a book' },
  { id: 'fullfeature', name: 'Full Feature', niche: 'Speakers, Coaches and Authors', blurb: 'A full-bleed black and white portrait with your name set huge across the bottom, like a magazine feature.', bestFor: 'Keynote speakers and personal brands' },
  { id: 'colorblock', name: 'Color Block', niche: 'Speakers, Coaches and Authors', blurb: 'A solid accent block with your name stacked in poster type over an arched photo, and your titles on a black band.', bestFor: 'Bold coaches and motivational speakers' },
  { id: 'signedprint', name: 'Signed Print', niche: 'Speakers, Coaches and Authors', blurb: 'A framed print with a colored offset shadow and your name signed across it in script.', bestFor: 'Life coaches and authors' },
  { id: 'proofsheet', name: 'Proof Sheet', niche: 'Speakers, Coaches and Authors', blurb: "A photographer's film strip with your best frame circled in grease pencil.", bestFor: 'Creative coaches and media personalities' },
  // ---- Farmasi collection (direct sellers): her line
  { id: 'rougeedit',    name: 'Rouge Edit',     niche: 'Beauty Consultants', blurb: 'A wine and gold magazine cover with your name in italic, a pull quote and a table of contents.', bestFor: 'Farmasi leaders, top beauty sellers' },
  { id: 'blushatelier', name: 'Blush Atelier',  niche: 'Beauty Consultants', blurb: 'An oval cameo portrait, a signed seal and your first name in script.', bestFor: 'New beauty sellers, makeup artists' },
  { id: 'noirlash',     name: 'Noir Lash',      niche: 'Beauty Consultants', blurb: 'Stacked bold type, a slanted photo cut and a scrolling hot pink tape.', bestFor: 'Lash and makeup sellers, TikTok recruiters' },
  { id: 'botanical',    name: 'Botanical',      niche: 'Beauty Consultants', blurb: 'Sage and leaf sprigs around your photo, with an ingredients label for your tagline.', bestFor: 'Skincare and wellness sellers' },
  // ---- Farmasi collection: his line
  { id: 'blacklabel',   name: 'Black Label',    niche: "Men's Grooming", blurb: 'A luxury cologne box: gold corners, a monogram crest and a scent-notes bar.', bestFor: 'Men selling fragrance and grooming, team leaders' },
  { id: 'barberclub',   name: 'Barber Club',    niche: "Men's Grooming", blurb: 'Barber-pole stripes, a round portrait badge, ticket-stub links and a chair menu.', bestFor: 'Barbers who sell, beard-care sellers' },
  { id: 'copperforge',  name: 'Copper Forge',   niche: "Men's Grooming", blurb: 'A copper blueprint cover, heavy condensed type and a spec sheet.', bestFor: 'Tradesmen, gym owners, practical sellers' },
  { id: 'cedarsmoke',   name: 'Cedar and Smoke', niche: "Men's Grooming", blurb: 'Wood grain, drifting smoke and a fragrance pyramid of top, heart and base notes.', bestFor: 'Fragrance lovers, mature customers' },
  { id: 'voltsport',    name: 'Volt Sport',     niche: "Men's Grooming", blurb: 'Volt green with speed stripes, a giant italic GO and an AM and PM routine.', bestFor: 'Gym guys, coaches, young recruiters' },
  // ---- Bling collection (jewelry and accessory sellers)
  { id: 'velvetnoir',   name: 'Velvet Noir',         niche: 'Jewelry and Accessory Sellers', blurb: 'Black velvet, a rose-gold ring around your photo and your name in shimmering foil.', bestFor: 'Jewelry consultants, evening and luxury pieces' },
  { id: 'blushsatin',   name: 'Blush Satin',         niche: 'Jewelry and Accessory Sellers', blurb: 'Rippling pink satin and an arched portrait framed like a boudoir mirror.', bestFor: 'Jewelry and accessory sellers, soft and feminine brands' },
  { id: 'rubygloss',    name: 'Ruby Gloss',          niche: 'Jewelry and Accessory Sellers', blurb: 'A full-bleed portrait cut on a slant with lipstick-red gloss buttons.', bestFor: 'Bold sellers, team leaders, live-sale hosts' },
  { id: 'champtoast',   name: 'Champagne Toast',     niche: 'Jewelry and Accessory Sellers', blurb: 'Champagne bubbles rise behind a gold oval portrait and your first name in script.', bestFor: 'Party-plan hosts, celebration sellers' },
  { id: 'amethyst',     name: 'Amethyst After Dark', niche: 'Jewelry and Accessory Sellers', blurb: 'Your photo cut like a gemstone, with sparkles twinkling around it.', bestFor: 'Night-out looks, statement jewelry' },
  { id: 'leopard',      name: 'Leopard Luxe',        niche: 'Jewelry and Accessory Sellers', blurb: 'A leopard print band and a side-by-side editorial layout.', bestFor: 'Fashion-forward sellers, accessory boutiques' },
  { id: 'pearlstrand',  name: 'Pearl Strand',        niche: 'Jewelry and Accessory Sellers', blurb: 'A pearl necklace drapes over a round portrait on soft iridescent white.', bestFor: 'Classic and bridal jewelry, timeless brands' },
  { id: 'vanitylights', name: 'Vanity Lights',       niche: 'Jewelry and Accessory Sellers', blurb: 'A Hollywood dressing-room mirror with glowing bulbs around your photo.', bestFor: 'Glam sellers, makeup and jewelry bundles' },
  // ---- OKUNAMI Studio (custom cards only; set up from a client's brand brief)
  { id: 'studio', name: 'Studio Custom', hidden: true, blurb: 'A custom card built from your brand brief: hero, pattern, divider and motion set for you.', bestFor: 'OKUNAMI Studio clients' },
  { id: 'sheet',      name: 'Profile Sheet',     niche: 'Beauty', blurb: 'Full photo with a white panel that slides up over it, like a phone contact card.', bestFor: 'Med spas, salons, any owner' },
  { id: 'monostudio', name: 'Monochrome Studio', niche: 'Creative', blurb: 'Black-and-white portrait, a huge name over it and a numbered link list.', bestFor: 'Designers, stylists, luxury brands' },
  { id: 'intro',      name: 'Video Intro',       niche: 'Professional', blurb: 'A short intro video up top, then one clear booking button.', bestFor: 'Coaches, consultants, pastors' },
  { id: 'duotone',    name: 'Duotone',           niche: 'Fitness', blurb: 'Your photo in two brand colors with a bold condensed name.', bestFor: 'Trainers, barbers, youth ministries' },
  { id: 'trust',      name: 'Trust Builder',     niche: 'Home services', blurb: 'Reviews, credentials and clear prices, built to earn the call.', bestFor: 'Inspectors, contractors, clinics' },
  { id: 'local',      name: 'Local',             niche: 'Food and shops', blurb: 'A map with your pin, hours and one-tap directions.', bestFor: 'Cafes, restaurants, shops' },
  { id: 'menu',       name: 'Service Menu',      niche: 'Beauty', blurb: 'Swipeable service cards with prices and a booking button.', bestFor: 'Salons, nails, barbers, spas' },
  { id: 'status',     name: 'Live Status',       niche: 'Home services', blurb: 'An availability badge, hours and service area up front.', bestFor: 'Mobile notaries, cleaners, handymen' },
  { id: 'chat',       name: 'Conversation',      niche: 'Professional', blurb: 'Your card as a text thread with quick replies and a message box.', bestFor: 'Travel agents, creators, assistants' },
  { id: 'spalinen', name: 'Linen and Oil', niche: 'Massage and Day Spas', blurb: 'Ivory linen, a fine double-ring monogram or your logo, and a calm treatment menu.', bestFor: 'Massage therapists and day spas' },
  { id: 'spahotstone', name: 'Hot Stone', niche: 'Massage and Day Spas', blurb: 'Warm basalt with a stack of heated stones and rising steam, and a glossy gold book button.', bestFor: 'Massage therapists and day spas' },
  { id: 'spaeuca', name: 'Eucalyptus Branch', niche: 'Massage and Day Spas', blurb: 'Sage and cream with a hand-drawn eucalyptus branch sweeping behind your logo.', bestFor: 'Massage therapists and day spas' },
  { id: 'spamarble', name: 'Marble and Brass', niche: 'Massage and Day Spas', blurb: 'White marble veining and a brushed-brass medallion, like a luxury treatment room.', bestFor: 'Massage therapists and day spas' },
  { id: 'spaonyx', name: 'Onyx and Gold', niche: 'Massage and Day Spas', blurb: 'Black and gold foil inside a fine double frame, five-star hotel spa.', bestFor: 'Massage therapists and day spas' },
  { id: 'spablush', name: 'Blush Glow', niche: 'Massage and Day Spas', blurb: 'Blush and rose with a glossy oil-drop orb, a script name and candy gloss buttons.', bestFor: 'Massage therapists and day spas' },
  { id: 'spabordeaux', name: 'Bordeaux Silk', niche: 'Massage and Day Spas', blurb: 'Deep wine silk with satin folds and a champagne-foil monogram in a diamond frame.', bestFor: 'Massage therapists and day spas' },
  { id: 'spawashi', name: 'Washi', niche: 'Massage and Day Spas', blurb: 'Zen paper, an ink brush circle and a red seal with your initial.', bestFor: 'Massage therapists and day spas' },
  { id: 'sparecovery', name: 'Recovery Issue', niche: 'Massage and Day Spas', blurb: 'A wellness magazine cover: your first name in oversized type, thin rules and a rust accent.', bestFor: 'Massage therapists and day spas' },
  { id: 'spahinoki', name: 'Hinoki Wood', niche: 'Massage and Day Spas', blurb: 'Warm cedar wood grain and cream, like a Nordic sauna.', bestFor: 'Massage therapists and day spas' },
  // ---- Wellness collection (wellness and network-marketing sellers)
  { id: 'freshleaf', name: 'Fresh Leaf', niche: 'Wellness Sellers', blurb: 'A round photo on a glowing lime disk with a leaf, your logo up top and candy gloss shop and join buttons.', bestFor: 'Wellness, supplement and patch sellers' },
  { id: 'forestband', name: 'Forest Band', niche: 'Wellness Sellers', blurb: 'A deep green header on a big smooth curve, your logo in white and a round photo with a lime ring.', bestFor: 'Wellness distributors and teams' },
  { id: 'thepack', name: 'The Pack', niche: 'Wellness Sellers', blurb: 'Bold green shapes like product packaging over a photo window, a #hashtag, your name and a green band.', bestFor: 'Product sellers who want the card to look like the product' },
  { id: 'executive', name: 'Executive', niche: 'Wellness Sellers', blurb: 'A serif name beside a small round photo, thin lime rule and lots of white space.', bestFor: 'Team leaders and founders' },
  { id: 'limeglass', name: 'Lime Glass', niche: 'Wellness Sellers', blurb: 'Soft lime light, a framed photo and your name on frosted glass.', bestFor: 'Wellness and beauty sellers' },
  // ---- Wellness Duo collection (wellness sellers, couples and partners)
  { id: 'wdlounge', name: 'Lounge', niche: 'Wellness Sellers', blurb: 'A gold-framed photo, an elegant serif name with a script ampersand and gold gloss buttons.', bestFor: 'Couples and partners who sell together' },
  { id: 'wdduo', name: 'Duo', niche: 'Wellness Sellers', blurb: 'A deep green slanted header over your photo and a contact row with round WhatsApp, Call, Text and Email buttons.', bestFor: 'Sellers who want people to reach them in one press' },
  { id: 'wdseal', name: 'Gold Seal', niche: 'Wellness Sellers', blurb: 'A round photo inside a slowly turning engraved ring with your brand name, and buttons stacked as a clean list.', bestFor: 'Team leaders and established distributors' },
  { id: 'wdcurve', name: 'Script Curve', niche: 'Wellness Sellers', blurb: 'A wide photo, a smooth accent curve and your name stacked big with a script ampersand.', bestFor: 'Couples, duos and fresh modern brands' },
  { id: 'wgeditorial', name: 'Editorial', niche: 'Wellness Sellers', blurb: 'A full photo fading into the page and your name set big underneath.', bestFor: 'Sellers with a great photo' },
  { id: 'wgspotlight', name: 'Spotlight', niche: 'Wellness Sellers', blurb: 'A deep green slanted header, your name in white over the photo and an accent bar.', bestFor: 'Solo distributors who want a bold first look' },
  { id: 'wgpolaroid', name: 'Polaroid', niche: 'Wellness Sellers', blurb: 'A tilted instant print with tape, your first name in script and a serif name.', bestFor: 'Friendly, personal sellers' },
  { id: 'wgarch', name: 'Garden Arch', niche: 'Wellness Sellers', blurb: 'An arch portrait with an offset accent outline and round pill buttons.', bestFor: 'Wellness and beauty sellers' },
  { id: 'wgbold', name: 'Bold Type', niche: 'Wellness Sellers', blurb: 'Your first name set tall down the side of the photo and app-style round buttons.', bestFor: 'Modern sellers with a short first name' },
  { id: 'wgglass', name: 'Glass Garden', niche: 'Wellness Sellers', blurb: 'A full photo with your name on a frosted glass panel.', bestFor: 'Sellers who want a soft, premium look' },
  // ---- Daylight collection (light designs for photographers and creative founders)
  { id: 'dllens', name: 'Daylight Lens', niche: 'Photo and Video', blurb: 'Your photo inside a lens barrel with rim text, an exposure line and a bold Save button.', bestFor: 'Photographers, videographers' },
  { id: 'dlsheet', name: 'Grease Pencil', niche: 'Photo and Video', blurb: 'A contact sheet with your frame circled in grease pencil, "this one!", and big stacked type.', bestFor: 'Photographers, creative studios' },
  { id: 'dlcover', name: 'Newsstand', niche: 'Photo and Video', blurb: 'You on the cover of your own magazine: masthead, cover lines from your services and a big name.', bestFor: 'Personal brands, founders, creators' },
  { id: 'dlglass', name: 'Sunset Glass', niche: 'Photo and Video', blurb: 'Frosted glass panels over a warm sunset gradient with glossy white buttons.', bestFor: 'Creators, founders, beauty and lifestyle' },
  { id: 'dlswiss', name: 'Poster Grid', niche: 'Photo and Video', blurb: 'Swiss poster type on a strict grid, your photo in a color block and a numbered services list.', bestFor: 'Designers, agencies, web developers' },
  { id: 'dlgallery', name: 'Gallery Wall', niche: 'Photo and Video', blurb: 'Your portrait framed and matted on a lit gallery wall, with a museum placard.', bestFor: 'Photographers, artists, galleries' },
  { id: 'dlbrowser', name: 'Browser Window', niche: 'Photo and Video', blurb: 'The card inside a browser window with tabs, and your roles typing out beside your photo.', bestFor: 'Web developers, designers, tech founders' },
  { id: 'dlcandy', name: 'Candy Gloss', niche: 'Photo and Video', blurb: 'A glossy gradient frame around your photo and big candy gloss buttons.', bestFor: 'Creators, beauty, bold personal brands' },
  { id: 'dllive', name: 'Live View', niche: 'Photo and Video', blurb: 'A camera screen that locks focus on your face, then a clean sheet slides up with everything else.', bestFor: 'Photographers, videographers' },
  { id: 'dlprints', name: 'Instant Wall', niche: 'Photo and Video', blurb: 'Instant prints taped to a white wall with handwritten captions.', bestFor: 'Photographers, family and wedding shooters' },
  { id: 'dlstamp', name: 'Postage Stamp', niche: 'Photo and Video', blurb: 'Your portrait as a perforated stamp on an airmail envelope, postmarked with your town.', bestFor: 'Photographers, travel, local businesses' },
  { id: 'dltiles', name: 'Color Tiles', niche: 'Photo and Video', blurb: 'An app-style tile grid: your photo, your name and every way to reach you on one screen.', bestFor: 'Busy owners, creators, anyone who wants fast contact' },
  { id: 'dlhorizon', name: 'Horizon Curve', niche: 'Photo and Video', blurb: 'A warm color band that sweeps into a big smooth curve over your round photo.', bestFor: 'Founders, coaches, modern brands' },
];

/* ------------------------------------------------------------ 1 Editorial Cover */
function Cover() {
  const { data } = useCard();
  return (
    <div className="tpl tpl-cover">
      <header className="cover__hero">
        <Photo className="cover__img" />
        <div className="cover__fade" {...el('pageBg')} />
        <div className="cover__id">
          {data.credentials && <span className="fc-kicker" {...el('accentDetail')}>{data.credentials}</span>}
          <Name split className="cover__name" />
        </div>
      </header>
      <div className="pad stack">
        <div><Title withCreds={false} /><Business /></div>
        <div className="row"><SaveBtn /><ShareBtn iconOnly /><QrBtn iconOnly /></div>
        <hr {...el('dividers')} />
        <Highlights variant="numbered" />
        {data.bookingUrl && <Btn variant="secondary" block href={webHref(data.bookingUrl)} icon={<CalendarDays size={18} />}>Book your appointment</Btn>}
        <LocationCard variant="text" />
        <SocialLinks variant="pills" />
        <Crisis />
      </div>
      <Dock />
    </div>);
}

/* ------------------------------------------------------------ 2 Sanctuary Arch */
function Arch() {
  const { data } = useCard();
  return (
    <div className="tpl tpl-arch">
      <div className="pad stack center">
        <div className="arch__top"><Logo className="arch__logo" /></div>
        <div className="arch__frame" {...el('cardBg')}><Photo className="arch__img" /></div>
        <div className="stack-sm center">
          <Name className="arch__name" />
          <Title className="arch__title" />
          {data.business && <p className="arch__rule"><span {...el('accentDetail')} /><b {...el('accentDetail')}>{data.business}</b><span {...el('accentDetail')} /></p>}
        </div>
        <div className="stack-sm full">
          {data.bookingUrl && <Btn variant="primary" block href={webHref(data.bookingUrl)} icon={<CalendarDays size={19} />}>Book an appointment</Btn>}
          <SaveBtn variant={data.bookingUrl ? 'secondary' : 'primary'} />
          <div className="row"><ShareBtn className="grow" /><QrBtn className="grow" /></div>
        </div>
        <div className="full"><Highlights variant="grid" /></div>
        <div className="full"><LocationCard variant="map" /></div>
        <div className="full"><SocialLinks variant="icons" title="" /></div>
        <div className="full"><Crisis /></div>
      </div>
      <Dock />
    </div>);
}

/* ------------------------------------------------------------ 3 Clinic Header */
function Header() {
  const { data } = useCard();
  const acts = useContactActions().slice(0, 4);
  return (
    <div className="tpl tpl-header">
      <header className="hdr__band" {...el('heroBand')}>
        <Logo className="hdr__logo" />
        <span className="hdr__biz">{data.business || 'Your business'}</span>
      </header>
      <div className="pad stack hdr__body">
        <div className="hdr__ph"><Photo className="hdr__img" />{data.credentials && <span className="hdr__badge" {...el('iconBg')}><span {...el('icons')}>{data.credentials}</span></span>}</div>
        <div><Name /><Title withCreds={false} />{data.tagline && <p className="fc-sub" {...el('caption')}>{data.tagline}</p>}</div>
        {acts.length > 0 && <div className="hdr__quick">{acts.map((a) => (
          <a key={a.key} href={a.href} {...(/^https?:/.test(a.href) ? { target: '_blank', rel: 'noopener' } : {})} {...el('cardBg')}>
            <span {...el('icons')}>{a.icon}</span><span {...el('body')}>{a.label}</span></a>))}</div>}
        <div className="row"><SaveBtn /><ShareBtn iconOnly /><QrBtn iconOnly /></div>
        <Highlights variant="chips" />
        <SocialLinks variant="rows" title="More ways to connect" />
        <Crisis />
        <Footer />
      </div>
    </div>);
}

/* ------------------------------------------------------------ 4 Business Card */
function BizCard() {
  const { data } = useCard();
  return (
    <div className="tpl tpl-biz">
      <div className="pad stack">
        <div className="biz__card" {...el('heroBand')}>
          <Logo className="biz__wm" />
          <div className="biz__top"><Photo className="biz__img" /><Logo className="biz__logo" /></div>
          <div className="biz__id">
            <span className="biz__name">{data.fullName || 'Your Name'}</span>
            <span className="biz__role">{[data.credentials, data.jobTitle].filter(Boolean).join(' · ')}</span>
            <span className="biz__org">{data.business}</span>
          </div>
        </div>
        <div className="row"><SaveBtn /><QrBtn /><ShareBtn iconOnly /></div>
        <h2 className="fc-eyebrow" {...el('caption')}>Contact</h2>
        <ContactList />
        <Highlights variant="rows" />
        <SocialLinks variant="rows" title="Follow" />
        <Crisis />
      </div>
    </div>);
}

/* ------------------------------------------------------------ 5 App Profile */
function AppProfile() {
  const { data } = useCard();
  return (
    <div className="tpl tpl-app">
      <div className="pad stack">
        <header className="app__head">
          <div className="app__av"><Photo className="app__img" /><Logo className="app__badge" /></div>
          <div className="app__id"><Name className="app__name" /><Title /><Business /></div>
        </header>
        {data.bookingUrl && (
          <a className="app__book" href={webHref(data.bookingUrl)} target="_blank" rel="noopener" {...el('heroBand')}>
            <span className="fc-kicker">{data.tagline || 'New and returning clients'}</span>
            <span className="app__bookh">Book your<br />appointment</span>
            <span className="app__pill" {...el('accentDetail')}>Choose a time <Arrow size={16} /></span>
          </a>)}
        <div className="app__acts"><SaveBtn block={false} label="Save" /><ShareBtn /><QrBtn /></div>
        <Highlights variant="plain" />
        <ContactList />
        <SocialLinks variant="pills" />
        <Crisis />
      </div>
    </div>);
}

/* ------------------------------------------------------------ 6 Side Rail */
function Rail() {
  const { data, actions } = useCard();
  const acts = useContactActions().slice(0, 4);
  return (
    <div className="tpl tpl-rail">
      <nav className="rail__bar" aria-label="Quick actions" {...el('heroBand')}>
        <Logo className="rail__logo" />
        {acts.map((a) => <a key={a.key} href={a.href} {...(/^https?:/.test(a.href) ? { target: '_blank', rel: 'noopener' } : {})}>{a.icon}<span>{a.label}</span></a>)}
        <button type="button" onClick={actions.share}><ShareGlyph /><span>Share</span></button>
        <span className="rail__vert">{data.business}</span>
      </nav>
      <div className="rail__main stack">
        <Photo className="rail__img" />
        <div><Name split /><Title /></div>
        {data.tagline && <p className="fc-sub" {...el('body')}>{data.tagline}</p>}
        <SaveBtn />
        <QrBtn />
        <Highlights variant="plain" />
        <LocationCard variant="text" />
        <SocialLinks variant="text" title="Online" />
        <Crisis />
      </div>
    </div>);
}

/* ------------------------------------------------------------ 7 Radial Dial */
function Radial() {
  const { actions } = useCard();
  const acts = useContactActions().slice(0, 4);
  const ring = [...acts.map((a) => ({ ...a, onClick: undefined as undefined | (() => void) })),
    { key: 'qr', label: 'QR code', href: '', icon: null, onClick: actions.qr },
    { key: 'share', label: 'Share', href: '', icon: null, onClick: actions.share }].slice(0, 6);
  return (
    <div className="tpl tpl-radial">
      <div className="radial__stage">
        <div className="radial__ring" {...el('dividers')} />
        <div className="radial__photo" {...el('accentDetail')}><Photo className="radial__img" /></div>
        {ring.map((r, i) => {
          const ang = (180 + i * (360 / ring.length)) * Math.PI / 180;
          const style = { left: `calc(50% + ${Math.cos(ang) * 138}px)`, top: `calc(50% + ${Math.sin(ang) * 138}px)` };
          const content = <><span className="radial__dot" {...el('cardBg')}><span {...el('icons')}>{r.icon ?? (r.key === 'qr' ? <QrGlyph /> : <ShareGlyph />)}</span></span><span className="radial__lbl" {...el('body')}>{r.label}</span></>;
          return r.onClick
            ? <button key={r.key} type="button" className="radial__btn" style={style} onClick={r.onClick}>{content}</button>
            : <a key={r.key} className="radial__btn" style={style} href={r.href} {...(/^https?:/.test(r.href) ? { target: '_blank', rel: 'noopener' } : {})}>{content}</a>;
        })}
      </div>
      <div className="pad stack center">
        <Name /><Title />
        <SaveBtn />
        <div className="full"><Highlights variant="carousel" /></div>
        <div className="full"><SocialLinks variant="pills" title="" /></div>
        <div className="full"><LocationCard /></div>
        <div className="full"><Crisis /></div>
      </div>
    </div>);
}
function QrGlyph() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3M21 21h-4v-4" /></svg>; }
function ShareGlyph() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>; }

/* ------------------------------------------------------------ 8 Swiss Type */
function Swiss() {
  const { data, actions } = useCard();
  const acts = useContactActions();
  const rows = [{ key: 'save', label: 'Save contact', onClick: actions.save, href: '' }, ...acts.map((a) => ({ ...a, onClick: undefined as undefined | (() => void) })), { key: 'share', label: 'Share this card', onClick: actions.share, href: '' }, { key: 'qr', label: 'QR code', onClick: actions.qr, href: '' }];
  return (
    <div className="tpl tpl-swiss">
      <div className="pad stack">
        <div className="swiss__meta" {...el('caption')}><Logo className="swiss__logo" />{[data.address.city, data.address.region].filter(Boolean).join(', ') || data.business}</div>
        <hr className="swiss__bar" {...el('name')} />
        <h1 className="swiss__name" {...el('name')}>{(data.fullName || 'Your Name').split(' ').map((w, i) => <span key={i}>{w}<br /></span>)}<i {...el('accentDetail')}>.</i></h1>
        <div className="swiss__intro"><Photo className="swiss__img" /><div><Title /><p className="fc-sub" {...el('body')}>{data.business}</p>{data.tagline && <p className="fc-sub" {...el('caption')}>{data.tagline}</p>}</div></div>
        <ol className="swiss__acts" {...el('dividers')}>
          {rows.map((r, i) => {
            const inner = <><span className="swiss__n" {...el('accentDetail')}>{String(i + 1).padStart(2, '0')}</span><span className="swiss__l">{r.label}</span><Arrow size={20} /></>;
            return <li key={r.key} className={i === 0 ? 'is-first' : ''} {...(i === 0 ? el('btnPrimaryBg') : {})}>{r.onClick
              ? <button type="button" onClick={r.onClick}>{inner}</button>
              : <a href={r.href} {...(/^https?:/.test(r.href) ? { target: '_blank', rel: 'noopener' } : {})}>{inner}</a>}</li>;
          })}
        </ol>
        <Highlights variant="swiss" />
        <SocialLinks variant="text" title="Online" />
        <Crisis />
      </div>
    </div>);
}

/* ------------------------------------------------------------ 9 Bento Grid */
function Bento() {
  const { data, actions } = useCard();
  const acts = useContactActions();
  const call = acts.find((a) => a.key === 'call'), wa = acts.find((a) => a.key === 'wa');
  return (
    <div className="tpl tpl-bento">
      <div className="pad stack">
        <div className="bento">
          <div className="b-photo" {...el('cardBg')}><Photo className="bento__img" /></div>
          <div className="b-name" {...el('heroBand')}><span className="bento__name">{data.fullName || 'Your Name'}</span><span className="fc-kicker">{data.credentials}</span></div>
          <div className="b-logo" {...el('cardBg')}><Logo className="bento__logo" /><span {...el('body')}>{data.business}</span></div>
          <button type="button" className="b-save" onClick={actions.save} {...el('btnPrimaryBg')}><span {...el('btnPrimaryText')}>Save contact</span></button>
          {data.bookingUrl && <a className="b-book" href={webHref(data.bookingUrl)} target="_blank" rel="noopener" {...el('accentDetail')}><span><small>{data.tagline || 'Book online'}</small><b>Book your<br />appointment</b></span><span className="b-go"><Arrow size={22} /></span></a>}
          {call && <a className="b-sm" href={call.href} {...el('cardBg')}><span {...el('icons')}>{call.icon}</span><span {...el('body')}>Call</span></a>}
          {wa && <a className="b-sm" href={wa.href} target="_blank" rel="noopener" {...el('cardBg')}><span {...el('icons')}>{wa.icon}</span><span {...el('body')}>WhatsApp</span></a>}
          {data.hasLocation && addressLine(data.address) && <a className="b-map" href={mapsHref(data.address)} target="_blank" rel="noopener" {...el('iconBg')}><b {...el('body')}>{data.address.city || 'Visit us'}</b><small {...el('caption')}>{data.address.street}</small><span {...el('links')}>Get directions</span></a>}
          {data.highlights.length > 0 && <div className="b-hl" {...el('cardBg')}><small {...el('caption')}>{data.highlightsTitle}</small>{data.highlights.slice(0, 4).map((h) => <span key={h.id} {...el('body')}>{h.title}</span>)}</div>}
          <button type="button" className="b-sm b-dark" onClick={actions.share} {...el('heroBand')}>Share</button>
          <button type="button" className="b-sm b-dark" onClick={actions.qr} {...el('heroBand')}>QR code</button>
          {data.website && <a className="b-wide" href={webHref(data.website)} target="_blank" rel="noopener" {...el('cardBg')}><span {...el('body')}>{prettyUrl(data.website)}</span><span {...el('icons')}><Arrow /></span></a>}
        </div>
        <SocialLinks variant="icons" title="" />
        <Crisis />
      </div>
    </div>);
}

/* ------------------------------------------------------------ 10 Care Journey */
function Journey() {
  const { data, actions } = useCard();
  const acts = useContactActions();
  const steps: { title: string; body: string; btns: ReactElement[] }[] = [
    { title: 'Save my contact', body: 'Keep us in your phone so you can reach us any time.', btns: [<SaveBtn key="s" block={false} />, <ShareBtn key="sh" iconOnly />, <QrBtn key="q" iconOnly />] },
  ];
  if (data.bookingUrl) steps.push({ title: 'Book a visit', body: data.highlights.map((h) => h.title).join(', ') || 'Pick a time that works for you.', btns: [<Btn key="b" variant="primary" href={webHref(data.bookingUrl)} icon={<CalendarDays size={16} />}>Book online</Btn>] });
  if (data.hasLocation && addressLine(data.address)) steps.push({ title: 'Come see us', body: addressLine(data.address), btns: [<Btn key="d" variant="primary" href={mapsHref(data.address)}>Directions</Btn>, ...(acts.find((a) => a.key === 'call') ? [<Btn key="c" href={acts.find((a) => a.key === 'call')!.href}>Call</Btn>] : [])] });
  const wa = acts.find((a) => a.key === 'wa');
  steps.push({ title: 'Stay connected', body: 'Questions before your visit? Send a message any time.', btns: [...(wa ? [<Btn key="w" href={wa.href} icon={wa.icon}>WhatsApp</Btn>] : []), <Btn key="sh" onClick={actions.share}>Share</Btn>] });
  return (
    <div className="tpl tpl-journey">
      <div className="pad stack">
        <header className="jr__head"><Photo className="jr__img" /><div className="jr__id"><Logo className="jr__logo" /><Name /><Title /></div></header>
        {data.tagline && <p className="jr__welcome" {...el('iconBg')}><span {...el('body')}>{data.tagline}</span></p>}
        <h2 className="fc-eyebrow" {...el('caption')}>Your path to {data.business ? data.business.split(' ')[0] : 'us'}</h2>
        <ol className="jr__steps">{steps.map((s, i) => (
          <li key={s.title}>
            <span className="jr__n" {...el('heroBand')}>{i + 1}</span>
            <div className="stack-sm"><b className="jr__t" {...el('name')}>{s.title}</b><p {...el('caption')}>{s.body}</p><div className="row wrap">{s.btns}</div></div>
          </li>))}</ol>
        <SocialLinks variant="pills" />
        <Crisis />
      </div>
    </div>);
}

export const TEMPLATE_COMPONENTS: Record<TemplateId, () => ReactElement> = {
  studio: Studio,
  cover: Cover, arch: Arch, header: Header, bizcard: BizCard, app: AppProfile,
  rail: Rail, radial: Radial, swiss: Swiss, bento: Bento, journey: Journey,
  tech: Tech, realestate: RealEstate, photo: PhotoLayout, foodtruck: FoodTruck, apparel: Apparel,
  mechanic: Mechanic, handyman: Handyman, esthetics: Esthetics, creator: Creator, retail: Retail,
  barber: Barber, church: Church, fitness: Fitness, advisor: Advisor, bistro: Bistro, stage: Stage,
  quantum: Quantum, terminal: Terminal, cyber: Cyber, aurora: Aurora, radar: Radar, circuit: Circuit, blueprint: Blueprint,
  velvet: Velvet, fade: Fade, oldschool: OldSchool, blush: Blush, vanity: Vanity, silk: Silk, gloss: Gloss,
  marquee: Marquee, passport: Passport, estate: Estate, garden: Garden, scoreboard: Scoreboard, signature: Signature,
  hologram: Hologram, mission: Mission, poster: Poster, liquid: Liquid, starfield: Starfield, cmdk: Cmdk, synthwave: Synthwave,
  pole: Pole, goldleaf: GoldLeaf, lash: Lash, rosegold: RoseGold, swatch: Swatch, nowserving: NowServing, perfume: Perfume,
  vinyl: Vinyl, boarding: Boarding, recipe: Recipe, toolbelt: Toolbelt, stained: Stained, trading: Trading,
  turntable: Turntable, waveform: Waveform, confetti: Confetti, invitation: Invitation, monogram: Monogram, inbox: Inbox, planner: Planner,
  razor: Razor, chalkboard: Chalkboard, neonsign: NeonSign, clipper: Clipper, growth: Growth, polish: Polish, shimmer: Shimmer, tips: Tips,
  blowout: Blowout, stations: Stations, magazine: Magazine, stones: Stones, lotus: Lotus, bamboo: Bamboo,
  casefile: CaseFile, contactsheet: ContactSheet, flash: Flash, orderticket: OrderTicket, hangtag: HangTag, bag: Bag, postcard: Postcard,
  floorplan: FloorPlan, ledger: Ledger, hymnboard: HymnBoard, cluster: Cluster, stopwatch: Stopwatch, diner: Diner, yardsign: YardSign,
  santuario: Santuario, celestial: Celestial, vitral: Vitral, frecuencia: Frecuencia, constelacion: Constelacion, escenario: Escenario, salmo: Salmo,
  halo: Halo, leaf: Leaf, coversplit: CoverSplit, plum: Plum, neonpulse: NeonPulse, roseglass: RoseGlass, swatchbar: SwatchBar,
  runway: Runway, silkcurve: SilkCurve, boldblock: BoldBlock, sunset: Sunset, glamrail: GlamRailLeaf,
  aperture: Aperture, viewfinder: Viewfinder, lensring: LensRing, rangefinder: Rangefinder, safelight: Safelight, carbonpro: CarbonPro, modedial: ModeDial, pianoblack: PianoBlack, filmstrip: FilmStrip, softbox: Softbox,
  railbleed: GlamRailBleed, railcircle: GlamRailCircle, railarch: GlamRailArch, railoval: GlamRailOval, railmark: GlamRailMark, railblob: GlamRailBlob,
  noir: Noir, coastal: Coastal, edit: Edit, crest: Crest, swissgrid: SwissGrid, merlot: Merlot, linen: Linen, roofline: Roofline, agentprofile: AgentProfile,
  topplate: TopPlate, focuslock: FocusLock, seamless: Seamless, playback: Playback,
  goldring: GoldRing, redgrip: RedGrip, tracking: Tracking, mymenu: MyMenu, heritage: Heritage,
  mediumformat: MediumFormat, digitalback: DigitalBack, colortarget: ColorTarget, waistlevel: WaistLevel, filmback: FilmBack, lunar: Lunar,
  eyeaf: EyeAF, zebras: Zebras, peaking: Peaking, slog: SLog, sensor: Sensor, bokeh: Bokeh,
  filmsim: FilmSim, xdials: XDials, hybridvf: HybridVF, filmrecipe: FilmRecipe, instaprint: InstaPrint, monostrip: MonoStrip,
  cinescreen: CineScreen, cinebrain: CineBrain, focusguide: FocusGuide, punchin: PunchIn, slate: Slate,
  hackide: HackIDE, bioscan: BioScan, accessgranted: AccessGranted, globetrace: GlobeTrace, dossier: Dossier, warroom: WarRoom, coderain: CodeRain, enhance: Enhance, vault: Vault,
  tapemeasure: TapeMeasure, spiritlevel: SpiritLevel, workorder: WorkOrder, sitebadge: SiteBadge, paintfan: PaintFan,
  permit: Permit, hivis: HiVis, ironworks: Ironworks, concrete: Concrete, lumberstamp: LumberStamp,
  reellive: ReelLive, goldenhour: GoldenHour, vellum: Vellum, glossbar: GlossBar, stillwater: Stillwater, glowedit: GlowEdit,
  headliner: Headliner, listingsheet: ListingSheet, letterpress: Letterpress, lacquer: Lacquer, eucalyptus: Eucalyptus, frosted: Frosted,
  voiceprint: Voiceprint, lyricbook: LyricBook, vocalrange: VocalRange, spotlight: Spotlight, nowplaying: NowPlaying,
  velvetnoir: VelvetNoir, blushsatin: BlushSatin, rubygloss: RubyGloss, champtoast: ChampagneToast,
  amethyst: AmethystAfterDark, leopard: LeopardLuxe, pearlstrand: PearlStrand, vanitylights: VanityLights,
  midnightset: MidnightSet, velvetroom: VelvetRoom, blacktie: BlackTie,
  reverb: Reverb, selah: Selah, admitone: AdmitOne, linernotes: LinerNotes,
  coverstory: CoverStory, backcover: BackCover, fullfeature: FullFeature, colorblock: ColorBlock, signedprint: SignedPrint, proofsheet: ProofSheet,
  rougeedit: RougeEdit, blushatelier: BlushAtelier, noirlash: NoirLash, botanical: Botanical,
  blacklabel: BlackLabel, barberclub: BarberClub, copperforge: CopperForge, cedarsmoke: CedarSmoke, voltsport: VoltSport,
  sheet: Sheet, monostudio: MonoStudio, intro: Intro, duotone: Duotone, trust: Trust, local: Local, menu: ServiceMenu, status: Status, chat: Chat,
  spalinen: SpaLinen, spahotstone: SpaHotStone, spaeuca: SpaEucalyptus, spamarble: SpaMarble, spaonyx: SpaOnyx, spablush: SpaBlush, spabordeaux: SpaBordeaux, spawashi: SpaWashi, sparecovery: SpaRecovery, spahinoki: SpaHinoki,
  freshleaf: FreshLeaf, forestband: ForestBand, thepack: ThePack, executive: Executive, limeglass: LimeGlass,
  wdlounge: WdLounge, wdduo: WdDuo, wdseal: WdSeal, wdcurve: WdCurve,
  wgeditorial: WgEditorial, wgspotlight: WgSpotlight, wgpolaroid: WgPolaroid, wgarch: WgArch, wgbold: WgBold, wgglass: WgGlass,
  dllens: DlLens, dlsheet: DlSheet, dlcover: DlCover, dlglass: DlGlass, dlswiss: DlSwiss, dlgallery: DlGallery, dlbrowser: DlBrowser, dlcandy: DlCandy, dllive: DlLive, dlprints: DlPrints, dlstamp: DlStamp, dltiles: DlTiles, dlhorizon: DlHorizon,
};
