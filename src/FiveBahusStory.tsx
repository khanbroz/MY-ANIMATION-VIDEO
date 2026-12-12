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
export const INTRO_FRAMES = 105;
export const OUTRO_FRAMES = 135;
export const FALLBACK_TOTAL_FRAMES = 9600;

export type LocationId =
  | "courtyard_tulsi"
  | "well_neem"
  | "baithak_room"
  | "farm_threshing"
  | "storeroom_potali";

export type CharacterRole =
  | "sumitra"
  | "meera"
  | "rahul"
  | "hariram"
  | "pooja"
  | "kaki"
  | "vaidya";

export type GenderType = "elder_man" | "man" | "woman";

export type ActionType =
  | "stand_talk"
  | "sit_talk"
  | "interrupt_talk"
  | "work_chore"
  | "hold_payal"
  | "hold_potali"
  | "distress_sit"
  | "calm_guide";

export interface ActorSpec {
  role: CharacterRole;
  name: string;
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
  action: ActionType;
  isSpeaking?: boolean;
  isAngry?: boolean;
  isSad?: boolean;
  isInterrupting?: boolean;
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
    fallbackSeconds: 12,
    location: "courtyard_tulsi",
    titleTag: "भोर का आँगन और पहली कसौटी",
    speaker: "सुमित्रा देवी",
    subtitle:
      "अरी मीरा! सूरज सिर पर चढ़ने का इंतज़ार कर रही है क्या? गाय का गोबर कब उठेगा, पानी कब भरा जाएगा और मेरी चाय कब बनेगी?",
    cameraZoom: [1.0, 1.05],
    cameraPanX: [-16, 12],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 520, y: 895, scale: 1.02, facing: "right", action: "interrupt_talk", isSpeaking: true, isAngry: true, isInterrupting: true },
      { role: "meera", name: "मीरा", x: 1080, y: 895, scale: 1.0, facing: "left", action: "work_chore", isSpeaking: false, isSad: true },
      { role: "hariram", name: "हरिराम जी", x: 1520, y: 895, scale: 1.0, facing: "left", action: "calm_guide", isSpeaking: false },
    ],
  },
  {
    id: 2,
    fallbackSeconds: 11,
    location: "courtyard_tulsi",
    titleTag: "चाँदी की पायल पर तंज",
    speaker: "पूजा",
    subtitle:
      "माँ, भाभी की पायल देखो। कितनी चमक रही है। लगता है मायके वालों ने बहुत दिखावा किया है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [12, -14],
    actors: [
      { role: "pooja", name: "पूजा", x: 640, y: 895, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: true, isAngry: true },
      { role: "sumitra", name: "सुमित्रा देवी", x: 1040, y: 895, scale: 1.02, facing: "right", action: "interrupt_talk", isSpeaking: false, isAngry: true, isInterrupting: true },
      { role: "meera", name: "मीरा", x: 1460, y: 895, scale: 1.0, facing: "left", action: "hold_payal", isSpeaking: false, isSad: true },
    ],
  },
  {
    id: 3,
    fallbackSeconds: 11,
    location: "baithak_room",
    titleTag: "मेहमानों के सामने अपमान",
    speaker: "सुमित्रा देवी",
    subtitle:
      "क्या करें बहनजी, आजकल की लड़कियों को चूल्हे-चौके का सलीका ही नहीं सिखाया जाता। नमक थोड़ा तेज़ हो गया है, माफ़ करना।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [-12, 14],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 580, y: 895, scale: 1.02, facing: "right", action: "interrupt_talk", isSpeaking: true, isAngry: true, isInterrupting: true },
      { role: "meera", name: "मीरा", x: 1080, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isSad: true },
      { role: "hariram", name: "हरिराम जी", x: 1520, y: 895, scale: 1.0, facing: "left", action: "calm_guide", isSpeaking: false },
    ],
  },
  {
    id: 4,
    fallbackSeconds: 11,
    location: "baithak_room",
    titleTag: "राहुल की उलझन",
    speaker: "मीरा",
    subtitle:
      "राहुल, क्या मैं सच में इतनी बुरी हूँ? मैं सुबह से शाम तक खटती हूँ, फिर भी माँ जी को हर बात में कमी क्यों दिखती है?",
    cameraZoom: [1.01, 1.05],
    cameraPanX: [10, -10],
    actors: [
      { role: "meera", name: "मीरा", x: 640, y: 895, scale: 1.0, facing: "right", action: "distress_sit", isSpeaking: true, isSad: true },
      { role: "rahul", name: "राहुल", x: 1220, y: 895, scale: 1.0, facing: "left", action: "sit_talk", isSpeaking: false, isSad: true },
    ],
  },
  {
    id: 5,
    fallbackSeconds: 11,
    location: "courtyard_tulsi",
    titleTag: "माँ का भावनात्मक खेल",
    speaker: "सुमित्रा देवी",
    subtitle:
      "हाय राम! जिस बेटे को नौ महीने कोख में रखा, आज वह बीवी के पीछे माँ को पराया समझ रहा है।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-14, 10],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 620, y: 895, scale: 1.03, facing: "right", action: "interrupt_talk", isSpeaking: true, isAngry: true, isInterrupting: true },
      { role: "rahul", name: "राहुल", x: 1240, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isSad: true },
    ],
  },
  {
    id: 6,
    fallbackSeconds: 11,
    location: "farm_threshing",
    titleTag: "फसल और झूठा आरोप",
    speaker: "सुमित्रा देवी",
    subtitle:
      "ज़रूर मीरा ने अपने मायके भिजवाया होगा! कल ही उसका भाई गाँव के रास्ते दिखा था।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-18, 16],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 520, y: 895, scale: 1.02, facing: "right", action: "interrupt_talk", isSpeaking: true, isAngry: true, isInterrupting: true },
      { role: "meera", name: "मीरा", x: 1000, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isSad: true },
      { role: "hariram", name: "हरिराम जी", x: 1460, y: 895, scale: 1.0, facing: "left", action: "calm_guide", isSpeaking: false },
    ],
  },
  {
    id: 7,
    fallbackSeconds: 10,
    location: "baithak_room",
    titleTag: "तलाशी का अपमान",
    speaker: "मीरा",
    subtitle:
      "माँ जी, यह मेरी माँ की चिट्ठी है... और यह मेरी पायल है। इसमें घर का कुछ नहीं है।",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "meera", name: "मीरा", x: 660, y: 895, scale: 1.0, facing: "right", action: "hold_payal", isSpeaking: true, isSad: true },
      { role: "sumitra", name: "सुमित्रा देवी", x: 1220, y: 895, scale: 1.02, facing: "left", action: "interrupt_talk", isSpeaking: false, isAngry: true, isInterrupting: true },
    ],
  },
  {
    id: 8,
    fallbackSeconds: 10,
    location: "well_neem",
    titleTag: "रामवती काकी का सहारा",
    speaker: "रामवती काकी",
    subtitle:
      "सुन बेटी, झुकना अच्छा है, पर इतना मत झुको कि रीढ़ ही टूट जाए। सच देर से सही, पर सामने ज़रूर आता है।",
    cameraZoom: [1.01, 1.05],
    cameraPanX: [-12, 12],
    actors: [
      { role: "kaki", name: "रामवती काकी", x: 660, y: 895, scale: 0.98, facing: "right", action: "calm_guide", isSpeaking: true },
      { role: "meera", name: "मीरा", x: 1240, y: 895, scale: 1.0, facing: "left", action: "work_chore", isSpeaking: false, isSad: true },
    ],
  },
  {
    id: 9,
    fallbackSeconds: 10,
    location: "courtyard_tulsi",
    titleTag: "हरिराम जी की चिंता",
    speaker: "हरिराम जी",
    subtitle:
      "आ बेटी। तेरे दुख का मुझे एहसास है। बस थोड़ा धैर्य रख, हर रात के बाद सुबह होती है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [10, -10],
    actors: [
      { role: "hariram", name: "हरिराम जी", x: 680, y: 895, scale: 1.0, facing: "right", action: "calm_guide", isSpeaking: true },
      { role: "meera", name: "मीरा", x: 1240, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isSad: true },
    ],
  },
  {
    id: 10,
    fallbackSeconds: 11,
    location: "storeroom_potali",
    titleTag: "गायब पोटली का राज़",
    speaker: "हरिराम जी",
    subtitle:
      "यह क्या है? यह तो वही पोटली है... और यह दुपट्टा किसका है? असली खेल तो भीतर खेला गया था।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [-14, 14],
    actors: [
      { role: "hariram", name: "हरिराम जी", x: 560, y: 895, scale: 1.02, facing: "right", action: "hold_potali", isSpeaking: true },
      { role: "rahul", name: "राहुल", x: 1040, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "meera", name: "मीरा", x: 1460, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isSad: true },
    ],
  },
  {
    id: 11,
    fallbackSeconds: 11,
    location: "courtyard_tulsi",
    titleTag: "सच्चाई सामने आती है",
    speaker: "सुमित्रा देवी",
    subtitle:
      "अरे तो क्या हुआ? लड़की है, नादानी हो गई। बहू को इतना बड़ा मुद्दा बनाने की क्या ज़रूरत थी?",
    cameraZoom: [1.03, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 560, y: 895, scale: 1.02, facing: "right", action: "interrupt_talk", isSpeaking: true, isAngry: true, isInterrupting: true },
      { role: "pooja", name: "पूजा", x: 1020, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isSad: true },
      { role: "rahul", name: "राहुल", x: 1440, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false, isAngry: true },
    ],
  },
  {
    id: 12,
    fallbackSeconds: 10,
    location: "baithak_room",
    titleTag: "बीमार होने का नाटक",
    speaker: "सुमित्रा देवी",
    subtitle:
      "आह... मेरा सिर फटा जा रहा है... मीरा से कह दे कि मेरे पैर दबाए और काढ़ा बना लाए।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-10, 10],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 660, y: 895, scale: 1.02, facing: "right", action: "distress_sit", isSpeaking: true, isAngry: true },
      { role: "meera", name: "मीरा", x: 1240, y: 895, scale: 1.0, facing: "left", action: "work_chore", isSpeaking: false },
    ],
  },
  {
    id: 13,
    fallbackSeconds: 10,
    location: "courtyard_tulsi",
    titleTag: "वैद्य जी का खुलासा",
    speaker: "वैद्य जी",
    subtitle:
      "माताजी, आपको कोई जानलेवा रोग नहीं है। बस ज़्यादा गुस्सा और चिंता छोड़ दीजिए, शांति की ज़रूरत है।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-12, 12],
    actors: [
      { role: "vaidya", name: "वैद्य जी", x: 640, y: 895, scale: 1.0, facing: "right", action: "calm_guide", isSpeaking: true },
      { role: "sumitra", name: "सुमित्रा देवी", x: 1220, y: 895, scale: 1.02, facing: "left", action: "sit_talk", isSpeaking: false, isAngry: true },
    ],
  },
  {
    id: 14,
    fallbackSeconds: 11,
    location: "baithak_room",
    titleTag: "ज़मीन और कर्ज़ का संकट",
    speaker: "मीरा",
    subtitle:
      "बाबूजी, मैंने जो थोड़े-थोड़े पैसे और मायके के गहने संभालकर रखे थे, वे ज़रूरत पड़ने पर काम आ सकते हैं।",
    cameraZoom: [1.02, 1.07],
    cameraPanX: [12, -12],
    actors: [
      { role: "meera", name: "मीरा", x: 620, y: 895, scale: 1.0, facing: "right", action: "hold_payal", isSpeaking: true },
      { role: "hariram", name: "हरिराम जी", x: 1120, y: 895, scale: 1.0, facing: "left", action: "calm_guide", isSpeaking: false },
      { role: "rahul", name: "राहुल", x: 1480, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 15,
    fallbackSeconds: 11,
    location: "courtyard_tulsi",
    titleTag: "Climax: ज़िद बनाम एकता",
    speaker: "हरिराम जी",
    subtitle:
      "सुमित्रा, आज बस कर! मीरा ने हर बार तेरी डांट सहीं, और आज जब तू मुसीबत में है तो वही आगे खड़ी है।",
    cameraZoom: [1.03, 1.08],
    cameraPanX: [-14, 12],
    actors: [
      { role: "hariram", name: "हरिराम जी", x: 520, y: 895, scale: 1.02, facing: "right", action: "calm_guide", isSpeaking: true },
      { role: "sumitra", name: "सुमित्रा देवी", x: 980, y: 895, scale: 1.02, facing: "left", action: "interrupt_talk", isSpeaking: false, isAngry: true, isInterrupting: true },
      { role: "rahul", name: "राहुल", x: 1360, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 16,
    fallbackSeconds: 10,
    location: "courtyard_tulsi",
    titleTag: "हृदय परिवर्तन और पश्चाताप",
    speaker: "सुमित्रा देवी",
    subtitle:
      "मीरा... बेटा... मैंने तेरे साथ बहुत बुरा किया। आज से यह घर तेरा भी उतना ही है जितना मेरा।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [10, -10],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 680, y: 895, scale: 1.02, facing: "right", action: "stand_talk", isSpeaking: true, isSad: true },
      { role: "meera", name: "मीरा", x: 1220, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 17,
    fallbackSeconds: 10,
    location: "courtyard_tulsi",
    titleTag: "बदलते रिश्ते और क्षमा",
    speaker: "पूजा",
    subtitle:
      "भाभी, मुझे माफ़ कर दो। मैंने नादानी और जलन में तुम्हें बहुत परेशान किया।",
    cameraZoom: [1.02, 1.06],
    cameraPanX: [-10, 12],
    actors: [
      { role: "pooja", name: "पूजा", x: 560, y: 895, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: true, isSad: true },
      { role: "meera", name: "मीरा", x: 1020, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "rahul", name: "राहुल", x: 1420, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
    ],
  },
  {
    id: 18,
    fallbackSeconds: 11,
    location: "courtyard_tulsi",
    titleTag: "पायल की नई छनक",
    speaker: "सुमित्रा देवी",
    subtitle:
      "ले बेटा, आज से यह पायल पूरे घर में गूँजेगी। तेरे कदमों से इस घर में बरकत आई है।",
    cameraZoom: [1.04, 1.01],
    cameraPanX: [0, 0],
    actors: [
      { role: "sumitra", name: "सुमित्रा देवी", x: 460, y: 895, scale: 1.02, facing: "right", action: "hold_payal", isSpeaking: true },
      { role: "meera", name: "मीरा", x: 840, y: 895, scale: 1.0, facing: "right", action: "stand_talk", isSpeaking: false },
      { role: "rahul", name: "राहुल", x: 1200, y: 895, scale: 1.0, facing: "left", action: "stand_talk", isSpeaking: false },
      { role: "hariram", name: "हरिराम जी", x: 1520, y: 895, scale: 1.0, facing: "left", action: "calm_guide", isSpeaking: false },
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
  const sway = Math.sin(localFrame * 0.08) * 5;
  const alt = beatId % 2 === 0;

  if (location === "courtyard_tulsi") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="aanganWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="65%" stopColor="#F5C27B" />
            <stop offset="100%" stopColor="#DDA15E" />
          </linearGradient>
          <linearGradient id="aanganFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BC6C25" />
            <stop offset="100%" stopColor="#8A4B16" />
          </linearGradient>
          <radialGradient id="sunBeam" cx="78%" cy="22%" r="48%">
            <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1920" height="760" fill="url(#aanganWall)" />
        <ellipse cx="1480" cy="240" rx="680" ry="380" fill="url(#sunBeam)" />

        {/* Veranda Pillars & Arched Back wall */}
        <rect x="150" y="140" width="38" height="620" rx="6" fill="#78350F" stroke="#231815" strokeWidth="3.5" />
        <rect x="1730" y="140" width="38" height="620" rx="6" fill="#78350F" stroke="#231815" strokeWidth="3.5" />
        <rect x="120" y="120" width="1680" height="32" rx="6" fill="#92400E" stroke="#231815" strokeWidth="3.5" />

        {/* Clay Pot / Water Matka Stand */}
        <rect x="250" y="655" width="140" height="105" rx="8" fill="#6D3B1E" stroke="#231815" strokeWidth="3" />
        <ellipse cx="320" cy="615" rx="44" ry="42" fill="#C2410C" stroke="#231815" strokeWidth="3" />

        {/* Tulsi Chaura in Midground */}
        <g transform="translate(1480, 620)">
          <rect x="-78" y="30" width="156" height="110" rx="8" fill="#E7E5E4" stroke="#231815" strokeWidth="3.5" />
          <rect x="-56" y="10" width="112" height="24" rx="5" fill="#D6D3D1" stroke="#231815" strokeWidth="3" />
          <g transform={`rotate(${sway * 0.4}, 0, 10)`}>
            <ellipse cx="0" cy="-22" rx="36" ry="42" fill="#15803D" stroke="#231815" strokeWidth="3" />
            <ellipse cx="-20" cy="-12" rx="22" ry="28" fill="#16A34A" stroke="#231815" strokeWidth="2.5" />
            <ellipse cx="20" cy="-12" rx="22" ry="28" fill="#16A34A" stroke="#231815" strokeWidth="2.5" />
          </g>
        </g>

        {/* Ground Floor + Soft Shadows */}
        <rect x="0" y="760" width="1920" height="320" fill="url(#aanganFloor)" stroke="#231815" strokeWidth="4" />
        <rect x="220" y="830" width="1480" height="145" rx="16" fill={alt ? "#B45309" : "#9A3412"} opacity="0.35" />
      </svg>
    );
  }

  if (location === "well_neem") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="skyNeem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#ECFCCB" />
          </linearGradient>
        </defs>
        <rect width="1920" height="720" fill="url(#skyNeem)" />
        {/* Distant Village Trees */}
        <circle cx="240" cy="480" r="150" fill="#4D7C0F" opacity="0.7" />
        <circle cx="1680" cy="460" r="170" fill="#4D7C0F" opacity="0.7" />

        {/* Large Neem Tree Trunk & Canopy */}
        <rect x="1390" y="340" width="56" height="410" rx="10" fill="#5C3A1B" stroke="#231815" strokeWidth="3.5" />
        <g transform={`translate(1418, 250) rotate(${sway * 0.3})`}>
          <circle cx="0" cy="0" r="165" fill="#15803D" stroke="#231815" strokeWidth="3.5" />
          <circle cx="-115" cy="45" r="115" fill="#16A34A" stroke="#231815" strokeWidth="3" />
          <circle cx="115" cy="40" r="115" fill="#16A34A" stroke="#231815" strokeWidth="3" />
        </g>

        {/* Stone Village Well (Kuwan) */}
        <rect x="330" y="560" width="230" height="165" rx="14" fill="#9CA3AF" stroke="#231815" strokeWidth="3.5" />
        <ellipse cx="445" cy="560" rx="115" ry="26" fill="#6B7280" stroke="#231815" strokeWidth="3.5" />
        <ellipse cx="445" cy="560" rx="76" ry="15" fill="#1E293B" />
        <rect x="355" y="405" width="16" height="155" fill="#78350F" stroke="#231815" strokeWidth="3" />
        <rect x="519" y="405" width="16" height="155" fill="#78350F" stroke="#231815" strokeWidth="3" />
        <rect x="342" y="392" width="206" height="18" rx="4" fill="#92400E" stroke="#231815" strokeWidth="3" />

        <rect x="0" y="720" width="1920" height="360" fill="#84CC16" stroke="#231815" strokeWidth="4" />
        <path d="M 0 830 Q 960 790 1920 845 L 1920 1080 L 0 1080 Z" fill="#D6D3D1" opacity="0.6" />
      </svg>
    );
  }

  if (location === "farm_threshing") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="farmSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#FEF3C7" />
          </linearGradient>
        </defs>
        <rect width="1920" height="690" fill="url(#farmSky)" />
        {/* Golden Crop Field */}
        <path d="M 0 510 Q 640 450 1280 515 T 1920 495 L 1920 695 L 0 695 Z" fill="#EAB308" stroke="#231815" strokeWidth="3" />
        {/* Harvested Grain Sacks & Bundles */}
        <ellipse cx="320" cy="680" rx="85" ry="42" fill="#CA8A04" stroke="#231815" strokeWidth="3" />
        <ellipse cx="1620" cy="675" rx="95" ry="46" fill="#D97706" stroke="#231815" strokeWidth="3" />
        {/* Dry Herb / Spice Mats */}
        <rect x="240" y="785" width="380" height="68" rx="8" fill="#FEF08A" stroke="#231815" strokeWidth="3" />
        <circle cx="340" cy="818" r="24" fill="#DC2626" stroke="#231815" strokeWidth="2.5" />
        <circle cx="440" cy="818" r="24" fill="#15803D" stroke="#231815" strokeWidth="2.5" />
        <circle cx="530" cy="818" r="24" fill="#B45309" stroke="#231815" strokeWidth="2.5" />

        <rect x="0" y="690" width="1920" height="390" fill="#A8A29E" stroke="#231815" strokeWidth="4" />
      </svg>
    );
  }

  if (location === "storeroom_potali") {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
        <defs>
          <linearGradient id="storeWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78716C" />
            <stop offset="100%" stopColor="#57534E" />
          </linearGradient>
        </defs>
        <rect width="1920" height="820" fill="url(#storeWall)" />
        {/* Wooden Shelves & Old Trunk */}
        <rect x="180" y="290" width="520" height="22" fill="#451A03" stroke="#231815" strokeWidth="3" />
        <rect x="240" y="210" width="84" height="80" rx="12" fill="#92400E" stroke="#231815" strokeWidth="3" />
        <rect x="360" y="200" width="76" height="90" rx="8" fill="#78350F" stroke="#231815" strokeWidth="3" />
        {/* Trunk & Revealed Potali + Dupatta */}
        <rect x="1280" y="640" width="320" height="165" rx="12" fill="#78350F" stroke="#231815" strokeWidth="3.5" />
        <ellipse cx="1440" cy="628" rx="56" ry="34" fill="#FDE68A" stroke="#231815" strokeWidth="3" />
        <path d="M 1365 640 L 1515 640 L 1535 675 L 1345 675 Z" fill="#EC4899" stroke="#231815" strokeWidth="3" />
        <rect x="0" y="820" width="1920" height="260" fill="#44403C" stroke="#231815" strokeWidth="4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", position: "absolute" }}>
      <defs>
        <linearGradient id="baithakWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>
      <rect width="1920" height="820" fill="url(#baithakWall)" />
      {/* Window & Warm Light */}
      <rect x="1340" y="165" width="320" height="250" rx="8" fill="#7DD3FC" stroke="#78350F" strokeWidth="10" />
      <line x1="1500" y1="165" x2="1500" y2="415" stroke="#78350F" strokeWidth="8" />
      <line x1="1340" y1="290" x2="1660" y2="290" stroke="#78350F" strokeWidth="8" />

      {/* Wooden Almirah / Shelf */}
      <rect x="210" y="275" width="460" height="22" rx="4" fill="#78350F" stroke="#231815" strokeWidth="3" />
      <rect x="265" y="195" width="76" height="80" rx="4" fill="#B91C1C" stroke="#231815" strokeWidth="3" />
      <rect x="375" y="205" width="68" height="70" rx="10" fill="#B45309" stroke="#231815" strokeWidth="3" />
      <rect x="470" y="198" width="68" height="77" rx="10" fill="#15803D" stroke="#231815" strokeWidth="3" />

      <rect x="0" y="820" width="1920" height="260" fill="#D6D3D1" stroke="#231815" strokeWidth="4" />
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
  palluOverHead: boolean;
  bindi: boolean;
  mustache: boolean;
  wrinkles: boolean;
}

const getRoleAppearance = (role: CharacterRole): RoleAppearance => {
  switch (role) {
    case "sumitra":
      return {
        gender: "woman",
        skin: "#DF9F70",
        skinShadow: "#B87749",
        hair: "#374151",
        top: "#991B1B",
        topShadow: "#7F1D1D",
        sleeve: "#881337",
        bottom: "#991B1B",
        accent: "#FACC15",
        gamchha: false,
        palluOverHead: true,
        bindi: true,
        mustache: false,
        wrinkles: true,
      };
    case "meera":
      return {
        gender: "woman",
        skin: "#EAB78E",
        skinShadow: "#C99168",
        hair: "#1C1917",
        top: "#0F766E",
        topShadow: "#115E59",
        sleeve: "#0D9488",
        bottom: "#0F766E",
        accent: "#FDE047",
        gamchha: false,
        palluOverHead: true,
        bindi: true,
        mustache: false,
        wrinkles: false,
      };
    case "rahul":
      return {
        gender: "man",
        skin: "#DF9F70",
        skinShadow: "#BC7B4D",
        hair: "#1F1D20",
        top: "#60A5FA",
        topShadow: "#3B82F6",
        sleeve: "#60A5FA",
        bottom: "#E7E5E4",
        accent: "#78350F",
        gamchha: false,
        palluOverHead: false,
        bindi: false,
        mustache: true,
        wrinkles: false,
      };
    case "hariram":
      return {
        gender: "elder_man",
        skin: "#D99B6C",
        skinShadow: "#B67648",
        hair: "#E5E7EB",
        top: "#F4EAD2",
        topShadow: "#DDD0B0",
        sleeve: "#EFE3C6",
        bottom: "#F8F3E6",
        accent: "#D6C7A8",
        gamchha: true,
        palluOverHead: false,
        bindi: false,
        mustache: true,
        wrinkles: true,
      };
    case "pooja":
      return {
        gender: "woman",
        skin: "#E7B288",
        skinShadow: "#C58D63",
        hair: "#1C1917",
        top: "#C026D3",
        topShadow: "#86198F",
        sleeve: "#A21CAF",
        bottom: "#C026D3",
        accent: "#FBBF24",
        gamchha: false,
        palluOverHead: false,
        bindi: true,
        mustache: false,
        wrinkles: false,
      };
    case "kaki":
      return {
        gender: "woman",
        skin: "#DDA072",
        skinShadow: "#B87A4E",
        hair: "#9CA3AF",
        top: "#B45309",
        topShadow: "#78350F",
        sleeve: "#92400E",
        bottom: "#B45309",
        accent: "#FDE68A",
        gamchha: false,
        palluOverHead: true,
        bindi: true,
        mustache: false,
        wrinkles: true,
      };
    case "vaidya":
      return {
        gender: "elder_man",
        skin: "#D99B6C",
        skinShadow: "#B67648",
        hair: "#E5E7EB",
        top: "#FEF3C7",
        topShadow: "#FDE68A",
        sleeve: "#FDE68A",
        bottom: "#F8FAFC",
        accent: "#15803D",
        gamchha: true,
        palluOverHead: false,
        bindi: false,
        mustache: true,
        wrinkles: true,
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
      <path
        d="M -6 -11 L 40 -9.5 L 42 9.5 L -6 11 Z"
        fill={sleeveColor}
        stroke={ink}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="10.5" fill={sleeveColor} stroke={ink} strokeWidth="2.8" />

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
      <path
        d="M -16 -6 L 16 -6 L 13 68 L -13 68 Z"
        fill={legColor}
        stroke={ink}
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="68" r="12" fill={legColor} stroke={ink} strokeWidth="2.8" />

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
  const isInterrupting = Boolean(actor.isInterrupting) || actor.action === "interrupt_talk";
  const isAngry = Boolean(actor.isAngry) || isInterrupting;
  const isSad = Boolean(actor.isSad) || actor.action === "distress_sit";

  const breathe = Math.sin(localFrame * 0.12) * 2.0;
  const talkBob = activelySpeaking
    ? Math.sin(localFrame * 0.44) * (isInterrupting ? 4.2 : 2.8) + breathe
    : breathe;

  const headTilt = isInterrupting
    ? Math.sin(localFrame * 0.36) * 4.5 - 2
    : isSad
    ? 6
    : activelySpeaking
    ? Math.sin(localFrame * 0.24) * 2.0
    : 0;

  const blinkCycle = localFrame % 110;
  const isBlinking = blinkCycle > 104;

  const syllableWave = activelySpeaking ? Math.abs(Math.sin(localFrame * 0.68)) : 0;
  const mouthOpen = activelySpeaking ? 1.8 + syllableWave * 5.2 : 0;

  // Interrupting / stop gesture vs normal speaking vs relaxed resting arm
  const rightShoulder = isInterrupting
    ? 12 + Math.sin(localFrame * 0.4) * 8
    : actor.action === "hold_payal" || actor.action === "hold_potali"
    ? 34
    : actor.action === "work_chore"
    ? 58 + Math.sin(localFrame * 0.32) * 10
    : actor.action === "calm_guide"
    ? 44 + Math.sin(localFrame * 0.22) * 8
    : activelySpeaking
    ? 52 + Math.sin(localFrame * 0.3) * 10
    : 84;

  const rightElbow = isInterrupting
    ? -18 + Math.cos(localFrame * 0.4) * 8
    : actor.action === "hold_payal" || actor.action === "hold_potali"
    ? -26
    : activelySpeaking
    ? -24 + Math.sin(localFrame * 0.32) * 12
    : -12;

  const leftShoulder = isSad ? 76 : 96;
  const leftElbow = isSad ? -22 : 10;

  const leftHip = isSitting ? -78 : 0;
  const leftKnee = isSitting ? 78 : 0;
  const rightHip = isSitting ? -74 : 0;
  const rightKnee = isSitting ? 74 : 0;

  const flipX = actor.facing === "left" ? -1 : 1;
  const genderScale = app.gender === "woman" ? 0.92 : 1.0;
  const scale = Math.max(0.1, (actor.scale ?? 1.0) * genderScale);
  const ink = "#231815";

  const rightProp =
    actor.action === "hold_payal" ? (
      <g transform="translate(16, -6)">
        <ellipse cx="14" cy="6" rx="14" ry="8" fill="none" stroke="#E5E7EB" strokeWidth="3.5" />
        <circle cx="8" cy="12" r="2.5" fill="#F8FAFC" />
        <circle cx="14" cy="13" r="2.5" fill="#F8FAFC" />
        <circle cx="20" cy="12" r="2.5" fill="#F8FAFC" />
      </g>
    ) : actor.action === "hold_potali" ? (
      <g transform="translate(14, -10)">
        <ellipse cx="18" cy="8" rx="18" ry="13" fill="#FDE68A" stroke={ink} strokeWidth="2.5" />
        <line x1="18" y1="-5" x2="18" y2="2" stroke="#DC2626" strokeWidth="2.5" />
      </g>
    ) : isInterrupting ? (
      <g transform="translate(16, -16)">
        <path d="M 0 0 L 14 -6 L 14 14 L 0 8 Z" fill={app.skin} stroke={ink} strokeWidth="2.2" />
      </g>
    ) : null;

  return (
    <g transform={`translate(${actor.x}, ${actor.y}) scale(${scale})`}>
      <g transform={`scale(${flipX}, 1)`}>
        <ellipse cx="0" cy="14" rx="74" ry="12" fill="rgba(15, 23, 42, 0.24)" />

        {isSitting && (
          <g>
            <rect x="-86" y="-68" width="172" height="16" rx="6" fill="#8B5A2B" stroke={ink} strokeWidth="3.5" />
            <rect x="-72" y="-52" width="13" height="66" fill="#5C3A1B" stroke={ink} strokeWidth="3" />
            <rect x="59" y="-52" width="13" height="66" fill="#5C3A1B" stroke={ink} strokeWidth="3" />
          </g>
        )}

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
              hipAngle={0}
              kneeAngle={0}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={false}
            />
            <ArticulatedLeg
              x={24}
              y={-158}
              hipAngle={0}
              kneeAngle={0}
              legColor={app.bottom}
              skinColor={app.skin}
              accentColor={app.accent}
              ink={ink}
              isWoman={false}
            />
            {app.gamchha && (
              <path
                d="M -16 -170 L 16 -170 L 10 -54 L 0 -42 L -10 -54 Z"
                fill={app.bottom}
                stroke={ink}
                strokeWidth="3"
              />
            )}
          </g>
        )}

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
            bareForearm={app.gender === "woman"}
          />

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
            bareForearm={app.gender === "woman"}
            prop={rightProp}
          />

          {/* Face & Expressions */}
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

            {/* Eyebrows: Angry inward slant vs Sad outer slant vs Neutral */}
            <path
              d={
                isAngry
                  ? "M -28 -20 L -7 -13"
                  : isSad
                  ? "M -28 -13 L -7 -19"
                  : "M -28 -16 Q -17 -20 -7 -16"
              }
              stroke={ink}
              strokeWidth="4.2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={
                isAngry
                  ? "M 28 -20 L 7 -13"
                  : isSad
                  ? "M 28 -13 L 7 -19"
                  : "M 7 -16 Q 17 -20 28 -16"
              }
              stroke={ink}
              strokeWidth="4.2"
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
                <ellipse cx="-17" cy="-6" rx="8" ry={isAngry ? 4.8 : 6} fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
                <circle cx="-16" cy="-6" r="4.2" fill="#231815" />
                <circle cx="-14.5" cy="-7.5" r="1.4" fill="#FFFFFF" />

                <ellipse cx="17" cy="-6" rx="8" ry={isAngry ? 4.8 : 6} fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
                <circle cx="18" cy="-6" r="4.2" fill="#231815" />
                <circle cx="19.5" cy="-7.5" r="1.4" fill="#FFFFFF" />

                {/* Sad tear drop */}
                {isSad && <circle cx="-10" cy="3" r="3" fill="#38BDF8" />}
              </g>
            )}

            <path
              d="M -2 -4 L -4 11 Q 0 15 5 11"
              stroke={ink}
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
            />

            {app.mustache && (
              <path
                d="M -21 20 Q -9 12 0 17 Q 9 12 21 20 Q 10 23 0 19 Q -10 23 -21 20 Z"
                fill={app.role === "hariram" || app.role === "vaidya" ? "#F8FAFC" : app.hair}
                stroke={ink}
                strokeWidth="2.2"
              />
            )}

            {/* Mouth: Speaking lip-sync vs Angry tight line vs Sad frown vs Gentle smile */}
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
            ) : isAngry ? (
              <path d="M -13 27 L 13 25" stroke={ink} strokeWidth="3.2" strokeLinecap="round" />
            ) : isSad ? (
              <path d="M -11 30 Q 0 23 11 30" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
            ) : (
              <path d="M -12 25 Q 0 32 12 25" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      </g>

      <g transform={`translate(0, ${isSitting ? -362 : -465})`}>
        <rect
          x="-96"
          y="-22"
          width="192"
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
          चाँदी की पायल और मिट्टी का घर
        </div>
        <div style={{ fontSize: 26, color: "#FDE68A", marginTop: 14 }}>
          सास-बहू, त्याग, विश्वास और परिवार की एकता की भावुक कहानी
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
          धैर्य, सच्चाई और ममता से हर कड़वाहट पिघलती है और परिवार एकजुट रहता है।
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
