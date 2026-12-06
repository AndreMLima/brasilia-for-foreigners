// Imports
const getImg = (name) => new URL(`../../assets/tourSitesImages/${name}`, import.meta.url).href;

export const tourSitesData = [
    {
      "id": "catedral-metropolitana",
      "namePt": "Catedral Metropolitana Nossa Senhora Aparecida",
      "nameEn": "Metropolitan Cathedral of Brasília",
      "category": "Modernist Icons",
      "coordinates": [-15.7981, -47.8758],
      "region": "Eixo Monumental",
      "miniDescriptionEn": "Iconic curved concrete columns and glowing stained glass.",
      "descriptionEn": "Oscar Niemeyer’s crowning masterpiece features sixteen curved concrete columns reaching toward the sky, flooding a serene underground nave with brilliant blue, green, and white stained glass light.",
      "image": getImg("cathedral.jpg"),
      "website": "https://catedral.org.br/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7981,-47.8758",
      "generalInfo": {
        "architect": "Oscar Niemeyer (vitrais de Marianne Peretti)",
        "address": "Esplanada dos Ministérios - Plano Piloto, Brasília - DF",
        "accessNote": "Área externa e nave abertas ao público; consulte horários de missas e visitação."
      }
    },
    {
      "id": "praca-tres-poderes",
      "namePt": "Praça dos Três Poderes & Espaço Lúcio Costa",
      "nameEn": "Three Powers Plaza",
      "category": "Modernist Icons",
      "coordinates": [-15.8006, -47.8608],
      "region": "Eixo Monumental",
      "miniDescriptionEn": "Civic plaza with modernist monuments and city scale model.",
      "descriptionEn": "The symbolic heart of Brazilian democracy. Marvel at the iconic twin towers flanked by contrasting concave and convex domes, and explore a giant scale model of the city underground.",
      "image": getImg("flag.jpg"),
      "website": "https://www.cultura.df.gov.br/cc3p",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8006,-47.8608",
      "generalInfo": {
        "architect": "Oscar Niemeyer e Lúcio Costa",
        "address": "Praça dos Três Poderes - Plano Piloto, Brasília - DF",
        "accessNote": "Praça aberta ao público; Espaço Lúcio Costa abriga maquete do Plano Piloto no subsolo."
      }
    },
    {
      "id": "congresso-nacional",
      "namePt": "Congresso Nacional",
      "nameEn": "National Congress",
      "category": "State Institutions",
      "coordinates": [-15.7997, -47.8642],
      "region": "Eixo Monumental",
      "miniDescriptionEn": "Twin towers and domes housing Brazil's legislature.",
      "descriptionEn": "Rising above the Monumental Axis, Oscar Niemeyer’s twin office towers and contrasting Senate and Chamber domes define Brasília’s skyline—offering guided tours inside Brazil’s legislative heart and sweeping views across Three Powers Plaza.",
      "image": getImg("nationalcongress.jpg"),
      "website": "https://www2.congressonacional.leg.br/visite",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7997,-47.8642",
      "generalInfo": {
        "architect": "Oscar Niemeyer",
        "address": "Palácio do Congresso Nacional - Praça dos 3 Poderes, Brasília - DF",
        "accessNote": "Visitas internas guiadas sujeitas a agendamento/regras de acesso e documento de identificação."
      }
    },
    {
      "id": "palacio-itamaraty",
      "namePt": "Palácio Itamaraty (Ministério das Relações Exteriores)",
      "nameEn": "Itamaraty Palace",
      "category": "Modernist Icons",
      "coordinates": [-15.7976, -47.8672],
      "region": "Eixo Monumental",
      "miniDescriptionEn": "Refined Foreign Ministry palace over reflecting pools.",
      "descriptionEn": "Often hailed as Niemeyer’s most refined work, Brazil’s Ministry of Foreign Affairs floats gracefully over a reflecting pool, framed by slender concrete arches and Burle Marx’s aquatic gardens.",
      "image": getImg("itamaraty.jpg"),
      "website": "https://www.gov.br/mre/pt-br/assuntos/palacio-itamaraty/visite-o-itamaraty",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7976,-47.8672",
      "generalInfo": {
        "architect": "Oscar Niemeyer (jardins de Roberto Burle Marx)",
        "address": "Esplanada dos Ministérios Bloco H - Plano Piloto, Brasília - DF",
        "accessNote": "Sede da diplomacia brasileira; visitas guiadas costumam ocorrer em dias/horários específicos."
      }
    },
    {
      "id": "santuario-dom-bosco",
      "namePt": "Santuário Dom Bosco",
      "nameEn": "Dom Bosco Sanctuary",
      "category": "Modernist Icons",
      "coordinates": [-15.8035, -47.8936],
      "region": "Asa Sul (W3 Sul)",
      "miniDescriptionEn": "Serene sanctuary bathed in deep blue stained glass.",
      "descriptionEn": "Step inside an unforgettable cobalt-blue glow. Eighty towering stained-glass windows in twelve shades of blue surround a massive Murano glass chandelier in this tranquil architectural gem.",
      "image": getImg("dombosco.jpg"),
      "website": "https://www.salesianos.br/unidade/santuario-dom-bosco",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8035,-47.8936",
      "generalInfo": {
        "architect": "Carlos Teodoro Magalhães (vitrais de Cláudio Naves)",
        "address": "Quadra 702 Sul Bloco B, SHCS, Brasília - DF",
        "accessNote": "Igreja ativa; ideal para visitar durante o dia para apreciar a luz nos vitrais azuis."
      }
    },
    {
      "id": "memorial-jk",
      "namePt": "Memorial JK",
      "nameEn": "JK Memorial",
      "category": "Culture and History",
      "coordinates": [-15.7853, -47.9129],
      "region": "Eixo Monumental Oeste",
      "miniDescriptionEn": "Museum and mausoleum honoring Brasília's founder.",
      "descriptionEn": "Discover how Brazil built a futuristic capital from scratch in just 1,000 days. This museum honors founder Juscelino Kubitschek with rare photographs, personal artifacts, and original urban plans.",
      "image": getImg("jk.jpg"),
      "website": "http://www.memorialjk.com.br/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7853,-47.9129",
      "generalInfo": {
        "architect": "Oscar Niemeyer",
        "address": "Eixo Monumental - Lado Oeste - Praça do Cruzeiro, Brasília - DF",
        "accessNote": "Museu e mausoléu dedicados a Juscelino Kubitschek; costuma ter cobrança de ingresso simbólico."
      }
    },
    {
      "id": "complexo-cultural-republica",
      "namePt": "Complexo Cultural da República (Museu Nacional & Biblioteca Nacional)",
      "nameEn": "Cultural Complex of the Republic",
      "category": "Culture and History",
      "coordinates": [-15.7959, -47.8787],
      "region": "Eixo Monumental",
      "miniDescriptionEn": "Dome-shaped museum and library hosting modern exhibitions.",
      "descriptionEn": "Anchored by a striking white dome that looks like a landed spaceship, this cultural hub hosts rotating art exhibitions alongside the sleek, minimalist National Library.",
      "image": getImg("museum.jpg"),
      "website": "https://www.cultura.df.gov.br/museu-nacional-republica",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7959,-47.8787",
      "generalInfo": {
        "architect": "Oscar Niemeyer",
        "address": "SCTS Lot 2 - Plano Piloto, Brasília - DF",
        "accessNote": "Recebe exposições temporárias e eventos culturais; verifique programação vigente."
      }
    },
    {
      "id": "igrejinha-nossa-senhora-fatima",
      "namePt": "Igrejinha Nossa Senhora de Fátima",
      "nameEn": "Igrejinha (Our Lady of Fátima Church)",
      "category": "Culture and History",
      "coordinates": [-15.8147, -47.9056],
      "region": "Asa Sul (SQS 307/308)",
      "miniDescriptionEn": "Charming Superquadra chapel with Athos Bulcão tiles.",
      "descriptionEn": "Inspired by a nun's habit, this charming neighborhood chapel showcases Athos Bulcão’s iconic modernist tiles and offers a genuine glimpse into daily life inside Brasília’s residential Superquadras.",
      "image": getImg("igrejinha.jpg"),
      "website": "https://pnsfatimabsb.com.br/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8147,-47.9056",
      "generalInfo": {
        "architect": "Oscar Niemeyer (painéis e azulejos de Athos Bulcão)",
        "address": "Asa Sul EQS 307/308 - Asa Sul, Brasília - DF",
        "accessNote": "Inserida em área residencial de Superquadra; ótima para combinar com passeio a pé pelo entorno."
      }
    },
    {
      "id": "ccbb-brasilia",
      "namePt": "CCBB Brasília (Centro Cultural Banco do Brasil)",
      "nameEn": "CCBB Brasília",
      "category": "Culture and History",
      "coordinates": [-15.7886, -47.8325],
      "region": "SCES / Lago Paranoá",
      "miniDescriptionEn": "Lakeside cultural center with art, theater, and lawns.",
      "descriptionEn": "Set inside a low-slung Niemeyer pavilion near the lake, this lively cultural center blends contemporary art galleries, theater performances, open-air lawns, and weekend cafés.",
      "image": getImg("ccbb.jpg"),
      "website": "https://ccbb.com.br/brasilia/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7886,-47.8325",
      "generalInfo": {
        "architect": "Oscar Niemeyer",
        "address": "ST DE CLUBES ESPECIAL SUL Trecho 2 - Plano Piloto, Brasília - DF",
        "accessNote": "Centro cultural com exposições, cinema, teatro e áreas verdes; requer deslocamento por carro/app."
      }
    },
    {
      "id": "pontao-do-lago-sul",
      "namePt": "Pontão do Lago Sul",
      "nameEn": "Pontão do Lago Sul",
      "category": "Nature, Leisure and Lifestyle",
      "coordinates": [-15.8266, -47.8322],
      "region": "Lago Sul / Lago Paranoá",
      "miniDescriptionEn": "Lakeside promenade with dining and sunset views.",
      "descriptionEn": "Where locals gather to unwind. Enjoy waterfront dining, sunset cocktails, and panoramic views of the JK Bridge’s three sweeping asymmetrical arches spanning Lake Paranoá.",
      "image": getImg("pontao.jpg"),
      "website": "https://www.pontao.com.br/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8266,-47.8322",
      "generalInfo": {
        "highlight": "Pôr do sol no Lago Paranoá, restaurantes e calçadão à beira d'água",
        "address": "SHIS Ql 10, 1/30 - Lago Sul, Brasília - DF",
        "accessNote": "Área de lazer e gastronomia; forte movimento no fim da tarde e fins de semana."
      }
    },
    {
      "id": "ponte-jk",
      "namePt": "Ponte Juscelino Kubitschek (Ponte JK)",
      "nameEn": "JK Bridge",
      "category": "Nature, Leisure and Lifestyle",
      "coordinates": [-15.8225, -47.8286],
      "region": "Lago Paranoá",
      "miniDescriptionEn": "Signature bridge with three sweeping steel arches.",
      "descriptionEn": "Part of the lakeside leisure circuit with Pontão do Lago Sul, famous for three sweeping asymmetrical steel arches spanning Lake Paranoá.",
      "image": getImg("jkbridge.jpg"),
      "website": "https://www.turismo.df.gov.br/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8225,-47.8286",
      "generalInfo": {
        "architect": "Alexandre Chan (engenharia estrutural de Mário Vila Verde)",
        "address": "Plano Piloto, Brasília - DF",
        "accessNote": "Atravessa o Lago Paranoá; melhor vista panorâmica a partir do Pontão ou mirantes da orla."
      }
    },
    {
      "id": "parque-da-cidade",
      "namePt": "Parque da Cidade Sarah Kubitschek",
      "nameEn": "Sarah Kubitschek City Park",
      "category": "Nature, Leisure and Lifestyle",
      "coordinates": [-15.8003, -47.9044],
      "region": "Asa Sul",
      "miniDescriptionEn": "Vast urban park with trails, lakes, and sports.",
      "descriptionEn": "Larger than New York’s Central Park, this sprawling urban oasis is the city's backyard—complete with shaded bike paths, open-air gyms, lakes, and relaxed weekend picnic spots.",
      "image": getImg("citypark.jpg"),
      "website": "https://www.esporte.df.gov.br/parque-da-cidade",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8003,-47.9044",
      "generalInfo": {
        "architect": "Lúcio Costa (paisagismo de Roberto Burle Marx)",
        "address": "SRPS - Plano Piloto, Brasília - DF",
        "accessNote": "Ampla área verde urbana com ciclovias, quadras e espaços de lazer."
      }
    },
    {
      "id": "torre-de-tv",
      "namePt": "Torre de TV & Feira da Torre",
      "nameEn": "TV Tower & Craft Fair",
      "category": "Nature, Leisure and Lifestyle",
      "coordinates": [-15.7905, -47.8933],
      "region": "Eixo Monumental",
      "miniDescriptionEn": "Panoramic lookout tower and lively weekend market.",
      "descriptionEn": "Take the elevator up to the observation deck for a 360-degree view of Brasília’s famous airplane-shaped layout, then browse regional foods and handmade souvenirs at the open-air market below.",
      "image": getImg("tvtower.jpg"),
      "website": "https://novo.brb.com.br/corredor-cultural-brb/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7905,-47.8933",
      "generalInfo": {
        "architect": "Lúcio Costa",
        "address": "Eixo Monumental - Plano Piloto, Brasília - DF",
        "accessNote": "Mirante panorâmico e feira de artesanato/gastronomia na base."
      }
    },
    {
      "id": "parque-nacional-de-brasilia",
      "namePt": "Parque Nacional de Brasília (Água Mineral)",
      "nameEn": "Brasília National Park (Água Mineral)",
      "category": "Nature, Leisure and Lifestyle",
      "coordinates": [-15.7364, -47.9347],
      "region": "Norte do Plano Piloto",
      "miniDescriptionEn": "Cerrado nature trails and natural mineral pools.",
      "descriptionEn": "Escape into the native Cerrado savanna just minutes from downtown. Hike scenic trails lined with rich biodiversity and cool off in crystal-clear natural mineral water pools.",
      "image": getImg("aguamineral.jpg"),
      "website": "https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/cerrado/lista-de-ucs/parna-de-brasilia/informacoes-sobre-visitacao-2013-parna-de-brasilia",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7364,-47.9347",
      "generalInfo": {
        "biome": "Cerrado",
        "address": "BR-450, EPIA Norte - Zona Industrial, Brasília - DF",
        "accessNote": "Unidade de conservação federal com trilhas e piscinas; exige ingresso e respeito às normas ambientais."
      }
    },
    {
      "id": "palacio-do-planalto",
      "namePt": "Palácio do Planalto",
      "nameEn": "Palácio do Planalto (Executive Office)",
      "category": "State Institutions",
      "coordinates": [-15.7989, -47.8608],
      "region": "Eixo Monumental / Praça dos Três Poderes",
      "miniDescriptionEn": "Modernist seat of Brazil's federal executive branch.",
      "descriptionEn": "The official workplace of Brazil’s President blends monumental modernist columns with light-filled interiors, ceremonial halls, and sweeping views across Three Powers Plaza and the Monumental Axis.",
      "image": getImg("planalto.jpg"),
      "website": "https://www.gov.br/pt-br/servicos/agendar-visita-institucional-ao-palacio-do-planalto",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7989,-47.8608",
      "generalInfo": {
        "architect": "Oscar Niemeyer",
        "address": "Praça dos Três Poderes - Plano Piloto, Brasília - DF",
        "accessNote": "Sede do Poder Executivo federal; acesso interno sujeito a agenda oficial, segurança e agendamento."
      }
    },
    {
      "id": "palacio-da-alvorada",
      "namePt": "Palácio da Alvorada",
      "nameEn": "Palácio da Alvorada (Presidential Residence)",
      "category": "State Institutions",
      "coordinates": [-15.7931, -47.8219],
      "region": "Lago Paranoá / Eixo Monumental Leste",
      "miniDescriptionEn": "Lakeside official residence of Brazil's president.",
      "descriptionEn": "Designed as Brasília’s first presidential residence, Niemeyer’s lakeside retreat pairs delicate exterior columns with tranquil gardens, a reflecting pool, and curated Brazilian modern art.",
      "image": getImg("alvorada.jpg"),
      "website": "https://www.gov.br/planalto/pt-br/conheca-a-presidencia/palacios-e-residencias/palacio-da-alvorada",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7931,-47.8219",
      "generalInfo": {
        "architect": "Oscar Niemeyer",
        "address": "Zona Cívico-Administrativa Palácio da Alvorada - Plano Piloto, Brasília - DF",
        "accessNote": "Residência oficial da Presidência da República; visitação restrita/pontual conforme regras oficiais."
      }
    },
    {
      "id": "supremo-tribunal-federal",
      "namePt": "Supremo Tribunal Federal (STF)",
      "nameEn": "Supremo Tribunal Federal (Supreme Court)",
      "category": "State Institutions",
      "coordinates": [-15.8025, -47.8614],
      "region": "Eixo Monumental / Praça dos Três Poderes",
      "miniDescriptionEn": "Brazil's supreme court on Three Powers Plaza.",
      "descriptionEn": "Anchoring the civic triad on Three Powers Plaza, Brazil’s highest court features bold modernist lines, a sculptural justice statue outside, and public access to key legal spaces.",
      "image": getImg("stf.jpg"),
      "website": "https://portal.stf.jus.br/textos/verTexto.asp?servico=sobreStfVisitacaoPublica",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.8025,-47.8614",
      "generalInfo": {
        "architect": "Oscar Niemeyer (escultura A Justiça de Alfredo Ceschiatti)",
        "address": "Praça dos Três Poderes - Plano Piloto, Brasília - DF",
        "accessNote": "Sede do Poder Judiciário; visitação e sessões sujeitas a regras de segurança e agendamento."
      }
    },
    {
      "id": "palacio-do-buriti",
      "namePt": "Palácio do Buriti",
      "nameEn": "Palácio do Buriti (Federal District Government)",
      "category": "State Institutions",
      "coordinates": [-15.7928, -47.9014],
      "region": "Eixo Monumental Oeste / Praça do Buriti",
      "miniDescriptionEn": "Modernist headquarters of the Federal District government.",
      "descriptionEn": "Housing the executive headquarters of the Federal District, this sleek modernist building showcases administrative Brasília beyond federal ministries, complete with public plazas and local civic history.",
      "image": getImg("buriti.jpg"),
      "website": "https://www.df.gov.br/",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=-15.7928,-47.9014",
      "generalInfo": {
        "architect": "Nauro Esteves",
        "address": "Praça do Buriti, Zona Cívico-Administrativa, Brasília - DF",
        "accessNote": "Sede do governo do Distrito Federal; áreas externas e praça próximas ao Eixo Monumental."
      }
    }
  ]