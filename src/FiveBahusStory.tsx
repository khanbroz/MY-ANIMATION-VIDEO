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
export const FALLBACK_TOTAL_FRAMES = 7200;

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
    subtitle:
      "गांव में वैद्य मोहन जी की पुरानी आयुर्वेदिक दुकान थी, जहां उनके पांच बेटे मिलकर जड़ी-बूटी और चूर्ण तैयार करते थे।",
    cameraZoom: [1.0, 1.04],
    cameraPanX: [0, -14],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 885, scale: 1.03, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 960, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1350, y: 885, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 2,
    fallbackSeconds: 9,
    location: "village_road_clinic",
    titleTag: "बदलती आदत और क्लिनिक",
    speaker: "Narrator",
    subtitle:
      "लेकिन समय बदलने के साथ गांव के लोग देसी जड़ी-बूटी छोड़कर शहर के डॉक्टर और मेडिकल स्टोर जाने लगे।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-20, 20],
    actors: [
      { role: "son3", name: "ग्रामीण", x: 470, y: 895, scale: 0.98, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "seema", name: "गांव की महिला", x: 1360, y: 895, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 3,
    fallbackSeconds: 10,
    location: "ayurvedic_shop",
    titleTag: "कम होते ऑर्डर",
    speaker: "मुकुल",
    subtitle:
      "पिताजी, पहले रोज पचास-साठ पुड़िया बिकती थीं, पर आज पूरे दिन में सिर्फ दो छोटे ऑर्डर आए हैं।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [10, -10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 885, scale: 1.03, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1020, y: 885, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1390, y: 885, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 4,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "किराए की चिंता",
    speaker: "भाई 2",
    subtitle:
      "हां पिताजी, इतनी कम कमाई में बड़े परिवार का खर्च और दुकान का किराया कैसे चलेगा?",
    cameraZoom: [1.02, 1.05],
    cameraPanX: [-8, 8],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 480, y: 885, scale: 1.03, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 940, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1350, y: 885, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 5,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "वैद्य जी का भरोसा",
    speaker: "मोहन जी",
    subtitle:
      "धीरज रखो बेटों। हमारे पुरखों का आयुर्वेदिक ज्ञान जड़ से बीमारी मिटाता है, मेहनत कभी बेकार नहीं जाती।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [0, -12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 885, scale: 1.05, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1020, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 6,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "किराए का नोटिस",
    speaker: "कमला देवी",
    subtitle:
      "सुनिए जी, घर का राशन खत्म हो रहा है और दुकान के किराए का नोटिस भी आ गया है।",
    cameraZoom: [1.0, 1.04],
    cameraPanX: [0, 14],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 895, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 1040, y: 895, scale: 1.03, facing: "left", action: "sit_talk", isSpeaking: true },
    ],
  },
  {
    id: 7,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "घर की स्थिति",
    speaker: "मोहन जी",
    subtitle:
      "किराए और राशन की चिंता मत करो, पहले घर के हालात संभालने का रास्ता निकालना होगा।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 895, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 1060, y: 895, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 8,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "बहुओं की एकजुटता",
    speaker: "नेहा",
    subtitle:
      "पांचों बहुएं भी घर की तंगी देखकर चिंतित हैं, पर सब हिम्मत से साथ खड़ी हैं।",
    cameraZoom: [1.0, 1.04],
    cameraPanX: [12, -12],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 600, y: 895, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 980, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_riya", name: "रिया", x: 1340, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 9,
    fallbackSeconds: 9,
    location: "village_road_clinic",
    titleTag: "शहर जाने का फैसला",
    speaker: "मुकुल",
    subtitle:
      "गांव में काम नहीं मिल रहा है, इसलिए हम पांचों भाई शहर में ठेकेदार के पास मजदूरी करने जा रहे हैं।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-16, 16],
    actors: [
      { role: "mukul", name: "मुकुल", x: 520, y: 895, scale: 1.02, facing: "right", action: "walk_right", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 940, y: 895, scale: 1.0, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "contractor", name: "ठेकेदार", x: 1440, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 10,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "निर्माण स्थल पर मेहनत",
    speaker: "Narrator",
    subtitle:
      "शहर की इमारत पर पांचों भाइयों ने कई दिन पसीना बहाया और ईंट-सीमेंट ढोने का काम पूरा किया।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-20, 20],
    actors: [
      { role: "mukul", name: "मुकुल", x: 560, y: 895, scale: 1.02, facing: "right", action: "carry_bricks", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1120, y: 895, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
    ],
  },
  {
    id: 11,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "ठेकेदार का धोखा",
    speaker: "Narrator",
    subtitle:
      "काम खत्म होते ही ठेकेदार गायब हो गया और मालिक ने मजदूरी देने से साफ मना कर दिया।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "mukul", name: "मुकुल", x: 640, y: 895, scale: 1.02, facing: "right", action: "distress_sit", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1180, y: 895, scale: 1.02, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 12,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "किराए की परेशानी",
    speaker: "मुकुल",
    subtitle:
      "अरे मालिक, हमने दिन-रात मेहनत की है, घर लौटने का किराया भी हमारे पास नहीं बचा है।",
    cameraZoom: [1.03, 1.08],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mukul", name: "मुकुल", x: 660, y: 895, scale: 1.04, facing: "right", action: "distress_sit", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1180, y: 895, scale: 1.0, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 13,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "मां का फोन कॉल",
    speaker: "कमला देवी",
    subtitle:
      "मुकुल बेटा, तुम लोग परेशान मत हो। जैसे-तैसे गांव लौट आओ, परिवार साथ रहेगा तो हल निकलेगा।",
    cameraZoom: [1.02, 1.05],
    cameraPanX: [0, 12],
    actors: [
      { role: "kamala", name: "कमला देवी", x: 740, y: 895, scale: 1.04, facing: "right", action: "hold_phone", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1240, y: 895, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 14,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "कड़ाके की ठंड और किताब",
    speaker: "मोहन जी",
    subtitle:
      "कड़ाके की ठंड में सबके हाथ-पैर फटने लगे हैं। नेहा बहू, अलमारी से पिताजी की पुरानी किताब लाओ।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-12, 12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 895, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1140, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 15,
    fallbackSeconds: 9,
    location: "courtyard_chulha",
    titleTag: "चूल्हे पर आयुर्वेदिक मलहम",
    speaker: "नेहा",
    subtitle:
      "जी पिताजी, मैंने किताब से मोम, सरसों तेल और जड़ी-बूटी का मलहम चूल्हे पर तैयार कर लिया है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [8, -16],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 760, y: 895, scale: 1.04, facing: "left", action: "stir_pot", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1280, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 16,
    fallbackSeconds: 10,
    location: "courtyard_chulha",
    titleTag: "क्रीम और उबटन की तैयारी",
    speaker: "शिल्पा",
    subtitle:
      "और मैंने व रिया ने गेंदा फूल और एलोवेरा मिलाकर ठंड की क्रीम और बेसन-हल्दी का उबटन बनाया है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-12, 12],
    actors: [
      { role: "bahu_shilpa", name: "शिल्पा", x: 960, y: 895, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_riya", name: "रिया", x: 1380, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 17,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "त्वचा में निखार",
    speaker: "रिया",
    subtitle:
      "दीदी, उबटन और मलहम लगाने से बच्चों व बड़ों की फटी त्वचा मुलायम और चमकदार हो गई है।",
    cameraZoom: [1.04, 1.01],
    cameraPanX: [12, -12],
    actors: [
      { role: "bahu_riya", name: "रिया", x: 640, y: 895, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1080, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 18,
    fallbackSeconds: 9,
    location: "courtyard_chulha",
    titleTag: "पड़ोसियों की पूछताछ",
    speaker: "सीमा",
    subtitle:
      "आंगन में पड़ोसियों ने भी जब यह असर देखा, तो वे भी देसी मलहम और क्रीम के बारे में पूछने लगीं।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-14, 14],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 740, y: 895, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "सीमा", x: 1340, y: 895, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 19,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "हांडी में बिक्री का सुझाव",
    speaker: "नेहा",
    subtitle:
      "पिताजी, अगर हम साफ मिट्टी की हांडी में यह आयुर्वेदिक मलहम और उबटन बेचें तो नया काम चल सकता है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [10, -10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 895, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 895, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1400, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 20,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "परिवार की सहमति",
    speaker: "मोहन जी",
    subtitle:
      "यह विचार बहुत अच्छा है। साफ-सफाई और सच्चाई से बना सामान लोगों का भरोसा जरूर जीतेगा।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-8, 8],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 895, scale: 1.06, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 980, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1360, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 21,
    fallbackSeconds: 10,
    location: "village_market",
    titleTag: "हाट में बीस हांडियों की बिक्री",
    speaker: "मुकुल",
    subtitle:
      "पांचों बहुओं ने मिलकर बीस मिट्टी की हांडियां सजाईं और गांव के हाट में पहली ही बार में सब बिक गईं।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-16, 16],
    actors: [
      { role: "mukul", name: "मुकुल", x: 560, y: 895, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 895, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1390, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 22,
    fallbackSeconds: 10,
    location: "city_bedroom",
    titleTag: "शहर की मैडम को सुझाव",
    speaker: "सीमा",
    subtitle:
      "मैडम जी, हमारे गांव की पांच बहुओं ने शुद्ध आयुर्वेदिक मलहम बनाया है, इससे फटी एड़ियां ठीक होती हैं।",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [0, 14],
    actors: [
      { role: "madam", name: "मैडम", x: 600, y: 895, scale: 1.04, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "सीमा", x: 1200, y: 895, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 23,
    fallbackSeconds: 10,
    location: "courtyard_chulha",
    titleTag: "दो हजार हांडियों का ऑर्डर",
    speaker: "मैडम",
    subtitle:
      "सच में इससे आराम मिला है! मुझे दो हजार हांडियों का ऑर्डर देना है, यह लो पचास हजार एडवांस।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-10, 10],
    actors: [
      { role: "madam", name: "मैडम", x: 560, y: 895, scale: 1.04, facing: "right", action: "handover_cash", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 895, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mohan", name: "मोहन जी", x: 1400, y: 895, scale: 1.04, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 24,
    fallbackSeconds: 10,
    location: "ayurvedic_shop",
    titleTag: "बदली ससुराल की किस्मत",
    speaker: "Narrator",
    subtitle:
      "पांच बहुओं की समझदारी और परिवार की एकता ने किस्मत बदल दी। एकता और परंपरा से हर मुश्किल जीत सकते हैं।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [0, 0],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 460, y: 890, scale: 1.04, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 780, y: 890, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1120, y: 890, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1440, y: 890, scale: 1.02, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
];

export const buildComputedBeats = (
  durationsSec: Record<string, number> | null
): { beats: ComputedBeat[]; totalFrames: number } => {
  let cursor = 0;

  const beats: ComputedBeat[] = BEAT_TEMPLATES.map((tpl) => {
    const measured = durationsSec?.[String(tpl.id)];
    const spokenSec =
      typeof measured === "number" && measured > 0 ? measured : tpl.fallbackSeconds;
    const durationInFrames = Math.max(
      45,
      Math.round((spokenSec + 0.6) * VIDEO_FPS)
    );
    const speechFrames = Math.max(
      24,
      Math.min(durationInFrames - 8, Math.round(spokenSec * VIDEO_FPS))
    );

    const beat: ComputedBeat = {
      ...tpl,
      startFrame: cursor,
      durationInFrames,
      speechFrames,
    };
    cursor += durationInFrames;
    return beat;
  });

  return {
    beats,
    totalFrames: Math.max(60, cursor),
  };
};

const SceneBackdrop: React.FC<{ location: LocationId; localFrame: number }> = ({
  location,
  localFrame,
}) => {
  const cloudDrift = (localFrame * 0.4) % 1920;

  if (location === "ayurvedic_shop") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="shopWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE8C8" />
            <stop offset="100%" stopColor="#E7C996" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#shopWall)" />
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
        <rect x="260" y="750" width="1360" height="55" rx="12" fill="#92400E" stroke="#451A03" strokeWidth="4" />
        <rect x="310" y="805" width="24" height="120" fill="#451A03" />
        <rect x="1540" y="805" width="24" height="120" fill="#451A03" />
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
        {Array.from({ length: 10 }).map((_, idx) => (
          <g key={idx} transform={`translate(${500 + idx * 92}, 672)`}>
            <ellipse cx="26" cy="36" rx="26" ry="23" fill="#C2410C" stroke="#291512" strokeWidth="3" />
            <rect x="8" y="8" width="36" height="12" rx="4" fill="#FACC15" />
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
  skinShadow: string;
  hair: string;
  top: string;
  topShadow: string;
  sleeve: string;
  bottom: string;
  accent: string;
  gamchha: boolean;
  pouch: boolean;
  palluOverHead: boolean;
  bindi: boolean;
  glasses: boolean;
  mustache: boolean;
  wrinkles: boolean;
}

const getRoleAppearance = (role: CharacterRole): RoleAppearance => {
  switch (role) {
    case "mohan":
      return {
        gender: "elder_man",
        skin: "#D99B6C",
        skinShadow: "#B67648",
        hair: "#E5E7EB",
        top: "#F4EAD2",
        topShadow: "#DDD0B0",
        sleeve: "#EFE3C6",
        bottom: "#F8F3E6",
        accent: "#E2D2B5",
        gamchha: true,
        pouch: false,
        palluOverHead: false,
        bindi: false,
        glasses: false,
        mustache: true,
        wrinkles: true,
      };
    case "kamala":
      return {
        gender: "woman",
        skin: "#E2A679",
        skinShadow: "#C28356",
        hair: "#272324",
        top: "#C65D24",
        topShadow: "#9E4314",
        sleeve: "#B34E1B",
        bottom: "#C65D24",
        accent: "#F4B43A",
        gamchha: false,
        pouch: false,
        palluOverHead: true,
        bindi: true,
        glasses: false,
        mustache: false,
        wrinkles: true,
      };
    case "mukul":
      return {
        gender: "man",
        skin: "#DF9F70",
        skinShadow: "#BC7B4D",
        hair: "#1F1D20",
        top: "#7FB3CE",
        topShadow: "#5E92AE",
        sleeve: "#75A9C4",
        bottom: "#E9DFC4",
        accent: "#9C734B",
        gamchha: false,
        pouch: true,
        palluOverHead: false,
        bindi: false,
        glasses: false,
        mustache: false,
        wrinkles: false,
      };
    case "son2":
      return {
        gender: "man",
        skin: "#D9986A",
        skinShadow: "#B57448",
        hair: "#1F1D20",
        top: "#4B86B4",
        topShadow: "#356891",
        sleeve: "#467FA9",
        bottom: "#E5DEC9",
        accent: "#8C6239",
        gamchha: false,
        pouch: false,
        palluOverHead: false,
        bindi: false,
        glasses: false,
        mustache: true,
        wrinkles: false,
      };
    case "son3":
      return {
        gender: "man",
        skin: "#DDA072",
        skinShadow: "#B97A4E",
        hair: "#231F20",
        top: "#6E9E75",
        topShadow: "#4F7D56",
        sleeve: "#65946C",
        bottom: "#EAE2CE",
        accent: "#7C5836",
        gamchha: true,
        pouch: false,
        palluOverHead: false,
        bindi: false,
        glasses: false,
        mustache: true,
        wrinkles: false,
      };
    case "bahu_neha":
      return {
        gender: "woman",
        skin: "#EAB78E",
        skinShadow: "#C99168",
        hair: "#1C1917",
        top: "#2E8B57",
        topShadow: "#1F663E",
        sleeve: "#297D4E",
        bottom: "#2E8B57",
        accent: "#FACC15",
        gamchha: false,
        pouch: false,
        palluOverHead: true,
        bindi: true,
        glasses: false,
        mustache: false,
        wrinkles: false,
      };
    case "bahu_shilpa":
      return {
        gender: "woman",
        skin: "#E7B288",
        skinShadow: "#C58D63",
        hair: "#1C1917",
        top: "#2B6CB0",
        topShadow: "#1E4E8C",
        sleeve: "#26609E",
        bottom: "#2B6CB0",
        accent: "#F6AD55",
        gamchha: false,
        pouch: false,
        palluOverHead: true,
        bindi: true,
        glasses: false,
        mustache: false,
        wrinkles: false,
      };
    case "bahu_riya":
      return {
        gender: "woman",
        skin: "#EAB890",
        skinShadow: "#C89269",
        hair: "#1C1917",
        top: "#B83280",
        topShadow: "#8C2260",
        sleeve: "#A62B73",
        bottom: "#B83280",
        accent: "#FDE047",
        gamchha: false,
        pouch: false,
        palluOverHead: true,
        bindi: true,
        glasses: false,
        mustache: false,
        wrinkles: false,
      };
    case "contractor":
      return {
        gender: "man",
        skin: "#CE9164",
        skinShadow: "#A96E44",
        hair: "#1F2937",
        top: "#E2E8F0",
        topShadow: "#CBD5E1",
        sleeve: "#CBD5E1",
        bottom: "#334155",
        accent: "#94A3B8",
        gamchha: false,
        pouch: false,
        palluOverHead: false,
        bindi: false,
        glasses: false,
        mustache: true,
        wrinkles: false,
      };
    case "madam":
      return {
        gender: "woman",
        skin: "#F2C6A2",
        skinShadow: "#D2A07B",
        hair: "#291815",
        top: "#7C2D12",
        topShadow: "#581E0B",
        sleeve: "#6C260F",
        bottom: "#1E293B",
        accent: "#FBBF24",
        gamchha: false,
        pouch: false,
        palluOverHead: false,
        bindi: false,
        glasses: false,
        mustache: false,
        wrinkles: false,
      };
    case "seema":
      return {
        gender: "woman",
        skin: "#E1A477",
        skinShadow: "#BF8155",
        hair: "#1F1D20",
        top: "#D9467A",
        topShadow: "#AD315D",
        sleeve: "#C73D6E",
        bottom: "#D9467A",
        accent: "#FDE68A",
        gamchha: false,
        pouch: false,
        palluOverHead: true,
        bindi: true,
        glasses: false,
        mustache: false,
        wrinkles: false,
      };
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
  const strideAngle = isWalking ? Math.sin(localFrame * 0.24) * 16 : 0;
  const stepBounce = isWalking ? Math.abs(Math.sin(localFrame * 0.24)) * 7 : 0;

  const talkBob = activelySpeaking
    ? Math.sin(localFrame * 0.42) * 3.5
    : Math.sin(localFrame * 0.1) * 1.4;
  const headTilt = activelySpeaking
    ? Math.sin(localFrame * 0.24) * 2.5
    : actor.action === "distress_sit"
    ? 6
    : 0;

  const blinkCycle = localFrame % 110;
  const isBlinking = blinkCycle > 104;

  const syllableWave = activelySpeaking ? Math.abs(Math.sin(localFrame * 0.65)) : 0;
  const mouthOpen = activelySpeaking ? 1.5 + syllableWave * 5.2 : 0;

  // Natural downward-resting arm angles (0 deg = +X right, 90 deg = +Y straight down)
  const rightArmAngle =
    actor.action === "stir_pot"
      ? 42 + Math.sin(localFrame * 0.34) * 16
      : actor.action === "hold_phone"
      ? -18
      : actor.action === "distress_sit"
      ? 18
      : actor.action === "handover_cash"
      ? 24
      : activelySpeaking
      ? 52 + Math.sin(localFrame * 0.3) * 14
      : 82;

  const leftArmAngle =
    actor.action === "distress_sit"
      ? 162
      : actor.action === "carry_bricks"
      ? 145
      : activelySpeaking
      ? 96 + Math.cos(localFrame * 0.24) * 6
      : 98;

  const flipX = actor.facing === "left" ? -1 : 1;
  const scale = Math.max(0.1, actor.scale ?? 1);
  const ink = "#231815";

  return (
    <g transform={`translate(${actor.x + walkOffsetX}, ${actor.y - stepBounce}) scale(${scale})`}>
      <g transform={`scale(${flipX}, 1)`}>
        {/* Ground Shadow */}
        <ellipse cx="0" cy="4" rx="76" ry="13" fill="rgba(15, 23, 42, 0.24)" />

        {/* Lower Body / Legs / Saree Skirt / Dhoti */}
        {isSitting ? (
          <g>
            {/* Seated Wooden Bench / Charpai */}
            <rect x="-92" y="-76" width="184" height="18" rx="6" fill="#8B5A2B" stroke={ink} strokeWidth="3.5" />
            <rect x="-78" y="-58" width="14" height="58" fill="#5C3A1B" stroke={ink} strokeWidth="3" />
            <rect x="64" y="-58" width="14" height="58" fill="#5C3A1B" stroke={ink} strokeWidth="3" />

            {/* Seated Thighs & Lower Legs */}
            {app.gender === "woman" ? (
              <g>
                <path
                  d="M -52 -84 L 52 -84 L 62 -14 L -62 -14 Z"
                  fill={app.bottom}
                  stroke={ink}
                  strokeWidth="3.5"
                />
                <path
                  d="M -16 -84 L -24 -14 M 12 -84 L 18 -14"
                  stroke={app.topShadow}
                  strokeWidth="3"
                />
                <rect x="-60" y="-24" width="120" height="10" fill={app.accent} stroke={ink} strokeWidth="2.5" />
              </g>
            ) : (
              <g>
                <rect x="-50" y="-86" width="44" height="72" rx="14" fill={app.bottom} stroke={ink} strokeWidth="3.5" />
                <rect x="6" y="-86" width="44" height="72" rx="14" fill={app.bottom} stroke={ink} strokeWidth="3.5" />
                <path d="M -28 -78 Q -18 -46 -28 -18 M 28 -78 Q 18 -46 28 -18" stroke={app.topShadow} strokeWidth="2.5" fill="none" />
              </g>
            )}

            {/* Sandals / Feet */}
            <ellipse cx="-30" cy="-8" rx="22" ry="9" fill={app.skin} stroke={ink} strokeWidth="3" />
            <path d="M -46 -8 Q -30 -16 -14 -8" stroke="#5C3A1B" strokeWidth="5" fill="none" />
            <ellipse cx="30" cy="-8" rx="22" ry="9" fill={app.skin} stroke={ink} strokeWidth="3" />
            <path d="M 14 -8 Q 30 -16 46 -8" stroke="#5C3A1B" strokeWidth="5" fill="none" />
          </g>
        ) : app.gender === "woman" ? (
          /* Standing Saree Lower Skirt with Pleats & Gold Border */
          <g>
            <path
              d="M -54 -175 L 54 -175 L 64 -16 L -64 -16 Z"
              fill={app.bottom}
              stroke={ink}
              strokeWidth="3.5"
            />
            <path
              d="M -18 -172 L -24 -18 M 0 -172 L 0 -18 M 18 -172 L 24 -18"
              stroke={app.topShadow}
              strokeWidth="3"
            />
            <rect x="-63" y="-30" width="126" height="14" fill={app.accent} stroke={ink} strokeWidth="3" />
            {/* Sandals */}
            <ellipse cx="-28" cy="-8" rx="22" ry="9" fill={app.skin} stroke={ink} strokeWidth="3" />
            <path d="M -44 -8 Q -28 -16 -12 -8" stroke="#5C3A1B" strokeWidth="5" fill="none" />
            <ellipse cx="28" cy="-8" rx="22" ry="9" fill={app.skin} stroke={ink} strokeWidth="3" />
            <path d="M 12 -8 Q 28 -16 44 -8" stroke="#5C3A1B" strokeWidth="5" fill="none" />
          </g>
        ) : (
          /* Standing Men: Pleated Dhoti or Kurta-Pajama with Sandals */
          <g>
            <g transform={`rotate(${strideAngle}, -26, -165)`}>
              <path
                d={
                  app.role === "mohan"
                    ? "M -48 -172 Q -56 -95 -40 -26 L -10 -26 Q -4 -95 -12 -172 Z"
                    : "M -44 -172 L -12 -172 L -14 -24 L -42 -24 Z"
                }
                fill={app.bottom}
                stroke={ink}
                strokeWidth="3.5"
              />
              <path d="M -32 -156 Q -22 -95 -30 -34" stroke={app.accent} strokeWidth="2.5" fill="none" />
              <rect x="-38" y="-26" width="22" height="16" fill={app.skin} stroke={ink} strokeWidth="2.5" />
              <ellipse cx="-27" cy="-8" rx="22" ry="9" fill={app.skin} stroke={ink} strokeWidth="3" />
              <path d="M -44 -8 Q -27 -16 -10 -8" stroke="#5C3A1B" strokeWidth="5" fill="none" />
            </g>

            <g transform={`rotate(${-strideAngle}, 26, -165)`}>
              <path
                d={
                  app.role === "mohan"
                    ? "M 12 -172 Q 4 -95 10 -26 L 40 -26 Q 56 -95 48 -172 Z"
                    : "M 12 -172 L 44 -172 L 42 -24 L 14 -24 Z"
                }
                fill={app.bottom}
                stroke={ink}
                strokeWidth="3.5"
              />
              <path d="M 32 -156 Q 22 -95 30 -34" stroke={app.accent} strokeWidth="2.5" fill="none" />
              <rect x="16" y="-26" width="22" height="16" fill={app.skin} stroke={ink} strokeWidth="2.5" />
              <ellipse cx="27" cy="-8" rx="22" ry="9" fill={app.skin} stroke={ink} strokeWidth="3" />
              <path d="M 10 -8 Q 27 -16 44 -8" stroke="#5C3A1B" strokeWidth="5" fill="none" />
            </g>

            {/* Center Dhoti Pleat Drape for Elder */}
            {app.role === "mohan" && (
              <path
                d="M -16 -172 L 16 -172 L 10 -48 L 0 -36 L -10 -48 Z"
                fill={app.bottom}
                stroke={ink}
                strokeWidth="3"
              />
            )}
          </g>
        )}

        {/* Torso + Arms + Head */}
        <g transform={`translate(0, ${talkBob})`}>
          {/* Back / Left Arm (natural shoulder joint) */}
          <g transform={`translate(-48, ${isSitting ? -206 : -308}) rotate(${leftArmAngle})`}>
            <rect
              x="0"
              y="-11"
              width="78"
              height="22"
              rx="11"
              fill={app.sleeve}
              stroke={ink}
              strokeWidth="3.5"
            />
            {/* Forearm skin for women / rolled sleeves */}
            {(app.gender === "woman" || app.role === "mukul") && (
              <rect
                x="44"
                y="-9.5"
                width="34"
                height="19"
                rx="9"
                fill={app.skin}
                stroke={ink}
                strokeWidth="3"
              />
            )}
            {app.gender === "woman" && (
              <g>
                <line x1="68" y1="-10" x2="68" y2="10" stroke={app.accent} strokeWidth="3.5" />
                <line x1="73" y1="-10" x2="73" y2="10" stroke="#DC2626" strokeWidth="3" />
              </g>
            )}
            <ellipse cx="84" cy="0" rx="13" ry="10" fill={app.skin} stroke={ink} strokeWidth="3" />
          </g>

          {/* Main Torso (Kurta or Saree Blouse + Pallu) */}
          <path
            d={
              isSitting
                ? "M -54 -222 Q 0 -238 54 -222 L 62 -82 L -62 -82 Z"
                : "M -54 -325 Q 0 -342 54 -325 L 64 -152 L -64 -152 Z"
            }
            fill={app.top}
            stroke={ink}
            strokeWidth="3.5"
          />

          {/* Clothing Details: Saree Pallu OR Kurta Placket/Gamchha/Pouch */}
          {app.gender === "woman" ? (
            <g>
              {/* Diagonal Saree Pallu Drape */}
              <path
                d={
                  isSitting
                    ? "M 46 -222 L -56 -96 L -34 -82 L 56 -196 Z"
                    : "M 46 -324 L -58 -164 L -32 -152 L 58 -296 Z"
                }
                fill={app.topShadow}
                stroke={ink}
                strokeWidth="3"
              />
              <line
                x1={46}
                y1={isSitting ? -222 : -324}
                x2={-56}
                y2={isSitting ? -96 : -164}
                stroke={app.accent}
                strokeWidth="8"
              />
            </g>
          ) : (
            <g>
              {/* Kurta Center Placket & Buttons */}
              <rect
                x="-7"
                y={isSitting ? -226 : -328}
                width="14"
                height="58"
                rx="4"
                fill={app.topShadow}
                stroke={ink}
                strokeWidth="2.5"
              />
              <circle cx="0" cy={isSitting ? -206 : -308} r="2.5" fill={ink} />
              <circle cx="0" cy={isSitting ? -188 : -290} r="2.5" fill={ink} />

              {/* Fabric Fold Lines */}
              <path
                d={
                  isSitting
                    ? "M -36 -140 Q -10 -126 18 -136"
                    : "M -38 -210 Q -8 -194 22 -206 M -26 -182 Q 4 -170 34 -180"
                }
                stroke={app.topShadow}
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />

              {/* Shoulder Gamchha for Mohan Ji / Villager */}
              {app.gamchha && (
                <g>
                  <path
                    d={
                      isSitting
                        ? "M -34 -226 L -40 -144 L -18 -144 L -14 -226 Z"
                        : "M -34 -328 L -40 -224 L -18 -224 L -14 -328 Z"
                    }
                    fill="#EFE6D5"
                    stroke={ink}
                    strokeWidth="3"
                  />
                  <path
                    d={
                      isSitting
                        ? "M 14 -226 L 18 -144 L 40 -144 L 34 -226 Z"
                        : "M 14 -328 L 18 -224 L 40 -224 L 34 -328 Z"
                    }
                    fill="#EFE6D5"
                    stroke={ink}
                    strokeWidth="3"
                  />
                </g>
              )}

              {/* Waist Belt & Pouch for Mukul (Sonu style) */}
              {app.pouch && (
                <g transform={`translate(0, ${isSitting ? -136 : -224})`}>
                  <rect x="-58" y="-5" width="116" height="10" rx="4" fill={app.accent} stroke={ink} strokeWidth="2.5" />
                  <path
                    d="M 18 4 Q 10 38 28 42 Q 46 38 38 4 Z"
                    fill="#A47C52"
                    stroke={ink}
                    strokeWidth="3"
                  />
                </g>
              )}
            </g>
          )}

          {/* Front / Right Gesture Arm */}
          <g transform={`translate(48, ${isSitting ? -206 : -308}) rotate(${rightArmAngle})`}>
            <rect
              x="0"
              y="-11"
              width="78"
              height="22"
              rx="11"
              fill={app.sleeve}
              stroke={ink}
              strokeWidth="3.5"
            />
            {(app.gender === "woman" || app.role === "mukul") && (
              <rect
                x="44"
                y="-9.5"
                width="34"
                height="19"
                rx="9"
                fill={app.skin}
                stroke={ink}
                strokeWidth="3"
              />
            )}
            {app.gender === "woman" && (
              <g>
                <line x1="68" y1="-10" x2="68" y2="10" stroke={app.accent} strokeWidth="3.5" />
                <line x1="73" y1="-10" x2="73" y2="10" stroke="#DC2626" strokeWidth="3" />
              </g>
            )}
            <ellipse cx="84" cy="0" rx="13" ry="10" fill={app.skin} stroke={ink} strokeWidth="3" />

            {/* Action Props */}
            {actor.action === "stir_pot" && (
              <g transform="translate(82, 0)">
                <line x1="0" y1="0" x2="48" y2="38" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
                <ellipse cx="52" cy="42" rx="12" ry="7" fill="#92400E" stroke={ink} strokeWidth="2.5" />
              </g>
            )}
            {actor.action === "hold_phone" && (
              <rect x="76" y="-22" width="16" height="30" rx="4" fill="#111827" stroke="#64748B" strokeWidth="2" />
            )}
            {actor.action === "handover_cash" && (
              <g transform="translate(76, -14)">
                <rect x="0" y="0" width="44" height="22" rx="3" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
                <rect x="16" y="0" width="10" height="22" fill="#FEF08A" />
              </g>
            )}
          </g>

          {/* Brick Basket on Shoulder */}
          {actor.action === "carry_bricks" && (
            <g transform="translate(0, -356)">
              <ellipse cx="0" cy="0" rx="54" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="3.5" />
              <rect x="-34" y="-22" width="30" height="16" fill="#DC2626" stroke="#450A0A" strokeWidth="2" />
              <rect x="4" y="-22" width="30" height="16" fill="#B91C1C" stroke="#450A0A" strokeWidth="2" />
            </g>
          )}

          {/* Expressive Front/3-Quarter Human Head & Face */}
          <g transform={`translate(0, ${isSitting ? -282 : -385}) rotate(${headTilt})`}>
            {/* Neck with Jaw Shadow */}
            <rect x="-15" y="34" width="30" height="26" rx="8" fill={app.skin} stroke={ink} strokeWidth="3.5" />
            <path d="M -14 38 Q 0 48 14 38 L 14 48 Q 0 56 -14 48 Z" fill={app.skinShadow} />

            {/* Saree Pallu / Ghoonghat Hood behind Head for Traditional Women */}
            {app.palluOverHead && (
              <path
                d="M -52 46 Q -58 -58 0 -62 Q 58 -58 52 46 Z"
                fill={app.top}
                stroke={ink}
                strokeWidth="3.5"
              />
            )}
            {app.palluOverHead && (
              <path
                d="M -47 42 Q -52 -52 0 -56 Q 52 -52 47 42"
                fill="none"
                stroke={app.accent}
                strokeWidth="6"
              />
            )}

            {/* Ears */}
            <ellipse cx="-42" cy="4" rx="8" ry="14" fill={app.skin} stroke={ink} strokeWidth="3" />
            <ellipse cx="42" cy="4" rx="8" ry="14" fill={app.skin} stroke={ink} strokeWidth="3" />
            {app.gender === "woman" && (
              <g>
                <circle cx="-42" cy="14" r="4.5" fill="#FACC15" stroke={ink} strokeWidth="2" />
                <circle cx="42" cy="14" r="4.5" fill="#FACC15" stroke={ink} strokeWidth="2" />
              </g>
            )}

            {/* Sculpted Face with Cheekbones & Chin (Human Jawline, not plain oval) */}
            <path
              d="M -41 -14 C -43 -46 -22 -54 0 -54 C 22 -54 43 -46 41 -14 C 40 16 26 44 0 47 C -26 44 -40 16 -41 -14 Z"
              fill={app.skin}
              stroke={ink}
              strokeWidth="3.5"
            />

            {/* Subtle Cheek / Chin Shading */}
            <path
              d="M -28 24 Q 0 42 28 24 Q 16 44 0 45 Q -16 44 -28 24 Z"
              fill={app.skinShadow}
              opacity="0.45"
            />

            {/* Hair / Parting */}
            {app.gender === "woman" ? (
              <g>
                <path
                  d="M -41 -12 C -40 -44 -18 -54 0 -54 C 18 -54 40 -44 41 -12 C 26 -30 8 -34 0 -26 C -8 -34 -26 -30 -41 -12 Z"
                  fill={app.hair}
                  stroke={ink}
                  strokeWidth="3"
                />
                {/* Sindoor in parting for married women */}
                {app.bindi && <line x1="0" y1="-52" x2="0" y2="-34" stroke="#DC2626" strokeWidth="3.5" />}
              </g>
            ) : (
              <path
                d="M -43 -12 C -45 -48 -22 -60 0 -58 C 24 -60 45 -48 43 -12 C 34 -32 18 -38 0 -34 C -18 -38 -34 -32 -43 -12 Z"
                fill={app.hair}
                stroke={ink}
                strokeWidth="3"
              />
            )}

            {/* Forehead Wrinkles for Elders */}
            {app.wrinkles && (
              <g stroke={app.skinShadow} strokeWidth="2" fill="none" strokeLinecap="round">
                <path d="M -18 -30 Q 0 -33 18 -30" />
                <path d="M -14 -24 Q 0 -26 14 -24" />
              </g>
            )}

            {/* Bindi */}
            {app.bindi && <circle cx="0" cy="-19" r="3.8" fill="#DC2626" />}

            {/* Left & Right Eyebrows */}
            <path
              d={`M -28 ${activelySpeaking ? -18 : -15} Q -17 ${activelySpeaking ? -22 : -19} -7 -15`}
              stroke={app.role === "mohan" ? "#F3F4F6" : ink}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M 7 -15 Q 17 ${activelySpeaking ? -22 : -19} 28 ${activelySpeaking ? -18 : -15}`}
              stroke={app.role === "mohan" ? "#F3F4F6" : ink}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />

            {/* Two Expressive Eyes with Blink */}
            {isBlinking ? (
              <g stroke={ink} strokeWidth="3" strokeLinecap="round">
                <path d="M -25 -6 Q -17 -2 -9 -6" fill="none" />
                <path d="M 9 -6 Q 17 -2 25 -6" fill="none" />
              </g>
            ) : (
              <g>
                {/* Left Eye */}
                <ellipse cx="-17" cy="-6" rx="8" ry="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
                <circle cx="-16" cy="-6" r="4.2" fill="#231815" />
                <circle cx="-14.5" cy="-7.5" r="1.4" fill="#FFFFFF" />

                {/* Right Eye */}
                <ellipse cx="17" cy="-6" rx="8" ry="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
                <circle cx="18" cy="-6" r="4.2" fill="#231815" />
                <circle cx="19.5" cy="-7.5" r="1.4" fill="#FFFFFF" />
              </g>
            )}

            {/* Nose Bridge & Tip */}
            <path
              d="M -2 -4 L -4 11 Q 0 15 5 11"
              stroke={ink}
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
            />

            {/* White Stubble / Beard Hint for Elder Man */}
            {app.role === "mohan" && (
              <path
                d="M -24 26 Q 0 44 24 26"
                stroke="#E5E7EB"
                strokeWidth="5"
                strokeDasharray="3 4"
                fill="none"
                strokeLinecap="round"
              />
            )}

            {/* Mustache */}
            {app.mustache && (
              <path
                d="M -21 20 Q -9 12 0 17 Q 9 12 21 20 Q 10 23 0 19 Q -10 23 -21 20 Z"
                fill={app.role === "mohan" ? "#F8FAFC" : app.hair}
                stroke={ink}
                strokeWidth="2.2"
              />
            )}

            {/* Mouth & Syllable Lip-Sync */}
            {activelySpeaking ? (
              <ellipse
                cx="0"
                cy="27"
                rx="10"
                ry={Math.max(2, mouthOpen)}
                fill="#7F1D1D"
                stroke={ink}
                strokeWidth="2.5"
              />
            ) : (
              <path
                d="M -12 25 Q 0 32 12 25"
                stroke={ink}
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>
      </g>

      {/* Character Name Pill */}
      <g transform={`translate(0, ${isSitting ? -362 : -465})`}>
        <rect
          x="-92"
          y="-22"
          width="184"
          height="32"
          rx="16"
          fill={activelySpeaking ? "#F59E0B" : "rgba(15, 23, 42, 0.88)"}
        />
        <text
          x="0"
          y="5"
          textAnchor="middle"
          fill={activelySpeaking ? "#111827" : "#F8FAFC"}
          fontSize="17"
          fontWeight="bold"
          fontFamily="'Noto Sans Devanagari', sans-serif"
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

  const zoom = Math.max(
    0.5,
    interpolate(localFrame, [0, beat.durationInFrames], beat.cameraZoom, {
      extrapolateRight: "clamp",
    })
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
          fontFamily: "'Noto Sans Devanagari', sans-serif",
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
  const [durations, setDurations] = useState<Record<string, number> | null>(
    null
  );
  const [handle] = useState<number | null>(() =>
    hasVoiceover ? delayRender("Load per-beat Hindi voice durations") : null
  );

  useEffect(() => {
    if (!hasVoiceover || handle === null) {
      return;
    }

    let cancelled = false;
    fetch(staticFile("audio-durations.json"))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data === "object") {
          setDurations(data as Record<string, number>);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDurations(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          continueRender(handle);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [hasVoiceover, handle]);

  const { beats } = buildComputedBeats(durations);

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
