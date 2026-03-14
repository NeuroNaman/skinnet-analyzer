import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative mt-52 bg-[#0b1628] overflow-hidden">

      {/* Subtle Top Divider (Same vibe as cards border) */}
      <div className="h-[1px] w-full bg-[#1e293b]"></div>

      <div className="px-10 md:px-28 py-24">

        <div className="grid md:grid-cols-4 gap-20">

          {/* BRAND */}
          <div className="space-y-8 max-w-sm">
            <h2 className="text-4xl font-bold text-blue-400">
              Skintelix
            </h2>

            <p className="text-gray-300 text-base leading-relaxed">
              Skintelix is a next-generation dermatology intelligence platform 
              powered by deep learning and real-time inference systems, 
              delivering AI-driven skin diagnostics with clinical precision.
            </p>

            <p className="text-gray-500 text-sm">
              Built for modern healthcare innovation.
            </p>
          </div>

          {/* PLATFORM */}
          <div className="space-y-6">
            <h3 className="text-white text-xl font-semibold">Platform</h3>

            <ul className="space-y-4 text-gray-400 text-base">
              <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
              <li><Link to="/upload" className="hover:text-blue-400 transition">Early Detection</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition">How It Works</Link></li>
              <li><Link to="/chatbot" className="hover:text-blue-400 transition">AI Assistant</Link></li>
            </ul>
          </div>

          {/* TECHNOLOGY */}
          <div className="space-y-6">
            <h3 className="text-white text-xl font-semibold">Technology</h3>

            <ul className="space-y-4 text-gray-400 text-base">
              <li className="hover:text-blue-400 transition cursor-pointer">
                CNN Ensemble Architecture
              </li>
              <li className="hover:text-blue-400 transition cursor-pointer">
                Real-Time Inference Engine
              </li>
              <li className="hover:text-blue-400 transition cursor-pointer">
                AI Risk Stratification
              </li>
              <li className="hover:text-blue-400 transition cursor-pointer">
                Predictive Health Analytics
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div className="space-y-6">
            <h3 className="text-white text-xl font-semibold">Company</h3>

            <ul className="space-y-4 text-gray-400 text-base">
              <li><Link to="/faq" className="hover:text-blue-400 transition">FAQ</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-blue-400 transition">Terms of Use</Link></li>
            </ul>

            <div className="pt-6 text-gray-400 text-base space-y-2">
              <p>support@skintelix.ai</p>
              <p>Global AI Operations</p>
              <p>24/7 Intelligent Assistance</p>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-[#1e293b] mt-20 pt-8 
                        flex flex-col md:flex-row justify-between 
                        items-center text-gray-500 text-sm">

          <p>
            © {new Date().getFullYear()} Skintelix Inc. All rights reserved.
          </p>

          <p className="mt-4 md:mt-0">
            Engineering AI-powered dermatology.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
