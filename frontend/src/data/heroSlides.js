// Hero slider content. Headlines and buttons are real HTML (good for SEO).
// To replace a placeholder with a rendered animation, put the files in frontend/public/hero/
// and fill in `video` (and `mobileVideo` / `poster`). No other code changes are needed.
export const heroSlides = [
  {
    id: 'solar',
    headline: 'Powering Your Home. Energizing Your Future.',
    text: 'Discover reliable solar solutions from Fizza Battery and Solar Solutions.',
    primary: { label: 'Explore Solar Solutions', target: 'solar' },
    secondary: { label: 'Get Free Recommendation', target: 'guide' },
    // video: { webm: '/hero/solar.webm', mp4: '/hero/solar.mp4' },
    // mobileVideo: { webm: '/hero/solar-mobile.webm', mp4: '/hero/solar-mobile.mp4' },
    // poster: '/hero/solar-poster.jpg',
    video: null, mobileVideo: null, poster: null,
    usePlaceholderScene: true   // existing 3D scene, shown until the real animation is added
  }
  // SLIDE 2 (inverter and battery) is switched off for now. To re-enable, delete the two comment markers around it.
  /*,
  {
    id: 'battery',
    headline: 'Reliable Backup. Power Without Interruption.',
    text: 'Explore quality inverter and battery solutions at Fizza Battery and Solar Solutions.',
    primary: { label: 'Explore Battery Products', target: 'products', filter: 'inverter' },
    secondary: { label: 'Get Free Recommendation', target: 'guide' },
    // video: { webm: '/hero/battery.webm', mp4: '/hero/battery.mp4' },
    video: null, mobileVideo: null, poster: null,
    usePlaceholderScene: false
  }
  */
]
export const SLIDE_MS = 8000
