import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import TrainerCard from '../components/TrainerCard/TrainerCard';
import CTAButton from '../components/CTAButton/CTAButton';
import { trainers } from '../data/trainers';

const Trainers = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <div className="absolute inset-0">
          <img
            src="/assets/hero/trainers-hero.webp"
            alt="BodyFuel Trainers"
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
            Our Trainers
          </motion.h1>
          <motion.p
            className="text-xl text-dark-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Expert coaches dedicated to your success
          </motion.p>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Meet Our Expert Trainers"
            subtitle="Certified Professionals"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {trainers.map((trainer, index) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Train With Us */}
      <section className="py-20 bg-dark-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why Train With Our Experts"
            subtitle="Professional Excellence"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Certified Professionals',
                description: 'All our trainers hold internationally recognized certifications and continuously update their knowledge.',
                icon: '🎓'
              },
              {
                title: 'Personalized Approach',
                description: 'Every training session is tailored to your specific goals, fitness level, and preferences.',
                icon: '🎯'
              },
              {
                title: 'Proven Results',
                description: 'Our trainers have helped thousands of members achieve their fitness goals and transform their lives.',
                icon: '🏆'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-white p-8 rounded-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{item.title}</h3>
                <p className="text-dark-600">{item.description}</p>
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
              Ready to Train With the Best?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Book a session with one of our expert trainers and start your personalized fitness journey today.
            </p>
            <CTAButton variant="secondary" href="/contact" className="bg-white text-primary-600 hover:bg-dark-50">
              Book a Session →
            </CTAButton>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Trainers;

