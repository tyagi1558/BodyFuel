import { motion } from "framer-motion";

const TestimonialCard = ({ testimonial, index = 0 }) => {
  return (
    <motion.div
      className="relative bg-white rounded-xl shadow-lg p-6 overflow-hidden group"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        y: -10,
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(244, 63, 94, 0.2)",
      }}
    >
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
      />

      {/* Fitness Badge */}
      <motion.div
        className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: index * 0.15 + 0.4,
          type: "spring",
        }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        Verified
      </motion.div>

      <div className="flex items-center mb-4 relative z-10">
        <motion.div
          className="relative"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: index * 0.15 + 0.2,
            type: "spring",
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <div className="absolute inset-0 bg-primary-500 rounded-full blur-md opacity-50 animate-pulse" />
          <img
            src={testimonial.image}
            alt={`${testimonial.name} testimonial`}
            className="relative w-16 h-16 rounded-full object-cover mr-4 border-4 border-white shadow-lg"
            loading="lazy"
            onLoad={(e) => {
              e.target.classList.add("loaded");
            }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
        >
          <h4 className="font-bold text-dark-900 text-lg">
            {testimonial.name}
          </h4>
          <p className="text-sm text-dark-600">{testimonial.role}</p>
        </motion.div>
      </div>

      <motion.div
        className="flex mb-3 gap-1"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
      >
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.svg
            key={i}
            className="w-5 h-5 text-yellow-400"
            fill="currentColor"
            viewBox="0 0 20 20"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: index * 0.15 + 0.5 + i * 0.1,
              type: "spring",
            }}
            whileHover={{ scale: 1.3, rotate: 360 }}
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </motion.svg>
        ))}
      </motion.div>

      <motion.p
        className="text-dark-700 mb-3 italic text-base leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.6 }}
      >
        "{testimonial.text}"
      </motion.p>

      <motion.div
        className="flex items-center justify-between"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.7 }}
      >
        <p className="text-sm text-primary-600 font-bold bg-primary-50 px-3 py-1 rounded-full">
          {testimonial.program}
        </p>
        <motion.div
          className="text-2xl"
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        >
          💪
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default TestimonialCard;
