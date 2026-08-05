import { GolfSet, CoachingPackage, VoucherDeal, PasabuyCategory, SimulatorMode } from '../types';

import indoorGolfLogo from '../assets/images/indoor_golf_logo_1785939546191.jpg';
import simulatorBayHero from '../assets/images/simulator_bay_hero_1785939568338.jpg';
import coachingDanCruz from '../assets/images/coaching_dan_cruz_1785939589074.jpg';
import loungeRetailStore from '../assets/images/lounge_retail_store_1785939607091.jpg';
import pasabuyJapanPh from '../assets/images/pasabuy_japan_ph_1785939624861.jpg';

import callawayWarbirdImg from '../assets/images/callaway_warbird_set_1785940979448.jpg';
import juniorGolfImg from '../assets/images/junior_golf_set_1785941003356.jpg';
import callawayRevaBlackImg from '../assets/images/callaway_reva_black_1785941016739.jpg';
import pingRhapsodyImg from '../assets/images/ping_rhapsody_1785941033977.jpg';
import callawayRevaPinkImg from '../assets/images/callaway_reva_pink_1785941047135.jpg';
import honmaGsImg from '../assets/images/honma_gs_set_1785941067184.jpg';
import taylormadeR11Img from '../assets/images/taylormade_r11_set_1785941082971.jpg';
import honma747Img from '../assets/images/honma_747_set_1785941097006.jpg';
import voucherDealsImg from '../assets/images/voucher_deals_poster_1785941110763.jpg';

export const OFFICIAL_MEDIA = {
  logo: indoorGolfLogo,
  heroSimulator: simulatorBayHero,
  coachingCoachDanCruz: coachingDanCruz,
  loungeStore: loungeRetailStore,
  pasabuyBanner: pasabuyJapanPh,
  voucherDealsPoster: voucherDealsImg,
};

// Business Details Ground Truth
export const BUSINESS_INFO = {
  name: 'Indoor Golf Venture',
  tagline: 'Powered by Markizzshyne',
  coachingTagline: 'Powered by Jay & Markizzshyne',
  coachName: 'Dan Cruz',
  address: 'Indoor Golf Venture, Brgy. Manggahan, General Trias Cavite',
  addressDetail: 'Beside Uno Fuel, Manggahan Governor\'s Ave., General Trias, Philippines, 4107',
  phone: '+63 965 776 9819',
  phoneClean: '+639657769819',
  email: 'indoorgolfventure@gmail.com',
  facebookUrl: 'https://facebook.com',
  facebookMessengerUrl: 'https://www.messenger.com/t/617725588099734',
  messengerId: '617725588099734',
  hours: '9:00 AM - 9:00 PM Daily',
  coachingHours: '9:00 AM - 4:00 PM',
  lessonPrice: 1500,
  formattedLessonPrice: '₱1,500',
  logo: indoorGolfLogo
};

// Golf Sets for Sale (Ground Truth 8 Sets)
export const GOLF_SETS: GolfSet[] = [
  {
    id: 'junior-yonex',
    name: 'Junior Golf Set (Yonex)',
    brand: 'Yonex',
    price: 5500,
    formattedPrice: '₱5,500',
    description: 'Complete youth golf set designed for junior players, imported from Japan in great condition.',
    includes: ['Yonex Junior Driver', 'Fairway Wood', 'Junior Irons', 'Putter', 'Lightweight Stand Bag'],
    image: juniorGolfImg,
    badge: 'Best Value for Kids'
  },
  {
    id: 'taylormade-r11',
    name: 'TaylorMade R11 (set + Le Coq Sportif bag)',
    brand: 'TaylorMade',
    price: 23000,
    formattedPrice: '₱23,000',
    description: 'Popular TaylorMade R11 series complete set paired with a stylish white/blue Le Coq Sportif caddy bag.',
    includes: ['TaylorMade R11 Driver', 'Fairway Woods', 'R11 Iron Set', 'Putter', 'Le Coq Sportif Bag'],
    image: taylormadeR11Img,
    badge: 'Popular Choice'
  },
  {
    id: 'ping-rhapsody',
    name: 'Ping Rhapsody (set + bag)',
    brand: 'Ping',
    price: 45000,
    formattedPrice: '₱45,000',
    description: 'Forgiving and lightweight Ping Rhapsody full set with matching sky blue/white Titleist caddy bag.',
    includes: ['Ping Rhapsody Driver & Woods', 'Anser 2 Putter', 'Ping Cavity Back Irons', 'Sky Blue Caddy Bag'],
    image: pingRhapsodyImg
  },
  {
    id: 'callaway-warbird',
    name: 'Callaway Warbird (full set + bag)',
    brand: 'Callaway',
    price: 60000,
    formattedPrice: '₱60,000',
    description: 'High performance Callaway Warbird full set with Odyssey White Hot putter and matching caddy bag.',
    includes: ['Warbird Driver 10.5°', 'Fairway Wood', 'Warbird Iron Set', 'Odyssey White Hot Putter', 'Callaway Bag'],
    image: callawayWarbirdImg,
    badge: 'Top Seller'
  },
  {
    id: 'honma-gs',
    name: 'Honma GS (set + bag)',
    brand: 'Honma',
    price: 72000,
    formattedPrice: '₱72,000',
    description: 'Premium Japanese crafted Honma T//World GS club set paired with striking orange/blue Honma caddy bag.',
    includes: ['Honma T//World GS Driver & Woods', 'GS Forged Iron Set', 'Honma Headcovers', 'Honma HQ MP Caddy Bag'],
    image: honmaGsImg,
    badge: 'Japan Crafted'
  },
  {
    id: 'callaway-reva-black',
    name: 'Callaway Reva (black set + bag)',
    brand: 'Callaway',
    price: 74000,
    formattedPrice: '₱74,000',
    description: 'Sleek black quilted edition Callaway Reva premium women\'s package set with Odyssey Stroke Lab putter.',
    includes: ['Reva Driver & Fairways', 'Reva Hybrid & Irons', 'Odyssey Stroke Lab Putter', 'Quilted Black Cart Bag'],
    image: callawayRevaBlackImg
  },
  {
    id: 'callaway-reva-pink',
    name: 'Callaway Reva (white/pink set + bag)',
    brand: 'Callaway',
    price: 75000,
    formattedPrice: '₱75,000',
    description: 'Elegant white and pink accents Callaway Reva package set complete with Odyssey White Hot OG putter.',
    includes: ['Reva Driver 12.5°', 'Reva Fairway & Hybrids', 'Reva Irons', 'Odyssey White Hot OG Seven Putter', 'White Cart Bag'],
    image: callawayRevaPinkImg
  },
  {
    id: 'honma-747',
    name: 'Honma 747 (set + bag)',
    brand: 'Honma',
    price: 105000,
    formattedPrice: '₱105,000',
    description: 'Ultra-flagship Japanese Honma World 747 tour set for maximum distance and elite control.',
    includes: ['Honma 747 Driver & Fairways', '747 Forged Iron Set', 'Premium Putter', 'Honma Blue/White Tour Caddy Bag'],
    image: honma747Img,
    badge: 'Flagship Luxury'
  }
];

// Coaching Packages (Ground Truth Section 2B Table)
export const COACHING_PACKAGES: CoachingPackage[] = [
  {
    id: 'pkg-solo',
    name: 'Package 1 – Solo',
    pax: 1,
    sessions: 10,
    bonusSessions: 2,
    totalSessions: 12,
    price: 16990,
    formattedPrice: '₱16,990.00',
    badge: 'Most Popular Solo',
    recommendedFor: 'Individual golfers looking to systematically refine their swing mechanics.'
  },
  {
    id: 'pkg-pax-2',
    name: 'Package 2 – Pax of 2',
    pax: 2,
    sessions: 10,
    bonusSessions: 4,
    totalSessions: 14,
    price: 33980,
    formattedPrice: '₱33,980.00',
    badge: '+4 FREE Sessions',
    recommendedFor: 'Friends or couples looking to learn and practice golf together.'
  },
  {
    id: 'pkg-pax-3',
    name: 'Package 3 – Pax of 3',
    pax: 3,
    sessions: 10,
    bonusSessions: 6,
    totalSessions: 16,
    price: 50987,
    formattedPrice: '₱50,987.00',
    badge: '+6 FREE Sessions',
    recommendedFor: 'Small groups or family members wanting dedicated coaching sessions.'
  },
  {
    id: 'pkg-pax-4',
    name: 'Package 4 – Pax of 4',
    pax: 4,
    sessions: 10,
    bonusSessions: 8,
    totalSessions: 18,
    price: 67960,
    formattedPrice: '₱67,960.00',
    badge: 'Maximum Value (+8 Bonus)',
    recommendedFor: 'Corporate groups, flight buddies, or families maximizing bonus coaching.'
  }
];

// Voucher Deals (Simulator Hours)
export const VOUCHER_DEALS: VoucherDeal[] = [
  {
    id: 'v-10h',
    price: 5000,
    formattedPrice: '₱5,000',
    hours: 10,
    validity: '6 Months',
    tagline: 'Ideal for weekly practice & casual play'
  },
  {
    id: 'v-20h',
    price: 10000,
    formattedPrice: '₱10,000',
    hours: 20,
    validity: '6 Months',
    tagline: 'Best for regular golfers and small flights'
  },
  {
    id: 'v-25h',
    price: 12000,
    formattedPrice: '₱12,000',
    hours: 25,
    validity: '6 Months',
    tagline: 'Highest hourly savings for simulator enthusiasts'
  }
];

// Pasabuy Categories (Japan -> Philippines)
export const PASABUY_CATEGORIES: PasabuyCategory[] = [
  {
    id: 'golf-irons',
    title: 'Golf Irons',
    japaneseOrigin: 'Japan Handpicked Iron Sets',
    description: 'Forged and cavity-back iron sets handpicked from Japanese pro shops, including Titleist, Mizunos, Callaways, and Honmas.',
    brands: ['Titleist', 'Mizuno', 'Honma', 'Callaway', 'TaylorMade'],
    image: pasabuyJapanPh
  },
  {
    id: 'golf-wedges',
    title: 'Golf Wedges',
    japaneseOrigin: 'Precision Japanese Milling',
    description: 'High-spin wedges with various loft & bounce options to sharpen your short game around the green.',
    brands: ['Titleist Vokey', 'Cleveland', 'Callaway Jaws', 'Ping Forged'],
    image: pasabuyJapanPh
  },
  {
    id: 'golf-set',
    title: 'Golf Set',
    japaneseOrigin: 'Complete Package Sets',
    description: 'Full bagged golf sets wrapped for direct shipping from Japan, ready to play on course or simulator.',
    brands: ['Callaway Warbird', 'Honma GS', 'TaylorMade', 'Ping Rhapsody'],
    image: pasabuyJapanPh
  },
  {
    id: 'golf-driver',
    title: 'Golf Driver',
    japaneseOrigin: 'High-COR JDM Drivers',
    description: 'Premium driver heads and shafts optimized for high launch and straight ball speed.',
    brands: ['Ping G425/G430', 'XXIO', 'Callaway Quantum', 'TaylorMade Stealth'],
    image: pasabuyJapanPh
  },
  {
    id: 'golf-putter',
    title: 'Golf Putter',
    japaneseOrigin: 'Scotty Cameron & JDM Putters',
    description: 'Scotty Cameron putter wall inventory, Odyssey Stroke Lab, and specialized Japanese blade & mallet putters.',
    brands: ['Scotty Cameron', 'Odyssey White Hot', 'Evnroll', 'Ping Anser'],
    image: pasabuyJapanPh
  }
];

// Simulator Modes
export const SIMULATOR_MODES: SimulatorMode[] = [
  {
    id: 'driving-range',
    name: 'Driving Range',
    description: 'Practice your long drive and track ball distance, launch angle, swing speed, and carry yards.',
    iconName: 'Target'
  },
  {
    id: 'course-play',
    name: 'Course Play (e.g. Stone Mountain Golf)',
    description: 'Play 18 realistic holes on world-renowned courses rendered in high definition projection.',
    iconName: 'MapPin'
  },
  {
    id: 'stroke-play',
    name: 'Stroke Play',
    description: 'Classic competitive stroke game for singles or groups to log scores hole by hole.',
    iconName: 'Trophy'
  },
  {
    id: 'online-match',
    name: 'Online Match',
    description: 'Connect and compete against golfers on virtual courses worldwide in real time.',
    iconName: 'Globe'
  },
  {
    id: 'putt-putt',
    name: 'Putt-Putt',
    description: 'Fun, engaging putting games to refine short-game touch and green reading precision.',
    iconName: 'Flag'
  },
  {
    id: 'practice-game',
    name: 'Practice & Game',
    description: 'Interactive accuracy mini-games and targeted approach shot training.',
    iconName: 'Sparkles'
  }
];
