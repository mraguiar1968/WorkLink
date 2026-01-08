
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Job } from '../types';

interface JobMapProps {
  jobs: Job[];
  onJobClick: (job: Job) => void;
}

const JobMap: React.FC<JobMapProps> = ({ jobs, onJobClick }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Inicializa o mapa
    const map = L.map(mapContainerRef.current, {
      center: [-15.7801, -47.9292], // Centro do Brasil
      zoom: 4,
      scrollWheelZoom: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    mapRef.current = map;
    markersLayerRef.current = L.layerGroup().addTo(map);

    // Tenta obter geolocalização do usuário para centralizar
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        map.setView([latitude, longitude], 10);
      }, () => {
        console.log("Geolocalização não permitida.");
      });
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current) return;

    // Limpa marcadores anteriores
    markersLayerRef.current.clearLayers();

    // Adiciona novos marcadores
    jobs.forEach(job => {
      if (job.coordinates) {
        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `
            <div class="w-10 h-10 bg-blue-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center transform hover:scale-110 transition-transform">
              <img src="${job.logo}" class="w-6 h-6 rounded-full object-cover" />
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20]
        });

        const marker = L.marker([job.coordinates.lat, job.coordinates.lng], { icon: customIcon });
        
        marker.on('click', () => {
          onJobClick(job);
        });

        marker.bindTooltip(`
          <div class="p-1">
            <div class="font-bold text-gray-900">${job.title}</div>
            <div class="text-xs text-blue-600">${job.company}</div>
          </div>
        `, { direction: 'top', offset: [0, -10] });

        markersLayerRef.current?.addLayer(marker);
      }
    });

    // Se houver jobs, ajusta o zoom para caber todos
    const jobCoords = jobs.filter(j => j.coordinates).map(j => [j.coordinates!.lat, j.coordinates!.lng] as L.LatLngExpression);
    if (jobCoords.length > 0) {
      const bounds = L.latLngBounds(jobCoords);
      mapRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    }

  }, [jobs, onJobClick]);

  return (
    <div className="w-full h-full min-h-[500px] relative">
      <div ref={mapContainerRef} className="absolute inset-0 z-0" />
      <div className="absolute top-4 right-4 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-gray-100 max-w-xs hidden sm:block">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Mapa de Oportunidades</h4>
        <p className="text-xs text-gray-600">Explore vagas em tempo real baseadas na sua localização.</p>
      </div>
    </div>
  );
};

export default JobMap;
