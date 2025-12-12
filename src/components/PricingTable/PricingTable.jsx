import { motion } from 'framer-motion';
import CTAButton from '../CTAButton/CTAButton';

const PricingTable = ({ plans, addOns = [] }) => {
  return (
    <div className="space-y-12">
      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            className={`relative bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 ${
              plan.popular ? 'ring-4 ring-primary-500 scale-105' : ''
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Best Value
              </div>
            )}
            {plan.savings && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                {plan.savings}
              </div>
            )}
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-dark-900 mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-dark-900">₹{plan.price.toLocaleString()}</span>
                <span className="text-dark-600">/{plan.duration}</span>
              </div>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <svg
                    className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-dark-700">{feature}</span>
                </li>
              ))}
            </ul>
            <CTAButton variant={plan.popular ? 'primary' : 'outline'} className="w-full">
              Join Now →
            </CTAButton>
          </motion.div>
        ))}
      </div>

      {/* Add-ons */}
      {addOns.length > 0 && (
        <div>
          <h3 className="text-3xl font-bold text-dark-900 mb-8 text-center">Add-Ons</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h4 className="text-xl font-bold text-dark-900 mb-2">{addon.name}</h4>
                <p className="text-dark-600 mb-4">{addon.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">
                    ₹{addon.price.toLocaleString()}/{addon.duration}
                  </span>
                  <CTAButton variant="outline">Add to Plan</CTAButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingTable;

