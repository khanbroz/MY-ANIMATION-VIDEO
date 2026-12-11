import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

export const VIDEO_FPS = 30;
export const TOTAL_DURATION_FRAMES = 18000; // 10 minutes at 30fps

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

export type GenderType = "elder_man" | "man" | "woman";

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

export interface BeatTemplate {
  id: number;
  fallbackSeconds: number;
  location: LocationId;
  titleTag: string;
  speaker: string;
  subtitle: string;
  cameraZoom: [number, number];
  cameraPanX: [number, number];
  actors: ActorSpec[];
}

export interface ComputedBeat extends BeatTemplate {
  startFrame: number;
  durationInFrames: number;
  speechFrames: number;
}

export const BEAT_TEMPLATES: BeatTemplate[] = [
  {
    id: 1,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "वैद्य मोहन जी की दुकान",
    speaker: "Narrator",
    subtitle: "गांव में वैद्य मोहन जी की पुरानी आयुर्वेदिक दुकान थी, जहां पांच बेटे जड़ी-बूटी तैयार करते थे।",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [0, -18],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 890, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 960, y: 890, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1350, y: 890, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 2,
    fallbackSeconds: 9,
    location: "village_road_clinic",
    titleTag: "बदलती आदत और क्लिनिक",
    speaker: "Narrator",
    subtitle: "समय के साथ गांव के लोग देसी जड़ी-बूटी छोड़कर शहर के डॉक्टर और मेडिकल स्टोर जाने लगे।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-25, 25],
    actors: [
      { role: "son3", name: "ग्रामीण", x: 470, y: 900, scale: 0.98, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "seema", name: "गांव की महिला", x: 1360, y: 900, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 3,
    fallbackSeconds: 10,
    location: "ayurvedic_shop",
    titleTag: "कम होते ऑर्डर",
    speaker: "मुकुल",
    subtitle: "पिताजी, पहले रोज पचास-साठ पुड़िया बिकती थीं, पर आज सिर्फ दो छोटे ऑर्डर आए हैं।",
    cameraZoom: [1.03, 1.08],
    cameraPanX: [12, -12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 890, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1020, y: 890, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1390, y: 890, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 4,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "किराए की चिंता",
    speaker: "भाई 2",
    subtitle: "हां पिताजी, इतनी कम कमाई में बड़े परिवार का खर्च और दुकान का किराया कैसे चलेगा?",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 480, y: 890, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 940, y: 890, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1350, y: 890, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 5,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "वैद्य जी का भरोसा",
    speaker: "मोहन जी",
    subtitle: "धीरज रखो बेटों। हमारे पुरखों का आयुर्वेदिक ज्ञान जड़ से बीमारी मिटाता है, मेहनत बेकार नहीं जाती।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [0, -15],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 890, scale: 1.06, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1020, y: 890, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 6,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "किराए का नोटिस",
    speaker: "कमला देवी",
    subtitle: "सुनिए जी, घर का राशन खत्म हो रहा है और दुकान के किराए का नोटिस भी आ गया है।",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [0, 18],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 900, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 1040, y: 900, scale: 1.03, facing: "left", action: "sit_talk", isSpeaking: true },
    ],
  },
  {
    id: 7,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "घर की स्थिति",
    speaker: "मोहन जी",
    subtitle: "किराए और राशन की चिंता मत करो, पहले घर के हालात संभालने का रास्ता निकालना होगा।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-12, 12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 1060, y: 900, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 8,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "बहुओं की एकजुटता",
    speaker: "नेहा",
    subtitle: "पांचों बहुएं भी घर की तंगी देखकर चिंतित हैं, पर सब हिम्मत से साथ खड़ी हैं।",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [15, -15],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 640, y: 900, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1040, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_riya", name: "रिया", x: 1400, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 9,
    fallbackSeconds: 9,
    location: "village_road_clinic",
    titleTag: "शहर जाने का फैसला",
    speaker: "मुकुल",
    subtitle: "गांव में काम नहीं मिल रहा है, इसलिए हम पांचों भाई शहर में ठेकेदार के पास मजदूरी करने जा रहे हैं।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-20, 20],
    actors: [
      { role: "mukul", name: "मुकुल", x: 520, y: 900, scale: 1.02, facing: "right", action: "walk_right", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 960, y: 900, scale: 1.0, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "contractor", name: "ठेकेदार", x: 1440, y: 900, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 10,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "निर्माण स्थल पर मेहनत",
    speaker: "Narrator",
    subtitle: "शहर की इमारत पर पांचों भाइयों ने कई दिन पसीना बहाया और ईंट-सीमेंट ढोने का काम पूरा किया।",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [-25, 25],
    actors: [
      { role: "mukul", name: "मुकुल", x: 560, y: 900, scale: 1.02, facing: "right", action: "carry_bricks", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1120, y: 900, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
    ],
  },
  {
    id: 11,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "ठेकेदार का धोखा",
    speaker: "Narrator",
    subtitle: "काम खत्म होते ही ठेकेदार गायब हो गया और मालिक ने मजदूरी देने से साफ मना कर दिया।",
    cameraZoom: [1.03, 1.08],
    cameraPanX: [15, -15],
    actors: [
      { role: "mukul", name: "मुकुल", x: 640, y: 900, scale: 1.02, facing: "right", action: "distress_sit", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1180, y: 900, scale: 1.02, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 12,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "किराए की परेशानी",
    speaker: "मुकुल",
    subtitle: "अरे मालिक, हमने दिन-रात मेहनत की है, घर लौटने का किराया भी हमारे पास नहीं बचा है।",
    cameraZoom: [1.04, 1.09],
    cameraPanX: [-12, 12],
    actors: [
      { role: "mukul", name: "मुकुल", x: 660, y: 900, scale: 1.04, facing: "right", action: "distress_sit", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1180, y: 900, scale: 1.0, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 13,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "मां का फोन कॉल",
    speaker: "कमला देवी",
    subtitle: "मुकुल बेटा, तुम लोग परेशान मत हो। जैसे-तैसे गांव लौट आओ, परिवार साथ रहेगा तो हल निकलेगा।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [0, 15],
    actors: [
      { role: "kamala", name: "कमला देवी", x: 740, y: 900, scale: 1.04, facing: "right", action: "hold_phone", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1240, y: 900, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 14,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "कड़ाके की ठंड और किताब",
    speaker: "मोहन जी",
    subtitle: "कड़ाके की ठंड में सबके हाथ-पैर फटने लगे हैं। नेहा बहू, अलमारी से पिताजी की पुरानी किताब लाओ।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-15, 15],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1140, y: 900, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 15,
    fallbackSeconds: 9,
    location: "courtyard_chulha",
    titleTag: "चूल्हे पर आयुर्वेदिक मलहम",
    speaker: "नेहा",
    subtitle: "जी पिताजी, मैंने किताब से मोम, सरसों तेल और जड़ी-बूटी का मलहम चूल्हे पर तैयार कर लिया है।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [10, -20],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 760, y: 900, scale: 1.04, facing: "left", action: "stir_pot", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1280, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 16,
    fallbackSeconds: 10,
    location: "courtyard_chulha",
    titleTag: "क्रीम और उबटन की तैयारी",
    speaker: "शिल्पा",
    subtitle: "और मैंने व रिया ने गेंदा फूल और एलोवेरा मिलाकर ठंड की क्रीम और बेसन-हल्दी का उबटन बनाया है।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-15, 15],
    actors: [
      { role: "bahu_shilpa", name: "शिल्पा", x: 960, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_riya", name: "रिया", x: 1380, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 17,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "त्वचा में निखार",
    speaker: "रिया",
    subtitle: "दीदी, उबटन और मलहम लगाने से बच्चों व बड़ों की फटी त्वचा मुलायम और चमकदार हो गई है।",
    cameraZoom: [1.04, 1.0],
    cameraPanX: [15, -15],
    actors: [
      { role: "bahu_riya", name: "रिया", x: 640, y: 900, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1080, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 18,
    fallbackSeconds: 9,
    location: "courtyard_chulha",
    titleTag: "पड़ोसियों की पूछताछ",
    speaker: "सीमा",
    subtitle: "आंगन में पड़ोसियों ने भी जब यह असर देखा, तो वे भी देसी मलहम और क्रीम के बारे में पूछने लगीं।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-18, 18],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 740, y: 900, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "सीमा", x: 1340, y: 900, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 19,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "हांडी में बिक्री का सुझाव",
    speaker: "नेहा",
    subtitle: "पिताजी, अगर हम साफ मिट्टी की हांडी में यह आयुर्वेदिक मलहम और उबटन बेचें तो नया काम चल सकता है।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 900, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1400, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 20,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "परिवार की सहमति",
    speaker: "मोहन जी",
    subtitle: "यह विचार बहुत अच्छा है। साफ-सफाई और सच्चाई से बना सामान लोगों का भरोसा जरूर जीतेगा।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 900, scale: 1.06, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 980, y: 900, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1360, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 21,
    fallbackSeconds: 10,
    location: "village_market",
    titleTag: "हाट में बीस हांडियों की बिक्री",
    speaker: "मुकुल",
    subtitle: "पांचों बहुओं ने मिलकर बीस मिट्टी की हांडियां सजाईं और गांव के हाट में पहली ही बार में सब बिक गईं।",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [-20, 20],
    actors: [
      { role: "mukul", name: "मुकुल", x: 560, y: 900, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 900, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1390, y: 900, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 22,
    fallbackSeconds: 10,
    location: "city_bedroom",
    titleTag: "शहर की मैडम को सुझाव",
    speaker: "सीमा",
    subtitle: "मैडम जी, हमारे गांव की पांच बहुओं ने शुद्ध आयुर्वेदिक मलहम बनाया है, इससे फटी एड़ियां ठीक होती हैं।",
    cameraZoom: [1.0, 1.06],
    cameraPanX: [0, 18],
    actors: [
      { role: "madam", name: "मैडम", x: 600, y: 900, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "सीमा", x: 1200, y: 900, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 23,
    fallbackSeconds: 10,
    location: "courtyard_chulha",
    titleTag: "दो हजार हांडियों का ऑर्डर",
    speaker: "मैडम",
    subtitle: "सच में इससे आराम मिला है! मुझे दो हजार हांडियों का ऑर्डर देना है, यह लो पचास हजार एडवांस।",
    cameraZoom: [1.02, 1.08],
    cameraPanX: [-12, 12],
    actors: [
      { role: "madam", name: "मैडम", x: 560, y: 900, scale: 1.04, facing: "right", action: "handover_cash", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 900, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mohan", name: "मोहन जी", x: 1400, y: 900, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 24,
    fallbackSeconds: 10,
    location: "ayurvedic_shop",
    titleTag: "बदली ससुराल की किस्मत",
    speaker: "Narrator",
    subtitle: "पांच बहुओं की समझदारी और परिवार की एकता ने किस्मत बदल दी। एकता और परंपरा से हर मुश्किल जीत सकते हैं।",
    cameraZoom: [1.06, 1.0],
    cameraPanX: [0, 0],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 460, y: 895, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 780, y: 895, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1120, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1440, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
];

const buildComputedBeats = (
  durationsSec: Record<string, number> | null
): ComputedBeat[] => {
  const rawSeconds = BEAT_TEMPLATES.map((t) => {
    const measured = durationsSec?.[String(t.id)];
    const baseSec = typeof measured === "number" && measured > 0 ? measured : t.fallbackSeconds;
    return Math.max(4, baseSec + 0.9);
  });

  const totalRawSec = rawSeconds.reduce((acc, s) => acc + s, 0);
  const scaleFactor = TOTAL_DURATION_FRAMES / VIDEO_FPS / totalRawSec;

  let cursor = 0;
  return BEAT_TEMPLATES.map((tpl, idx) => {
    const spokenSec =
      durationsSec?.[String(tpl.id)] && durationsSec[String(tpl.id)] > 0
        ? durationsSec[String(tpl.id)]
        : tpl.fallbackSeconds;
    const speechFrames = Math.max(
      30,
      Math.min(
        Math.round(rawSeconds[idx] * scaleFactor * VIDEO_FPS) - 10,
        Math.round(spokenSec * VIDEO_FPS)
      )
    );
    const durationInFrames =
      idx === BEAT_TEMPLATES.length - 1
        ? Math.max(60, TOTAL_DURATION_FRAMES - cursor)
        : Math.max(60, Math.round(rawSeconds[idx] * scaleFactor * VIDEO_FPS));

    const beat: ComputedBeat = {
      ...tpl,
      startFrame: cursor,
      durationInFrames,
      speechFrames,
    };
    cursor += durationInFrames;
    return beat;
  });
};

const SceneBackdrop: React.FC<{ location: LocationId; localFrame: number }> = ({
  location,
  localFrame,
}) => {
  const cloudDrift = (localFrame * 0.4) % 1920;

  if (location === "ayurvedic_shop") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="1080" fill="#F6E6C6" />
        {[175, 365, 555].map((yPos, idx) => (
          <g key={idx}>
            <rect x="80" y={yPos} width="1760" height="22" fill="#6D3B1E" stroke="#3E1F0D" strokeWidth="3" />
            {Array.from({ length: 12 }).map((_, j) => (
              <g key={j} transform={`translate(${140 + j * 140}, ${yPos - 76})`}>
                <rect x="0" y="14" width="54" height="62" rx="10" fill={j % 2 === 0 ? "#D97706" : "#15803D"} stroke="#291512" strokeWidth="3" />
                <rect x="10" y="0" width="34" height="16" rx="4" fill="#78350F" />
                <rect x="8" y="32" width="38" height="18" fill="#FEF3C7" />
              </g>
            ))}
          </g>
        ))}
        <rect x="860" y="35" width="200" height="88" rx="14" fill="#14532D" stroke="#FDE68A" strokeWidth="4" />
        <rect x="946" y="50" width="28" height="58" fill="#4ADE80" />
        <rect x="930" y="65" width="60" height="28" fill="#4ADE80" />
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
        <polygon points="180,450 380,310 580,450" fill="#B45309" stroke="#451A03" strokeWidth="4" />
        <rect x="210" y="450" width="340" height="240" fill="#FDE68A" stroke="#78350F" strokeWidth="4" />
        <rect x="1150" y="260" width="620" height="430" fill="#F8FAFC" stroke="#334155" strokeWidth="5" />
        <rect x="1370" y="295" width="180" height="65" rx="10" fill="#DC2626" />
        <rect x="1448" y="307" width="24" height="42" fill="#FFFFFF" />
        <rect x="1439" y="316" width="42" height="24" fill="#FFFFFF" />
        <rect x="1220" y="400" width="150" height="120" fill="#7DD3FC" stroke="#1E293B" strokeWidth="4" />
        <rect x="1550" y="400" width="150" height="120" fill="#7DD3FC" stroke="#1E293B" strokeWidth="4" />
        <rect x="0" y="680" width="1920" height="400" fill="#65A30D" />
        <rect x="0" y="760" width="1920" height="210" fill="#78716C" />
      </svg>
    );
  }

  if (location === "home_room") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="820" fill="#FEF3C7" />
        <rect x="1340" y="170" width="320" height="250" fill="#7DD3FC" stroke="#78350F" strokeWidth="10" />
        <line x1="1500" y1="170" x2="1500" y2="420" stroke="#78350F" strokeWidth="8" />
        <line x1="1340" y1="295" x2="1660" y2="295" stroke="#78350F" strokeWidth="8" />
        <rect x="220" y="270" width="420" height="20" fill="#78350F" />
        <rect x="280" y="195" width="60" height="75" fill="#DC2626" stroke="#450A0A" strokeWidth="3" />
        <rect x="360" y="210" width="55" height="60" fill="#B45309" rx="12" />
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
        <rect x="240" y="210" width="920" height="530" fill="#B91C1C" stroke="#450A0A" strokeWidth="5" />
        {Array.from({ length: 8 }).map((_, r) => (
          <line key={r} x1="240" y1={260 + r * 60} x2="1160" y2={260 + r * 60} stroke="#FCA5A5" strokeWidth="3" />
        ))}
        <line x1="1260" y1="160" x2="1260" y2="750" stroke="#A16207" strokeWidth="14" />
        <line x1="1460" y1="160" x2="1460" y2="750" stroke="#A16207" strokeWidth="14" />
        <line x1="1220" y1="340" x2="1500" y2="340" stroke="#CA8A04" strokeWidth="10" />
        <line x1="1220" y1="540" x2="1500" y2="540" stroke="#CA8A04" strokeWidth="10" />
        <rect x="0" y="720" width="1920" height="360" fill="#A8A29E" />
        <polygon points="1520,760 1680,650 1840,760" fill="#991B1B" />
      </svg>
    );
  }

  if (location === "courtyard_chulha") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="720" fill="#FDE68A" />
        <rect x="0" y="420" width="1920" height="320" fill="#F5D0A9" stroke="#9A3412" strokeWidth="4" />
        <circle cx="1640" cy="240" r="190" fill="#15803D" />
        <circle cx="1490" cy="290" r="140" fill="#16A34A" />
        <rect x="0" y="740" width="1920" height="340" fill="#D97706" />
        <rect x="260" y="790" width="1380" height="170" rx="18" fill="#0F766E" stroke="#FDE047" strokeWidth="5" />
        <path d="M 450 850 L 480 740 L 620 740 L 650 850 Z" fill="#78350F" stroke="#291512" strokeWidth="4" />
        <ellipse cx="550" cy="730" rx="68" ry="26" fill="#B45309" stroke="#291512" strokeWidth="4" />
        <ellipse cx="550" cy="805" rx="34" ry={22 + Math.sin(localFrame * 0.4) * 6} fill="#F97316" />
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
        <polygon points="480,310 960,180 1440,310" fill="#DC2626" stroke="#7F1D1D" strokeWidth="5" />
        <rect x="520" y="310" width="20" height="440" fill="#78350F" />
        <rect x="1380" y="310" width="20" height="440" fill="#78350F" />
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

interface RoleAppearance {
  gender: GenderType;
  skin: string;
  hair: string;
  top: string;
  sleeve: string;
  bottom: string;
  accent: string;
  bindi: boolean;
  glasses: boolean;
  mustache: boolean;
}

const getRoleAppearance = (role: CharacterRole): RoleAppearance => {
  switch (role) {
    case "mohan":
      return { gender: "elder_man", skin: "#E0A97B", hair: "#9CA3AF", top: "#B45309", sleeve: "#1E3A8A", bottom: "#F8FAFC", accent: "#FDE68A", bindi: false, glasses: true, mustache: true };
    case "kamala":
      return { gender: "woman", skin: "#DDA172", hair: "#9CA3AF", top: "#5B21B6", sleeve: "#5B21B6", bottom: "#D97706", accent: "#FACC15", bindi: true, glasses: false, mustache: false };
    case "mukul":
      return { gender: "man", skin: "#DDA172", hair: "#1F2937", top: "#DC2626", sleeve: "#DC2626", bottom: "#334155", accent: "#FEF3C7", bindi: false, glasses: false, mustache: true };
    case "son2":
      return { gender: "man", skin: "#D99B6C", hair: "#1F2937", top: "#0284C7", sleeve: "#0284C7", bottom: "#1E293B", accent: "#E0F2FE", bindi: false, glasses: false, mustache: true };
    case "son3":
      return { gender: "man", skin: "#DDA172", hair: "#1F2937", top: "#7E22CE", sleeve: "#7E22CE", bottom: "#374151", accent: "#F3E8FF", bindi: false, glasses: false, mustache: true };
    case "bahu_neha":
      return { gender: "woman", skin: "#E7B48A", hair: "#111827", top: "#65A30D", sleeve: "#65A30D", bottom: "#DB2777", accent: "#FDE047", bindi: true, glasses: false, mustache: false };
    case "bahu_shilpa":
      return { gender: "woman", skin: "#E5AF84", hair: "#111827", top: "#2563EB", sleeve: "#2563EB", bottom: "#F59E0B", accent: "#FEF08A", bindi: true, glasses: false, mustache: false };
    case "bahu_riya":
      return { gender: "woman", skin: "#E7B48A", hair: "#111827", top: "#7C3AED", sleeve: "#7C3AED", bottom: "#0D9488", accent: "#FDE68A", bindi: true, glasses: false, mustache: false };
    case "contractor":
      return { gender: "man", skin: "#CE9367", hair: "#1F2937", top: "#4B5563", sleeve: "#93C5FD", bottom: "#E5E7EB", accent: "#F9FAFB", bindi: false, glasses: false, mustache: true };
    case "madam":
      return { gender: "woman", skin: "#F1C4A0", hair: "#291512", top: "#92400E", sleeve: "#92400E", bottom: "#1F2937", accent: "#FDE68A", bindi: false, glasses: false, mustache: false };
    case "seema":
      return { gender: "woman", skin: "#DFA375", hair: "#111827", top: "#DB2777", sleeve: "#DB2777", bottom: "#0F766E", accent: "#FCE7F3", bindi: true, glasses: false, mustache: false };
  }
};

const DetailedCharacterRig: React.FC<{
  actor: ActorSpec;
  localFrame: number;
  speechFrames: number;
}> = ({ actor, localFrame, speechFrames }) => {
  const app = getRoleAppearance(actor.role);
  const activelySpeaking = Boolean(actor.isSpeaking) && localFrame <= speechFrames;

  const isSitting = actor.action === "sit_talk" || actor.action === "distress_sit";
  const isWalking = actor.action === "walk_right" || actor.action === "carry_bricks";

  const walkOffsetX = isWalking ? ((localFrame * 2.0) % 520) - 140 : 0;
  const strideAngle = isWalking ? Math.sin(localFrame * 0.24) * 18 : 0;
  const stepBounce = isWalking ? Math.abs(Math.sin(localFrame * 0.24)) * 9 : 0;

  // Natural gentle breathing when silent; lively speech bob + syllable lip-sync when speaking
  const talkBob = activelySpeaking
    ? Math.sin(localFrame * 0.44) * 5.5
    : Math.sin(localFrame * 0.12) * 1.8;
  const headTilt = activelySpeaking
    ? Math.sin(localFrame * 0.27) * 4
    : actor.action === "distress_sit"
    ? 8
    : 0;

  const syllableWave = activelySpeaking ? Math.abs(Math.sin(localFrame * 0.68)) : 0;
  const mouthRy = activelySpeaking ? 1.5 + syllableWave * 5.5 : 1.0;

  // Relaxed resting arm when not speaking unless a dedicated action requires it
  const rightArmAngle =
    actor.action === "stir_pot"
      ? -36 + Math.sin(localFrame * 0.34) * 20
      : actor.action === "hold_phone"
      ? -115
      : actor.action === "distress_sit"
      ? -122
      : actor.action === "handover_cash"
      ? -42
      : activelySpeaking
      ? -34 - Math.sin(localFrame * 0.3) * 14
      : 10;

  const leftArmAngle =
    actor.action === "distress_sit"
      ? -122
      : actor.action === "carry_bricks"
      ? -85
      : 12;

  const flipX = actor.facing === "left" ? -1 : 1;
  const scale = actor.scale ?? 1;

  return (
    <g transform={`translate(${actor.x + walkOffsetX}, ${actor.y - stepBounce}) scale(${scale})`}>
      <g transform={`scale(${flipX}, 1)`}>
        {/* Lower Body */}
        {isSitting ? (
          <g>
            <path
              d="M -86 -6 Q 0 -78 86 -6 Z"
              fill={app.bottom}
              stroke="#1F2937"
              strokeWidth="4"
            />
            {app.gender === "woman" && (
              <path
                d="M -68 -14 Q 0 -58 68 -14"
                fill="none"
                stroke={app.accent}
                strokeWidth="7"
              />
            )}
          </g>
        ) : (
          <g>
            <path
              d="M -38 -150 L -14 -150 L -10 -12 L -36 -12 Z"
              fill={app.bottom}
              stroke="#1F2937"
              strokeWidth="4"
              transform={`rotate(${strideAngle}, -24, -150)`}
            />
            <path
              d="M 12 -150 L 36 -150 L 38 -12 L 12 -12 Z"
              fill={app.bottom}
              stroke="#1F2937"
              strokeWidth="4"
              transform={`rotate(${-strideAngle}, 24, -150)`}
            />
            <ellipse cx="-24" cy="-8" rx="18" ry="8" fill="#292524" />
            <ellipse cx="24" cy="-8" rx="18" ry="8" fill="#292524" />
          </g>
        )}

        {/* Torso + Arms + Head */}
        <g transform={`translate(0, ${talkBob})`}>
          {/* Back Arm */}
          <g transform={`translate(-38, ${isSitting ? -172 : -282}) rotate(${leftArmAngle})`}>
            <rect
              x="-66"
              y="-10"
              width="70"
              height="20"
              rx="10"
              fill={app.sleeve}
              stroke="#1F2937"
              strokeWidth="3.5"
            />
            <circle cx="-70" cy="0" r="11" fill={app.skin} stroke="#1F2937" strokeWidth="3" />
          </g>

          {/* Main Torso (Cardigan / Vest / Sweater / Saree Blouse) */}
          <path
            d={
              isSitting
                ? "M -54 -195 Q 0 -212 54 -195 L 62 -52 L -62 -52 Z"
                : "M -54 -310 Q 0 -328 54 -310 L 62 -148 L -62 -148 Z"
            }
            fill={app.top}
            stroke="#1F2937"
            strokeWidth="4"
          />

          {/* Saree / Cardigan Trim */}
          {app.gender === "woman" ? (
            <path
              d={isSitting ? "M -48 -192 L 42 -55" : "M -48 -305 L 42 -152"}
              stroke={app.accent}
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.85"
            />
          ) : (
            <path
              d={isSitting ? "M -18 -202 L -18 -54 M 18 -202 L 18 -54" : "M -18 -318 L -18 -150 M 18 -318 L 18 -150"}
              stroke={app.accent}
              strokeWidth="4"
              opacity="0.7"
            />
          )}

          {/* Front Gesture Arm */}
          <g transform={`translate(40, ${isSitting ? -172 : -282}) rotate(${rightArmAngle})`}>
            <rect
              x="0"
              y="-10"
              width="74"
              height="20"
              rx="10"
              fill={app.sleeve}
              stroke="#1F2937"
              strokeWidth="3.5"
            />
            <circle cx="78" cy="0" r="11.5" fill={app.skin} stroke="#1F2937" strokeWidth="3" />
            {actor.action === "hold_phone" && (
              <rect x="72" y="-22" width="15" height="28" rx="4" fill="#111827" />
            )}
            {actor.action === "handover_cash" && (
              <rect x="72" y="-12" width="38" height="20" rx="3" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            )}
          </g>

          {/* Brick Basket on Shoulder */}
          {actor.action === "carry_bricks" && (
            <g transform="translate(0, -342)">
              <ellipse cx="0" cy="0" rx="54" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="3.5" />
              <rect x="-34" y="-22" width="30" height="16" fill="#DC2626" stroke="#450A0A" strokeWidth="2" />
              <rect x="4" y="-22" width="30" height="16" fill="#B91C1C" stroke="#450A0A" strokeWidth="2" />
            </g>
          )}

          {/* Neck & Head */}
          <g transform={`translate(0, ${isSitting ? -246 : -362}) rotate(${headTilt})`}>
            <rect x="-12" y="34" width="24" height="22" rx="8" fill={app.skin} stroke="#1F2937" strokeWidth="3" />

            {/* Hair / Braid / Bun */}
            {app.gender === "woman" ? (
              <g>
                <circle cx="-24" cy="-8" r="44" fill={app.hair} />
                <path d="M -34 12 Q -52 65 -36 118" stroke={app.hair} strokeWidth="18" fill="none" strokeLinecap="round" />
              </g>
            ) : (
              <circle cx="-14" cy="-14" r="42" fill={app.hair} />
            )}

            {/* Face */}
            <ellipse
              cx="0"
              cy="0"
              rx="40"
              ry="46"
              fill={app.skin}
              stroke="#1F2937"
              strokeWidth="4"
            />

            {/* Top Hair Crown */}
            <path
              d="M -40 -10 Q 0 -56 40 -10 Q 18 -32 -40 -10 Z"
              fill={app.hair}
            />

            {/* Eyebrows */}
            <line
              x1="4"
              y1="-16"
              x2="24"
              y2={activelySpeaking ? -19 : -15}
              stroke="#1F2937"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Eye */}
            <ellipse cx="14" cy="-6" rx="6.5" ry="7.5" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2.5" />
            <circle cx="16" cy="-6" r="3.8" fill="#111827" />
            <circle cx="17.5" cy="-8" r="1.4" fill="#FFFFFF" />

            {/* Glasses for Mohan Ji */}
            {app.glasses && (
              <circle cx="15" cy="-6" r="13.5" fill="none" stroke="#1F2937" strokeWidth="3" />
            )}

            {/* Bindi for Women */}
            {app.bindi && <circle cx="25" cy="-16" r="3.5" fill="#DC2626" />}

            {/* Mustache for Men */}
            {app.mustache && (
              <path
                d="M 4 12 Q 17 6 29 13"
                stroke={app.hair}
                strokeWidth="4.5"
                fill="none"
                strokeLinecap="round"
              />
            )}

            {/* Lip-Sync Mouth */}
            <ellipse
              cx="15"
              cy="22"
              rx={activelySpeaking ? 9 : 7}
              ry={mouthRy}
              fill={activelySpeaking ? "#7F1D1D" : "none"}
              stroke="#1F2937"
              strokeWidth="2.5"
            />
          </g>
        </g>
      </g>

      {/* Name Pill */}
      <g transform={`translate(0, ${isSitting ? -325 : -440})`}>
        <rect
          x="-92"
          y="-22"
          width="184"
          height="32"
          rx="16"
          fill={activelySpeaking ? "#F59E0B" : "rgba(15, 23, 42, 0.85)"}
        />
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fill={activelySpeaking ? "#111827" : "#F8FAFC"}
          fontSize="17"
          fontWeight="bold"
        >
          {actor.name}
        </text>
      </g>
    </g>
  );
};

const BeatRenderer: React.FC<{
  beat: ComputedBeat;
  hasVoiceover: boolean;
}> = ({ beat, hasVoiceover }) => {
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
      {hasVoiceover && <Audio src={staticFile(`beat_${beat.id}.mp3`)} />}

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
            <DetailedCharacterRig
              key={`${beat.id}_${actor.role}_${idx}`}
              actor={actor}
              localFrame={localFrame}
              speechFrames={beat.speechFrames}
            />
          ))}
        </svg>
      </div>

      {/* Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 34,
          transform: "translateX(-50%)",
          width: "86%",
          padding: "18px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(9, 13, 22, 0.92)",
          border: "2.5px solid #F59E0B",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          display: "flex",
          flexDirection: "column",
          gap: 6,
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
            Scene {beat.id}/{BEAT_TEMPLATES.length}
          </span>
        </div>
        <div style={{ fontSize: 24, lineHeight: 1.38, color: "#F8FAFC" }}>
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
  const [durations, setDurations] = useState<Record<string, number> | null>(null);
  const [handle] = useState<number | null>(() =>
    hasVoiceover ? delayRender("Load per-beat Hindi voice durations") : null
  );

  useEffect(() => {
    if (!hasVoiceover) {
      return;
    }
    fetch(staticFile("audio-durations.json"))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === "object") {
          setDurations(data as Record<string, number>);
        }
      })
      .catch(() => {
        setDurations(null);
      })
      .finally(() => {
        if (handle !== null) {
          continueRender(handle);
        }
      });
  }, [hasVoiceover, handle]);

  const beats = buildComputedBeats(durations);

  return (
    <AbsoluteFill style={{ backgroundColor: "#090D16" }}>
      {beats.map((beat) => (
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
