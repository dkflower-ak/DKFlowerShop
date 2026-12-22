export const business = {
  name: 'DK Flower Shop',
  phone: '+918595494291',
  displayPhone: '85954 94291',
  addressLines: ['2/55, near Jaggu Mal Agencies,', 'Vinod Cookware Gallery, Sadar Bazaar,', 'Delhi Cantonment, New Delhi 110010'],
  address: '2/55 near Jaggu Mal Agencies, Vinod Cookware Gallery, Sadar Bazaar, Delhi Cantonment, New Delhi, Delhi 110010, India',
  map: 'https://maps.app.goo.gl/m7dT1zKZhwPxe2H29?g_st=aw',
  mapEmbed: 'https://maps.google.com/maps?q=28.5945549,77.1226067&z=16&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=28.5945549,77.1226067',
  coordinates: { latitude: 28.5945549, longitude: 77.1226067 },
  // Business categories (also used for Google / SEO)
  categories: ['Flower Shop', 'Flower Delivery', 'Flower Designing', 'Wholesale Florist'],
  areas: ['Delhi Cantt', 'Dhaula Kuan', 'Subroto Park', 'Naraina', 'Vasant Vihar', 'Palam', 'Moti Bagh', 'Janakpuri'],
  // Edit these to match your real numbers.
  stats: [
    { value: '5+', label: 'Years of Service' },
    { value: '1,000+', label: 'Happy Customers' },
    { value: '10+', label: 'Flower Categories' },
  ],
  // Set NEXT_PUBLIC_SITE_URL to your own domain once you buy one (e.g. https://dkflowershop.in).
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dkflowershop-1.onrender.com').replace(/\/$/, ''),
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || '',
};
