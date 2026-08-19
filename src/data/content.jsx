// Central place for site copy that's reused across multiple pages
// (Home's preview grid pulls a subset of what Services shows in full).
import {
  IconCabinet,
  IconTable,
  IconRestore,
  IconBuiltIn,
  IconDesign,
  IconDelivery,
} from '../components/icons.jsx'

// Real photo URLs (Unsplash, free license) — swap these for your own
// product photography whenever you have it. Just replace the URL string,
// no other code needs to change.
const gallery1 = 'https://images.unsplash.com/photo-1623654816619-dd66988b63c2?auto=format&fit=crop&w=1600&q=80'
const gallery2 = 'https://images.unsplash.com/photo-1589268395705-ecd1dca58cb9?auto=format&fit=crop&w=1600&q=80'
const gallery3 = 'https://images.unsplash.com/photo-1707329196116-ca454e0c5799?auto=format&fit=crop&w=1600&q=80'
const gallery4 = 'https://images.unsplash.com/photo-1613648928031-7f91ad35f631?auto=format&fit=crop&w=1600&q=80'
const gallery5 = 'https://images.unsplash.com/photo-1588706235076-627d896e9f67?auto=format&fit=crop&w=1600&q=80'
const gallery6 = 'https://images.unsplash.com/photo-1660153605732-77fa8b186045?auto=format&fit=crop&w=1600&q=80'

export const SERVICES = [
  {
    icon: <IconTable />,
    title: 'Custom Furniture',
    description:
      'Dining tables, bed frames, and case pieces built to your exact dimensions in walnut, white oak, or reclaimed heart pine.',
  },
  {
    icon: <IconCabinet />,
    title: 'Kitchen Cabinetry',
    description:
      'Face-frame or frameless cabinetry with soft-close hardware, designed around how you actually cook and store.',
  },
  {
    icon: <IconBuiltIn />,
    title: 'Built-Ins & Millwork',
    description:
      'Window seats, bookcases, and media walls scribed tight to your walls and trim for a finish that looks original to the house.',
  },
  {
    icon: <IconRestore />,
    title: 'Restoration & Repair',
    description:
      'Regluing joints, replacing veneer, and refinishing family pieces so they can survive another generation of use.',
  },
  {
    icon: <IconDesign />,
    title: 'Design Consultation',
    description:
      'A 90-minute session in our shop or your home to sketch options, talk wood species, and put together a firm quote.',
  },
  {
    icon: <IconDelivery />,
    title: 'White-Glove Delivery',
    description:
      'Every finished piece is wrapped, delivered, and set in place by the two people who built it — not a freight line.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      "The walnut dining table they built is the first thing people ask about when they walk in. It took ten weeks and every extra day was worth it.",
    name: 'Marisol Enright',
    role: 'Homeowner, Biltmore Forest',
    initials: 'ME',
  },
  {
    quote:
      'They redid our kitchen built-ins around a chimney breast that was nowhere near square. You cannot see a single gap.',
    name: 'Desmond Okafor',
    role: 'General Contractor, Okafor Build Group',
    initials: 'DO',
  },
  {
    quote:
      'Brought in my grandmother\'s cedar chest with a cracked lid and water stains. It came back looking like it just left the shop in 1962.',
    name: 'Helene Bregman',
    role: 'Homeowner, West Asheville',
    initials: 'HB',
  },
]

export const GALLERY_ITEMS = [
  { src: gallery1, alt: 'Walnut dining table with breadboard ends', category: 'Furniture' },
  { src: gallery2, alt: 'Forest-green shaker kitchen cabinetry', category: 'Cabinetry' },
  { src: gallery3, alt: 'White oak built-in bookcase with brass pulls', category: 'Built-Ins' },
  { src: gallery4, alt: 'Reclaimed heart pine console table', category: 'Furniture' },
  { src: gallery5, alt: 'Restored cedar chest after refinishing', category: 'Restoration' },
  { src: gallery6, alt: 'Window seat with hidden storage drawers', category: 'Built-Ins' },
]
