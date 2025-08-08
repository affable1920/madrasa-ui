import { motion } from "motion/react";

const CTA = () => {
  return (
    <motion.div
      className="text-center mt-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <button className="bg-primary text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
        Start With 2 Free Demo Classes
      </button>
    </motion.div>
  );
};

export default CTA;
