import exampleMp3 from "../../assets/musicsmp3/example.mp3";

import legiaourbanaImg from "../../assets/musicImages/legiaourbana.jpg";
import capitalinicialImg from "../../assets/musicImages/capitalinicial.jpg";
import natirutsImg from "../../assets/musicImages/natiruts.jpg";
import hungriaImg from "../../assets/musicImages/hungria.jpg";
import choroImg from "../../assets/musicImages/choro.jpg";
import infinuImg from "../../assets/musicImages/infinu.jpg";
import ukImg from "../../assets/musicImages/uk.jpg";
import scsImg from "../../assets/musicImages/scs.jpg";

export const iconicArtists = [
  {
    id: 1,
    name: "Legião Urbana",
    genre: "Post-Punk / Alternative Rock (1980s)",
    bio: "Led by charismatic frontman Renato Russo, Legião Urbana is arguably the most influential rock band in Brazilian history, known for poetic, socially conscious anthems.",
    img: legiaourbanaImg,
    music1:
      '"Tempo Perdido" (1986) — A generational anthem about youth, time, and existential urgency.',
    music1Audio: exampleMp3,
    music2:
      '"Pais e Filhos" (1989) — One of the band’s most iconic acoustic ballads, reflecting on family dynamics and youth.',
    music2Audio: exampleMp3,
    music3:
      '"Faroeste Caboclo" (1987) — A nine-minute narrative rock epic chronicling migration, inequality, and tragedy in Brasília.',
    music3Audio: exampleMp3,
  },
  {
    id: 2,
    name: "Capital Inicial",
    genre: "Rock / Pop Rock (1980s–Present)",
    bio: "Born out of the legendary punk band Aborto Elétrico, Capital Inicial turned Brasília’s underground energy into stadium-filling rock classics.",
    img: capitalinicialImg,
    music1:
      '"Música Urbana" (1986) — Written about the concrete monotony and restless nights of Brasília.',
    music1Audio: exampleMp3,
    music2:
      '"Primeiros Erros (Chove)" (2000) — A defining acoustic hit that cemented the band’s mainstream resurgence across Brazil.',
    music2Audio: exampleMp3,
    music3:
      '"Natasha" (2000) — An energetic pop-rock staple celebrating youthful rebellion and late-night freedom.',
    music3Audio: exampleMp3,
  },
  {
    id: 3,
    name: "Natiruts",
    genre: "Roots Reggae (1990s–Present)",
    bio: "Proving that a landlocked city in the central plateau can produce world-class reggae, Natiruts blends positive messages with Brazilian rhythms.",
    img: natirutsImg,
    music1:
      '"Liberdade Pra Dentro da Cabeça" (1997) — A laid-back classic celebrating freedom and nature in the Cerrado.',
    music1Audio: exampleMp3,
    music2:
      '"Presente de um Beija-Flor" (1997) — A breezy, rhythmic anthem blending roots reggae with Brazilian percussion.',
    music2Audio: exampleMp3,
    music3:
      '"Sorri, Sou Rei" (2009) — An uplifting track capturing the sunny, easygoing spirit of Brasília’s reggae scene.',
    music3Audio: exampleMp3,
  },
  {
    id: 4,
    name: "Hungria & Tribo da Periferia",
    genre: "Hip-Hop / Rap (2000s–Present)",
    bio: "Representing Brasília’s Administrative Regions (satellite cities), these artists put the capital at the forefront of contemporary Brazilian rap with massive streaming numbers.",
    img: hungriaImg,
    music1:
      '"Lembranças" (Hungria) — Melodic rap reflecting on ambition, resilience, and roots outside the Pilot Plan.',
    music1Audio: exampleMp3,
    music2:
      '"Imprevisível" (Tribo da Periferia) — A signature bass-heavy track blending street storytelling with modern trap beats.',
    music2Audio: exampleMp3,
    music3:
      '"Dubai" (Hungria) — A massive streaming hit celebrating hustle, camaraderie, and success from the Federal District.',
    music3Audio: exampleMp3,
  },
];

export const liveVenues = [
  {
    id: 1,
    name: "Clube do Choro de Brasília",
    location: "SDC Bloco G - Plano Piloto, Brasília - DF, 70070-350",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJQ1VVXfE6WpMRtsCATtSxYds",
    img: choroImg,
    vibe: "Traditional Instrumental / Choro & Samba",
    description:
      "Housed in a curved building designed by Oscar Niemeyer, this is the temple of Choro—Brazil’s first urban popular music genre. Expect virtuoso acoustic performances in an intimate setting.",
  },
  {
    id: 2,
    name: "Infinu Comunidade Criativa",
    location: "CRS 506 Bloco A Loja 67 ao lado Praça das Avós, SHCS, Brasília - DF, 70350-515",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJK1vHpMM7WpMRKSpYJfwQixE",
    img: infinuImg,
    vibe: "Indie, Alternative, Jazz & Electronic",
    description:
      "An open-air creative hub tucked into a commercial block in Asa Sul. Great for discovering local independent bands, DJ sets, street food, and Brasília's creative crowd.",
  },
  {
    id: 3,
    name: "UK Music Hall",
    location: "Asa Sul CLS 411 - Asa Sul, Brasília - DF, 70277-080",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJQaO480slWpMRSMfACoYMHz4",
    img: ukImg,
    vibe: "Classic & Local Rock",
    description:
      "One of the city's longest-running live music pubs, featuring nightly tribute bands and local rock acts keeping the 1980s spirit alive.",
  },
  {
    id: 4,
    name: "Setor Comercial Sul (SCS)",
    location: "Setor Comercial Sul - Asa Sul, Brasília - DF, 70655-775",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJlY6qZOY6WpMR6lu6nOS4fGM",
    img: scsImg,
    vibe: "Hip-Hop, Rap Battles & Street Culture",
    description:
      "By day a business district, by night (especially Fridays) an open-air cultural stage hosting freestyle rap battles, sound systems, and independent street parties.",
  },
];