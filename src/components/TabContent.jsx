import { motion } from "motion/react";
import frame from "../assets/frame.png";
import { FaArrowRight } from "react-icons/fa6";

// Later for img optimization.
// const rawImgs = import.meta.glob("../assets/*.png", { eager: true });
// const imgSrcs = Object.keys(rawImgs).map(
//   (src) => new URL(src, import.meta.url).href
// );

const TabContent = ({ activeTab, capitalize }) => {
  const content = {
    parents: {
      tagline:
        "A thoughtful way to deepen your understanding — no matter your routine.",
      taglineSecond:
        "We’ve built a simpler, faster way to match you with the right Ustaad — all streamlined to save you time and effort.",
      steps: [
        {
          title: "Tap Any Button",
          description: "Share your number — we’ll do the rest.",
        },
        {
          title: "Friendly Call from Madrasa",
          description:
            "We’ll understand your child’s needs and suggest a caring tutor.",
        },
        {
          title: "1st Free Demo Class",
          description:
            "Your child gets matched with a gentle, verified Ustaad.",
        },
        {
          title: "Start Monthly Learning",
          description:
            "If satisfied, you can start regular classes — or try a second free demo.",
        },
      ],
    },
    // Add content for other tabs
  };

  return (
    <main className="h-full px-4 flex flex-col gap-8 font-secondary">
      <motion.div
        className="bg-yellow-100 w-full flex gap-12 flex-col py-8 pb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="heading-primary">{capitalize(activeTab)}</h1>
        <div className="flex justify-center mx-auto max-w-[633px]">
          <img src={frame} className="max-w-full" />
        </div>
        <div className="flex items-start font-semibold">
          <p className="text-sm tracking-wide">{content[activeTab].tagline}</p>
          <FaArrowRight />
        </div>
      </motion.div>

      {/* Steps */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="heading-primary">How It Works</h1>
          <p className="text-sm tracking-wide font-light">
            {content[activeTab].taglineSecond}
          </p>
        </div>
        {/*  */}
        <section className="gap-4">
          {content[activeTab].steps.map((step, i) => (
            <div className="flex gap-3" key={i}>
              <span className="h-10 w-10 inline-block bg-primary-100 rounded-md" />
              <div className="text-xs flex flex-col gap-1">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </section>
      </section>
    </main>
  );
};

export default TabContent;
