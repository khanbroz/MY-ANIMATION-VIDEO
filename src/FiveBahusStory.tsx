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
export const INTRO_FRAMES = 105; // ~3.5s title intro
export const OUTRO_FRAMES = 135; // ~4.5s moral + outro
export const FALLBACK_TOTAL_FRAMES = 12600;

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
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "वैद्य मोहन जी की दुकान",
    speaker: "Narrator",
    subtitle:
      "गांव में वैद्य मोहन जी की पुरानी आयुर्वेदिक दुकान थी, जहां उनके पांच बेटे मिलकर जड़ी-बूटी और चूर्ण तैयार करते थे।",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [0, -18],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 500, y: 885, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 960, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1380, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 2,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "जड़ी-बूटी और काढ़ा",
    speaker: "Narrator",
    subtitle:
      "हर सुबह ओखली में जड़ी-बूटी कूटने और काढ़े की खुशबू से पूरा आंगन और दुकान महक उठती थी।",
    cameraZoom: [1.04, 1.09],
    cameraPanX: [-16, 12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 885, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "son3", name: "भाई 3", x: 1120, y: 885, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 3,
    fallbackSeconds: 8,
    location: "village_road_clinic",
    titleTag: "बदलती आदत और क्लिनिक",
    speaker: "Narrator",
    subtitle:
      "लेकिन समय बदलने के साथ गांव के लोग देसी जड़ी-बूटी छोड़कर शहर के डॉक्टर और मेडिकल स्टोर जाने लगे।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-22, 18],
    actors: [
      { role: "son3", name: "ग्रामीण", x: 460, y: 895, scale: 1.0, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "seema", name: "गांव की महिला", x: 1360, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 4,
    fallbackSeconds: 8,
    location: "village_road_clinic",
    titleTag: "अंग्रेजी दवाओं की ओर रुझान",
    speaker: "Narrator",
    subtitle:
      "अब लोग छोटी-छोटी बीमारी के लिए भी तुरंत अंग्रेजी गोलियां लेने लगे और पुराना भरोसा कमजोर पड़ने लगा।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [16, -16],
    actors: [
      { role: "seema", name: "गांव की महिला", x: 740, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "contractor", name: "राहगीर", x: 1280, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 5,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "कम होते ऑर्डर",
    speaker: "मुकुल",
    subtitle:
      "पिताजी, पहले रोज पचास-साठ पुड़िया बिकती थीं, पर आज पूरे दिन में सिर्फ दो छोटे ऑर्डर आए हैं।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [10, -10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 500, y: 885, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1020, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1390, y: 885, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 6,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "रखी हुई जड़ी-बूटियां",
    speaker: "मुकुल",
    subtitle:
      "जड़ी-बूटी की बोतलें और चूर्ण के डिब्बे वैसे ही रखे हैं, ग्राहक पूछने भी कम आ रहे हैं।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-12, 12],
    actors: [
      { role: "mukul", name: "मुकुल", x: 640, y: 885, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1180, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 7,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "किराए की चिंता",
    speaker: "भाई 2",
    subtitle:
      "हां पिताजी, इतनी कम कमाई में बड़े परिवार का खर्च और दुकान का किराया कैसे चलेगा?",
    cameraZoom: [1.02, 1.05],
    cameraPanX: [-8, 8],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 480, y: 885, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 940, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1350, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 8,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "आने वाले महीने का खर्च",
    speaker: "भाई 2",
    subtitle:
      "आगे का महीना भी नजदीक आ रहा है, हमें कोई ठोस उपाय सोचना ही पड़ेगा।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [12, -10],
    actors: [
      { role: "son2", name: "भाई 2", x: 760, y: 885, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1220, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 9,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "वैद्य जी का भरोसा",
    speaker: "मोहन जी",
    subtitle:
      "धीरज रखो बेटों। हमारे पुरखों का आयुर्वेदिक ज्ञान जड़ से बीमारी मिटाता है, मेहनत कभी बेकार नहीं जाती।",
    cameraZoom: [1.03, 1.08],
    cameraPanX: [0, -14],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 885, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1020, y: 885, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 10,
    fallbackSeconds: 8,
    location: "ayurvedic_shop",
    titleTag: "सच्चाई और शुद्धता",
    speaker: "मोहन जी",
    subtitle:
      "सच्चाई और शुद्धता से किया गया काम देर-सबेर अपना रंग जरूर दिखाता है।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 640, y: 885, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "son3", name: "भाई 3", x: 1180, y: 885, scale: 0.98, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 11,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "किराए का नोटिस",
    speaker: "कमला देवी",
    subtitle:
      "सुनिए जी, घर का राशन खत्म हो रहा है और दुकान के किराए का नोटिस भी आ गया है।",
    cameraZoom: [1.0, 1.04],
    cameraPanX: [0, 14],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 895, scale: 1.0, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 1040, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: true },
    ],
  },
  {
    id: 12,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "राशन की कमी",
    speaker: "कमला देवी",
    subtitle:
      "आटा, दाल और तेल भी बहुत थोड़ा बचा है, बच्चों के खाने-पीने की चिंता सता रही है।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "kamala", name: "कमला देवी", x: 680, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1200, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 13,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "घर की स्थिति",
    speaker: "मोहन जी",
    subtitle:
      "किराए और राशन की चिंता मत करो, पहले घर के हालात संभालने का रास्ता निकालना होगा।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 895, scale: 1.0, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 1060, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 14,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "परिवार की हिम्मत",
    speaker: "मोहन जी",
    subtitle:
      "हम सब मिलकर हिम्मत रखेंगे तो इस कठिन समय से भी बाहर निकल आएंगे।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-14, 8],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 580, y: 895, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1160, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 15,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "बहुओं की एकजुटता",
    speaker: "नेहा",
    subtitle:
      "पांचों बहुएं भी घर की तंगी देखकर चिंतित हैं, पर सब हिम्मत से साथ खड़ी हैं।",
    cameraZoom: [1.0, 1.04],
    cameraPanX: [12, -12],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 560, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 960, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_riya", name: "रिया", x: 1340, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 16,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "परिवार का सहारा",
    speaker: "नेहा",
    subtitle:
      "घर के कामकाज और बचत संभालते हुए वे हर मुश्किल में परिवार का सहारा बनी हुई हैं।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-10, 14],
    actors: [
      { role: "bahu_shilpa", name: "शिल्पा", x: 620, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1080, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: true },
    ],
  },
  {
    id: 17,
    fallbackSeconds: 9,
    location: "village_road_clinic",
    titleTag: "शहर जाने का फैसला",
    speaker: "मुकुल",
    subtitle:
      "गांव में काम नहीं मिल रहा है, इसलिए हम पांचों भाई शहर में ठेकेदार के पास मजदूरी करने जा रहे हैं।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-16, 16],
    actors: [
      { role: "mukul", name: "मुकुल", x: 500, y: 895, scale: 1.0, facing: "right", action: "walk_right", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 920, y: 895, scale: 1.0, facing: "right", action: "walk_right", isSpeaking: false },
      { role: "contractor", name: "ठेकेदार", x: 1440, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 18,
    fallbackSeconds: 8,
    location: "village_road_clinic",
    titleTag: "कमाई की उम्मीद",
    speaker: "मुकुल",
    subtitle:
      "शहर जाकर जो भी कमाई होगी, उससे हम घर का राशन और किराया भेज देंगे।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [14, -14],
    actors: [
      { role: "mukul", name: "मुकुल", x: 640, y: 895, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "son3", name: "भाई 3", x: 1140, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 19,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "निर्माण स्थल पर मेहनत",
    speaker: "Narrator",
    subtitle:
      "शहर की इमारत पर पांचों भाइयों ने कई दिन पसीना बहाया और ईंट-सीमेंट ढोने का काम पूरा किया।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-20, 20],
    actors: [
      { role: "mukul", name: "मुकुल", x: 540, y: 895, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1120, y: 895, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
    ],
  },
  {
    id: 20,
    fallbackSeconds: 8,
    location: "construction_site",
    titleTag: "कड़ी धूप में परिश्रम",
    speaker: "Narrator",
    subtitle:
      "धूप और धूल के बीच लगातार मेहनत करके उन्होंने समय पर सारा काम निपटा दिया।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [18, -14],
    actors: [
      { role: "son2", name: "भाई 2", x: 700, y: 895, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
      { role: "son3", name: "भाई 3", x: 1260, y: 895, scale: 1.0, facing: "right", action: "carry_bricks", isSpeaking: false },
    ],
  },
  {
    id: 21,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "ठेकेदार का धोखा",
    speaker: "Narrator",
    subtitle:
      "काम खत्म होते ही ठेकेदार गायब हो गया और मालिक ने मजदूरी देने से साफ मना कर दिया।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "mukul", name: "मुकुल", x: 640, y: 895, scale: 1.0, facing: "right", action: "distress_sit", isSpeaking: false },
      { role: "son2", name: "भाई 2", x: 1180, y: 895, scale: 1.0, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 22,
    fallbackSeconds: 8,
    location: "construction_site",
    titleTag: "मजदूरी न मिलने का संकट",
    speaker: "Narrator",
    subtitle:
      "हफ्तों की मेहनत का पैसा न मिलने से पांचों भाई गहरे संकट में फंस गए।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-10, 12],
    actors: [
      { role: "mukul", name: "मुकुल", x: 660, y: 895, scale: 1.0, facing: "right", action: "distress_sit", isSpeaking: false },
      { role: "son3", name: "भाई 3", x: 1200, y: 895, scale: 1.0, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 23,
    fallbackSeconds: 9,
    location: "construction_site",
    titleTag: "किराए की परेशानी",
    speaker: "मुकुल",
    subtitle:
      "अरे मालिक, हमने दिन-रात मेहनत की है, घर लौटने का किराया भी हमारे पास नहीं बचा है।",
    cameraZoom: [1.03, 1.08],
    cameraPanX: [-10, 10],
    actors: [
      { role: "mukul", name: "मुकुल", x: 660, y: 895, scale: 1.0, facing: "right", action: "distress_sit", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1180, y: 895, scale: 1.0, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 24,
    fallbackSeconds: 8,
    location: "construction_site",
    titleTag: "मेहनत का हक",
    speaker: "मुकुल",
    subtitle:
      "हमने पूरी ईमानदारी से काम किया है, हमारा हक हमें मिलना चाहिए।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [12, -10],
    actors: [
      { role: "mukul", name: "मुकुल", x: 680, y: 895, scale: 1.0, facing: "right", action: "distress_sit", isSpeaking: true },
      { role: "son2", name: "भाई 2", x: 1200, y: 895, scale: 1.0, facing: "left", action: "distress_sit", isSpeaking: false },
    ],
  },
  {
    id: 25,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "मां का फोन कॉल",
    speaker: "कमला देवी",
    subtitle:
      "मुकुल बेटा, तुम लोग परेशान मत हो। जैसे-तैसे गांव लौट आओ, परिवार साथ रहेगा तो हल निकलेगा।",
    cameraZoom: [1.02, 1.05],
    cameraPanX: [0, 12],
    actors: [
      { role: "kamala", name: "कमला देवी", x: 740, y: 895, scale: 0.92, facing: "right", action: "hold_phone", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1240, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 26,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "परिवार का साथ",
    speaker: "कमला देवी",
    subtitle:
      "पैसा आज नहीं तो कल आ जाएगा, पर परिवार का साथ सबसे बड़ी ताकत है।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-12, 10],
    actors: [
      { role: "kamala", name: "कमला देवी", x: 760, y: 895, scale: 0.92, facing: "right", action: "hold_phone", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1260, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 27,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "कड़ाके की ठंड और किताब",
    speaker: "मोहन जी",
    subtitle:
      "कड़ाके की ठंड में सबके हाथ-पैर फटने लगे हैं। नेहा बहू, अलमारी से पिताजी की पुरानी किताब लाओ।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-12, 12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 560, y: 895, scale: 1.0, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1140, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 28,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "पुराने देसी नुस्खे",
    speaker: "मोहन जी",
    subtitle:
      "उस पोथी में सर्दी और रूखी त्वचा के पुराने देसी नुस्खे दर्ज हैं।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [10, -12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 600, y: 895, scale: 1.0, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_riya", name: "रिया", x: 1180, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 29,
    fallbackSeconds: 9,
    location: "courtyard_chulha",
    titleTag: "चूल्हे पर आयुर्वेदिक मलहम",
    speaker: "नेहा",
    subtitle:
      "जी पिताजी, मैंने किताब से मोम, सरसों तेल और जड़ी-बूटी का मलहम चूल्हे पर तैयार कर लिया है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [8, -16],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 760, y: 895, scale: 0.92, facing: "left", action: "stir_pot", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1280, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 30,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "धीमी आंच पर तैयारी",
    speaker: "नेहा",
    subtitle:
      "धीमी आंच पर पकाकर इसे साफ बर्तनों में छानकर रख लिया है।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-12, 10],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 780, y: 895, scale: 0.92, facing: "left", action: "stir_pot", isSpeaking: true },
      { role: "bahu_riya", name: "रिया", x: 1300, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 31,
    fallbackSeconds: 10,
    location: "courtyard_chulha",
    titleTag: "क्रीम और उबटन की तैयारी",
    speaker: "शिल्पा",
    subtitle:
      "और मैंने व रिया ने गेंदा फूल और एलोवेरा मिलाकर ठंड की क्रीम और बेसन-हल्दी का उबटन बनाया है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-12, 12],
    actors: [
      { role: "bahu_shilpa", name: "शिल्पा", x: 960, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_riya", name: "रिया", x: 1360, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 32,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "प्राकृतिक सामग्री का लाभ",
    speaker: "शिल्पा",
    subtitle:
      "प्राकृतिक सामग्री होने से यह हर उम्र के लोगों के लिए सुरक्षित और असरदार है।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [14, -12],
    actors: [
      { role: "bahu_shilpa", name: "शिल्पा", x: 880, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1320, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 33,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "त्वचा में निखार",
    speaker: "रिया",
    subtitle:
      "दीदी, उबटन और मलहम लगाने से बच्चों व बड़ों की फटी त्वचा मुलायम और चमकदार हो गई है।",
    cameraZoom: [1.04, 1.01],
    cameraPanX: [12, -12],
    actors: [
      { role: "bahu_riya", name: "रिया", x: 640, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1080, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 34,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "ठंड की रूखापन से राहत",
    speaker: "रिया",
    subtitle:
      "ठंड की रूखापन और जलन से सबको तुरंत राहत मिली है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-10, 12],
    actors: [
      { role: "bahu_riya", name: "रिया", x: 680, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 1180, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 35,
    fallbackSeconds: 9,
    location: "courtyard_chulha",
    titleTag: "पड़ोसियों की पूछताछ",
    speaker: "सीमा",
    subtitle:
      "आंगन में पड़ोसियों ने भी जब यह असर देखा, तो वे भी देसी मलहम और क्रीम के बारे में पूछने लगीं।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-14, 14],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 740, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "सीमा", x: 1340, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 36,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "गांव की महिलाओं की जिज्ञासा",
    speaker: "सीमा",
    subtitle:
      "गांव की महिलाएं पूछने लगीं कि यह शुद्ध नुस्खा कैसे तैयार किया गया है।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [12, -14],
    actors: [
      { role: "seema", name: "सीमा", x: 820, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1320, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 37,
    fallbackSeconds: 9,
    location: "home_room",
    titleTag: "हांडी में बिक्री का सुझाव",
    speaker: "नेहा",
    subtitle:
      "पिताजी, अगर हम साफ मिट्टी की हांडी में यह आयुर्वेदिक मलहम और उबटन बेचें तो नया काम चल सकता है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [10, -10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 520, y: 895, scale: 1.0, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1400, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 38,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "मिट्टी की हांडी की खासियत",
    speaker: "नेहा",
    subtitle:
      "मिट्टी की हांडी में सामान ठंडा और सुरक्षित भी रहेगा और देसी पहचान भी बनेगी।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-12, 12],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 760, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1260, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 39,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "परिवार की सहमति",
    speaker: "मोहन जी",
    subtitle:
      "यह विचार बहुत अच्छा है। साफ-सफाई और सच्चाई से बना सामान लोगों का भरोसा जरूर जीतेगा।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-8, 8],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 540, y: 895, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "kamala", name: "कमला देवी", x: 980, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1360, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 40,
    fallbackSeconds: 8,
    location: "home_room",
    titleTag: "नए काम की शुरुआत",
    speaker: "मोहन जी",
    subtitle:
      "पूरे परिवार के सहयोग से अब हम इस नए काम की शुरुआत करेंगे।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [10, -10],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 580, y: 895, scale: 1.02, facing: "right", action: "sit_talk", isSpeaking: true },
      { role: "mukul", name: "मुकुल", x: 1180, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 41,
    fallbackSeconds: 10,
    location: "village_market",
    titleTag: "हाट में बीस हांडियों की बिक्री",
    speaker: "मुकुल",
    subtitle:
      "पांचों बहुओं ने मिलकर बीस मिट्टी की हांडियां सजाईं और गांव के हाट में पहली ही बार में सब बिक गईं।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-16, 16],
    actors: [
      { role: "mukul", name: "मुकुल", x: 560, y: 895, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_shilpa", name: "शिल्पा", x: 1390, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 42,
    fallbackSeconds: 8,
    location: "village_market",
    titleTag: "हाथों-हाथ सारी हांडियां बिकीं",
    speaker: "मुकुल",
    subtitle:
      "लोगों ने मलहम और उबटन की खूब तारीफ की और हाथों-हाथ सारी हांडियां ले गए।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [16, -16],
    actors: [
      { role: "bahu_neha", name: "नेहा", x: 640, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1120, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 43,
    fallbackSeconds: 10,
    location: "city_bedroom",
    titleTag: "शहर की मैडम को सुझाव",
    speaker: "सीमा",
    subtitle:
      "मैडम जी, हमारे गांव की पांच बहुओं ने शुद्ध आयुर्वेदिक मलहम बनाया है, इससे फटी एड़ियां ठीक होती हैं।",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [0, 14],
    actors: [
      { role: "madam", name: "मैडम", x: 600, y: 895, scale: 0.92, facing: "right", action: "sit_talk", isSpeaking: false },
      { role: "seema", name: "सीमा", x: 1200, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: true },
    ],
  },
  {
    id: 44,
    fallbackSeconds: 8,
    location: "city_bedroom",
    titleTag: "रसायन-मुक्त देसी नुस्खा",
    speaker: "सीमा",
    subtitle:
      "यह बिना किसी हानिकारक रसायन के घर के नुस्खे से तैयार किया गया है।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [-12, 12],
    actors: [
      { role: "seema", name: "सीमा", x: 780, y: 895, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: true },
      { role: "madam", name: "मैडम", x: 1280, y: 895, scale: 0.92, facing: "left", action: "sit_talk", isSpeaking: false },
    ],
  },
  {
    id: 45,
    fallbackSeconds: 10,
    location: "courtyard_chulha",
    titleTag: "दो हजार हांडियों का ऑर्डर",
    speaker: "मैडम",
    subtitle:
      "सच में इससे आराम मिला है! मुझे दो हजार हांडियों का ऑर्डर देना है, यह लो पचास हजार एडवांस।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-10, 10],
    actors: [
      { role: "madam", name: "मैडम", x: 560, y: 895, scale: 0.92, facing: "right", action: "handover_cash", isSpeaking: true },
      { role: "bahu_neha", name: "नेहा", x: 1020, y: 895, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mohan", name: "मोहन जी", x: 1400, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 46,
    fallbackSeconds: 8,
    location: "courtyard_chulha",
    titleTag: "नियमित बड़े ऑर्डर की उम्मीद",
    speaker: "मैडम",
    subtitle:
      "अगर गुणवत्ता ऐसी ही रही तो आगे भी नियमित बड़े ऑर्डर मिलते रहेंगे।",
    cameraZoom: [1.04, 1.08],
    cameraPanX: [12, -12],
    actors: [
      { role: "madam", name: "मैडम", x: 640, y: 895, scale: 0.92, facing: "right", action: "handover_cash", isSpeaking: true },
      { role: "mohan", name: "मोहन जी", x: 1240, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 47,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "बदली ससुराल की किस्मत",
    speaker: "Narrator",
    subtitle:
      "पांच बहुओं की समझदारी और परिवार की एकता ने किस्मत बदल दी।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-12, 12],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 460, y: 890, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 780, y: 890, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1120, y: 890, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1440, y: 890, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 48,
    fallbackSeconds: 9,
    location: "ayurvedic_shop",
    titleTag: "एकता और परंपरा की जीत",
    speaker: "Narrator",
    subtitle:
      "एकता, परिश्रम और परंपरागत ज्ञान से हर मुश्किल जीत सकते हैं।",
    cameraZoom: [1.05, 1.01],
    cameraPanX: [0, 0],
    actors: [
      { role: "mohan", name: "मोहन जी", x: 480, y: 890, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "kamala", name: "कमला देवी", x: 800, y: 890, scale: 0.92, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "bahu_neha", name: "नेहा", x: 1120, y: 890, scale: 0.92, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "mukul", name: "मुकुल", x: 1420, y: 890, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
];

export const buildComputedBeats = (
  durationsSec: Record<string, number> | null
): {
  beats: ComputedBeat[];
  beatsStartFrame: number;
  beatsTotalFrames: number;
  outroStartFrame: number;
  totalFrames: number;
} => {
  const beatsStartFrame = INTRO_FRAMES;
  let cursor = beatsStartFrame;

  const beats: ComputedBeat[] = BEAT_TEMPLATES.map((tpl) => {
    const measured = durationsSec?.[String(tpl.id)];
    const spokenSec =
      typeof measured === "number" && measured > 0 ? measured : tpl.fallbackSeconds;
    const durationInFrames = Math.max(
      45,
      Math.round((spokenSec + 0.5) * VIDEO_FPS)
    );
    const speechFrames = Math.max(
      24,
      Math.min(durationInFrames - 6, Math.round(spokenSec * VIDEO_FPS))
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

  const outroStartFrame = cursor;
  const totalFrames = outroStartFrame + OUTRO_FRAMES;

  return {
    beats,
    beatsStartFrame,
    beatsTotalFrames: outroStartFrame - beatsStartFrame,
    outroStartFrame,
    totalFrames,
  };
};

const SceneBackdrop: React.FC<{
  location: LocationId;
  beatId: number;
  localFrame: number;
}> = ({ location, beatId, localFrame }) => {
  const cloudDrift = (localFrame * 0.45) % 1920;
  const flicker = Math.sin(localFrame * 0.45) * 6;
  const altAccent = beatId % 2 === 0;

  if (location === "ayurvedic_shop") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="shopWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE6C2" />
            <stop offset="65%" stopColor="#ECCB94" />
            <stop offset="100%" stopColor="#D6AE71" />
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="35%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="woodCounter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9A5428" />
            <stop offset="100%" stopColor="#653214" />
          </linearGradient>
        </defs>

        {/* Back Wall & Warm Lamp Glow */}
        <rect width="1920" height="860" fill="url(#shopWallGrad)" />
        <ellipse cx="960" cy="360" rx="760" ry="380" fill="url(#lampGlow)" />

        {/* Wooden Herb Shelves & Glass/Amber Bottles */}
        {[175, 355, 535].map((yPos, idx) => (
          <g key={idx}>
            <rect x="70" y={yPos} width="1780" height="22" rx="4" fill="#6E391B" stroke="#2D1609" strokeWidth="3.5" />
            {Array.from({ length: 13 }).map((_, j) => {
              const bx = 115 + j * 135;
              const bottleTone = j % 3 === 0 ? "#B45309" : j % 3 === 1 ? "#15803D" : "#92400E";
              return (
                <g key={j} transform={`translate(${bx}, ${yPos - 78})`}>
                  <rect x="6" y="18" width="52" height="60" rx="11" fill={bottleTone} stroke="#231815" strokeWidth="3" />
                  <rect x="12" y="28" width="40" height="24" rx="3" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.5" />
                  <rect x="18" y="2" width="28" height="17" rx="4" fill="#78350F" stroke="#231815" strokeWidth="2.5" />
                </g>
              );
            })}
          </g>
        ))}

        {/* Hanging Dried Herb Bundles */}
        {[260, 1660].map((hx, idx) => (
          <g key={idx} transform={`translate(${hx}, 125)`}>
            <line x1="0" y1="-125" x2="0" y2="0" stroke="#451A03" strokeWidth="3" />
            <path d="M 0 0 L -26 68 L 0 58 L 26 68 Z" fill="#3F6212" stroke="#231815" strokeWidth="3" />
            <circle cx="0" cy="18" r="7" fill="#DC2626" />
          </g>
        ))}

        {/* Ayurvedic Signboard */}
        <rect x="830" y="32" width="260" height="92" rx="16" fill="#14532D" stroke="#FDE047" strokeWidth="4" />
        <circle cx="885" cy="78" r="24" fill="#FACC15" stroke="#14532D" strokeWidth="3" />
        <rect x="880" y="62" width="10" height="32" fill="#14532D" />
        <rect x="869" y="73" width="32" height="10" fill="#14532D" />

        {/* Floor & Foreground Wooden Counter + Okhli (Mortar & Pestle) */}
        <rect x="0" y="855" width="1920" height="225" fill={altAccent ? "#854D27" : "#784421"} stroke="#2D1609" strokeWidth="4" />
        <rect x="120" y="795" width="430" height="82" rx="10" fill="url(#woodCounter)" stroke="#231815" strokeWidth="3.5" />
        {/* Mortar (Okhli) & Pestle */}
        <path d="M 240 795 L 254 744 L 314 744 L 328 795 Z" fill="#57534E" stroke="#231815" strokeWidth="3" />
        <line x1="296" y1="752" x2="348" y2="710" stroke="#78350F" strokeWidth="9" strokeLinecap="round" />
        {/* Churna Bowl */}
        <ellipse cx="420" cy="786" rx="44" ry="16" fill="#D97706" stroke="#231815" strokeWidth="3" />
      </svg>
    );
  }

  if (location === "village_road_clinic") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>
        <rect width="1920" height="680" fill="url(#skyGrad)" />
        <circle cx={280 + cloudDrift * 0.35} cy="145" r="52" fill="#FFFFFF" opacity="0.88" />
        <circle cx={335 + cloudDrift * 0.35} cy="136" r="66" fill="#FFFFFF" opacity="0.88" />
        {/* Distant Green Hills */}
        <path d="M 0 560 Q 480 420 980 560 T 1920 530 L 1920 685 L 0 685 Z" fill="#86EFAC" />
        {/* Village Cottage */}
        <polygon points="150,455 360,315 570,455" fill="#B45309" stroke="#231815" strokeWidth="4" />
        <rect x="180" y="455" width="350" height="235" fill="#FDE68A" stroke="#231815" strokeWidth="4" />
        <rect x="235" y="515" width="76" height="105" rx="6" fill="#78350F" stroke="#231815" strokeWidth="3" />
        {/* Modern Medical Clinic */}
        <rect x="1140" y="250" width="640" height="440" fill="#F8FAFC" stroke="#1E293B" strokeWidth="5" />
        <rect x="1360" y="285" width="200" height="66" rx="10" fill="#DC2626" stroke="#231815" strokeWidth="3" />
        <rect x="1448" y="297" width="24" height="42" fill="#FFFFFF" />
        <rect x="1439" y="306" width="42" height="24" fill="#FFFFFF" />
        <rect x="1210" y="395" width="160" height="125" fill="#38BDF8" stroke="#1E293B" strokeWidth="4" />
        <rect x="1550" y="395" width="160" height="125" fill="#38BDF8" stroke="#1E293B" strokeWidth="4" />
        {/* Grass & Village Road */}
        <rect x="0" y="680" width="1920" height="400" fill="#4D7C0F" />
        <path d="M 0 760 L 1920 760 L 1920 985 L 0 985 Z" fill="#78716C" stroke="#44403C" strokeWidth="4" />
        <line x1="0" y1="872" x2="1920" y2="872" stroke="#FDE68A" strokeWidth="6" strokeDasharray="34 28" />
      </svg>
    );
  }

  if (location === "home_room") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>
        <rect width="1920" height="820" fill="url(#roomWall)" />
        {/* Sunlight Window */}
        <rect x="1330" y="160" width="330" height="260" rx="8" fill="#7DD3FC" stroke="#78350F" strokeWidth="10" />
        <polygon points="1330,420 1660,420 1820,820 1160,820" fill="#FEF08A" opacity="0.22" />
        <line x1="1495" y1="160" x2="1495" y2="420" stroke="#78350F" strokeWidth="8" />
        <line x1="1330" y1="290" x2="1660" y2="290" stroke="#78350F" strokeWidth="8" />
        {/* Shelf with Old Ayurveda Book & Jars */}
        <rect x="200" y="275" width="460" height="22" rx="4" fill="#78350F" stroke="#231815" strokeWidth="3" />
        <rect x="255" y="195" width="74" height="80" rx="4" fill="#B91C1C" stroke="#231815" strokeWidth="3" />
        <line x1="270" y1="215" x2="314" y2="215" stroke="#FDE047" strokeWidth="3" />
        <rect x="355" y="210" width="60" height="65" rx="12" fill="#B45309" stroke="#231815" strokeWidth="3" />
        <rect x="440" y="200" width="64" height="75" rx="10" fill="#15803D" stroke="#231815" strokeWidth="3" />
        {/* Floor */}
        <rect x="0" y="820" width="1920" height="260" fill="#D6D3D1" />
        <line x1="0" y1="820" x2="1920" y2="820" stroke="#78716C" strokeWidth="4" />
      </svg>
    );
  }

  if (location === "construction_site") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="720" fill="#E0F2FE" />
        <rect x="220" y="205" width="940" height="535" fill="#B91C1C" stroke="#231815" strokeWidth="5" />
        {Array.from({ length: 8 }).map((_, r) => (
          <line key={r} x1="220" y1={255 + r * 60} x2="1160" y2={255 + r * 60} stroke="#FCA5A5" strokeWidth="3" />
        ))}
        {/* Bamboo Scaffolding */}
        <line x1="1250" y1="150" x2="1250" y2="755" stroke="#92400E" strokeWidth="14" />
        <line x1="1460" y1="150" x2="1460" y2="755" stroke="#92400E" strokeWidth="14" />
        <line x1="1210" y1="340" x2="1500" y2="340" stroke="#CA8A04" strokeWidth="10" />
        <line x1="1210" y1="540" x2="1500" y2="540" stroke="#CA8A04" strokeWidth="10" />
        <rect x="0" y="720" width="1920" height="360" fill="#A8A29E" />
        {/* Brick Stack */}
        <rect x="1480" y="745" width="180" height="65" fill="#DC2626" stroke="#231815" strokeWidth="3" />
        <polygon points="1540,745 1700,635 1860,745" fill="#991B1B" stroke="#231815" strokeWidth="3" />
      </svg>
    );
  }

  if (location === "courtyard_chulha") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <rect width="1920" height="720" fill="#FDE68A" />
        <rect x="0" y="420" width="1920" height="320" fill="#F5D0A9" stroke="#9A3412" strokeWidth="4" />
        <circle cx="1640" cy="235" r="195" fill="#15803D" />
        <circle cx="1480" cy="290" r="145" fill="#16A34A" />
        <rect x="0" y="740" width="1920" height="340" fill="#D97706" />
        {/* Courtyard Mat / Rug */}
        <rect x="260" y="795" width="1380" height="165" rx="18" fill="#0F766E" stroke="#FDE047" strokeWidth="5" />
        {/* Mud Chulha + Flame + Handi */}
        <path d="M 440 855 L 472 742 L 628 742 L 660 855 Z" fill="#78350F" stroke="#231815" strokeWidth="4" />
        <ellipse cx="550" cy="730" rx="70" ry="26" fill="#B45309" stroke="#231815" strokeWidth="4" />
        <ellipse cx="550" cy="805" rx="34" ry={22 + flicker} fill="#F97316" />
        <ellipse cx="550" cy="810" rx="18" ry={12 + flicker * 0.5} fill="#FEF08A" />
        {/* Clay Handis */}
        {[1140, 1230, 1320].map((hx, idx) => (
          <g key={idx} transform={`translate(${hx}, 755)`}>
            <ellipse cx="32" cy="44" rx="32" ry="28" fill="#C2410C" stroke="#231815" strokeWidth="3" />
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
        <circle cx="260" cy="235" r="225" fill="#15803D" />
        <polygon points="460,310 960,175 1460,310" fill="#DC2626" stroke="#231815" strokeWidth="5" />
        <rect x="515" y="310" width="22" height="445" fill="#78350F" stroke="#231815" strokeWidth="3" />
        <rect x="1380" y="310" width="22" height="445" fill="#78350F" stroke="#231815" strokeWidth="3" />
        <rect x="0" y="720" width="1920" height="360" fill="#A3E635" />
        <rect x="450" y="730" width="1020" height="130" rx="8" fill="#92400E" stroke="#231815" strokeWidth="4" />
        {/* 20 Clay Handi Display */}
        {Array.from({ length: 10 }).map((_, idx) => (
          <g key={idx} transform={`translate(${492 + idx * 94}, 672)`}>
            <ellipse cx="26" cy="36" rx="26" ry="23" fill="#C2410C" stroke="#231815" strokeWidth="3" />
            <rect x="8" y="8" width="36" height="12" rx="4" fill="#FACC15" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
      <rect width="1920" height="800" fill="#F1F5F9" />
      <rect x="260" y="180" width="260" height="200" rx="8" fill="#E2E8F0" stroke="#475569" strokeWidth="8" />
      <rect x="1360" y="170" width="340" height="280" rx="8" fill="#93C5FD" stroke="#334155" strokeWidth="8" />
      <rect x="0" y="800" width="1920" height="280" fill="#CBD5E1" />
      <rect x="240" y="690" width="760" height="140" rx="16" fill="#7C2D12" stroke="#231815" strokeWidth="4" />
      <rect x="260" y="650" width="720" height="55" rx="12" fill="#F8FAFC" stroke="#475569" strokeWidth="3" />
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
        mustache: false,
        wrinkles: false,
      };
  }
};

interface ArticulatedArmProps {
  x: number;
  y: number;
  shoulderAngle: number;
  elbowAngle: number;
  sleeveColor: string;
  skinColor: string;
  ink: string;
  showBangles: boolean;
  bareForearm: boolean;
  prop?: React.ReactNode;
}

const ArticulatedArm: React.FC<ArticulatedArmProps> = ({
  x,
  y,
  shoulderAngle,
  elbowAngle,
  sleeveColor,
  skinColor,
  ink,
  showBangles,
  bareForearm,
  prop,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${shoulderAngle})`}>
      {/* Upper Arm (Shoulder -> Elbow) */}
      <path
        d="M -6 -11 L 40 -9.5 L 42 9.5 L -6 11 Z"
        fill={sleeveColor}
        stroke={ink}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="10.5" fill={sleeveColor} stroke={ink} strokeWidth="2.8" />

      {/* Forearm + Palm + Fingers (Elbow Joint) */}
      <g transform={`translate(38, 0) rotate(${elbowAngle})`}>
        <path
          d="M 0 -9.5 L 40 -7.5 L 40 7.5 L 0 9.5 Z"
          fill={bareForearm ? skinColor : sleeveColor}
          stroke={ink}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="0" r="8.5" fill={bareForearm ? skinColor : sleeveColor} stroke={ink} strokeWidth="2.5" />

        {showBangles && (
          <g>
            <line x1="31" y1="-8" x2="31" y2="8" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="35" y1="-7.5" x2="35" y2="7.5" stroke="#DC2626" strokeWidth="2.8" />
          </g>
        )}

        {/* Human Palm, Thumb & Fingers */}
        <g transform="translate(40, 0)">
          <path
            d="M 0 -7.5 L 14 -6.5 Q 19 -5 19 0 Q 19 5 14 6.5 L 0 7.5 Z"
            fill={skinColor}
            stroke={ink}
            strokeWidth="2.8"
          />
          <path d="M 4 -6.5 L 11 -12" stroke={skinColor} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 4 -6.5 L 11 -12" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16" y1="-4" x2="24" y2="-4.5" stroke={skinColor} strokeWidth="4.2" strokeLinecap="round" />
          <line x1="16" y1="-4" x2="24" y2="-4.5" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="17" y1="0" x2="25" y2="0" stroke={skinColor} strokeWidth="4.2" strokeLinecap="round" />
          <line x1="17" y1="0" x2="25" y2="0" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="4" x2="23" y2="4.5" stroke={skinColor} strokeWidth="4.2" strokeLinecap="round" />
          <line x1="16" y1="4" x2="23" y2="4.5" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          {prop}
        </g>
      </g>
    </g>
  );
};

interface ArticulatedLegProps {
  x: number;
  y: number;
  hipAngle: number;
  kneeAngle: number;
  legColor: string;
  skinColor: string;
  accentColor: string;
  ink: string;
  isWoman: boolean;
}

const ArticulatedLeg: React.FC<ArticulatedLegProps> = ({
  x,
  y,
  hipAngle,
  kneeAngle,
  legColor,
  skinColor,
  accentColor,
  ink,
  isWoman,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${hipAngle})`}>
      {/* Thigh (Hip -> Knee) */}
      <path
        d="M -16 -6 L 16 -6 L 13 68 L -13 68 Z"
        fill={legColor}
        stroke={ink}
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="68" r="12" fill={legColor} stroke={ink} strokeWidth="2.8" />

      {/* Calf + Ankle + Foot/Sandal (Knee Joint) */}
      <g transform={`translate(0, 68) rotate(${kneeAngle})`}>
        <path
          d="M -12 0 L 12 0 L 8 64 L -8 64 Z"
          fill={legColor}
          stroke={ink}
          strokeWidth="3.3"
          strokeLinejoin="round"
        />
        {isWoman && (
          <rect x="-10" y="54" width="20" height="7" fill={accentColor} stroke={ink} strokeWidth="2" />
        )}
        {/* Ankle + Foot + Sandal */}
        <g transform="translate(0, 64)">
          <rect x="-7" y="0" width="14" height="10" fill={skinColor} stroke={ink} strokeWidth="2.5" />
          <path
            d="M -10 10 L 24 10 Q 30 10 30 16 Q 30 21 22 21 L -12 21 Q -16 21 -16 15 Q -16 10 -10 10 Z"
            fill={skinColor}
            stroke={ink}
            strokeWidth="2.8"
          />
          <rect x="-15" y="18" width="44" height="5" rx="2" fill="#5C3A1B" stroke={ink} strokeWidth="2" />
          <path d="M -2 18 L 10 11" stroke="#5C3A1B" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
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

  const walkOffsetX = isWalking ? ((localFrame * 1.9) % 480) - 130 : 0;
  const strideAngle = isWalking ? Math.sin(localFrame * 0.24) * 18 : 0;
  const stepBounce = isWalking ? Math.abs(Math.sin(localFrame * 0.24)) * 6 : 0;

  const breathe = Math.sin(localFrame * 0.12) * 2.2;
  const talkBob = activelySpeaking ? Math.sin(localFrame * 0.42) * 3.0 + breathe : breathe;
  const headTilt = activelySpeaking
    ? Math.sin(localFrame * 0.24) * 2.2
    : actor.action === "distress_sit"
    ? 7
    : 0;

  const blinkCycle = localFrame % 110;
  const isBlinking = blinkCycle > 104;

  const syllableWave = activelySpeaking ? Math.abs(Math.sin(localFrame * 0.65)) : 0;
  const mouthOpen = activelySpeaking ? 1.5 + syllableWave * 5.0 : 0;

  // Articulated arm angles (0 deg = +X right, 90 deg = +Y down)
  const rightShoulder =
    actor.action === "stir_pot"
      ? 36 + Math.sin(localFrame * 0.34) * 14
      : actor.action === "hold_phone"
      ? -12
      : actor.action === "distress_sit"
      ? 52
      : actor.action === "handover_cash"
      ? 18
      : activelySpeaking
      ? 56 + Math.sin(localFrame * 0.3) * 12
      : 84;

  const rightElbow =
    actor.action === "stir_pot"
      ? -24 + Math.cos(localFrame * 0.34) * 14
      : actor.action === "hold_phone"
      ? -58
      : actor.action === "distress_sit"
      ? -36
      : actor.action === "handover_cash"
      ? -12
      : activelySpeaking
      ? -28 + Math.sin(localFrame * 0.32) * 14
      : -12;

  const leftShoulder =
    actor.action === "distress_sit"
      ? 68
      : actor.action === "carry_bricks"
      ? 142
      : activelySpeaking
      ? 92 + Math.cos(localFrame * 0.22) * 5
      : 96;

  const leftElbow =
    actor.action === "distress_sit"
      ? -44
      : actor.action === "carry_bricks"
      ? -32
      : 10;

  // Seated vs Standing Leg Angles (0 deg = +Y straight down; negative = forward)
  const leftHip = isSitting ? -78 : strideAngle;
  const leftKnee = isSitting ? 78 : Math.max(0, -strideAngle * 0.6);
  const rightHip = isSitting ? -74 : -strideAngle;
  const rightKnee = isSitting ? 74 : Math.max(0, strideAngle * 0.6);

  const flipX = actor.facing === "left" ? -1 : 1;
  const genderScale = app.gender === "woman" ? 0.92 : 1.0;
  const scale = Math.max(0.1, (actor.scale ?? 1.0) * genderScale);
  const ink = "#231815";

  const rightProp =
    actor.action === "stir_pot" ? (
      <g transform="translate(18, 0)">
        <line x1="0" y1="0" x2="46" y2="36" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="50" cy="40" rx="12" ry="7" fill="#92400E" stroke={ink} strokeWidth="2.5" />
      </g>
    ) : actor.action === "hold_phone" ? (
      <rect x="14" y="-22" width="16" height="30" rx="4" fill="#111827" stroke="#64748B" strokeWidth="2" />
    ) : actor.action === "handover_cash" ? (
      <g transform="translate(14, -14)">
        <rect x="0" y="0" width="46" height="22" rx="3" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
        <rect x="17" y="0" width="10" height="22" fill="#FEF08A" />
      </g>
    ) : null;

  return (
    <g transform={`translate(${actor.x + walkOffsetX}, ${actor.y - stepBounce}) scale(${scale})`}>
      <g transform={`scale(${flipX}, 1)`}>
        {/* Ground Shadow */}
        <ellipse cx="0" cy="14" rx="74" ry="12" fill="rgba(15, 23, 42, 0.24)" />

        {/* Bench Seat when Sitting (feet rest cleanly at y = 0) */}
        {isSitting && (
          <g>
            <rect x="-86" y="-68" width="172" height="16" rx="6" fill="#8B5A2B" stroke={ink} strokeWidth="3.5" />
            <rect x="-72" y="-52" width="13" height="66" fill="#5C3A1B" stroke={ink} strokeWidth="3" />
            <rect x="59" y="-52" width="13" height="66" fill="#5C3A1B" stroke={ink} strokeWidth="3" />
          </g>
        )}

        {/* Articulated Legs */}
        {isSitting ? (
          <g>
            <ArticulatedLeg
              x={-22}
              y={-76}
              hipAngle={leftHip}
              kneeAngle={leftKnee}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={app.gender === "woman"}
            />
            <ArticulatedLeg
              x={22}
              y={-76}
              hipAngle={rightHip}
              kneeAngle={rightKnee}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={app.gender === "woman"}
            />
          </g>
        ) : app.gender === "woman" ? (
          <g>
            <ArticulatedLeg
              x={-20}
              y={-158}
              hipAngle={0}
              kneeAngle={0}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={true}
            />
            <ArticulatedLeg
              x={20}
              y={-158}
              hipAngle={0}
              kneeAngle={0}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={true}
            />
            {/* Saree Skirt Overlay with Pleats & Gold Border */}
            <path
              d="M -52 -172 L 52 -172 L 62 -22 L -62 -22 Z"
              fill={app.bottom}
              stroke={ink}
              strokeWidth="3.5"
            />
            <path
              d="M -18 -170 L -24 -24 M 0 -170 L 0 -24 M 18 -170 L 24 -24"
              stroke={app.topShadow}
              strokeWidth="3"
            />
            <rect x="-61" y="-36" width="122" height="14" fill={app.accent} stroke={ink} strokeWidth="3" />
          </g>
        ) : (
          <g>
            <ArticulatedLeg
              x={-24}
              y={-158}
              hipAngle={leftHip}
              kneeAngle={leftKnee}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={false}
            />
            <ArticulatedLeg
              x={24}
              y={-158}
              hipAngle={rightHip}
              kneeAngle={rightKnee}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={false}
            />
            {app.role === "mohan" && (
              <path
                d="M -16 -170 L 16 -170 L 10 -54 L 0 -42 L -10 -54 Z"
                fill={app.bottom}
                stroke={ink}
                strokeWidth="3"
              />
            )}
          </g>
        )}

        {/* Torso + Articulated Arms + Head */}
        <g transform={`translate(0, ${talkBob})`}>
          <ArticulatedArm
            x={-48}
            y={isSitting ? -206 : -308}
            shoulderAngle={leftShoulder}
            elbowAngle={leftElbow}
            sleeveColor={app.sleeve}
            skinColor={app.skin}
            ink={ink}
            showBangles={app.gender === "woman"}
            bareForearm={app.gender === "woman" || app.role === "mukul"}
          />

          {/* Main Torso */}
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

          {app.gender === "woman" ? (
            <g>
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

          <ArticulatedArm
            x={48}
            y={isSitting ? -206 : -308}
            shoulderAngle={rightShoulder}
            elbowAngle={rightElbow}
            sleeveColor={app.sleeve}
            skinColor={app.skin}
            ink={ink}
            showBangles={app.gender === "woman"}
            bareForearm={app.gender === "woman" || app.role === "mukul"}
            prop={rightProp}
          />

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
            <rect x="-15" y="34" width="30" height="26" rx="8" fill={app.skin} stroke={ink} strokeWidth="3.5" />
            <path d="M -14 38 Q 0 48 14 38 L 14 48 Q 0 56 -14 48 Z" fill={app.skinShadow} />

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

            <ellipse cx="-42" cy="4" rx="8" ry="14" fill={app.skin} stroke={ink} strokeWidth="3" />
            <ellipse cx="42" cy="4" rx="8" ry="14" fill={app.skin} stroke={ink} strokeWidth="3" />
            {app.gender === "woman" && (
              <g>
                <circle cx="-42" cy="14" r="4.5" fill="#FACC15" stroke={ink} strokeWidth="2" />
                <circle cx="42" cy="14" r="4.5" fill="#FACC15" stroke={ink} strokeWidth="2" />
              </g>
            )}

            <path
              d="M -41 -14 C -43 -46 -22 -54 0 -54 C 22 -54 43 -46 41 -14 C 40 16 26 44 0 47 C -26 44 -40 16 -41 -14 Z"
              fill={app.skin}
              stroke={ink}
              strokeWidth="3.5"
            />

            <path
              d="M -28 24 Q 0 42 28 24 Q 16 44 0 45 Q -16 44 -28 24 Z"
              fill={app.skinShadow}
              opacity="0.45"
            />

            {app.gender === "woman" ? (
              <g>
                <path
                  d="M -41 -12 C -40 -44 -18 -54 0 -54 C 18 -54 40 -44 41 -12 C 26 -30 8 -34 0 -26 C -8 -34 -26 -30 -41 -12 Z"
                  fill={app.hair}
                  stroke={ink}
                  strokeWidth="3"
                />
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

            {app.wrinkles && (
              <g stroke={app.skinShadow} strokeWidth="2" fill="none" strokeLinecap="round">
                <path d="M -18 -30 Q 0 -33 18 -30" />
                <path d="M -14 -24 Q 0 -26 14 -24" />
              </g>
            )}

            {app.bindi && <circle cx="0" cy="-19" r="3.8" fill="#DC2626" />}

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

            {isBlinking ? (
              <g stroke={ink} strokeWidth="3" strokeLinecap="round">
                <path d="M -25 -6 Q -17 -2 -9 -6" fill="none" />
                <path d="M 9 -6 Q 17 -2 25 -6" fill="none" />
              </g>
            ) : (
              <g>
                <ellipse cx="-17" cy="-6" rx="8" ry="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
                <circle cx="-16" cy="-6" r="4.2" fill="#231815" />
                <circle cx="-14.5" cy="-7.5" r="1.4" fill="#FFFFFF" />

                <ellipse cx="17" cy="-6" rx="8" ry="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
                <circle cx="18" cy="-6" r="4.2" fill="#231815" />
                <circle cx="19.5" cy="-7.5" r="1.4" fill="#FFFFFF" />
              </g>
            )}

            <path
              d="M -2 -4 L -4 11 Q 0 15 5 11"
              stroke={ink}
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
            />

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

            {app.mustache && (
              <path
                d="M -21 20 Q -9 12 0 17 Q 9 12 21 20 Q 10 23 0 19 Q -10 23 -21 20 Z"
                fill={app.role === "mohan" ? "#F8FAFC" : app.hair}
                stroke={ink}
                strokeWidth="2.2"
              />
            )}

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

const IntroScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 18, INTRO_FRAMES - 18, INTRO_FRAMES],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scale = interpolate(frame, [0, INTRO_FRAMES], [0.96, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #451A03 0%, #1C1917 65%, #090D16 100%)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          textAlign: "center",
          padding: "48px 72px",
          borderRadius: 28,
          border: "3px solid #F59E0B",
          backgroundColor: "rgba(9, 13, 22, 0.78)",
          fontFamily: "'Noto Sans Devanagari', sans-serif",
          maxWidth: 1280,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 4, color: "#FBBF24", marginBottom: 12 }}>
          BROZ TOON प्रस्तुत करता है
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
          पाँच बहुओं की समझदारी
        </div>
        <div style={{ fontSize: 26, color: "#FDE68A", marginTop: 14 }}>
          एकता, परिश्रम और परंपरागत ज्ञान की प्रेरणादायक हिंदी कहानी
        </div>
      </div>
    </AbsoluteFill>
  );
};

const OutroScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 18, OUTRO_FRAMES - 24, OUTRO_FRAMES],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #14532D 0%, #0F172A 65%, #090D16 100%)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "46px 68px",
          borderRadius: 28,
          border: "3px solid #4ADE80",
          backgroundColor: "rgba(9, 13, 22, 0.84)",
          fontFamily: "'Noto Sans Devanagari', sans-serif",
          maxWidth: 1320,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 800, color: "#4ADE80", marginBottom: 10 }}>
          कहानी की सीख
        </div>
        <div style={{ fontSize: 42, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.35 }}>
          एकता, परिश्रम और परंपरागत ज्ञान से बड़ी से बड़ी मुश्किल को भी जीता जा सकता है।
        </div>
        <div style={{ fontSize: 24, color: "#FBBF24", marginTop: 26, fontWeight: 700 }}>
          BROZ TOON • देखने के लिए धन्यवाद!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BeatRenderer: React.FC<{
  beat: ComputedBeat;
  totalBeats: number;
  hasVoiceover: boolean;
}> = ({ beat, totalBeats, hasVoiceover }) => {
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
        <SceneBackdrop location={beat.location} beatId={beat.id} localFrame={localFrame} />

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
            Scene {beat.id}/{totalBeats}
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

  const { beats, outroStartFrame, totalFrames } = buildComputedBeats(durations);

  return (
    <AbsoluteFill style={{ backgroundColor: "#090D16" }}>
      <Sequence from={0} durationInFrames={INTRO_FRAMES}>
        <IntroScreen />
      </Sequence>

      {beats.map((beat) => (
        <Sequence
          key={beat.id}
          from={beat.startFrame}
          durationInFrames={beat.durationInFrames}
        >
          <BeatRenderer
            beat={beat}
            totalBeats={beats.length}
            hasVoiceover={hasVoiceover}
          />
        </Sequence>
      ))}

      <Sequence from={outroStartFrame} durationInFrames={totalFrames - outroStartFrame}>
        <OutroScreen />
      </Sequence>
    </AbsoluteFill>
  );
};

export default FiveBahusStory;
