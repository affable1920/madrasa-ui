import { motion } from "motion/react";

const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Explore How Maktab Works
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Find the perfect learning experience for your needs
        </motion.p>
      </div>
    </div>
  );
};

export default Banner;
