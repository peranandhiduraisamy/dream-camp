import { useState } from 'react';
import { Mountain } from 'lucide-react';
import type { IllustrationType } from '../data/campData';

interface ActivityVisualProps {
  name: string;
  imagePath?: string;
  illustrationType?: IllustrationType;
}

function CustomActivityIllustration({ type }: { type: IllustrationType }) {
  switch (type) {
    case 'team-building':
      return (
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#E5E7E2" />
          <path d="M0 190 Q100 140 210 175 T400 160 L400 300 L0 300 Z" fill="#1E4D2B" />
          <path d="M0 225 Q130 200 260 220 T400 210 L400 300 L0 300 Z" fill="#163320" />
          {/* Timber A-frames and rope bridge */}
          <line x1="85" y1="230" x2="110" y2="115" stroke="#6E472B" strokeWidth="8" strokeLinecap="round" />
          <line x1="135" y1="230" x2="110" y2="115" stroke="#6E472B" strokeWidth="8" strokeLinecap="round" />
          <line x1="265" y1="230" x2="290" y2="115" stroke="#6E472B" strokeWidth="8" strokeLinecap="round" />
          <line x1="315" y1="230" x2="290" y2="115" stroke="#6E472B" strokeWidth="8" strokeLinecap="round" />
          <path d="M110 130 Q200 162 290 130" fill="none" stroke="#F7F4EC" strokeWidth="4" />
          <path d="M110 170 Q200 200 290 170" fill="none" stroke="#8B5E3C" strokeWidth="6" />
          {/* Rope rungs */}
          <line x1="145" y1="144" x2="145" y2="181" stroke="#F7F4EC" strokeWidth="2.5" />
          <line x1="180" y1="150" x2="180" y2="186" stroke="#F7F4EC" strokeWidth="2.5" />
          <line x1="220" y1="150" x2="220" y2="186" stroke="#F7F4EC" strokeWidth="2.5" />
          <line x1="255" y1="144" x2="255" y2="181" stroke="#F7F4EC" strokeWidth="2.5" />
          {/* Pine silhouettes */}
          <polygon points="45,195 62,130 79,195" fill="#0F2417" />
          <polygon points="335,190 356,115 377,190" fill="#0F2417" />
          <circle cx="320" cy="65" r="24" fill="#F7F4EC" />
        </svg>
      );
    case 'bonfire':
      return (
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#0F2417" />
          <path d="M0 175 Q110 135 220 165 T400 150 L400 300 L0 300 Z" fill="#163320" />
          <path d="M0 225 Q200 205 400 225 L400 300 L0 300 Z" fill="#1E4D2B" />
          {/* Crescent moon & quiet stars */}
          <circle cx="80" cy="62" r="18" fill="#F7F4EC" />
          <circle cx="88" cy="57" r="15" fill="#0F2417" />
          <circle cx="165" cy="48" r="2" fill="#F7F4EC" />
          <circle cx="240" cy="70" r="2" fill="#F7F4EC" />
          <circle cx="310" cy="44" r="2.5" fill="#F7F4EC" />
          <circle cx="348" cy="86" r="1.5" fill="#F7F4EC" />
          {/* Timber logs & stone ring */}
          <ellipse cx="200" cy="242" rx="68" ry="18" fill="#54341E" />
          <rect x="160" y="218" width="80" height="12" rx="5" transform="rotate(-12 200 224)" fill="#6E472B" />
          <rect x="160" y="218" width="80" height="12" rx="5" transform="rotate(12 200 224)" fill="#8B5E3C" />
          {/* Stylized warm cream/earth hearth */}
          <path d="M200 120 C226 156 238 184 226 216 C218 228 182 228 174 216 C162 184 174 156 200 120 Z" fill="#6E472B" />
          <path d="M200 144 C216 168 222 188 214 212 C209 220 191 220 186 212 C178 188 184 168 200 144 Z" fill="#F7F4EC" />
          <circle cx="138" cy="245" r="9" fill="#E5E7E2" />
          <circle cx="165" cy="254" r="10" fill="#D8DCD4" />
          <circle cx="200" cy="257" r="11" fill="#E5E7E2" />
          <circle cx="235" cy="254" r="10" fill="#D8DCD4" />
          <circle cx="262" cy="245" r="9" fill="#E5E7E2" />
        </svg>
      );
    case 'nature-walk':
      return (
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#F7F4EC" />
          <path d="M0 155 Q120 100 240 145 T400 120 L400 300 L0 300 Z" fill="#D8DCD4" />
          <path d="M0 195 Q140 155 270 190 T400 175 L400 300 L0 300 Z" fill="#2E6B3E" />
          {/* Winding footpath */}
          <path d="M165 300 C180 250 230 230 215 195 C205 170 175 162 190 145 C200 135 220 145 215 165 C210 195 255 235 245 300 Z" fill="#6E472B" />
          {/* Botanical trees and ferns */}
          <rect x="64" y="135" width="12" height="100" fill="#54341E" />
          <circle cx="70" cy="115" r="42" fill="#1E4D2B" />
          <circle cx="48" cy="130" r="28" fill="#163320" />
          <rect x="318" y="120" width="14" height="115" fill="#54341E" />
          <circle cx="325" cy="98" r="48" fill="#1E4D2B" />
          <circle cx="352" cy="118" r="30" fill="#0F2417" />
          {/* Dawn sun */}
          <circle cx="200" cy="72" r="26" fill="#FFFFFF" />
        </svg>
      );
    case 'outdoor-games':
      return (
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#F1F2EE" />
          <path d="M0 185 Q120 155 260 180 T400 165 L400 300 L0 300 Z" fill="#1E4D2B" />
          <path d="M0 235 Q200 220 400 235 L400 300 L0 300 Z" fill="#163320" />
          {/* Archery target stand */}
          <line x1="200" y1="150" x2="170" y2="250" stroke="#6E472B" strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="150" x2="230" y2="250" stroke="#6E472B" strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="150" x2="200" y2="256" stroke="#54341E" strokeWidth="6" strokeLinecap="round" />
          <circle cx="200" cy="138" r="56" fill="#FFFFFF" stroke="#0F2417" strokeWidth="4" />
          <circle cx="200" cy="138" r="40" fill="#1E4D2B" />
          <circle cx="200" cy="138" r="24" fill="#F7F4EC" />
          <circle cx="200" cy="138" r="10" fill="#6E472B" />
          {/* Arrow shaft */}
          <line x1="115" y1="95" x2="196" y2="136" stroke="#0F2417" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="112,86 126,93 116,101" fill="#6E472B" />
          {/* Distant hillside pines */}
          <polygon points="52,188 70,126 88,188" fill="#0F2417" />
          <polygon points="315,180 335,112 355,180" fill="#0F2417" />
        </svg>
      );
    case 'night-camping':
      return (
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#0F2417" />
          {/* Mountain ridge under starry sky */}
          <polygon points="0,205 95,120 185,185 285,105 400,190 400,300 0,300" fill="#163320" />
          <path d="M0 225 Q200 205 400 225 L400 300 L0 300 Z" fill="#1E4D2B" />
          {/* Stars & Moon */}
          <circle cx="315" cy="58" r="20" fill="#F7F4EC" />
          <circle cx="60" cy="52" r="2.2" fill="#FFFFFF" />
          <circle cx="112" cy="84" r="1.8" fill="#F7F4EC" />
          <circle cx="165" cy="40" r="2.4" fill="#FFFFFF" />
          <circle cx="220" cy="68" r="1.8" fill="#F7F4EC" />
          <circle cx="255" cy="36" r="2" fill="#FFFFFF" />
          <circle cx="365" cy="96" r="2" fill="#F7F4EC" />
          {/* Illuminated canvas expedition tent */}
          <polygon points="120,245 200,152 280,245" fill="#F7F4EC" />
          <polygon points="200,152 280,245 298,238 214,148" fill="#6E472B" />
          <polygon points="184,245 200,195 216,245" fill="#0F2417" />
          {/* Pine silhouettes */}
          <polygon points="36,232 56,162 76,232" fill="#0F2417" />
          <polygon points="326,232 346,160 366,232" fill="#0F2417" />
        </svg>
      );
  }
}

export function ActivityVisual({
  name,
  imagePath,
  illustrationType,
}: ActivityVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imagePath && !imgFailed) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#163320] relative">
        <img
          src={imagePath}
          alt={`${name} at Dream Adventure Camp in Tamil Nadu`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  if (illustrationType) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#163320]">
        <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-105">
          <CustomActivityIllustration type={illustrationType} />
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full bg-[#163320] flex flex-col items-center justify-center p-6 text-center text-[#F7F4EC]">
      <Mountain className="w-10 h-10 mb-2 text-[#D8DCD4]" />
      <span className="font-display text-lg font-semibold">{name}</span>
    </div>
  );
}
