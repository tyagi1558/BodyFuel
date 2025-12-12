export const pricingPlans = [
  {
    id: 1,
    name: 'Monthly',
    price: 1500,
    duration: 'month',
    features: [
      'Unlimited gym access',
      'All group classes included',
      'Locker room access',
      'Free fitness assessment',
      'Mobile app access'
    ],
    popular: false,
    savings: null
  },
  {
    id: 2,
    name: '3 Months',
    price: 4500,
    duration: '3 months',
    features: [
      'Everything in Monthly',
      'Priority class booking',
      'Nutrition consultation (1x)',
      'Progress tracking sessions',
      '10% discount on supplements'
    ],
    popular: true,
    savings: 'Save ₹0'
  },
  {
    id: 3,
    name: 'Couple Plan',
    price: 7500,
    duration: '3 months',
    features: [
      'Everything in 3 Months plan',
      'For 2 people',
      'Shared locker access',
      'Joint fitness assessment',
      'Couple workout sessions',
      'Special couple discounts'
    ],
    popular: false,
    savings: 'Best Value'
  }
];

export const addOns = [
  {
    id: 1,
    name: 'Diet Plan',
    price: 1999,
    duration: 'month',
    description: 'Customized meal plans designed by certified nutritionists'
  },
  {
    id: 2,
    name: 'Personal Coach',
    price: 4999,
    duration: 'month',
    description: 'One-on-one training sessions with expert trainers (4 sessions/month)'
  }
];

