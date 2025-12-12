import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ProgramCard from "../components/ProgramCard/ProgramCard";
import CTAButton from "../components/CTAButton/CTAButton";
import { programs } from "../data/programs";

const Programs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...new Set(programs.map((p) => p.category))];

  const filteredPrograms =
    selectedCategory === "All"
      ? programs
      : programs.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <div className="absolute inset-0">
          <img
            src="/assets/hero/programs-hero.webp"
            alt="BodyFuel Programs"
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
            Our Programs
          </motion.h1>
          <motion.p
            className="text-xl text-dark-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive fitness programs designed for every goal and fitness
            level
          </motion.p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Choose Your Program"
            subtitle="Transform Your Fitness"
            center
            className="mb-8"
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary-600 text-white"
                    : "bg-dark-100 text-dark-700 hover:bg-dark-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredPrograms.map((program, index) => (
              <div key={program.id} id={program.id}>
                <ProgramCard program={program} index={index} />
              </div>
            ))}
          </div>

          {/* Program Details */}
          <div className="max-w-4xl mx-auto space-y-12">
            {filteredPrograms.map((program) => (
              <motion.div
                key={program.id}
                id={program.id}
                className="bg-white rounded-xl shadow-lg p-8 md:p-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-64 object-cover rounded-lg"
                      loading="lazy"
                      onError={(e) => {
                        console.error("Image failed to load:", program.image);
                        e.target.style.backgroundColor = "#e5e7eb";
                      }}
                      onLoad={(e) => {
                        console.log("Image loaded:", program.image);
                        e.target.classList.add("loaded");
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-dark-900 mb-4">
                      {program.title}
                    </h3>
                    <p className="text-dark-700 mb-6">{program.description}</p>
                    <div className="mb-6">
                      <h4 className="font-bold text-dark-900 mb-2">
                        Benefits:
                      </h4>
                      <ul className="space-y-2">
                        {program.benefits.map((benefit, idx) => (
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
                            <span className="text-dark-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mb-6">
                      <p className="text-sm text-dark-600">
                        <span className="font-semibold">Duration:</span>{" "}
                        {program.duration}
                      </p>
                      <p className="text-sm text-dark-600 mt-2">
                        <span className="font-semibold">Perfect for:</span>{" "}
                        {program.whoItsFor}
                      </p>
                    </div>
                    <CTAButton variant="primary" href="/membership">
                      Start This Program →
                    </CTAButton>
                  </div>
                </div>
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
              Ready to Start Your Transformation?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join BodyFuel today and get access to all our premium programs
              with expert guidance.
            </p>
            <CTAButton
              variant="secondary"
              href="/membership"
              className="bg-white text-primary-600 hover:bg-dark-50"
            >
              Start Your Program →
            </CTAButton>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Programs;
