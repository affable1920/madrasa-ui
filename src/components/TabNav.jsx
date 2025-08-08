import { motion } from "motion/react";

const TabNav = ({ tabs, activeTab, onSelectTab, capitalize }) => {
  return (
    <nav className="flex gap-4 w-full justify-evenly border-2 border-gray-100 bg-light/25">
      {tabs.map((tab, i) => (
        <motion.button
          key={i}
          className={`text-sm font-bold pointer tracking-wide px-2 py-1 border-x-[1px] border-gray-200 
              ${
                tab?.type == activeTab &&
                "border-b-2 border-primary-600 bg-primary-100 text-primary-600"
              }`}
          onClick={() => onSelectTab(tab.type)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <h3>{capitalize(tab.type)}</h3>
        </motion.button>
      ))}
    </nav>
  );
};

export default TabNav;
