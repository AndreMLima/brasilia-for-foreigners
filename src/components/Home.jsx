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

// Icons
import { MdConstruction } from 'react-icons/md';
import { BiWorld } from 'react-icons/bi';
import { GiInauguration } from 'react-icons/gi';
import { FaPeopleGroup } from 'react-icons/fa6';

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
          <motion.div
            whileHover={{
              scale: 1.07,
              background: '#66798F',
              color: '#0A141F',
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex flex-col items-center justify-center p-2 h-[300px] w-[200px] border-2 border-white rounded mr-4 mt-4 cursor-pointer duration-300 shadow-md shadow-black text-gray-200"
          >
            <MdConstruction className="text-5xl" />
            <h2 className="text-center font-bold text-3xl pb-2 font-[Akzidenz Grotesk]">
              1,000 Days
            </h2>
            <p className="text-center font-[Akzidenz Grotesk]">
              It took around 1000 days to build the city from scrap during the
              Kubitschek government.
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.07,
              background: '#66798F',
              color: '#0A141F',
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex flex-col items-center justify-center p-2 h-[300px] w-[200px] border-2 border-white rounded mr-4 mt-4 cursor-pointer duration-300 shadow-md shadow-black text-gray-200"
          >
            <GiInauguration className="text-5xl" />
            <h2 className="text-center font-bold text-3xl pb-2 font-[Akzidenz Grotesk]">
              1960
            </h2>
            <p className="text-center font-[Akzidenz Grotesk]">
              Brasília was inaugurated on 21st May 1960, making it one of the
              younger capitals in the world.
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.07,
              background: '#66798F',
              color: '#0A141F',
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex flex-col items-center justify-center p-2 h-[300px] w-[200px] border-2 border-white rounded mr-4 mt-4 cursor-pointer duration-300 shadow-md shadow-black text-gray-200"
          >
            <BiWorld className="text-5xl" />
            <h2 className="text-center font-bold text-3xl pb-2 font-[Akzidenz Grotesk]">
              1987
            </h2>
            <p className="text-center font-[Akzidenz Grotesk]">
              That's the year it became a UNESCO World Heritage Site.
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.07,
              background: '#66798F',
              color: '#0A141F',
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex flex-col items-center justify-center p-2 h-[300px] w-[200px] border-2 border-white rounded mr-4 mt-4 cursor-pointer duration-300 shadow-md shadow-black text-gray-200"
          >
            <FaPeopleGroup className="text-5xl" />
            <h2 className="text-center font-bold text-3xl pb-2 font-[Akzidenz Grotesk]">
              3 million inhabitants
            </h2>
            <p className="text-center font-[Akzidenz Grotesk]">
              Just recently the city reached 3 million inhabitants.
            </p>
          </motion.div>
        </div>

        {/* Get to know the map */}

        <div className="h-full w-full flex flex-col items-center bg-white">
          <h2 className="text-4xl font-bold text-[#19314D] pt-4 pb-6 text-shadow-sm text-shadow-gray-500">
            Get to know the map
          </h2>

          <div className="flex flex-wrap items-center justify-center pb-10">
            <img src={map} alt="" />

            <div className="items-center justify-center h-full w-[300px] border-white border-2 rounded-xl shadow-lg shadow-black cursor-pointer">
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

        {/* Survival Guide */}
        <div className="h-[100vh] w-full flex flex-col items-center bg-[#19314D]">
          <h2 className="text-4xl font-bold text-white pt-10 text-shadow-md text-shadow-black pb-8">
            Survival Guide
          </h2>

          <div className="h-full w-[90%] flex items-stretch justify-center rounded-xl overflow-hidden pb-20">
            {/* First Topic */}
            <motion.div
              initial="rest"
              whileHover="hover"
              className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 hover:w-[70%] transition-all duration-300 cursor-pointer overflow-hidden bg-center flex flex-col p-5 justify-end"
              style={{ backgroundImage: `url(${map2})` }}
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
                Forget street names in the Plano Piloto. Brasília uses a logical
                grid of codes—like SQS 308 Bloco B or CLS 405. SQS and SQN stand
                for Superquadra Sul/Norte (residential superblocks), CLS/CLN are
                Comércio Local (neighborhood shops, bakeries, and bars), and
                Bloco is the specific building. Once you crack the code, finding
                your way around becomes surprisingly intuitive.
              </motion.p>
            </motion.div>

            {/* Second Topic */}
            <motion.div
              initial="rest"
              whileHover="hover"
              className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 hover:w-[70%] transition-all duration-300 cursor-pointer overflow-hidden bg-center flex flex-col p-5 justify-end"
              style={{ backgroundImage: `url(${climate})` }}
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
                Between May and September, Brasília’s dry season pushes air
                humidity down—often below 20%—under intense high-altitude sun.
                Carry a reusable water bottle everywhere, keep lip balm and
                saline spray handy, and wear sunscreen year-round. When the
                rainy season hits from October to April, expect sudden, heavy
                downpours that clear up just as fast.
              </motion.p>
            </motion.div>

            {/* Third Topic */}
            <motion.div
              initial="rest"
              whileHover="hover"
              className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 hover:w-[70%] transition-all duration-300 cursor-pointer overflow-hidden bg-center flex flex-col p-5 justify-end"
              style={{ backgroundImage: `url(${car})` }}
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
                Designed around the automobile, Brasília has wide avenues,
                tesourinhas (cloverleaf underpasses), and distances that look
                shorter on a map than they feel on foot. Ride-hailing apps like
                Uber and 99 are essential, alongside the metro for key
                corridors. One golden rule for pedestrians: drivers in Brasília
                actually stop at crosswalks—just extend your hand clearly before
                stepping off the curb.
              </motion.p>
            </motion.div>

            {/* Fourth Topic */}
            <motion.div
              initial="rest"
              whileHover="hover"
              className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 hover:w-[70%] transition-all duration-300 cursor-pointer overflow-hidden bg-center flex flex-col p-5 justify-end"
              style={{ backgroundImage: `url(${pix})` }}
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
                Card payments via tap, Apple Pay, and Google Pay work almost
                everywhere, from supermarkets to street stalls. Locals rely
                heavily on Pix for instant transfers, though tourists without a
                Brazilian bank account can get by smoothly with international
                credit/debit cards and a small amount of cash as backup. For
                mobile data, check eSIM options ahead of arrival or bring a CPF
                (Brazilian taxpayer ID) if you plan to buy a local SIM card and
                activate certain services.
              </motion.p>
            </motion.div>

            {/* Fifth Topic */}
            <motion.div
              initial="rest"
              whileHover="hover"
              whileTap="active"
              className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 min-md:hover:w-[40%] shrink-0 max-md:active:w-[70%] transition-all duration-300 cursor-pointer overflow-hidden bg-center flex flex-col p-5 max-sm:px-5 justify-end"
              style={{ backgroundImage: `url(${greeting})` }}
            >
              <div className="pointer-events-none absolute h-full w-full inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />
              <motion.p
                variants={{
                  rest: { opacity: 0, y: -20 },
                  hover: { opacity: 1, y: 0 },
                  active: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-[90%] text-white max-md:text-sm font-bold relative z-10 overflow-x-hidden overflow-y-auto w-full max-md:max-w-[220px]"
              >
                Culturally, Brasília is warm and polite: greeting people with a
                friendly bom dia, boa tarde, or boa noite when entering
                elevators, shops, or comércios locais goes a long way.
              </motion.p>
            </motion.div>

            {/* Sixth Topic */}
            <motion.div
              initial="rest"
              whileHover="hover"
              whileTap="active"
              className="group relative h-[100%] w-[15%] rounded-xl mr-1.5 min-md:hover:w-[40%] shrink-0 max-md:active:w-[70%] transition-all duration-300 cursor-pointer overflow-hidden bg-center flex flex-col p-5 max-md:px-5 justify-end items-center"
              style={{ backgroundImage: `url(${samu})` }}
            >
              <div className="pointer-events-none absolute h-full w-full inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />
              <motion.p
                variants={{
                  rest: { opacity: 0, y: -20 },
                  hover: { opacity: 1, y: 0 },
                  active: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-[90%] text-white max-md:text-sm font-bold relative z-10 overflow-x-hidden overflow-y-auto w-full max-sm:max-w-[250px]"
              >
                Save Brazil’s main emergency numbers before you need them: 190
                for police, 192 for ambulance (SAMU), and 193 for firefighters.
                Public urgent care centers (UPAs) under the SUS system provide
                free emergency care to anyone in the country, including
                foreigners, while private hospitals and clinics offer faster
                non-emergency care if you have travel insurance. For consular
                matters, the main diplomatic missions are concentrated in the
                embassy sectors along the South and North wings.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
