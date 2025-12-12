import { motion } from 'framer-motion';

const SectionTitle = ({ 
  title, 
  subtitle, 
  center = false,
  className = '' 
}) => {
  const containerClasses = center ? 'text-center' : '';
  
  return (
    <motion.div
      className={`${containerClasses} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {subtitle && (
        <motion.p
          className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        {title}
      </motion.h2>
    </motion.div>
  );
};

export default SectionTitle;

