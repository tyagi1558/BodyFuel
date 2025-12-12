export const SEO_DATA = {
  home: {
    title: 'BodyFuel Gym — Premium Fitness Center for Strength, HIIT, CrossFit & Personal Training',
    description: 'BodyFuel is a premium gym offering high-intensity training, personal coaching, weight loss programs, strength training, and transformation plans. Join BodyFuel today and take your fitness journey to the next level.',
    keywords: 'bodyfuel gym, fitness center, personal trainer, gym near me, HIIT gym, strength training, CrossFit gym, weight loss transformation',
    image: '/assets/logo/bodyfuel-og.webp'
  },
  about: {
    title: 'About BodyFuel — Our Mission, Vision & Why Choose Us',
    description: 'Learn about BodyFuel\'s mission to transform lives through premium fitness training. Discover our state-of-the-art facilities, certified trainers, and commitment to your success.',
    keywords: 'about bodyfuel, gym mission, fitness center noida, certified trainers',
    image: '/assets/logo/bodyfuel-og.webp'
  },
  programs: {
    title: 'Fitness Programs — Strength Training, HIIT, CrossFit & More | BodyFuel',
    description: 'Explore BodyFuel\'s comprehensive fitness programs including strength training, HIIT cardio, CrossFit, weight loss transformation, personal training, and yoga classes.',
    keywords: 'fitness programs, strength training, HIIT classes, CrossFit gym, weight loss program, personal training',
    image: '/assets/logo/bodyfuel-og.webp'
  },
  trainers: {
    title: 'Meet Our Expert Trainers — Certified Fitness Professionals | BodyFuel',
    description: 'Train with BodyFuel\'s certified and experienced fitness trainers. Expert coaches specializing in strength training, HIIT, CrossFit, yoga, and personal training.',
    keywords: 'personal trainers, fitness coaches, certified trainers, gym trainers noida, strength coach',
    image: '/assets/logo/bodyfuel-og.webp'
  },
  membership: {
    title: 'Membership Plans — Monthly, Quarterly & Yearly | BodyFuel Gym',
    description: 'Choose the perfect BodyFuel membership plan. Flexible monthly, quarterly, and yearly options with premium features. Start your fitness journey today.',
    keywords: 'gym membership, fitness membership, gym plans, monthly gym membership, yearly gym membership',
    image: '/assets/logo/bodyfuel-og.webp'
  },
  gallery: {
    title: 'Gallery — BodyFuel Gym Facilities & Training Photos',
    description: 'View BodyFuel\'s state-of-the-art gym facilities, training equipment, and member transformations. See why BodyFuel is Noida\'s premier fitness destination.',
    keywords: 'gym gallery, fitness center photos, gym facilities, training equipment',
    image: '/assets/logo/bodyfuel-og.webp'
  },
  contact: {
    title: 'Contact BodyFuel — Get in Touch | Gym Location & Hours',
    description: 'Contact BodyFuel gym in Noida. Visit us, call, or send a message. We\'re here to help you start your fitness journey. Open 6 AM - 11 PM weekdays.',
    keywords: 'contact bodyfuel, gym location noida, gym hours, fitness center contact',
    image: '/assets/logo/bodyfuel-og.webp'
  }
};

export const generateSchemaMarkup = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Gym',
    name: 'BodyFuel Gym',
    description: 'Premium fitness center offering strength training, HIIT, CrossFit, and personal training',
    url: 'https://bodyfuelgym.com',
    telephone: '+91 74287 20483',
    email: 'anmoltyagi6396@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Basement, Sadana Tower, 568, Mamura, Sector 66',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201309',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.4322,
      longitude: 77.3256
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '06:00',
        closes: '23:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '07:00',
        closes: '22:00'
      }
    ],
    priceRange: '₹₹',
    sameAs: [
      'https://facebook.com/bodyfuelgym',
      'https://instagram.com/bodyfuelgym',
      'https://twitter.com/bodyfuelgym',
      'https://youtube.com/bodyfuelgym'
    ],
    offers: {
      '@type': 'Offer',
      price: '1500',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock'
    }
  };

  return JSON.stringify(schema);
};

