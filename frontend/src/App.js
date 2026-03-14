// import React from 'react';
// import './App.css';
// import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// import '@fortawesome/fontawesome-free/css/all.min.css';
// import Navbar from './components/Navbar';
// import HomePage from './components/Home';
// import Apage from './components/Ab';
// import Upload from './components/Upload';
// // import Formm from './Components/Formm';
// // import AIChatbotResult from './Components/AIBotResult';
// import AIChatbotResult from "./components/AIChatbotResult";




// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/about" element={<Apage />} />
//         <Route path="/upload" element={<Upload />} />
//         <Route path="/chatbot" element={<AIChatbotResult />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// function App() {
//   return (
//     <Router>
//       <div className="bg-gray-950 min-h-screen text-white">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/about" element={<Apage />} />
//           <Route path="/upload" element={<Upload />} />
//           <Route path="/chatbot" element={<AIChatbotResult />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }
// import React from 'react';
// import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// import '@fortawesome/fontawesome-free/css/all.min.css';

// import Navbar from './components/Navbar';
// import HomePage from './components/Home';
// import Apage from './components/Ab';
// import Upload from './components/Upload';
// import AIChatbotResult from './components/AIChatbotResult';

// function App() {
//   return (
//     <Router>
//       <div className="bg-gray-950 min-h-screen text-white">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/about" element={<Apage />} />
//           <Route path="/upload" element={<Upload />} />
//           <Route path="/chatbot" element={<AIChatbotResult />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import HomePage from "./components/Home";
import Apage from "./components/Ab";
import Upload from "./components/Upload";
import AIChatbotResult from "./components/AIChatbotResult";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 0.5 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<Apage />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/chatbot" element={<AIChatbotResult />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="bg-gray-950 min-h-screen text-white">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
