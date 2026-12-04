import { useState } from 'react';
import { FiAlignJustify } from 'react-icons/fi';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  const [showLinks, setShowLinks] = useState(false);

  const reveal = () => setShowLinks(!showLinks);

  const links = (
    <div
      id="links"
      className="w-full h-full bg-[#222830] max-md:flex-col flex items-center justify-center text-white text-[clamp(0.8rem,1rem,1.5rem)]"
    >
      <Link
        to="/"
        className="ml-[1vw] hover:bg-[#66798F] transition-colors duration-600 px-1 py-1 rounded"
      >
        Home
      </Link>
      <Link
        to="/history"
        className="ml-[1vw] hover:bg-[#66798F] transition-colors duration-600 px-1 py-1 rounded"
      >
        History
      </Link>
      <Link
        to="/admregions"
        className="ml-[1vw] hover:bg-[#66798F] transition-colors duration-600 px-1 py-1 rounded"
      >
        Administrative Regions
      </Link>
      <Link
        to="/toursites"
        className="ml-[1vw] hover:bg-[#66798F] transition-colors duration-600 px-1 py-1 rounded"
      >
        Touristic Sites
      </Link>
      <Link
        to="/metro"
        className="ml-[1vw] hover:bg-[#66798F] transition-colors duration-600 px-1 py-1 rounded"
      >
        Metro
      </Link>
      <Link
        to="/localsmusic"
        className="ml-[1vw] hover:bg-[#66798F] transition-colors duration-600 px-1 py-1 rounded"
      >
        Local's Music
      </Link>
    </div>
  );

  return (
    <div className="z-500 sticky top-0 h-[7%] block bg-[#222830] py-3 md:py-2 px-2">
      <div className="hidden md:flex w-full">{links}</div>
      <AnimatePresence>
        {showLinks && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'circInOut' }}
            className="flex md:hidden w-full absolute top-full"
          >
            {links}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={reveal}
        className="cursor-pointer md:hidden ml-[15px] text-white"
      >
        <FiAlignJustify size={30} />
      </button>
    </div>
  );
};

export default NavBar;
