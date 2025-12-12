import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CTAButton from '../CTAButton/CTAButton';

const TrainerCard = ({ trainer, index = 0 }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={trainer.image}
          alt={`${trainer.name} - ${trainer.specialization} trainer at BodyFuel`}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-dark-900 mb-2">{trainer.name}</h3>
        <p className="text-primary-600 font-semibold mb-3">{trainer.specialization}</p>
        <p className="text-dark-600 text-sm mb-3">{trainer.bio}</p>
        <div className="mb-4">
          <p className="text-sm text-dark-700 mb-1">
            <span className="font-semibold">Experience:</span> {trainer.experience}
          </p>
          <div className="mt-2">
            <p className="text-sm font-semibold text-dark-700 mb-1">Certifications:</p>
            <div className="flex flex-wrap gap-2">
              {trainer.certifications.map((cert, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-dark-100 text-dark-700 px-2 py-1 rounded"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Link to="/contact">
          <CTAButton variant="primary" className="w-full">
            Book a Session →
          </CTAButton>
        </Link>
      </div>
    </motion.div>
  );
};

export default TrainerCard;

