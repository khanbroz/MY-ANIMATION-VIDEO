import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

export const VIDEO_FPS = 30;
export const TOTAL_DURATION_FRAMES = 18000; // 10 minutes (600s * 30fps)

export type LocationId =
  | "ayurvedic_shop"
  | "village_road_clinic"
  | "home_room"
  | "construction_site"
  | "courtyard_chulha"
  | "village_market"
  | "city_bedroom";

export type CharacterRole =
  | "mohan"
  | "kamala"
  | "mukul"
  | "son2"
  | "son3"
  | "bahu_neha"
  | "bahu_shilpa"
  | "bahu_riya"
  | "contractor"
  | "madam"
  | "seema";

export type ActionType =
  | "stand_talk"
  | "sit_talk"
  | "walk_right"
  | "carry_bricks"
  | "stir_pot"
  | "hold_phone"
  | "distress_sit"
  | "handover_cash";

export interface ActorSpec {
  role: CharacterRole;
  name: string;
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
  action: ActionType;
  isSpeaking?: boolean;
}

export interface StoryBeat {
  id: number;
  startFrame: number;
  durationInFrames: number;
  location: LocationId;
  titleTag: string;
  speaker: string;
  subtitle: string;
  voiceText: string;
  cameraZoom: [number, number];
  cameraPanX: [number, number];
  actors: ActorSpec[];
}

export const FIVE_BAHUS_BEATS: StoryBeat[] = [
  {
    id: 1,
    startFrame: 0,
    durationInFrames: 1100,
    location: "ayurvedic_shop",
    titleTag: "Vaidya Mohan Ji Ki Ayurvedic Dukaan",
    speaker: "Narrator",
    subtitle:
      "Gaon mein Vaidya Mohan Ji ki purani ayurvedic dukaan thi, jahan unke paanch bete milkar jadibooti aur churna taiyar karte the.",
    voiceText:
      "Gaon mein Vaidya Mohan Ji ki purani ayurvedic dukaan thi, jahan unke paanch bete milkar jadibooti aur churna taiyar karte the.",
    cameraZoom: [1.0, 1.06],
    cameraPanX: [0, -25],
    actors: [
      { role: "mohan", name: "Mohan Ji", x: 520, y: 890, scale: 1.05, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "Mukul", x: 960, y: 890, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "Bhai 2", x: 1340, y: 890, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 2,
    startFrame: 1100,
    durationInFrames: 1100,
    location: "village_road_clinic",
    titleTag: "Badalti Aadat Aur Clinic",
    speaker: "Narrator",
    subtitle:
      "Lekin waqt badalne ke saath gaon ke log desi jadibooti chhodkar shehar ke doctor aur medical store ki taraf jaane lage.",
    voiceText:
      "Lekin waqt badalne ke saath gaon ke log desi jadibooti chhodkar shehar ke doctor aur medical store ki taraf jaane lage.",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [-30, 30],
    actors: [
      { role: "son3", name: "Gaon Wasi", x: 460, y: 900, scale: 0.98, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "seema", name: "Gaon Ki Mahila", x: 1360, y: 900, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 3,
    startFrame: 2200,
    durationInFrames: 1200,
    location: "ayurvedic_shop",
    titleTag: "Suni Dukaan Aur Kam Order",
    speaker: "Mukul",
    subtitle:
      "Pitaji, pehle roz pachas-saath pudiya bikti thi, par aaj poore din mein sirf do chhote order aaye hain. Dukaan ka kiraya bhi mushkil ho gaya hai.",
    voiceText:
      "Pitaji, pehle roz pachas-saath pudiya bikti thi, par aaj poore din mein sirf do chhote order aaye hain. Dukaan ka kiraya bhi mushkil ho gaya hai.",
    cameraZoom: [1.03, 1.09],
    cameraPanX: [15, -15],
    actors: [
      { role: "mohan", name: "Mohan Ji", x: 540, y: 890, scale: 1.05, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "Mukul", x: 1020, y: 890, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "son2", name: "Bhai 2", x: 1390, y: 890, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 4,
    startFrame: 3400,
    durationInFrames: 1200,
    location: "home_room",
    titleTag: "Ghar Ki Chinta Aur Rent Notice",
    speaker: "Kamala Devi",
    subtitle:
      "Suniye ji, ghar ka rashan khatam ho raha hai aur dukaan ke kiraye ka notice bhi aa gaya hai. Paanchon bahuein bhi chinta mein hain.",
    voiceText:
      "Suniye ji, ghar ka rashan khatam ho raha hai aur dukaan ke kiraye ka notice bhi aa gaya hai. Paanchon bahuein bhi chinta mein hain.",
    cameraZoom: [1.0, 1.06],
    cameraPanX: [0, 20],
    actors: [
      { role: "mohan", name: "Mohan Ji", x: 520, y: 900, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "kamala", name: "Kamala Devi", x: 960, y: 900, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: true },
      { role: "bahu_neha", name: "Neha (Badi Bahu)", x: 1400, y: 900, scale: 0.98, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 5,
    startFrame: 4600,
    durationInFrames: 1200,
    location: "construction_site",
    titleTag: "Shehar Mein Mazdoori Aur Dhokha",
    speaker: "Narrator",
    subtitle:
      "Majboori mein paanchon bhai shehar mein thekedar ke paas mazdoori karne gaye, lekin kaam poora hone ke baad thekedar bina paise diye bhaag gaya.",
    voiceText:
      "Majboori mein paanchon bhai shehar mein thekedar ke paas mazdoori karne gaye, lekin kaam poora hone ke baad thekedar bina paise diye bhaag gaya.",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [-20, 25],
    actors: [
      { role: "mukul", name: "Mukul", x: 540, y: 900, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
      { role: "son2", name: "Bhai 2", x: 980, y: 900, scale: 1.0, facing: "right", action: "distress_sit", isSpeaking: false },
      { role: "contractor", name: "Thekedar", x: 1460, y: 900, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 6,
    startFrame: 5800,
    durationInFrames: 1100,
    location: "home_room",
    titleTag: "Phone Call Aur Gaon Wapsi",
    speaker: "Kamala Devi",
    subtitle:
      "Mukul beta, tum log pareshan mat ho. Jaise-taise karke gaon wapas aa jao, parivar saath rahega to har mushkil ka hal nikal aayega.",
    voiceText:
      "Mukul beta, tum log pareshan mat ho. Jaise-taise karke gaon wapas aa jao, parivar saath rahega to har mushkil ka hal nikal aayega.",
    cameraZoom: [1.04, 1.0],
    cameraPanX: [10, -10],
    actors: [
      { role: "kamala", name: "Kamala Devi", x: 640, y: 900, scale: 1.04, facing: "right", action: "hold_phone", isSpeaking: true },
      { role: "mohan", name: "Mohan Ji", x: 1120, y: 900, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 7,
    startFrame: 6900,
    durationInFrames: 1200,
    location: "home_room",
    titleTag: "Kadake Ki Thand Aur Purani Kitaab",
    speaker: "Mohan Ji",
    subtitle:
      "Thand badhne se sabke haath-pair phatne lage hain. Neha bahu, almari se mere pitaji ki purani ayurvedic nuskha kitaab lekar aao.",
    voiceText:
      "Thand badhne se sabke haath-pair phatne lage hain. Neha bahu, almari se mere pitaji ki purani ayurvedic nuskha kitaab lekar aao.",
    cameraZoom: [1.0, 1.07],
    cameraPanX: [-15, 15],
    actors: [
      { role: "mohan", name: "Mohan Ji", x: 520, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_neha", name: "Neha", x: 980, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "bahu_shilpa", name: "Shilpa", x: 1380, y: 900, scale: 0.98, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 8,
    startFrame: 8100,
    durationInFrames: 1300,
    location: "courtyard_chulha",
    titleTag: "Chulhe Par Heel Balm Aur Marigold Cream",
    speaker: "Neha (Badi Bahu)",
    subtitle:
      "Maine kitaab ke nuskhe se mom, sarson tel aur jadibooti ka malham banaya hai, aur Shilpa aur Riya ne genda phool aur aloe vera ki cream taiyar ki hai.",
    voiceText:
      "Maine kitaab ke nuskhe se mom, sarson tel aur jadibooti ka malham banaya hai, aur Shilpa aur Riya ne genda phool aur aloe vera ki cream taiyar ki hai.",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [0, -25],
    actors: [
      { role: "bahu_neha", name: "Neha", x: 520, y: 900, scale: 1.02, facing: "right", action: "stir_pot", isSpeaking: true },
      { role: "bahu_shilpa", name: "Shilpa", x: 980, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_riya", name: "Riya", x: 1400, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 9,
    startFrame: 9400,
    durationInFrames: 1300,
    location: "courtyard_chulha",
    titleTag: "Ubtan Aur Padosiyon Ki Taarif",
    speaker: "Riya (Bahu)",
    subtitle:
      "Besan, haldi, chandan aur gulabjal ka ubtan lagane se sabki twacha nikhhar gayi. Pados ki auratein bhi hamare desi nuskhe maangne lagi hain.",
    voiceText:
      "Besan, haldi, chandan aur gulabjal ka ubtan lagane se sabki twacha nikhhar gayi. Pados ki auratein bhi hamare desi nuskhe maangne lagi hain.",
    cameraZoom: [1.04, 1.0],
    cameraPanX: [-20, 20],
    actors: [
      { role: "bahu_riya", name: "Riya", x: 540, y: 900, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "Neha", x: 960, y: 900, scale: 1.0, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "Padosan", x: 1410, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 10,
    startFrame: 10700,
    durationInFrames: 1300,
    location: "home_room",
    titleTag: "Parivar Ki Baithak Aur Chhota Vyapar",
    speaker: "Neha (Badi Bahu)",
    subtitle:
      "Pitaji, agar hum saaf-suthri mitti ki handi mein yeh ayurvedic malham aur ubtan taiyar karein, to poore gaon aur shehar mein bech sakte hain.",
    voiceText:
      "Pitaji, agar hum saaf-suthri mitti ki handi mein yeh ayurvedic malham aur ubtan taiyar karein, to poore gaon aur shehar mein bech sakte hain.",
    cameraZoom: [1.0, 1.06],
    cameraPanX: [15, -15],
    actors: [
      { role: "mohan", name: "Mohan Ji", x: 460, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "Neha", x: 920, y: 900, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "Mukul", x: 1380, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 11,
    startFrame: 12000,
    durationInFrames: 1400,
    location: "village_market",
    titleTag: "Gaon Ke Haat Mein Bees Handi Ki Bikri",
    speaker: "Mukul",
    subtitle:
      "Paanchon bahuon ne din-raat mehnat karke bees mitti ki handiyan sajayin, aur gaon ke haat mein pehle hi din saari handiyan bik gayin!",
    voiceText:
      "Paanchon bahuon ne din-raat mehnat karke bees mitti ki handiyan sajayin, aur gaon ke haat mein pehle hi din saari handiyan bik gayin!",
    cameraZoom: [1.02, 1.09],
    cameraPanX: [-25, 25],
    actors: [
      { role: "mukul", name: "Mukul", x: 520, y: 900, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "Neha", x: 960, y: 900, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_shilpa", name: "Shilpa", x: 1380, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 12,
    startFrame: 13400,
    durationInFrames: 1400,
    location: "city_bedroom",
    titleTag: "Shehar Ki Madam Ko Bhi Mila Aaram",
    speaker: "Seema",
    subtitle:
      "Madam ji, mere gaon ki paanch bahuon ne shuddh ayurvedic malham aur cream banayi hai. Ek baar lagakar dekhiye, aapki phati ediyan bilkul theek ho jayengi.",
    voiceText:
      "Madam ji, mere gaon ki paanch bahuon ne shuddh ayurvedic malham aur cream banayi hai. Ek baar lagakar dekhiye, aapki phati ediyan bilkul theek ho jayengi.",
    cameraZoom: [1.0, 1.06],
    cameraPanX: [0, 20],
    actors: [
      { role: "madam", name: "City Madam", x: 580, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "Seema", x: 1180, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 13,
    startFrame: 14800,
    durationInFrames: 1600,
    location: "courtyard_chulha",
    titleTag: "Do Hazaar Handiyon Ka Bada Order",
    speaker: "City Madam",
    subtitle:
      "Tum logon ke ayurvedic utpad kamal ke hain! Mujhe do hazaar mitti ki handiyon ka order dena hai, aur yeh lo pachaas hazaar rupaye advance.",
    voiceText:
      "Tum logon ke ayurvedic utpad kamal ke hain! Mujhe do hazaar mitti ki handiyon ka order dena hai, aur yeh lo pachaas hazaar rupaye advance.",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [-15, 15],
    actors: [
      { role: "madam", name: "City Madam", x: 520, y: 900, scale: 1.04, facing: "right", action: "handover_cash", isSpeaking: true },
      { role: "bahu_neha", name: "Neha", x: 980, y: 900, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mohan", name: "Mohan Ji", x: 1400, y: 900, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 14,
    startFrame: 16400,
    durationInFrames: 1600,
    location: "ayurvedic_shop",
    titleTag: "Paanch Bahuon Ne Badli Sasural Ki Kismat",
    speaker: "Narrator",
    subtitle:
      "Paanch bahuon ki samajhdari aur parivar ki ekta ne sukhi padi dukaan ko phir se chamka diya. Sach hi hai, ekta aur paramparik gyan se har mushkil jeeti ja sakti hai.",
    voiceText:
      "Paanch bahuon ki samajhdari aur parivar ki ekta ne sukhi padi dukaan ko phir se chamka diya. Sach hi hai, ekta aur paramparik gyan se har mushkil jeeti ja sakti hai.",
    cameraZoom: [1.06, 1.0],
    cameraPanX: [0, 0],
    actors: [
      { role: "mohan", name: "Mohan Ji", x: 460, y: 895, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "kamala", name: "Kamala Devi", x: 780, y: 895, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_neha", name: "Neha", x: 1120, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "Mukul", x: 1440, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
];

const SceneBackdrop: React.FC<{ location: LocationId; localFrame: number }> = ({
  location,
  localFrame,
}) => {
  const cloudDrift = (localFrame * 0.35) % 1920;

  if (location === "ayurvedic_shop") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="1080" fill="#F4E3C3" />
        {/* Wooden Shelves */}
        {[170, 360, 550].map((yPos, idx) => (
          <g key={idx}>
            <rect x="80" y={yPos} width="1760" height="22" fill="#6D3B1E" stroke="#3E1F0D" strokeWidth="3" />
            {Array.from({ length: 12 }).map((_, j) => (
              <g key={j} transform={`translate(${140 + j * 140}, ${yPos - 78})`}>
                <rect x="0" y="14" width="54" height="64" rx="10" fill={j % 2 === 0 ? "#D97706" : "#15803D"} stroke="#291512" strokeWidth="3" />
                <rect x="10" y="0" width="34" height="16" rx="4" fill="#78350F" />
                <rect x="8" y="32" width="38" height="20" fill="#FEF3C7" />
              </g>
            ))}
          </g>
        ))}
        {/* Green Ayurvedic Cross Sign */}
        <rect x="860" y="35" width="200" height="90" rx="14" fill="#14532D" stroke="#FDE68A" strokeWidth="4" />
        <rect x="946" y="50" width="28" height="60" fill="#4ADE80" />
        <rect x="930" y="66" width="60" height="28" fill="#4ADE80" />
        {/* Wooden Shop Counter */}
        <rect x="0" y="855" width="1920" height="225" fill="#7C3F1D" stroke="#3E1F0D" strokeWidth="5" />
        <rect x="0" y="845" width="1920" height="24" fill="#A15C2F" />
      </svg>
    );
  }

  if (location === "village_road_clinic") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="680" fill="#BAE6FD" />
        <circle cx={300 + cloudDrift * 0.4} cy="150" r="55" fill="#FFFFFF" opacity="0.85" />
        <circle cx={360 + cloudDrift * 0.4} cy="140" r="70" fill="#FFFFFF" opacity="0.85" />
        {/* Village Huts & Clinic Building */}
        <polygon points="180,450 380,310 580,450" fill="#B45309" stroke="#451A03" strokeWidth="4" />
        <rect x="210" y="450" width="340" height="240" fill="#FDE68A" stroke="#78350F" strokeWidth="4" />
        {/* City Clinic Building on Right */}
        <rect x="1150" y="260" width="620" height="430" fill="#F8FAFC" stroke="#334155" strokeWidth="5" />
        <rect x="1370" y="295" width="180" height="65" rx="10" fill="#DC2626" />
        <rect x="1448" y="307" width="24" height="42" fill="#FFFFFF" />
        <rect x="1439" y="316" width="42" height="24" fill="#FFFFFF" />
        <rect x="1220" y="400" width="150" height="120" fill="#7DD3FC" stroke="#1E293B" strokeWidth="4" />
        <rect x="1550" y="400" width="150" height="120" fill="#7DD3FC" stroke="#1E293B" strokeWidth="4" />
        {/* Ground & Road */}
        <rect x="0" y="680" width="1920" height="400" fill="#65A30D" />
        <rect x="0" y="760" width="1920" height="210" fill="#78716C" />
      </svg>
    );
  }

  if (location === "home_room") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="820" fill="#FEF3C7" />
        {/* Window */}
        <rect x="1340" y="170" width="320" height="250" fill="#7DD3FC" stroke="#78350F" strokeWidth="10" />
        <line x1="1500" y1="170" x2="1500" y2="420" stroke="#78350F" strokeWidth="8" />
        <line x1="1340" y1="295" x2="1660" y2="295" stroke="#78350F" strokeWidth="8" />
        {/* Wall Shelf with Red Book */}
        <rect x="220" y="270" width="420" height="20" fill="#78350F" />
        <rect x="280" y="195" width="60" height="75" fill="#DC2626" stroke="#450A0A" strokeWidth="3" />
        <rect x="360" y="210" width="55" height="60" fill="#B45309" rx="12" />
        {/* Floor & Charpai Cot */}
        <rect x="0" y="820" width="1920" height="260" fill="#D6D3D1" />
        <rect x="260" y="750" width="1180" height="55" rx="12" fill="#92400E" stroke="#451A03" strokeWidth="4" />
        <rect x="310" y="805" width="24" height="120" fill="#451A03" />
        <rect x="1360" y="805" width="24" height="120" fill="#451A03" />
      </svg>
    );
  }

  if (location === "construction_site") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="720" fill="#E0F2FE" />
        {/* Unfinished Brick Building */}
        <rect x="240" y="210" width="920" height="530" fill="#B91C1C" stroke="#450A0A" strokeWidth="5" />
        {Array.from({ length: 8 }).map((_, r) => (
          <line key={r} x1="240" y1={260 + r * 60} x2="1160" y2={260 + r * 60} stroke="#FCA5A5" strokeWidth="3" />
        ))}
        {/* Bamboo Scaffolding */}
        <line x1="1260" y1="160" x2="1260" y2="750" stroke="#A16207" strokeWidth="14" />
        <line x1="1460" y1="160" x2="1460" y2="750" stroke="#A16207" strokeWidth="14" />
        <line x1="1220" y1="340" x2="1500" y2="340" stroke="#CA8A04" strokeWidth="10" />
        <line x1="1220" y1="540" x2="1500" y2="540" stroke="#CA8A04" strokeWidth="10" />
        {/* Ground & Brick Pile */}
        <rect x="0" y="720" width="1920" height="360" fill="#A8A29E" />
        <polygon points="1520,760 1680,650 1840,760" fill="#991B1B" />
      </svg>
    );
  }

  if (location === "courtyard_chulha") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="720" fill="#FDE68A" />
        {/* Courtyard Wall & Green Tree */}
        <rect x="0" y="420" width="1920" height="320" fill="#F5D0A9" stroke="#9A3412" strokeWidth="4" />
        <circle cx="1640" cy="240" r="190" fill="#15803D" />
        <circle cx="1490" cy="290" r="140" fill="#16A34A" />
        {/* Ground & Woven Mat */}
        <rect x="0" y="740" width="1920" height="340" fill="#D97706" />
        <rect x="260" y="790" width="1380" height="170" rx="18" fill="#0F766E" stroke="#FDE047" strokeWidth="5" />
        {/* Clay Chulha & Handi Pots */}
        <path d="M 450 850 L 480 740 L 620 740 L 650 850 Z" fill="#78350F" stroke="#291512" strokeWidth="4" />
        <ellipse cx="550" cy="730" rx="68" ry="26" fill="#B45309" stroke="#291512" strokeWidth="4" />
        {/* Fire Flicker */}
        <ellipse cx="550" cy="805" rx="34" ry={22 + Math.sin(localFrame * 0.4) * 6} fill="#F97316" />
        {/* Decorated Clay Handis */}
        {[1140, 1230, 1320].map((hx, idx) => (
          <g key={idx} transform={`translate(${hx}, 755)`}>
            <ellipse cx="32" cy="44" rx="32" ry="28" fill="#C2410C" stroke="#291512" strokeWidth="3" />
            <rect x="12" y="12" width="40" height="14" rx="6" fill="#DC2626" />
          </g>
        ))}
      </svg>
    );
  }

  if (location === "village_market") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="720" fill="#BAE6FD" />
        <circle cx="280" cy="240" r="220" fill="#15803D" />
        {/* Market Stall Canopy */}
        <polygon points="480,310 960,180 1440,310" fill="#DC2626" stroke="#7F1D1D" strokeWidth="5" />
        <rect x="520" y="310" width="20" height="440" fill="#78350F" />
        <rect x="1380" y="310" width="20" height="440" fill="#78350F" />
        {/* Ground & Display Table */}
        <rect x="0" y="720" width="1920" height="360" fill="#A3E635" />
        <rect x="460" y="730" width="1000" height="130" fill="#92400E" stroke="#451A03" strokeWidth="4" />
        {Array.from({ length: 8 }).map((_, idx) => (
          <g key={idx} transform={`translate(${520 + idx * 112}, 675)`}>
            <ellipse cx="28" cy="36" rx="28" ry="24" fill="#C2410C" stroke="#291512" strokeWidth="3" />
            <rect x="10" y="8" width="36" height="12" rx="4" fill="#FACC15" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
      <rect width="1920" height="800" fill="#F1F5F9" />
      <rect x="260" y="180" width="260" height="200" fill="#E2E8F0" stroke="#475569" strokeWidth="8" />
      <rect x="1360" y="170" width="340" height="280" fill="#93C5FD" stroke="#334155" strokeWidth="8" />
      <rect x="0" y="800" width="1920" height="280" fill="#CBD5E1" />
      <rect x="240" y="690" width="760" height="140" rx="16" fill="#7C2D12" />
      <rect x="260" y="650" width="720" height="55" rx="12" fill="#F8FAFC" />
    </svg>
  );
};

const getRoleStyle = (role: CharacterRole) => {
  switch (role) {
    case "mohan":
      return { skin: "#E0A97B", hair: "#9CA3AF", top: "#B45309", bottom: "#F8FAFC", bindi: false, glasses: true, mustache: true };
    case "kamala":
      return { skin: "#DDA172", hair: "#9CA3AF", top: "#5B21B6", bottom: "#D97706", bindi: true, glasses: false, mustache: false };
    case "mukul":
      return { skin: "#DDA172", hair: "#1F2937", top: "#DC2626", bottom: "#334155", bindi: false, glasses: false, mustache: true };
    case "son2":
      return { skin: "#D99B6C", hair: "#1F2937", top: "#0284C7", bottom: "#1E293B", bindi: false, glasses: false, mustache: true };
    case "son3":
      return { skin: "#DDA172", hair: "#1F2937", top: "#7E22CE", bottom: "#374151", bindi: false, glasses: false, mustache: true };
    case "bahu_neha":
      return { skin: "#E7B48A", hair: "#111827", top: "#65A30D", bottom: "#DB2777", bindi: true, glasses: false, mustache: false };
    case "bahu_shilpa":
      return { skin: "#E5AF84", hair: "#111827", top: "#2563EB", bottom: "#F59E0B", bindi: true, glasses: false, mustache: false };
    case "bahu_riya":
      return { skin: "#E7B48A", hair: "#111827", top: "#7C3AED", bottom: "#0D9488", bindi: true, glasses: false, mustache: false };
    case "contractor":
      return { skin: "#CE9367", hair: "#1F2937", top: "#4B5563", bottom: "#E5E7EB", bindi: false, glasses: false, mustache: true };
    case "madam":
      return { skin: "#F1C4A0", hair: "#291512", top: "#92400E", bottom: "#1F2937", bindi: false, glasses: false, mustache: false };
    case "seema":
      return { skin: "#DFA375", hair: "#111827", top: "#DB2777", bottom: "#0F766E", bindi: true, glasses: false, mustache: false };
  }
};

const PuppetCharacter: React.FC<{ actor: ActorSpec; localFrame: number }> = ({
  actor,
  localFrame,
}) => {
  const style = getRoleStyle(actor.role);
  const isSpeaking = Boolean(actor.isSpeaking);
  const isSitting = actor.action === "sit_talk" || actor.action === "distress_sit";
  const isWalking = actor.action === "walk_right" || actor.action === "carry_bricks";

  const walkOffsetX = isWalking ? ((localFrame * 2.2) % 620) - 180 : 0;
  const strideAngle = isWalking ? Math.sin(localFrame * 0.25) * 20 : 0;
  const stepBounce = isWalking ? Math.abs(Math.sin(localFrame * 0.25)) * 10 : 0;

  const talkBob = isSpeaking ? Math.sin(localFrame * 0.42) * 6 : Math.sin(localFrame * 0.12) * 2;
  const headTilt = isSpeaking ? Math.sin(localFrame * 0.26) * 4 : 0;
  const mouthHeight = isSpeaking ? 4 + Math.abs(Math.sin(localFrame * 0.65)) * 11 : 3;

  const armAngle =
    actor.action === "stir_pot"
      ? -35 + Math.sin(localFrame * 0.35) * 22
      : actor.action === "hold_phone"
      ? -115
      : actor.action === "distress_sit"
      ? -125
      : actor.action === "handover_cash"
      ? -45
      : isSpeaking
      ? -42 - Math.sin(localFrame * 0.32) * 16
      : -12;

  const flipX = actor.facing === "left" ? -1 : 1;
  const scale = actor.scale ?? 1;

  return (
    <g
      transform={`translate(${actor.x + walkOffsetX}, ${actor.y - stepBounce}) scale(${scale})`}
    >
      <g transform={`scale(${flipX}, 1)`}>
        {/* Lower Body: Sitting Cushion/Fold vs Standing Legs */}
        {isSitting ? (
          <path
            d="M -78 -10 Q 0 -75 78 -10 Z"
            fill={style.bottom}
            stroke="#1F2937"
            strokeWidth="4"
          />
        ) : (
          <g>
            <rect
              x="-34"
              y="-150"
              width="26"
              height="145"
              rx="12"
              fill={style.bottom}
              stroke="#1F2937"
              strokeWidth="4"
              transform={`rotate(${strideAngle}, -21, -150)`}
            />
            <rect
              x="8"
              y="-150"
              width="26"
              height="145"
              rx="12"
              fill={style.bottom}
              stroke="#1F2937"
              strokeWidth="4"
              transform={`rotate(${-strideAngle}, 21, -150)`}
            />
          </g>
        )}

        {/* Torso / Sweater / Saree Blouse */}
        <g transform={`translate(0, ${talkBob})`}>
          <rect
            x="-54"
            y={isSitting ? -195 : -310}
            width="108"
            height="165"
            rx="28"
            fill={style.top}
            stroke="#1F2937"
            strokeWidth="4"
          />
          {/* Traditional Patchwork / Saree Pallu Detail */}
          <path
            d={isSitting ? "M -45 -190 L 45 -50" : "M -45 -305 L 45 -160"}
            stroke="#FDE68A"
            strokeWidth="12"
            opacity="0.75"
          />

          {/* Animated Gesture Arm */}
          <g
            transform={`translate(34, ${isSitting ? -170 : -280}) rotate(${armAngle})`}
          >
            <rect
              x="0"
              y="-12"
              width="82"
              height="24"
              rx="12"
              fill={style.top}
              stroke="#1F2937"
              strokeWidth="4"
            />
            <circle cx="86" cy="0" r="13" fill={style.skin} stroke="#1F2937" strokeWidth="3" />
            {actor.action === "hold_phone" && (
              <rect x="78" y="-22" width="16" height="32" rx="4" fill="#111827" />
            )}
            {actor.action === "handover_cash" && (
              <rect x="76" y="-14" width="38" height="22" rx="3" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            )}
          </g>

          {/* Bricks Basket on Shoulder if carrying */}
          {actor.action === "carry_bricks" && (
            <g transform="translate(0, -340)">
              <ellipse cx="0" cy="0" rx="54" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              <rect x="-34" y="-22" width="30" height="16" fill="#DC2626" />
              <rect x="4" y="-22" width="30" height="16" fill="#B91C1C" />
            </g>
          )}

          {/* Head Group with Tilt & Lip-Sync */}
          <g
            transform={`translate(0, ${isSitting ? -245 : -360}) rotate(${headTilt})`}
          >
            {/* Back Hair / Bun */}
            <circle cx="-18" cy="-12" r="46" fill={style.hair} />
            {/* Face */}
            <ellipse
              cx="0"
              cy="0"
              rx="42"
              ry="48"
              fill={style.skin}
              stroke="#1F2937"
              strokeWidth="4"
            />
            {/* Front Hair */}
            <path
              d="M -42 -12 Q 0 -58 42 -12 Q 20 -34 -42 -12 Z"
              fill={style.hair}
            />
            {/* Eyes */}
            <circle cx="14" cy="-6" r="5.5" fill="#111827" />
            <circle cx="16" cy="-8" r="2" fill="#FFFFFF" />
            {/* Round Glasses for Mohan Ji */}
            {style.glasses && (
              <circle
                cx="14"
                cy="-6"
                r="13"
                fill="none"
                stroke="#1F2937"
                strokeWidth="3"
              />
            )}
            {/* Red Bindi */}
            {style.bindi && <circle cx="24" cy="-18" r="3.5" fill="#DC2626" />}
            {/* Mustache */}
            {style.mustache && (
              <path
                d="M 4 12 Q 18 6 30 14"
                stroke={style.hair}
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
            )}
            {/* Animated Lip-Sync Mouth */}
            <ellipse
              cx="16"
              cy="22"
              rx="10"
              ry={mouthHeight * 0.5}
              fill="#7F1D1D"
              stroke="#1F2937"
              strokeWidth="2.5"
            />
          </g>
        </g>
      </g>

      {/* Character Name Badge */}
      <g transform={`translate(0, ${isSitting ? -325 : -440})`}>
        <rect
          x="-95"
          y="-22"
          width="190"
          height="32"
          rx="16"
          fill={isSpeaking ? "#F59E0B" : "rgba(15, 23, 42, 0.85)"}
        />
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fill={isSpeaking ? "#111827" : "#F8FAFC"}
          fontSize="17"
          fontWeight="bold"
        >
          {actor.name}
        </text>
      </g>
    </g>
  );
};

const BeatRenderer: React.FC<{ beat: StoryBeat; hasVoiceover: boolean }> = ({
  beat,
  hasVoiceover,
}) => {
  const localFrame = useCurrentFrame();

  const zoom = interpolate(
    localFrame,
    [0, beat.durationInFrames],
    beat.cameraZoom,
    { extrapolateRight: "clamp" }
  );

  const panX = interpolate(
    localFrame,
    [0, beat.durationInFrames],
    beat.cameraPanX,
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#090D16", overflow: "hidden" }}>
      {hasVoiceover && (
        <Audio src={staticFile(`beat_${beat.id}.mp3`)} />
      )}

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transform: `scale(${zoom}) translateX(${panX}px)`,
          transformOrigin: "center center",
        }}
      >
        <SceneBackdrop location={beat.location} localFrame={localFrame} />

        <svg
          viewBox="0 0 1920 1080"
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        >
          {beat.actors.map((actor, idx) => (
            <PuppetCharacter
              key={`${beat.id}_${actor.role}_${idx}`}
              actor={actor}
              localFrame={localFrame}
            />
          ))}
        </svg>
      </div>

      {/* Subtitle & Speaker Bar */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 36,
          transform: "translateX(-50%)",
          width: "86%",
          padding: "20px 30px",
          borderRadius: 18,
          backgroundColor: "rgba(9, 13, 22, 0.92)",
          border: "2.5px solid #F59E0B",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontWeight: 800, fontSize: 18, color: "#FBBF24" }}>
            BROZ TOON
          </span>
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#38BDF8",
              backgroundColor: "rgba(56, 189, 248, 0.16)",
              padding: "2px 10px",
              borderRadius: 6,
            }}
          >
            {beat.speaker}
          </span>
          <span style={{ fontSize: 16, color: "#CBD5E1" }}>{beat.titleTag}</span>
          <span style={{ marginLeft: "auto", fontSize: 15, color: "#94A3B8" }}>
            Scene {beat.id}/{FIVE_BAHUS_BEATS.length}
          </span>
        </div>
        <div style={{ fontSize: 25, lineHeight: 1.4, color: "#F8FAFC" }}>
          {beat.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface FiveBahusStoryProps {
  hasVoiceover?: boolean;
}

export const FiveBahusStory: React.FC<FiveBahusStoryProps> = ({
  hasVoiceover = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090D16" }}>
      {FIVE_BAHUS_BEATS.map((beat) => (
        <Sequence
          key={beat.id}
          from={beat.startFrame}
          durationInFrames={beat.durationInFrames}
        >
          <BeatRenderer beat={beat} hasVoiceover={hasVoiceover} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export default FiveBahusStory;
