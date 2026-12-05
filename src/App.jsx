import { Routes, Route } from 'react-router-dom';
import { useContext } from 'react';
import './App.css';
import NavBar from './components/NavBar';
import BottomBar from './components/BottomBar';
import Home from './components/Home';
import History from './components/History';
import AdmRegions from './components/AdmRegions';
import TourSites from './components/TourSites';
import Metro from './components/Metro';
import Music from './components/Music';
import { motion, AnimatePresence } from 'motion/react';
import {useLocation} from 'react-router-dom';

const App = () => {
  const location = useLocation();

  return (
    <div className="flex-col flex min-h-screen bg-[#19314d]">
      <NavBar />
      <div className="flex-1">
        <AnimatePresence mode='wait'>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/history" element={<PageTransition><History /></PageTransition>} />
            <Route path="/admregions" element={<PageTransition><AdmRegions /></PageTransition>} />
            <Route path="/toursites" element={<PageTransition><TourSites /></PageTransition>} />
            <Route path="/metro" element={<PageTransition><Metro /></PageTransition>} />
            <Route path="/localsmusic" element={<PageTransition><Music /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </div>
      <BottomBar />
    </div>
  );
};

function PageTransition({ children }) {
  return (
    <motion.main
      className="page"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.3, ease:'easeOut' }}
    >
      {children}
    </motion.main>
  );
}

export default App;
