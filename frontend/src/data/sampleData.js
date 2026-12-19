// DEMONSTRATION DATA ONLY. Replace with real products from the admin dashboard.
export const categories = [
  { id: 'inverter', title: 'Home Inverter & Batteries', icon: 'BatteryCharging', text: 'Backup for fans, lights, TV and Wi-Fi when the power goes out.' },
  { id: 'auto', title: 'Automotive Batteries', icon: 'Car', text: 'Batteries for bikes, scooters, cars, SUVs and tractors.' },
  { id: 'solar', title: 'Solar Panels & Systems', icon: 'Sun', text: 'Rooftop solar for homes, shops and offices.' },
  { id: 'appliances', title: 'Electrical Appliances', icon: 'Plug', text: 'Everyday electrical products available at the showroom.' }
]
export const products = [
  { id: 1, name: 'Tubular Inverter Battery 150Ah', brand: 'Sample Brand A', category: 'inverter', specs: ['12V', '150Ah', 'Tubular plate'], text: 'Deep-cycle battery for home inverters.' },
  { id: 2, name: 'Pure Sine Wave Inverter 900VA', brand: 'Sample Brand B', category: 'inverter', specs: ['900VA', '12V', 'Pure sine wave'], text: 'Suited to a few fans, lights and a TV.' },
  { id: 3, name: 'Car Battery 45Ah', brand: 'Sample Brand A', category: 'auto', specs: ['12V', '45Ah', 'Maintenance-free'], text: 'Fitment depends on your vehicle. Ask us first.' },
  { id: 4, name: 'Two-Wheeler Battery 5Ah', brand: 'Sample Brand C', category: 'auto', specs: ['12V', '5Ah', 'Sealed'], text: 'Bike and scooter battery. Confirm model with us.' },
  { id: 5, name: 'Mono PERC Solar Panel 540W', brand: 'Sample Brand D', category: 'solar', specs: ['540W', 'Mono PERC', 'Rooftop'], text: 'Panel for on-grid, off-grid or hybrid systems.' },
  { id: 6, name: 'Hybrid Solar Inverter 3kVA', brand: 'Sample Brand B', category: 'solar', specs: ['3kVA', '24V', 'Hybrid'], text: 'Solar charging with battery backup.' }
]
const d = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10) }
export const offers = [
  { id: 1, title: 'Inverter and battery combo', text: 'Sample offer: ask about combo pricing for inverter plus battery sets.', start: d(-5), end: d(30), terms: 'Demo terms. Offer details are confirmed at the showroom.', cta: 'Ask on WhatsApp', tone: 'from-electric to-navy-700' },
  { id: 2, title: 'Solar site visit', text: 'Sample offer: book a rooftop assessment for a solar quotation.', start: d(-2), end: d(60), terms: 'Demo terms. Final sizing needs a site visit.', cta: 'Request a visit', tone: 'from-solar to-orange-500 text-navy' },
  { id: 3, title: 'Festival season deals', text: 'Sample offer: seasonal discounts on selected products.', start: d(-1), end: d(14), terms: 'Demo terms. Subject to availability.', cta: 'See the showroom', tone: 'from-navy-700 to-navy' },
  { id: 4, title: 'Expired sample (hidden)', text: 'This is filtered out because its end date has passed.', start: d(-40), end: d(-10), terms: '', cta: '', tone: '' }
]
export const gallery = [
  { id: 1, title: 'Showroom front', tag: 'Showroom', span: 'row-span-2' }, { id: 2, title: 'Inverter display', tag: 'Products', span: '' },
  { id: 3, title: 'Battery wall', tag: 'Products', span: '' }, { id: 4, title: 'Solar panel stock', tag: 'Solar', span: 'col-span-2' },
  { id: 5, title: 'Installation work', tag: 'Installation', span: '' }, { id: 6, title: 'Customer counter', tag: 'Showroom', span: '' }
]
export const troubleshooting = [
  { id: 'backup', title: 'Low battery backup', symptoms: 'Backup is short, battery drains fast, inverter switches off early.', steps: ['Unplug appliances you do not need.', 'Check the battery charge indicator on the inverter.', 'Reduce the connected load.', 'Look for visible damage or leakage without touching it.', 'If the problem continues, contact qualified service personnel.'] },
  { id: 'charging', title: 'Battery not charging', symptoms: 'No charging, very slow charging, indicator not working.', steps: ['Check that normal mains power is reaching the inverter.', 'See whether the inverter shows an error code.', 'Read the manufacturer manual for that code.', 'Contact authorised service support for the brand.'] },
  { id: 'overload', title: 'Overload alarm', symptoms: 'Continuous beeping, overload light, output switching off.', steps: ['If it is safe, switch off heavy appliances first.', 'Reduce the connected load to below the inverter rating.', 'Do not run more than the rated capacity.', 'Get professional help if it keeps happening.'] },
  { id: 'solar', title: 'Solar not generating', symptoms: 'Low or zero output, solar inverter fault light.', steps: ['Check the solar inverter display for a fault message.', 'Look at the panels from the ground for shade, dirt or damage.', 'Do not climb on the roof or touch wiring.', 'Call your installer or qualified service personnel.'] }
]
