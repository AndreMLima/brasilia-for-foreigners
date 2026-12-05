import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import {tourSitesData} from './data/tourSitesData';
import { motion, AnimatePresence, easeIn } from 'motion/react';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function TourSites() {
  const position = [-15.793889, -47.882778]; // City of Brasília

  return (
    <div className='bg-[#19314D] w-full h-full flex flex-col items-center justify-content text-white text-justify'>

    {/* Introdutory Text */}
      
    <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
            className="text-4xl font-bold font-[Akzidenz Grotesk] py-6 px-6 max-sm:text-3xl text-center text-shadow-md text-shadow-black"
          >
            How to use the metro in Brasília
          </motion.h1>


        <div className='w-[80%] h-full relative pb-6 text-center'>
          <h3 className='text-xl '>Riding the subway in Brasília is one of the most practical, fast, and budget-friendly ways to connect central Plano Piloto with several administrative regions of the Federal District while avoiding peak-hour traffic. Operated by the Companhia do Metropolitano do Distrito Federal (Metrô-DF), the system has 27 stations split between the Green Line (connecting Estação Central to Terminal Ceilândia) and the Orange Line (connecting Estação Central to Terminal Samambaia).</h3>
          <h2 className='my-8 text-shadow-md text-shadow-black text-center text-2xl'>What You Need to Know Before Boarding</h2>

          <div className='w-[full] h-[100%] pb-4 flex flex-wrap justify-center items-center'>
            <p className='p-3 w-[50%] max-sm:w-[80%] h-[full] border-2 border-white rounded m-4'><span className='font-bold text-lg text-shadow-md text-shadow-black'>Operating hours:</span> Monday through Saturday, trains run from 5:30 AM to 11:30 PM. On Sundays, service runs from 7:00 AM to 9:30 PM, and on public holidays, from 7:00 AM to 7:00 PM (it is always a good idea to check official channels for seasonal schedule updates).</p>
            <p className='p-3 w-[50%] max-sm:w-[80%] h-[full] border-2 border-white rounded m-4'><span className='font-bold text-lg text-shadow-md text-shadow-black'>Fares and free rides:</span> A single fare costs R$ 5.50 on weekdays and Saturdays, with free fares on Sundays and public holidays.</p>
            <p className='p-3 w-[50%] max-sm:w-[80%] h-[full] border-2 border-white rounded m-4'><span className='font-bold text-lg text-shadow-md text-shadow-black'>Payment and transfers:</span> You can pay using a BRB Mobilidade card (which provides fare integration with selected bus routes), contactless payment, or accepted tickets/digital passes at the stations.</p>
            <p className='p-3 w-[50%] max-sm:w-[80%] h-[full] border-2 border-white rounded m-4'><span className='font-bold text-lg text-shadow-md text-shadow-black'>Riding tip:</span> Between Estação Central and Estação Águas Claras, both lines share the same tracks—so trains run more frequently along this stretch. At Águas Claras, riders transfer between the Ceilândia and Samambaia branches. The first car of every train is reserved for women and people with disabilities during all operating hours.</p>
          </div>

        </div>
        

      {/* Interactive Map */}
      <div className='h-[400px] w-[50%] max-sm:w-[80%] flex py-10'>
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
                {item.nameEn} ({item.code})
              </h3>

              <p style={{ margin: '2px 0', fontSize: '12px' }}>
                <strong>Lines:</strong> {item.lines.join(' / ')}
              </p>

              <p style={{ margin: '2px 0', fontSize: '12px' }}>
                <strong>Region:</strong> {item.adminRegion}
              </p>

              <p style={{ margin: '2px 0', fontSize: '12px' }}>
                <strong>Type:</strong> {item.type}
              </p>

              <p style={{ margin: '4px 0', fontSize: '12px' }}>
                <strong>Access:</strong> {item.access}
              </p>

              <p style={{ margin: '4px 0', fontSize: '12px' }}>
                <strong>Nearby:</strong> {item.nearby}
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
