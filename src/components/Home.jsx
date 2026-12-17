// Images
import phototest from '../assets/homeImages/phototest.jpg';
import map from '../assets/homeImages/map.png';
import map2 from '../assets/homeImages/map2.jpg';
import climate from '../assets/homeImages/climate.jpg';
import car from '../assets/homeImages/car.jpg';
import pix from '../assets/homeImages/pix.jpg';
import greeting from '../assets/homeImages/greeting.jpg';
import samu from '../assets/homeImages/samu.jpg';

// Motion
import { motion, AnimatePresence, easeIn } from 'motion/react';

// Data
import {cityNumbers} from './data/homeData.jsx';
import {survivalTopics} from './data/homeData.jsx';

const Home = () => {
  return (
    <div className="z-0 h-[100%] w-[100%]">
      {/* Show Video */}
      <div className="h-full relative" id="">
        <img
          src={phototest}
          alt=""
          className="w-full h-130 object-cover relative"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white p-4 text-center"
        >
          <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 3, ease: 'easeIn' }}
            className="text-4xl font-bold font-[Akzidenz Grotesk]"
          >
            Brasília For Foreigners
          </motion.h1>
        </motion.div>
      </div>

      {/* Content */}
      <div className="h-full flex flex-col items-center justify-center bg-[#19314D]">
        <h2 className="text-4xl font-bold text-white pt-10 text-shadow-md text-shadow-black">
          The city in numbers
        </h2>

        {/* The City in Numbers */}
        <div className="flex flex-wrap mt-10 mb-4 pl-2 items-center justify-center pb-20">
          {cityNumbers.map((item) => (
            
            <motion.div
              whileHover={{
                scale: 1.07,
                background: '#66798F',
                color: '#0A141F',
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="flex flex-col items-center justify-center p-2 h-[300px] w-[200px] border-2 border-white rounded mr-4 mt-4 duration-300 shadow-md shadow-black text-gray-200"
            > 
              {item.icon}
              <h2 className="text-center font-bold text-3xl pb-2 font-[Akzidenz Grotesk]">
                {item.title}
              </h2>
              <p className="text-center font-[Akzidenz Grotesk]">
                {item.description}
              </p>
            </motion.div>
          ))}
          
        </div>

        {/* Get to know the map */}

        <div className="h-full w-full flex flex-col items-center bg-white">
          <h2 className="text-4xl font-bold text-[#19314D] pt-4 pb-6 text-shadow-sm text-shadow-gray-500">
            Get to know the map
          </h2>

          <div className="flex flex-wrap items-center justify-center pb-10">
            <img src={map} alt="" />

            <div className="items-center justify-center h-full w-[300px] border-white border-2 rounded-xl shadow-lg shadow-black">
              <p className="text-center font-bold text-2xl px-3 py-4 font-[Akzidenz Grotesk]">
                Structured around two main axes by Lúcio Costa, the Plano Piloto
                is split into{' '}
                <span className="text-red-600">Asa Sul (South Wing)</span> and{' '}
                <span className="text-pink-600">Asa Norte (North Wing)</span> by
                the curved north–south axis, while the east–west{' '}
                <span className="text-yellow-500">Eixo Monumental</span> holds
                civic landmarks and government buildings. Its wings are
                organized into numbered blocks and superblocks with local
                commerce and green areas. The city also has the huge park{' '}
                <span className="text-green-600">Parque da Cidade</span> and an
                artificial lake called{' '}
                <span className="text-blue-600">Lake Paranoá</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Survival Guide Desktop */}
        <div className="h-[100vh] w-full flex flex-col items-center bg-[#19314D] max-sm:hidden">
          <h2 className="text-4xl font-bold text-white pt-10 text-shadow-md text-shadow-black pb-8">
            Survival Guide
          </h2>

          <div className="h-full w-[90%] flex items-stretch justify-center rounded-xl overflow-hidden pb-20">

            {survivalTopics.map((item) => (
            <motion.div
            initial="rest"
            whileHover="hover"
            className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 hover:w-[70%] transition-all duration-300 overflow-hidden bg-center flex flex-col p-5 justify-end"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="pointer-events-none absolute h-full w-full inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <motion.p
              variants={{
                rest: { opacity: 0, y: -20 },
                hover: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-white font-bold relative z-10"
            >
              {item.description}
            </motion.p>
          </motion.div>              
            ))}

          </div>
        </div>


        {/* Survival Guide Mobile */}
        <div className="h-[100vh] w-full flex flex-col justify-center items-center bg-black min-sm:hidden max-sm:flex">
          <h2 className="text-4xl font-bold text-white pt-10 text-shadow-md text-shadow-black pb-8">
            Survival Guide
          </h2>

          <div className="h-full w-[90%] flex justify-center rounded-xl overflow-hidden pb-20">

            {survivalTopics.map((item) => (
            <motion.div
            initial="rest"
            whileHover="hover"
            className="group relative h-[100%] w-[30%] rounded-xl mr-1.5 hover:w-[70%] transition-all duration-300 overflow-hidden bg-center flex flex-col p-5 justify-end"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="pointer-events-none absolute h-full w-full inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <motion.p
              variants={{
                rest: { opacity: 0, y: -20 },
                hover: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-white font-bold relative z-10"
            >
              {item.description}
            </motion.p>
          </motion.div>              
            ))}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
