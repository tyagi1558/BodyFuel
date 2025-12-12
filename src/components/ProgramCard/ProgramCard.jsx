import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import CTAButton from "../CTAButton/CTAButton";

const ProgramCard = ({ program, index = 0 }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="relative h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <motion.div
        className="relative w-full h-full cursor-pointer"
        onHoverStart={() => setIsFlipped(true)}
        onHoverEnd={() => setIsFlipped(false)}
        style={{ perspective: "1000px" }}
      >
        {/* Front of Card */}
        <motion.div
          className="bg-white rounded-xl shadow-lg overflow-hidden h-full"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <div className="relative h-64 overflow-hidden group">
            <motion.img
              src={program.image}
              alt={`${program.title} program at BodyFuel`}
              className="w-full h-full object-cover"
              loading="lazy"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              onError={(e) => {
                console.error("Image failed to load:", program.image);
                e.target.style.display = "none";
              }}
              onLoad={(e) => {
                console.log("Image loaded successfully:", program.image);
                e.target.classList.add("loaded");
              }}
            />
            {/* Glow effect on hover */}
            <motion.div className="absolute inset-0 bg-gradient-to-t from-primary-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
              {program.category}
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-2xl font-bold text-dark-900 mb-3">
              {program.title}
            </h3>
            <p className="text-dark-600 mb-4 line-clamp-3">
              {program.description}
            </p>
            <div className="mb-4">
              <p className="text-sm font-semibold text-dark-700 mb-2">
                Duration: {program.duration}
              </p>
              <p className="text-sm text-dark-600">{program.whoItsFor}</p>
            </div>
            <Link to={`/programs#${program.id}`}>
              <CTAButton variant="primary" className="w-full">
                Start This Program →
              </CTAButton>
            </Link>
          </div>
        </motion.div>

        {/* Back of Card (on flip) */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-2xl p-6 text-white flex flex-col justify-center items-center"
          animate={{ rotateY: isFlipped ? 0 : -180 }}
          transition={{ duration: 0.6 }}
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <h3 className="text-2xl font-bold mb-4 text-center">
            {program.title}
          </h3>
          <ul className="space-y-2 mb-6 text-sm">
            {program.benefits.slice(0, 4).map((benefit, idx) => (
              <li key={idx} className="flex items-start">
                <svg
                  className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <Link to={`/programs#${program.id}`}>
            <motion.button
              className="bg-white text-primary-600 px-6 py-2 rounded-lg font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More →
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ProgramCard;
