export const chapters = [
  { id: 'hierarchy', title: 'Visual Hierarchy', slug: 'hierarchy', icon: 'Layers' },
  { id: 'contrast', title: 'Contrast', slug: 'contrast', icon: 'Circle' },
  { id: 'alignment', title: 'Alignment', slug: 'alignment', icon: 'AlignLeft' },
  { id: 'proximity', title: 'Proximity & Grouping', slug: 'proximity', icon: 'Group' },
  { id: 'repetition', title: 'Repetition & Consistency', slug: 'repetition', icon: 'Copy' },
  { id: 'whitespace', title: 'White Space', slug: 'whitespace', icon: 'Maximize' },
  { id: 'color', title: 'Color Theory', slug: 'color', icon: 'Palette' },
  { id: 'typography', title: 'Typography', slug: 'typography', icon: 'Type' },
  { id: 'feedback', title: 'Visual Feedback', slug: 'feedback', icon: 'Zap' },
  { id: 'gestalt', title: 'Gestalt Principles', slug: 'gestalt', icon: 'Brain' },
]

export const flows = [
  { id: 'onboarding', title: 'Onboarding Flow', slug: 'onboarding', icon: 'UserPlus' },
  { id: 'checkout', title: 'E-commerce Checkout', slug: 'checkout', icon: 'ShoppingCart' },
  { id: 'search', title: 'Search → Result → Action', slug: 'search', icon: 'Search' },
  { id: 'error', title: 'Error & Recovery', slug: 'error', icon: 'AlertTriangle' },
]

export const cases = [
  { id: 'google', title: 'Google Search', slug: 'google', icon: 'Globe' },
  { id: 'spotify', title: 'Spotify', slug: 'spotify', icon: 'Music' },
  { id: 'airbnb', title: 'Airbnb', slug: 'airbnb', icon: 'Home' },
  { id: 'whatsapp', title: 'WhatsApp', slug: 'whatsapp', icon: 'MessageCircle' },
  { id: 'zomato', title: 'Zomato / Swiggy', slug: 'zomato', icon: 'Utensils' },
]

export const allSections = [
  ...chapters.map(c => ({ ...c, type: 'chapter' })),
  ...flows.map(f => ({ ...f, type: 'flow' })),
  ...cases.map(c => ({ ...c, type: 'case' })),
  { id: 'map', title: 'Principle Map', slug: 'map', icon: 'Map', type: 'map' },
]

export const totalSections = chapters.length + flows.length + cases.length + 1
