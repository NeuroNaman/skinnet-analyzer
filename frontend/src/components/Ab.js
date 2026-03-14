import { motion } from "framer-motion";
import sim from "../assets/simp.png";
import acc from "../assets/access.png";

function Apage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="bg-[#060c1a] text-white px-6 md:px-20 py-28 space-y-32">

      {/* HERO SECTION */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center max-w-5xl mx-auto space-y-8"
      >
        <h1 className="text-6xl font-bold">
          About{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Skintelix
          </span>
        </h1>

        <p className="text-xl text-gray-400 leading-relaxed">
          Skintelix is a next-generation AI dermatology intelligence platform 
          engineered to empower early skin condition detection through deep learning, 
          real-time inference systems, and predictive analytics.
        </p>

        <p className="text-2xl font-semibold text-blue-400">
          Early Detection Saves Lives.
        </p>
      </motion.div>

      {/* WHY SECTION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center space-y-6"
      >
        <h2 className="text-5xl font-bold">
          Why Choose{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Skintelix?
          </span>
        </h2>

        <p className="text-gray-400 text-lg">
          Built with cutting-edge AI architecture to deliver speed, accuracy, and accessibility.
        </p>
      </motion.div>

      {/* FEATURE CARDS */}
      <div className="grid md:grid-cols-2 gap-16 max-w-7xl mx-auto">

        {/* SIMPLE TO USE */}
        <motion.div
          whileHover={{ y: -10 }}
          className="bg-[#0b1628] rounded-3xl p-12
                     border border-[#1e293b]
                     shadow-[0_40px_120px_rgba(0,0,0,0.8)]
                     hover:shadow-[0_50px_150px_rgba(99,102,241,0.4)]
                     transition-all duration-500"
        >
          <div className="flex items-center space-x-8">

            <div className="w-32">
              <img src={sim} alt="Simple" className="w-full" />
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-semibold text-blue-400">
                1. Effortless & Intelligent
              </h3>

              <p className="text-gray-400 leading-relaxed text-lg">
                Simply capture or upload a skin image and let our AI-driven 
                CNN ensemble architecture analyze patterns instantly.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Within seconds, Skintelix provides intelligent risk insights 
                and guides you on whether medical attention is recommended.
              </p>
            </div>

          </div>
        </motion.div>

        {/* ACCESSIBLE */}
        <motion.div
          whileHover={{ y: -10 }}
          className="bg-[#0b1628] rounded-3xl p-12
                     border border-[#1e293b]
                     shadow-[0_40px_120px_rgba(0,0,0,0.8)]
                     hover:shadow-[0_50px_150px_rgba(139,92,246,0.4)]
                     transition-all duration-500"
        >
          <div className="flex items-center space-x-8">

            <div className="w-32">
              <img src={acc} alt="Accessible" className="w-full" />
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-semibold text-purple-400">
                2. Accessible Anytime, Anywhere
              </h3>

              <p className="text-gray-400 leading-relaxed text-lg">
                Skintelix is available 24/7, enabling proactive skin monitoring 
                directly from your device.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Whether at home, traveling, or in remote locations, 
                intelligent dermatology support remains at your fingertips.
              </p>
            </div>

          </div>
        </motion.div>

      </div>

      {/* TECHNOLOGY SECTION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center max-w-6xl mx-auto space-y-10"
      >
        <h2 className="text-5xl font-bold">
          Powered by{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Advanced AI Architecture
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              title: "CNN Ensemble Model",
              desc: "Multiple deep learning architectures combined for higher prediction stability and accuracy.",
            },
            {
              title: "Real-Time Inference",
              desc: "Optimized AI pipeline delivering instant analysis with minimal latency.",
            },
            {
              title: "Risk Stratification Engine",
              desc: "Smart probability-based scoring system guiding users toward informed decisions.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-[#0b1628] p-8 rounded-3xl
                         border border-[#1e293b]
                         shadow-[0_20px_60px_rgba(0,0,0,0.7)]
                         hover:shadow-[0_30px_80px_rgba(99,102,241,0.4)]
                         transition-all duration-500"
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </motion.div>

    </div>
  );
}

export default Apage;
