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

const App = () => {
  return (
    <div className="flex-col flex min-h-screen">
      <NavBar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/admregions" element={<AdmRegions />} />
          <Route path="/toursites" element={<TourSites />} />
          <Route path="/metro" element={<Metro />} />
          <Route path="/localsmusic" element={<Music />} />
        </Routes>
      </div>
      <BottomBar />
    </div>
  );
};

export default App;
