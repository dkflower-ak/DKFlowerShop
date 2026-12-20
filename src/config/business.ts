export const business = {
  name: 'DK Flower Shop', phone: '+918595494291', displayPhone: '+91 85954 94291',
  address: '2/55 near Jaggu Mal Agencies, Vinod Cookware Gallery, Sadar Bazaar, Delhi Cantonment, New Delhi, Delhi 110010, India',
  map: 'https://maps.app.goo.gl/m7dT1zKZhwPxe2H29?g_st=aw',
  coordinates: { latitude: 28.5945549, longitude: 77.1226067 },
  areas: ['Delhi Cantonment', 'Dhaula Kuan', 'Subroto Park', 'Naraina', 'Vasant Vihar', 'Palam', 'Moti Bagh', 'Janakpuri'],
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dkflowershop.in').replace(/\/$/, ''),
};
