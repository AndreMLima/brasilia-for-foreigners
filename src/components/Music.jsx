// Motion
import { motion, AnimatePresence, easeIn } from 'motion/react';

// Audio Player
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import exampleMp3 from '../assets/musicsmp3/example.mp3';

// Example Image
import exampleImg from '../assets/example.jpg'

// Music and Artist Data
import {iconicArtists} from './data/musicData.js'
import {liveVenues} from './data/musicData.js'

// Icons
import { SlLocationPin } from "react-icons/sl";

const Player = ({src}) => {
  return (
    <AudioPlayer
      src={src}
      onPlay={(e) => console.log('onPlay')}
      showFilledProgress
      className="rounded-xl shadow-lg shadow-black max-w-md m-2 z-2"
    />
  );
};

const Music = () => {

  return (
    <div className='h-full w-[full] justify-center items-center flex flex-col text-center'>
      <div className='h-full w-[80%] text-white'>
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: 'easeIn' }}
          className="text-4xl font-bold font-[Akzidenz Grotesk] py-6 px-6 max-sm:text-3xl text-center text-shadow-md text-shadow-black text-center"
          >
          From Rock to Choro: The music scenario in Brasília
        </motion.h1>
      <p className='text-xl '>Forget the samba clichés for a moment. Discover how Brazil’s modernist capital became the rebellious cradle of national rock, vibrant hip-hop, and world-class instrumental choro.</p>

      <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>Why is Brasília the "Capital of Rock"?</h2>
      <p className='text-xl pb-4'>While Rio de Janeiro is famous for samba and bossa nova, Brasília holds the title of Brazil’s rock capital. In the late 1970s and 1980s, a generation of teenagers—many the children of diplomats, civil servants, and university professors—grew up surrounded by wide avenues, concrete monuments, and political censorship during Brazil's military dictatorship.</p>
      <p className='text-xl pb-4'>With few entertainment options in the newly built city and access to imported post-punk vinyl records brought from abroad, young musicians formed garage bands in the Superquadras of Asa Sul and Asa Norte. Their lyrics captured urban isolation, political frustration, and youth restlessness, sparking a musical movement that forever changed Brazilian pop culture.</p>
      <blockquote className='text-2xl pb-4 italic text-bold underline'>"Concrete architecture shaped the sound: sharp, direct, and impossible to ignore".</blockquote>
      </div>

      {/* Section of Artists */}
      <section className='text-white w-[80%] h-[50%] mb-5'>
        <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>Iconic Artists & Must-Listen Tracks</h2>

        {/* Map of iconic artists */}
        {iconicArtists.map((item) => (
          <div className='relative flex-col text-left flex-wrap rounded-4xl overflow-hidden group mb-5 pb-3 bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${item.img})` }}>
           <div id='opacity' className="absolute inset-0 bg-black/30 group-hover:bg-black/75 transition duration-500 z-1" />
 
           <h2 className='relative text-2xl p-10 z-0 text-shadow-lg text-shadow-[#222830] z-2'>{item.name}</h2>
  
           <div className='flex flex-col flex-wrap justify-center items-center opacity-0 group-hover:opacity-100 transition-all duration-500'>
           <p className='relative text-md mb-5 px-10 z-0 text-shadow-lg text-shadow-[#222830] z-2'>{item.bio}</p>

             <div className='flex flex-col justify-center items-center mx-4'>
               <h3 className='z-2 text-center text-sm mt-2'>{item.music1}</h3>
               <Player src={item.music1Audio}/>
             </div>
             <div className='flex flex-col justify-center items-center mx-4'>
               <h3 className='z-2 text-center text-sm mt-2'>{item.music2}</h3>
               <Player src={item.music2Audio}/>
             </div>
             <div className='flex flex-col justify-center items-center mx-4'>
               <h3 className='z-2 text-center text-sm mt-2'>{item.music3}</h3>
               <Player src={item.music3Audio}/>
             </div>
             <p className='items-end italic text-sm z-2'>Not actual songs due to copyright</p>
           </div>
         </div>
        ))}
        
      </section>

      {/* Section of Venues */}
      <section className='text-white w-[80%] h-[50%] mb-5'>
        <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>Where to Listen Live (Venues Guide)</h2>

        {/* Map of Venues */}
        {liveVenues.map((item) => (
          <div className='relative flex-col text-left flex-wrap rounded-4xl overflow-hidden group mb-5 pb-3 bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${item.img})` }}>
          <div id='opacity' className="absolute inset-0 bg-black/30 group-hover:bg-black/75 transition duration-500 z-1" />

          <h2 className='relative text-2xl p-10 z-0 text-shadow-lg text-shadow-[#222830] z-2'>{item.name}</h2>
          <p className='relative text-md mb-5 px-10 z-0 text-shadow-lg text-shadow-[#222830] z-2  opacity-0 group-hover:opacity-100 transition-all duration-500'>{item.description}</p>

            <div className='flex flex-col justify-center items-center mx-4'>
              <a href={item.mapUrl} target="_blank" className='cursor-pointer p-2 border rounded-full border-slate-200/50 bg-slate-100/50 hover:bg-[#465362] hover:border-slate-200 transition-all duration-300 w-[60px] h-[60px] mt-2 justify-center items-center flex z-2 mb-3'><SlLocationPin /></a>
            </div>
        </div>
        ))}
      </section>


    </div>
  )
};

export default Music;