// Business details. Phone, WhatsApp and hours are intentionally EMPTY:
// they will come from the admin dashboard (Phase 4). Never invent numbers.
export const site = {
  name: 'Fizza Battery and Solar Solutions',
  address: 'Madhuban Road, Karimuddinpur Baghahi, Ghosi, Mau, Uttar Pradesh, India',
  phone: '+919793428048',      // main contact number (admin can change it in Settings)
  whatsapp: '918933841155',   // WhatsApp number, digits only with country code
  hours: '',      // e.g. 'Mon–Sat, 9am–8pm'
  announcement: 'Power your home with reliable energy solutions',
  social: { facebook: '', instagram: '', youtube: '', googleBusiness: '' }
}
export const navLinks = [
  ['Home', 'home'], ['About Us', 'about'], ['Products', 'products'], ['Solar Solutions', 'solar'],
  ['Battery Guide', 'guide'], ['Customer Support', 'support'], ['Offers', 'offers'], ['Contact Us', 'contact']
]

// Menu structure used by the navbar (desktop dropdowns and mobile accordion).
export const navMenu = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Products', id: 'products', children: [
    { label: 'All products', desc: 'Browse everything we stock', id: 'products', filter: 'all' },
    { label: 'Home inverter & batteries', desc: 'Backup for your home', id: 'products', filter: 'inverter' },
    { label: 'Automotive batteries', desc: 'Bike, car, SUV and tractor', id: 'products', filter: 'auto' },
    { label: 'Solar panels & systems', desc: 'Rooftop solar options', id: 'products', filter: 'solar' },
    { label: 'Electrical appliances', desc: 'Everyday electrical products', id: 'products', filter: 'appliances' }
  ] },
  { label: 'Solar Solutions', id: 'solar' },
  { label: 'Battery Guide', id: 'guide' },
  { label: 'Customer Support', id: 'support', children: [
    { label: 'Troubleshooting guides', desc: 'Safe first checks for common problems', id: 'support' },
    { label: 'Battery care and safety', desc: 'What to do and what to avoid', id: 'support' },
    { label: 'Brand customer care', desc: 'Verified directory coming soon', id: 'support' },
    { label: 'Contact the showroom', desc: 'Visit or send an enquiry', id: 'contact' }
  ] },
  { label: 'Offers', id: 'offers' },
  { label: 'Contact Us', id: 'contact' }
]
