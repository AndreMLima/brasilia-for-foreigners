// Motion
import { motion, AnimatePresence, easeIn } from 'motion/react';

// Audio Player
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

const Music = () => {

  const Player = () => (
    <AudioPlayer
      autoPlay
      src="http://example.com/audio.mp3"
      onPlay={e => console.log("onPlay")}
      // other props here
    />
  );

  return (
    <div className='h-full w-[full] bg-yellow-400 justify-center items-center flex flex-col'>
      <div className='h-full w-[80%] bg-blue-400 text-white'>
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: 'easeIn' }}
          className="text-4xl font-bold font-[Akzidenz Grotesk] py-6 px-6 max-sm:text-3xl text-center text-shadow-md text-shadow-black text-center"
          >
          How to use the metro in Brasília
        </motion.h1>
      <p className='text-xl '>Forget the samba clichés for a moment. Discover how Brazil’s modernist capital became the rebellious cradle of national rock, vibrant hip-hop, and world-class instrumental choro.</p>

      <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>Why is Brasília the "Capital of Rock"?</h2>
      <p className='text-xl pb-4'>While Rio de Janeiro is famous for samba and bossa nova, Brasília holds the title of Brazil’s rock capital. In the late 1970s and 1980s, a generation of teenagers—many the children of diplomats, civil servants, and university professors—grew up surrounded by wide avenues, concrete monuments, and political censorship during Brazil's military dictatorship.</p>
      <p className='text-xl pb-4'>With few entertainment options in the newly built city and access to imported post-punk vinyl records brought from abroad, young musicians formed garage bands in the Superquadras of Asa Sul and Asa Norte. Their lyrics captured urban isolation, political frustration, and youth restlessness, sparking a musical movement that forever changed Brazilian pop culture.</p>
      <blockquote className='text-2xl pb-4 italic text-bold underline'>"Concrete architecture shaped the sound: sharp, direct, and impossible to ignore".</blockquote>
      </div>

      <section className='text-white bg-red-400 w-[80%] h-[50%]'>
        <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>Iconic Artists & Must-Listen Tracks</h2>

        {/* Utilizar keyframes para modelar um music player parecido com o do instagram */}
        {/* Utilizar também o React H5 Audio Player */}
      </section>

      <section className='text-white bg-green-400 w-[80%] h-[50%]'>
        <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>Where to Listen Live (Venues Guide)</h2>
      </section>


    </div>
  )
};

export default Music;


// 3. Iconic Artists & Must-Listen Tracks
// Section Heading (<h2>):
// Iconic Artists & Essential Tracks

// Card 1 — Legião Urbana

// Genre: Post-Punk / Alternative Rock (1980s)

// Bio: Led by charismatic frontman Renato Russo, Legião Urbana is arguably the most influential rock band in Brazilian history, known for poetic, socially conscious anthems.

// Must-listen track: "Tempo Perdido" (1986) — A generational anthem about youth, time, and existential urgency.

// Card 2 — Capital Inicial

// Genre: Rock / Pop Rock (1980s–Present)

// Bio: Born out of the legendary punk band Aborto Elétrico, Capital Inicial turned Brasília’s underground energy into stadium-filling rock classics.

// Must-listen track: "Música Urbana" (1986) — Written about the concrete monotony and restless nights of Brasília.

// Card 3 — Natiruts

// Genre: Roots Reggae (1990s–Present)

// Bio: Proving that a landlocked city in the central plateau can produce world-class reggae, Natiruts blends positive messages with Brazilian rhythms.

// Must-listen track: "Liberdade Pra Dentro da Cabeça" (1997) — A laid-back classic celebrating freedom and nature in the Cerrado.

// Card 4 — Hungria & Tribo da Periferia

// Genre: Hip-Hop / Rap (2000s–Present)

// Bio: Representing Brasília’s Administrative Regions (satellite cities), these artists put the capital at the forefront of contemporary Brazilian rap with massive streaming numbers.

// Must-listen track: "Lembranças" (Hungria) — Melodic rap reflecting on ambition, resilience, and roots outside the Pilot Plan.

// 4. Soundtrack of Brasília (Playlist Section)
// Section Heading (<h2>):
// Soundtrack of Brasília

// Intro Text (<p>):
// Press play to hear the evolution of the city's sound—from 1980s garage punk to contemporary indie and instrumental choro.

// Filter Tabs (Labels):

// 80s Post-Punk & Rock

// Modern Indie & Hip-Hop

// Choro & MPB

// 5. Where to Listen Live (Venues Guide)
// Section Heading (<h2>):
// Where to Listen Live

// Venue 1 — Clube do Choro de Brasília

// Location: Eixo Monumental (Setor de Divulgação Cultural, Bloco G)

// Vibe: Traditional Instrumental / Choro & Samba

// Description: Housed in a curved building designed by Oscar Niemeyer, this is the temple of Choro—Brazil’s first urban popular music genre. Expect virtuoso acoustic performances in an intimate setting.

// Venue 2 — Infinu Comunidade Criativa

// Location: CRS 506 Sul, Bloco A (Asa Sul)

// Vibe: Indie, Alternative, Jazz & Electronic

// Description: An open-air creative hub tucked into a commercial block in Asa Sul. Great for discovering local independent bands, DJ sets, street food, and Brasília's creative crowd.

// Venue 3 — UK Music Hall

// Location: CLS 411 Sul, Bloco B (Asa Sul)

// Vibe: Classic & Local Rock

// Description: One of the city's longest-running live music pubs, featuring nightly tribute bands and local rock acts keeping the 1980s spirit alive.

// Venue 4 — Setor Comercial Sul (SCS)

// Location: South Commercial Sector (near Galeria dos Estados Metro Station)

// Vibe: Hip-Hop, Rap Battles & Street Culture

// Description: By day a business district, by night (especially Fridays) an open-air cultural stage hosting freestyle rap battles, sound systems, and independent street parties.