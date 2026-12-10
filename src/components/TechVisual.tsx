import { useState } from 'react';
import { TechQuestion } from '../data/questions';

export function getInlineSvgMarkup(svgKey: TechQuestion['svgKey']): string {
  switch (svgKey) {
    case 'bow_arrow':
      return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ธนูและลูกศรหัวหินขนาดเล็ก">
        <defs>
          <linearGradient id="skyMeso" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D9EEF9"/>
            <stop offset="65%" stop-color="#F6F2DF"/>
            <stop offset="100%" stop-color="#DCE8C8"/>
          </linearGradient>
          <linearGradient id="woodBow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#9A5B2F"/>
            <stop offset="50%" stop-color="#7B431E"/>
            <stop offset="100%" stop-color="#582E12"/>
          </linearGradient>
          <linearGradient id="flintTip" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#94A3B8"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#skyMeso)"/>
        <path d="M0 435 Q210 385 430 430 T800 415 L800 600 L0 600 Z" fill="#B5C99A"/>
        <path d="M0 485 Q240 455 520 495 T800 475 L800 600 L0 600 Z" fill="#8FB072"/>
        <ellipse cx="410" cy="495" rx="235" ry="26" fill="#6F8C56" opacity="0.45"/>
        <!-- Wooden bow -->
        <path d="M235 100 C375 180 410 300 375 435 C355 480 325 510 295 525" fill="none" stroke="url(#woodBow)" stroke-width="20" stroke-linecap="round"/>
        <path d="M235 100 C375 180 410 300 375 435 C355 480 325 510 295 525" fill="none" stroke="#BA7947" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
        <!-- Grip wrapping -->
        <path d="M372 285 L384 345" stroke="#D4A373" stroke-width="24" stroke-linecap="round"/>
        <path d="M368 296 L388 302 M370 312 L390 318 M372 328 L392 334" stroke="#5C3A21" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Bowstring -->
        <line x1="235" y1="104" x2="295" y2="522" stroke="#E7D8C9" stroke-width="4"/>
        <!-- Arrow shaft -->
        <line x1="250" y1="315" x2="625" y2="275" stroke="#8C562E" stroke-width="11" stroke-linecap="round"/>
        <line x1="255" y1="312" x2="620" y2="272" stroke="#B67A4B" stroke-width="3" stroke-linecap="round"/>
        <!-- Feathers (fletching) -->
        <path d="M250 315 L205 288 L262 292 L292 310 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
        <path d="M252 316 L210 345 L268 338 L294 313 Z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
        <!-- Microlith flint arrowhead -->
        <polygon points="615,275 685,268 628,298" fill="url(#flintTip)" stroke="#334155" stroke-width="2.5"/>
        <polygon points="615,275 685,268 625,250" fill="#CBD5E1" stroke="#334155" stroke-width="2.5"/>
        <!-- Sinew lashing -->
        <path d="M604 268 L612 286 M612 267 L620 285 M620 266 L628 284" stroke="#D4A373" stroke-width="4" stroke-linecap="round"/>
        <!-- Extra arrows resting -->
        <g transform="translate(80, 120) rotate(12)">
          <line x1="120" y1="400" x2="430" y2="395" stroke="#7A4924" stroke-width="9" stroke-linecap="round"/>
          <polygon points="425,395 472,394 432,410" fill="#64748B" stroke="#334155" stroke-width="2"/>
          <polygon points="425,395 472,394 432,379" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
          <path d="M122 400 L92 383 L135 385 Z" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5"/>
          <path d="M122 400 L92 418 L135 415 Z" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.5"/>
        </g>
      </svg>`;

    case 'bronze_tools':
      return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ขวานและหัวหอกสำริด">
        <defs>
          <linearGradient id="bgBronze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F7EFE2"/>
            <stop offset="100%" stop-color="#E6D5BD"/>
          </linearGradient>
          <linearGradient id="bronzeMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E7B868"/>
            <stop offset="45%" stop-color="#C58936"/>
            <stop offset="100%" stop-color="#8A5619"/>
          </linearGradient>
          <linearGradient id="bronzeEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FCE4A6"/>
            <stop offset="100%" stop-color="#D19843"/>
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#bgBronze)"/>
        <rect x="0" y="420" width="800" height="180" fill="#D5BE9E"/>
        <line x1="0" y1="420" x2="800" y2="420" stroke="#B69B77" stroke-width="3"/>
        <ellipse cx="320" cy="485" rx="220" ry="26" fill="#A68B67" opacity="0.4"/>
        <ellipse cx="565" cy="490" rx="140" ry="22" fill="#A68B67" opacity="0.35"/>
        <!-- Wooden handle of bronze axe -->
        <path d="M195 160 L370 465" stroke="#7A4924" stroke-width="28" stroke-linecap="round"/>
        <path d="M190 164 L365 469" stroke="#9C6235" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
        <!-- Bronze axe head -->
        <path d="M165 185 C225 140 295 125 365 135 C385 185 370 250 320 295 C265 255 215 230 165 185 Z" fill="url(#bronzeMetal)" stroke="#6B4110" stroke-width="3.5"/>
        <path d="M352 136 C374 185 360 245 316 290 C338 245 348 190 338 140 Z" fill="url(#bronzeEdge)"/>
        <!-- Socket collar -->
        <rect x="172" y="165" width="66" height="44" rx="8" transform="rotate(-30 205 187)" fill="#B5792A" stroke="#6B4110" stroke-width="3"/>
        <path d="M178 182 L226 154 M186 196 L234 168" stroke="#F4D18C" stroke-width="3" stroke-linecap="round"/>
        <!-- Bronze spearhead -->
        <g transform="translate(520, 115) rotate(22)">
          <path d="M60 0 C92 85 102 155 85 225 L60 212 L35 225 C18 155 28 85 60 0 Z" fill="url(#bronzeMetal)" stroke="#6B4110" stroke-width="3.5"/>
          <line x1="60" y1="8" x2="60" y2="215" stroke="#FCE4A6" stroke-width="5" stroke-linecap="round"/>
          <path d="M46 218 L74 218 L78 295 L42 295 Z" fill="#A66D24" stroke="#6B4110" stroke-width="3"/>
          <line x1="45" y1="265" x2="75" y2="265" stroke="#F4D18C" stroke-width="3"/>
          <line x1="51" y1="295" x2="51" y2="395" stroke="#7A4924" stroke-width="18" stroke-linecap="round"/>
        </g>
        <!-- Small cast bronze bracelet / vessel detail -->
        <ellipse cx="595" cy="458" rx="68" ry="22" fill="none" stroke="url(#bronzeMetal)" stroke-width="14"/>
        <ellipse cx="595" cy="454" rx="68" ry="20" fill="none" stroke="#FCE4A6" stroke-width="3" opacity="0.7"/>
      </svg>`;

    case 'iron_tools':
      return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ผาลไถและเคียวเหล็ก">
        <defs>
          <linearGradient id="bgIron" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E6EEF5"/>
            <stop offset="65%" stop-color="#F2ECE1"/>
            <stop offset="100%" stop-color="#C8B69E"/>
          </linearGradient>
          <linearGradient id="forgedIron" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#64748B"/>
            <stop offset="50%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#1E293B"/>
          </linearGradient>
          <linearGradient id="ironSharp" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#CBD5E1"/>
            <stop offset="100%" stop-color="#64748B"/>
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#bgIron)"/>
        <!-- Furrowed soil background -->
        <path d="M0 400 Q200 375 400 400 T800 390 L800 600 L0 600 Z" fill="#9E8264"/>
        <path d="M0 450 Q220 430 460 460 T800 445 L800 600 L0 600 Z" fill="#7F6449"/>
        <path d="M30 490 Q240 475 480 495 T780 488" fill="none" stroke="#624B34" stroke-width="8" stroke-linecap="round"/>
        <path d="M10 535 Q280 520 550 540 T790 530" fill="none" stroke="#624B34" stroke-width="8" stroke-linecap="round"/>
        <!-- Wooden plow beam -->
        <path d="M115 215 L445 385" stroke="#784724" stroke-width="34" stroke-linecap="round"/>
        <path d="M405 365 L525 185" stroke="#6B3E1E" stroke-width="24" stroke-linecap="round"/>
        <path d="M445 385 L595 215" stroke="#784724" stroke-width="22" stroke-linecap="round"/>
        <!-- Iron plowshare blade -->
        <path d="M265 435 C310 385 375 350 455 340 C445 395 405 445 335 468 C295 468 275 455 265 435 Z" fill="url(#forgedIron)" stroke="#0F172A" stroke-width="4"/>
        <path d="M268 436 C315 392 375 356 448 345 C398 375 340 412 285 452 Z" fill="url(#ironSharp)" opacity="0.85"/>
        <!-- Iron rivets -->
        <circle cx="380" cy="378" r="7" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
        <circle cx="412" cy="364" r="7" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
        <!-- Forged Iron Sickle -->
        <g transform="translate(540, 290) rotate(-18)">
          <path d="M20 130 C-20 45 45 -35 145 -10 C95 10 50 55 58 130 Z" fill="url(#forgedIron)" stroke="#0F172A" stroke-width="3.5"/>
          <path d="M22 124 C-10 48 48 -24 136 -8 C80 -8 35 45 36 124 Z" fill="#CBD5E1" opacity="0.75"/>
          <rect x="28" y="128" width="26" height="86" rx="10" fill="#8B5A2B" stroke="#4A2C11" stroke-width="3"/>
          <rect x="24" y="124" width="34" height="14" rx="4" fill="#475569" stroke="#0F172A" stroke-width="2"/>
        </g>
      </svg>`;

    case 'smartphone_network':
      return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="สมาร์ตโฟนและเครือข่ายสื่อสารไร้สาย">
        <defs>
          <linearGradient id="bgInfo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E0F2FE"/>
            <stop offset="50%" stop-color="#EFF6FF"/>
            <stop offset="100%" stop-color="#FEF9C3"/>
          </linearGradient>
          <linearGradient id="phoneScreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#bgInfo)"/>
        <!-- Wireless signal arcs -->
        <path d="M210 190 A210 210 0 0 1 590 190" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round" opacity="0.45"/>
        <path d="M265 215 A155 155 0 0 1 535 215" fill="none" stroke="#0284C7" stroke-width="10" stroke-linecap="round" opacity="0.65"/>
        <path d="M320 240 A100 100 0 0 1 480 240" fill="none" stroke="#F59E0B" stroke-width="10" stroke-linecap="round" opacity="0.85"/>
        <!-- Network connection nodes -->
        <line x1="150" y1="320" x2="290" y2="280" stroke="#93C5FD" stroke-width="4" stroke-dasharray="8 8"/>
        <line x1="650" y1="300" x2="510" y2="270" stroke="#93C5FD" stroke-width="4" stroke-dasharray="8 8"/>
        <line x1="175" y1="440" x2="290" y2="410" stroke="#93C5FD" stroke-width="4" stroke-dasharray="8 8"/>
        <line x1="635" y1="435" x2="510" y2="405" stroke="#93C5FD" stroke-width="4" stroke-dasharray="8 8"/>
        <!-- Floating connected node icons -->
        <circle cx="150" cy="320" r="34" fill="#FFFFFF" stroke="#2563EB" stroke-width="4"/>
        <circle cx="150" cy="312" r="10" fill="#38BDF8"/>
        <path d="M132 336 C136 324 164 324 168 336" fill="none" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>

        <circle cx="650" cy="300" r="34" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/>
        <path d="M634 306 C634 294 650 288 656 296 C666 294 672 308 662 314 L638 314 C632 314 630 308 634 306 Z" fill="#0EA5E9"/>

        <circle cx="175" cy="440" r="30" fill="#FFFFFF" stroke="#F59E0B" stroke-width="4"/>
        <rect x="163" y="428" width="24" height="24" rx="4" fill="#FACC15"/>

        <circle cx="635" cy="435" r="30" fill="#FFFFFF" stroke="#2563EB" stroke-width="4"/>
        <polygon points="628,423 649,435 628,447" fill="#2563EB"/>

        <!-- Smartphone body -->
        <rect x="295" y="130" width="210" height="395" rx="34" fill="#0F172A" stroke="#334155" stroke-width="4"/>
        <rect x="309" y="148" width="182" height="359" rx="22" fill="url(#phoneScreen)"/>
        <!-- Dynamic island / speaker -->
        <rect x="366" y="160" width="68" height="14" rx="7" fill="#0F172A"/>
        <!-- Abstract App UI Tiles (no text) -->
        <rect x="326" y="196" width="148" height="72" rx="14" fill="#FFFFFF" opacity="0.95"/>
        <circle cx="358" cy="232" r="18" fill="#FACC15"/>
        <rect x="388" y="218" width="68" height="10" rx="5" fill="#1E3A8A"/>
        <rect x="388" y="236" width="46" height="8" rx="4" fill="#94A3B8"/>

        <rect x="326" y="284" width="68" height="68" rx="14" fill="#FFFFFF" opacity="0.95"/>
        <path d="M348 318 L360 304 L374 322 L348 322 Z" fill="#0EA5E9"/>
        <circle cx="372" cy="302" r="6" fill="#F59E0B"/>

        <rect x="406" y="284" width="68" height="68" rx="14" fill="#FFFFFF" opacity="0.95"/>
        <circle cx="440" cy="318" r="16" fill="none" stroke="#2563EB" stroke-width="5"/>
        <circle cx="440" cy="318" r="5" fill="#F59E0B"/>

        <rect x="326" y="368" width="148" height="84" rx="14" fill="#FFFFFF" opacity="0.95"/>
        <path d="M342 428 L374 398 L404 416 L446 386 L458 394" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="446" cy="386" r="6" fill="#F59E0B"/>

        <!-- Bottom home bar -->
        <rect x="364" y="486" width="72" height="6" rx="3" fill="#FFFFFF" opacity="0.8"/>
      </svg>`;

    default:
      return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#E0F2FE"/></svg>`;
  }
}

interface TechVisualProps {
  question: TechQuestion;
  className?: string;
}

export function TechVisual({ question, className = '' }: TechVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (question.imageType === 'raster' && question.imageSrc && !imgError) {
    return (
      <img
        src={question.imageSrc}
        alt={question.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover select-none ${className}`}
      />
    );
  }

  if (question.imageType === 'svg' && question.svgKey) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center bg-[#F0F7FF] select-none ${className}`}
        dangerouslySetInnerHTML={{ __html: getInlineSvgMarkup(question.svgKey) }}
      />
    );
  }

  // Fallback styled container per Zero-Broken-Image Policy
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E0F2FE] via-[#F0F7FF] to-[#FEF3C7] text-[#0F294A] p-6 text-center ${className}`}
    >
      <svg
        width="56"
        height="56"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <p className="text-sm font-medium text-[#1E3A8A]">ภาพประกอบปริศนาเทคโนโลยี</p>
    </div>
  );
}
