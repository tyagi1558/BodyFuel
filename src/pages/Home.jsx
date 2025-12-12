import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Hero from "../components/Hero/Hero";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ProgramCard from "../components/ProgramCard/ProgramCard";
import TestimonialCard from "../components/TestimonialCard/TestimonialCard";
import CTAButton from "../components/CTAButton/CTAButton";
import AnimatedCounter from "../components/AnimatedCounter/AnimatedCounter";
import { programs } from "../data/programs";
import { testimonials } from "../data/testimonials";
import { pricingPlans } from "../data/pricing";

const Home = () => {
  const featuredPrograms = programs.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);
  const pricingPreview = pricingPlans;

  return (
    <>
      <Hero
        title="Transform Your Body. Fuel Your Strength."
        subtitle="BodyFuel — Premium Training for Real Results."
        ctaPrimary={{ label: "Join Now", href: "/membership" }}
        ctaSecondary={{ label: "Book Free Trial", href: "/contact" }}
        image="/assets/hero/hero-main.webp"
      />

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Programs"
            subtitle="Transform Your Fitness"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPrograms.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>
          <div className="text-center">
            <CTAButton variant="primary" href="/programs">
              Explore Programs →
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Membership Plans"
            subtitle="Choose Your Plan"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
            {pricingPreview.map((plan, index) => (
              <motion.div
                key={plan.id}
                className={`bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 ${
                  plan.popular ? "ring-4 ring-primary-500 scale-105" : ""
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
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-dark-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-dark-900">
                      ₹{plan.price.toLocaleString()}
                    </span>
                    <span className="text-dark-600">/{plan.duration}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.slice(0, 3).map((feature, idx) => (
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
                      <span className="text-dark-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <CTAButton
                  variant={plan.popular ? "primary" : "outline"}
                  className="w-full"
                  href="/membership"
                >
                  View Plans →
                </CTAButton>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <CTAButton variant="primary" href="/membership">
              View Plans →
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 bg-gradient-to-br from-dark-50 via-white to-dark-50 overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-30"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-primary-300 rounded-full blur-3xl opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-4"
          >
            <motion.span
              className="inline-block text-6xl mb-4"
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              💪
            </motion.span>
          </motion.div>

          <SectionTitle
            title="Success Stories"
            subtitle="What Our Members Say"
            center
            className="mb-16"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {featuredTestimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </motion.div>

          {/* Stats Banner with Animated Counters */}
          <motion.div
            className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "loop",
                ease: "linear",
              }}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative z-10">
              {[
                { number: 500, suffix: "+", label: "Happy Members" },
                { number: 95, suffix: "%", label: "Success Rate" },
                { number: 4.9, suffix: "/5", label: "Average Rating" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 + idx * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2">
                    <AnimatedCounter
                      end={stat.number}
                      suffix={stat.suffix}
                      duration={2}
                    />
                  </div>
                  <div className="text-primary-100 text-sm uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Facility"
            subtitle="State-of-the-Art Equipment"
            center
            className="mb-12"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.img
                  src={`/assets/gallery/gallery-${item}.webp`}
                  alt={`BodyFuel gym facility ${item}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.1 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: item * 0.1 + 0.2 }}
                  whileHover={{ scale: 1.1 }}
                  onError={(e) => {
                    console.error(
                      "Image failed to load:",
                      `/assets/gallery/gallery-${item}.webp`
                    );
                    e.target.style.backgroundColor = "#e5e7eb";
                  }}
                  onLoad={(e) => {
                    e.target.classList.add("loaded");
                  }}
                />
                <motion.div
                  className="absolute inset-0 bg-dark-900/40"
                  whileHover={{ backgroundColor: "rgba(17, 24, 39, 0.2)" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <CTAButton variant="primary" href="/gallery">
              View Full Gallery →
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Final CTA Banner with Animated Background */}
      <section className="relative py-20 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-600 overflow-hidden">
        {/* Moving gradient stripes */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)",
            backgroundSize: "200% 200%",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Ready to Train Like a Beast?
            </motion.h2>
            <p className="text-xl text-white/90 mb-8">
              Join BodyFuel today and start your transformation journey. Premium
              training, expert coaches, and a community that supports your
              goals.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <CTAButton
                variant="secondary"
                href="/membership"
                className="bg-white text-primary-600 hover:bg-dark-50 shadow-2xl"
              >
                Start Your Membership Today →
              </CTAButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
