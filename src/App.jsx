import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TabContent from "./components/TabContent";
import TabNav from "./components/TabNav";
import Banner from "./components/Banner";
import CTA from "./components/CTA";

const App = () => {
  const tabs = [
    { type: "parents" },
    { type: "kids" },
    { type: "students" },
    { type: "professionals" },
    { type: "tutors" },
  ];

  const [activeTab, setActiveTab] = useState(() => tabs[0].type || "parents");

  const onSelectTab = (tab) => setActiveTab(tab);
  const capitalize = React.useCallback((str) => {
    const isStr = !!String(str);

    if (!isStr) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }, []);

  return (
    <div className="h-full py-14">
      <TabNav
        tabs={tabs}
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        capitalize={capitalize}
      />
      <TabContent activeTab={activeTab} capitalize={capitalize} />
    </div>
  );
};

export default App;
