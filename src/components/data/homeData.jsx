// Images
import map2 from '../../assets/homeImages/map2.jpg';
import climate from '../../assets/homeImages/climate.jpg';
import car from '../../assets/homeImages/car.jpg';
import pix from '../../assets/homeImages/pix.jpg';
import greeting from '../../assets/homeImages/greeting.jpg';
import samu from '../../assets/homeImages/samu.jpg';

// Icons
import { MdConstruction } from 'react-icons/md';
import { BiWorld } from 'react-icons/bi';
import { GiInauguration } from 'react-icons/gi';
import { FaPeopleGroup } from 'react-icons/fa6';

export const cityNumbers = [
  {
    id: 'days-to-build',
    icon: <MdConstruction className="text-5xl" />,
    title: '1,000 Days',
    description:
      'It took around 1000 days to build the city from scrap during the Kubitschek government.',
  },
  {
    id: 'inauguration-year',
    icon: <GiInauguration className="text-5xl" />,
    title: '1960',
    description:
      'Brasília was inaugurated on 21st May 1960, making it one of the younger capitals in the world.',
  },
  {
    id: 'unesco-year',
    icon: <BiWorld className="text-5xl" />,
    title: '1987',
    description: "That's the year it became a UNESCO World Heritage Site.",
  },
  {
    id: 'population',
    icon: <FaPeopleGroup className="text-5xl" />,
    title: '3 million inhabitants',
    description: 'Just recently the city reached 3 million inhabitants.',
  },
];

export const survivalTopics = [
  {
    id: 'grid-codes',
    image: map2,
    description:
      'Forget street names in the Plano Piloto. Brasília uses a logical grid of codes—like SQS 308 Bloco B or CLS 405. SQS and SQN stand for Superquadra Sul/Norte (residential superblocks), CLS/CLN are Comércio Local (neighborhood shops, bakeries, and bars), and Bloco is the specific building. Once you crack the code, finding your way around becomes surprisingly intuitive.',
  },
  {
    id: 'climate',
    image: climate,
    description:
      'Between May and September, Brasília’s dry season pushes air humidity down—often below 20%—under intense high-altitude sun. Carry a reusable water bottle everywhere, keep lip balm and saline spray handy, and wear sunscreen year-round. When the rainy season hits from October to April, expect sudden, heavy downpours that clear up just as fast.',
  },
  {
    id: 'transport',
    image: car,
    description:
      'Designed around the automobile, Brasília has wide avenues, tesourinhas (cloverleaf underpasses), and distances that look shorter on a map than they feel on foot. Ride-hailing apps like Uber and 99 are essential, alongside the metro for key corridors. One golden rule for pedestrians: drivers in Brasília actually stop at crosswalks—just extend your hand clearly before stepping off the curb.',
  },
  {
    id: 'payments-connectivity',
    image: pix,
    description:
      'Card payments via tap, Apple Pay, and Google Pay work almost everywhere, from supermarkets to street stalls. Locals rely heavily on Pix for instant transfers, though tourists without a Brazilian bank account can get by smoothly with international credit/debit cards and a small amount of cash as backup. For mobile data, check eSIM options ahead of arrival or bring a CPF (Brazilian taxpayer ID) if you plan to buy a local SIM card and activate certain services.',
  },
  {
    id: 'greetings',
    image: greeting,
    extraDivClass: 'min-md:hover:w-[40%] shrink-0 max-sm:px-5',
    extraTextClass:
      'w-[90%] max-md:text-sm overflow-x-hidden overflow-y-auto max-md:max-w-[220px]',
    description:
      'Culturally, Brasília is warm and polite: greeting people with a friendly bom dia, boa tarde, or boa noite when entering elevators, shops, or comércios locais goes a long way.',
  },
  {
    id: 'emergencies',
    image: samu,
    extraDivClass: 'min-md:hover:w-[40%] shrink-0 max-md:px-5 items-center',
    extraTextClass:
      'w-[90%] max-md:text-sm overflow-x-hidden overflow-y-auto max-sm:max-w-[250px]',
    description:
      'Save Brazil’s main emergency numbers before you need them: 190 for police, 192 for ambulance (SAMU), and 193 for firefighters. Public urgent care centers (UPAs) under the SUS system provide free emergency care to anyone in the country, including foreigners, while private hospitals and clinics offer faster non-emergency care if you have travel insurance. For consular matters, the main diplomatic missions are concentrated in the embassy sectors along the South and North wings.',
  },
];