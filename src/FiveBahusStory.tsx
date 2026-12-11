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
