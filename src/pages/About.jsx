import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import CTAButton from "../components/CTAButton/CTAButton";
import { GYM_INFO } from "../utils/constants";

const About = () => {
  const certifications = [
    "NASM Certified Training Facility",
    "CrossFit Affiliate",
    "ACE Accredited",
    "ISSA Certified",
    "ACSM Recognized",
  ];

  const values = [
    {
      title: "Excellence",
      description:
        "We strive for excellence in every workout, every session, and every interaction.",
      icon: "⭐",
    },
    {
      title: "Community",
      description:
        "Building a supportive community where everyone feels welcome and motivated.",
      icon: "🤝",
    },
    {
      title: "Results",
      description:
        "Focused on delivering real, measurable results for every member.",
      icon: "🎯",
    },
    {
      title: "Innovation",
      description:
        "Constantly evolving our programs with the latest fitness science and techniques.",
      icon: "💡",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <div className="absolute inset-0">
          <img
            src="/assets/hero/about-hero.webp"
            alt="BodyFuel Gym About"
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
            About BodyFuel
          </motion.h1>
          <motion.p
            className="text-xl text-dark-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transforming lives through premium fitness training
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <SectionTitle title="Our Mission" center className="mb-8" />
            <motion.p
              className="text-lg text-dark-700 text-center leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              At BodyFuel, our mission is to empower individuals to achieve
              their fitness goals through premium training, expert guidance, and
              a supportive community. We believe that everyone deserves access
              to world-class fitness facilities and personalized coaching that
              delivers real, sustainable results.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-dark-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <SectionTitle title="Our Vision" center className="mb-8" />
            <motion.p
              className="text-lg text-dark-700 text-center leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              To become the premier fitness destination in India, recognized for
              excellence in training, innovation in programming, and commitment
              to member success. We envision a future where BodyFuel is
              synonymous with transformation, strength, and peak performance.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Why BodyFuel Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why BodyFuel"
            subtitle="What Sets Us Apart"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center p-6 bg-dark-50 rounded-xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-dark-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-20 bg-dark-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Facility"
            subtitle="State-of-the-Art Equipment"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div
                key={item}
                className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={`/assets/gallery/facility-${item}.webp`}
                  alt={`BodyFuel facility ${item}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    console.error(
                      "Image failed to load:",
                      `/assets/gallery/facility-${item}.webp`
                    );
                    e.target.style.backgroundColor = "#e5e7eb";
                  }}
                  onLoad={(e) => {
                    console.log(
                      "Facility image loaded:",
                      `/assets/gallery/facility-${item}.webp`
                    );
                    e.target.classList.add("loaded");
                  }}
                />
                <div className="absolute inset-0 bg-dark-900/40 group-hover:bg-dark-900/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Certifications & Accreditations"
            subtitle="Recognized Excellence"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                className="bg-dark-50 p-6 rounded-xl text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-3xl mb-3">🏆</div>
                <p className="font-semibold text-dark-900">{cert}</p>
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
              Join the BodyFuel Family
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Experience the difference of premium training. Start your journey
              with us today.
            </p>
            <CTAButton
              variant="secondary"
              href="/membership"
              className="bg-white text-primary-600 hover:bg-dark-50"
            >
              Join the BodyFuel Family →
            </CTAButton>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
