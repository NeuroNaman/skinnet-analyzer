



import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import skin from "../assets/skinvision.webp";
import car from "../assets/rash.png";
import Footer from "./Footer";

import athleteFoot from "../assets/diseases/athlete-foot.jpg";
import nailFungus from "../assets/diseases/nail-fungs.jpg";
import ringworm from "../assets/diseases/ringworm.jpg";
import cellulitis from "../assets/diseases/cellulitis.jpg";
import impetigo from "../assets/diseases/impetigo.jpg";
import chickenpox from "../assets/diseases/chickenpox.jpg";
import shingle from "../assets/diseases/shingle.jpg";
import larva from "../assets/diseases/larva.jpg";

function HomePage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const diseases = [
    {
      title: "Athlete Foot",
      image: athleteFoot,
      description:
        "A fungal infection affecting the skin between toes in warm, moist environments.",
      symptoms: [
        { title: "Itching", detail: "Persistent irritation between toes." },
        { title: "Cracks", detail: "Skin splits due to dryness and infection." },
        { title: "Burning", detail: "Mild to intense burning sensation." },
        { title: "Peeling", detail: "Flaky skin shedding in infected area." },
      ],
    },
    {
      title: "Nail Fungus",
      image: nailFungus,
      description:
        "Gradual fungal infection causing nail damage and discoloration.",
      symptoms: [
        { title: "Thickened Nails", detail: "Abnormal nail growth and hardness." },
        { title: "Discoloration", detail: "Yellow or white nail patches." },
        { title: "Brittle Nails", detail: "Nails break easily." },
        { title: "Odor", detail: "Unpleasant smell from infected nail." },
      ],
    },
    {
      title: "Ringworm",
      image: ringworm,
      description:
        "Contagious fungal infection forming circular red rash patterns.",
      symptoms: [
        { title: "Red Rash", detail: "Circular ring-like rash." },
        { title: "Itching", detail: "Severe itching around rash." },
        { title: "Scaly Skin", detail: "Dry and flaky skin patches." },
        { title: "Inflammation", detail: "Swollen irritated skin." },
      ],
    },
    {
      title: "Cellulitis",
      image: cellulitis,
      description:
        "A serious bacterial infection requiring immediate medical care.",
      symptoms: [
        { title: "Fever", detail: "Elevated body temperature." },
        { title: "Redness", detail: "Expanding red skin area." },
        { title: "Swelling", detail: "Skin becomes swollen and tight." },
        { title: "Warm Skin", detail: "Area feels warm to touch." },
      ],
    },
    {
      title: "Impetigo",
      image: impetigo,
      description:
        "Highly contagious bacterial infection common in children.",
      symptoms: [
        { title: "Sores", detail: "Painful red sores." },
        { title: "Blisters", detail: "Fluid-filled blisters." },
        { title: "Itching", detail: "Persistent itchiness." },
        { title: "Crusting", detail: "Honey-colored crusts." },
      ],
    },
    {
      title: "Chickenpox",
      image: chickenpox,
      description:
        "Viral infection causing itchy rash and fluid-filled blisters.",
      symptoms: [
        { title: "Fever", detail: "Mild to moderate fever." },
        { title: "Rashes", detail: "Widespread skin rash." },
        { title: "Blisters", detail: "Fluid-filled spots." },
        { title: "Tiredness", detail: "Weakness and fatigue." },
      ],
    },
    {
      title: "Shingles",
      image: shingle,
      description:
        "Painful viral infection affecting nerve pathways.",
      symptoms: [
        { title: "Burning Pain", detail: "Sharp nerve pain." },
        { title: "Rash", detail: "Localized red rash." },
        { title: "Blisters", detail: "Clusters of blisters." },
        { title: "Nerve Pain", detail: "Persistent tingling pain." },
      ],
    },
    {
      title: "Cutaneous Larva Migrans",
      image: larva,
      description:
        "Parasitic infection producing red track-like skin patterns.",
      symptoms: [
        { title: "Red Lines", detail: "Snake-like red marks." },
        { title: "Rashes", detail: "Localized rash patches." },
        { title: "Itching", detail: "Severe itch sensation." },
        { title: "Swelling", detail: "Inflamed skin areas." },
      ],
    },
  ];

  return (
    <div className="px-6 md:px-20 py-28 space-y-36 bg-[#060c1a]">

      {/* HERO SECTION */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="max-w-[1500px] mx-auto"
      >
        <div className="bg-[#0b1628] rounded-[56px] px-24 py-28
                        grid md:grid-cols-3 gap-24 items-center
                        shadow-[0_80px_200px_rgba(0,0,0,0.9)]
                        transition-all duration-500">

          <motion.img
            src={car}
            alt=""
            className="w-64 mx-auto"
            whileHover={{ scale: 1.08 }}
          />

          <div className="text-center space-y-10">
            <h1 className="text-6xl font-bold leading-tight">
              Say No to{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Skin Diseases
              </span>
            </h1>

            <p className="text-gray-400 text-2xl">
              AI-powered instant risk analysis in seconds.
            </p>

            <Link to="/upload">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 
                           shadow-xl shadow-blue-500/30 text-xl"
              >
                CHECK YOUR SKIN NOW
              </motion.button>
            </Link>
          </div>

          <motion.img
            src={skin}
            alt=""
            className="w-[460px] mx-auto rounded-3xl shadow-2xl"
            whileHover={{ scale: 1.05 }}
          />
        </div>
      </motion.div>

      {/* SECTION HEADING */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center space-y-4"
      >
        <h2 className="text-5xl font-bold text-white">
          What Can You Detect?
        </h2>
        <p className="text-gray-400 text-xl">
          AI-powered detection for 8 major skin conditions
        </p>
      </motion.div>

      {/* CARDS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">

        {diseases.map((disease, index) => (
          <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="bg-[#0b1628] rounded-3xl overflow-hidden
                       border border-[#1e293b]
                       shadow-[0_40px_100px_rgba(0,0,0,0.8)]
                       hover:shadow-[0_50px_140px_rgba(99,102,241,0.4)]
                       transition-all duration-500"
          >
            <div className="flex">

              <div className="w-48 h-64 overflow-hidden">
                <img
                  src={disease.image}
                  alt={disease.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 flex-1 space-y-6">

                <h3 className="text-2xl font-semibold text-blue-400">
                  {disease.title}
                </h3>

                <p className="text-gray-400 text-base leading-relaxed">
                  {disease.description}
                </p>

                <div className="space-y-4">
                  {disease.symptoms.map((symptom, i) => (
                    <div key={i}>
                      <p className="text-white font-medium">
                        • {symptom.title}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {symptom.detail}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </motion.div>
        ))}

      </div>

      <Footer />
    </div>
  );
}

export default HomePage;












