import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import PricingTable from '../components/PricingTable/PricingTable';
import CTAButton from '../components/CTAButton/CTAButton';
import { pricingPlans, addOns } from '../data/pricing';

const Membership = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <div className="absolute inset-0">
          <img
            src="/assets/hero/membership-hero.webp"
            alt="BodyFuel Membership"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-dark-900/80 via-dark-800/70 to-dark-900/80" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Membership Plans
          </motion.h1>
          <motion.p
            className="text-xl text-dark-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Choose the perfect plan for your fitness journey
          </motion.p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Choose Your Plan"
            subtitle="Flexible Membership Options"
            center
            className="mb-12"
          />
          <PricingTable plans={pricingPlans} addOns={addOns} />
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 bg-dark-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="What's Included"
            subtitle="Premium Features"
            center
            className="mb-12"
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'Unlimited gym access',
                  'All group classes included',
                  'Locker room & showers',
                  'Free fitness assessment',
                  'Mobile app access',
                  'Progress tracking',
                  'Nutrition consultation',
                  'Priority class booking',
                  'Personal training sessions',
                  'Body composition analysis',
                  'Guest passes',
                  'Supplement discounts'
                ].map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <svg
                      className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0"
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
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Frequently Asked Questions"
            subtitle="Got Questions?"
            center
            className="mb-12"
          />
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'Can I cancel my membership anytime?',
                answer: 'Yes, you can cancel your membership at any time. Monthly memberships require 30 days notice, while quarterly and yearly memberships are non-refundable but can be paused.'
              },
              {
                question: 'Do you offer free trial sessions?',
                answer: 'Yes! We offer a free trial session for new members. Book your free trial through our contact page or visit us in person.'
              },
              {
                question: 'Are personal training sessions included?',
                answer: 'Personal training sessions are included in our Yearly plan (2 sessions). For other plans, personal training is available as an add-on service.'
              },
              {
                question: 'What are your operating hours?',
                answer: 'We are open Monday-Friday from 6:00 AM to 11:00 PM, and Saturday-Sunday from 7:00 AM to 10:00 PM.'
              },
              {
                question: 'Do you provide nutrition guidance?',
                answer: 'Yes! Nutrition consultations are included in Quarterly and Yearly plans. Monthly members can add nutrition guidance as an add-on service.'
              }
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                className="bg-dark-50 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="text-lg font-bold text-dark-900 mb-2">{faq.question}</h3>
                <p className="text-dark-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join BodyFuel today and unlock access to premium facilities, expert trainers, and a community that supports your goals.
            </p>
            <CTAButton variant="secondary" href="/contact" className="bg-white text-primary-600 hover:bg-dark-50">
              Join Now →
            </CTAButton>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Membership;

