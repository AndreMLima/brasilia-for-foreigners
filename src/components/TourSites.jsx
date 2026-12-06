import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { tourSitesData } from './data/tourSitesData';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function TourSites() {
  const [showPlaces, setShowPlaces] = useState(null);
  const reveal = (category) => setShowPlaces(showPlaces === category ? null : category);

  const position = [-15.793889, -47.882778]; // City of Brasília
  const categories = [...new Set(tourSitesData.map((item) => item.category))];

  return (
    <div className='bg-[#19314D] w-full h-full flex flex-col items-center justify-content text-white text-justify'>
      <motion.h1
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeIn' }}
        className="text-4xl font-bold font-[Akzidenz Grotesk] py-6 px-6 max-sm:text-3xl text-center text-shadow-md text-shadow-black"
      >
        Here's the greatest touristic sites in Brasília
      </motion.h1>

      <div id='allCards' className='w-[80%] min-h-[500px] text-center rounded-lg'>
        {categories.map((category) => (
          <div key={category}>
            <div
              id='showOn'
              className='bg-blue-400 w-full h-[100px] rounded-lg cursor-pointer flex justify-center items-center text-center mb-1'
              onClick={() => reveal(category)}
            >
              <h1>{category}</h1>
            </div>

            <AnimatePresence>
              {showPlaces === category && (
                <motion.div
                  id="showOff"
                  initial={{ opacity: 0, y: -15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="bg-gray-400 text-black w-full min-h-[100px] p-2 rounded-lg mb-3 flex flex-wrap gap-2 justify-between"
                >
                  {tourSitesData
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <motion.div
                      whileHover={{scale: 1.02}}
                      transition={{ duration: 0.35}}

                        key={item.id}
                        id={item.id}
                        className="relative overflow-hidden h-72 w-[48%] rounded-lg cursor-pointer bg-cover bg-center p-2 text-center justify-center items-center flex flex-col"
                        style={{ backgroundImage: `url(${item.image})` }}
                      >
                        <div className="absolute inset-0 bg-black/70" />
                        <h3 className="relative z-10 text-white font-bold pb-2">{item.nameEn}</h3>
                        <p className="text-sm z-10 text-white">{item.miniDescriptionEn}</p>
                      </motion.div>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Interactive Map */}
      <div className='h-[700px] w-[50%] max-sm:w-[80%] flex py-10'>
        <MapContainer
          center={position}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {tourSitesData.map((item) => (
            <Marker key={item.id} position={item.coordinates}>
              <Popup>
                <div style={{ minWidth: '190px' }}>
                  <h3 style={{ margin: '0 0 6px 0', fontSize: '15px' }}>
                    {item.nameEn}
                  </h3>

                  <img className='w-[80%] h-full block mx-auto py-2 overflow-hidden justify-center' src={item.image} alt={item.nameEn} />

                  <p style={{ margin: '2px 0', fontSize: '12px' }}>
                    <strong>Location:</strong> {item.region}
                  </p>

                  <p style={{ margin: '2px 0', fontSize: '12px' }}>
                    <strong>Description:</strong> {item.descriptionEn}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}