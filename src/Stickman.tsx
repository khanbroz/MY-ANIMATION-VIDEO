import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type SceneAction =
  | "walking_path"
  | "market_crowd"
  | "finding_pouch"
  | "home_talk"
  | "returning_pouch";

export interface StoryScene {
  id: number;
  action: SceneAction;
  speaker: "Narrator" | "Sonu" | "Maa" | "Budha Kaka";
  subtitle: string;
  durationInFrames: number;
}

export const SACHAI_KO_JIT_SCENES: StoryScene[] = [
  {
    id: 1,
    action: "walking_path",
    speaker: "Narrator",
    subtitle:
      "Ek chhote se gaon mein Sonu apni imandari ke liye jaana jaata tha. Ek din woh bazar ki taraf chal pada.",
    durationInFrames: 180,
  },
  {
    id: 2,
    action: "market_crowd",
    speaker: "Narrator",
    subtitle:
      "Bazar mein bheed thi, log apni zaroorat ka samaan kharid rahe the. Sonu bhi apna kaam karke waapas ghar laut raha tha.",
    durationInFrames: 180,
  },
  {
    id: 3,
    action: "finding_pouch",
    speaker: "Sonu",
    subtitle:
      "Raaste mein achanak Sonu ki nazar zameen par padi. Wahan ek kapde ki potli giri hui thi, jisme paise the.",
    durationInFrames: 180,
  },
  {
    id: 4,
    action: "home_talk",
    speaker: "Maa",
    subtitle:
      "Ghar pahunchkar Sonu ne maa ko sab bataya. Maa ne samjhaya—jo cheez hamari mehnat ki nahi hai, uspar lobh nahi karna chahiye.",
    durationInFrames: 195,
  },
  {
    id: 5,
    action: "returning_pouch",
    speaker: "Budha Kaka",
    subtitle:
      "Agle din Sonu ne pata lagaya ki woh potli gaon ke budha kaka ki thi. Sonu ne bina der kiye potli unhe lauta di.",
    durationInFrames: 195,
  },
  {
    id: 6,
    action: "home_talk",
    speaker: "Narrator",
    subtitle:
      "Us din ke baad pure gaon mein Sonu ki izzat badh gayi. Seekh: sachai aur imandari se mila samman kabhi kam nahi hota.",
    durationInFrames: 195,
  },
];

interface StickmanProps {
  scenes?: StoryScene[];
}

const getSceneAtFrame = (scenes: StoryScene[], frame: number) => {
  let elapsed = 0;
  for (const scene of scenes) {
    if (frame < elapsed + scene.durationInFrames) {
      return { scene, localFrame: frame - elapsed };
    }
    elapsed += scene.durationInFrames;
  }
  const last = scenes[scenes.length - 1];
  return { scene: last, localFrame: last.durationInFrames - 1 };
};

const SceneBackground: React.FC<{ action: SceneAction; localFrame: number }> = ({
  action,
  localFrame,
}) => {
  const drift = Math.sin(localFrame * 0.03) * 14;

  if (action === "home_talk") {
    return (
      <>
        <rect x="0" y="0" width="1920" height="720" fill="#F4E3C1" />
        <rect x="0" y="720" width="1920" height="360" fill="#C98A5B" />
        {/* Window & curtain */}
        <rect x="220" y="150" width="260" height="220" rx="12" fill="#87CEEB" stroke="#4A2E1B" strokeWidth="10" />
        <line x1="350" y1="150" x2="350" y2="370" stroke="#4A2E1B" strokeWidth="8" />
        <line x1="220" y1="260" x2="480" y2="260" stroke="#4A2E1B" strokeWidth="8" />
        {/* Shelf & pot */}
        <rect x="1360" y="230" width="320" height="22" rx="6" fill="#6E4427" />
        <circle cx="1440" cy="195" r="34" fill="#D97736" />
        <rect x="1540" y="175" width="60" height="55" rx="8" fill="#8B5A2B" />
      </>
    );
  }

  if (action === "market_crowd") {
    return (
      <>
        <rect x="0" y="0" width="1920" height="720" fill="#CBE8F6" />
        <rect x="0" y="720" width="1920" height="360" fill="#9A8C7A" />
        {/* Market stalls */}
        <rect x="140" y="340" width="420" height="380" fill="#E8C39E" stroke="#3B2818" strokeWidth="6" />
        <polygon points="110,340 590,340 550,230 150,230" fill="#D94E4F" />
        <rect x="1360" y="350" width="420" height="370" fill="#F2D7B6" stroke="#3B2818" strokeWidth="6" />
        <polygon points="1330,350 1810,350 1770,240 1370,240" fill="#2E8B57" />
        {/* Background villagers */}
        <g transform={`translate(${760 + drift}, 560)`}>
          <circle cx="0" cy="-95" r="24" fill="#2B2D42" />
          <line x1="0" y1="-70" x2="0" y2="10" stroke="#2B2D42" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="10" x2="-22" y2="75" stroke="#2B2D42" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="10" x2="22" y2="75" stroke="#2B2D42" strokeWidth="8" strokeLinecap="round" />
        </g>
        <g transform={`translate(${1140 - drift}, 565)`}>
          <circle cx="0" cy="-95" r="24" fill="#3D405B" />
          <line x1="0" y1="-70" x2="0" y2="10" stroke="#3D405B" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="10" x2="-20" y2="75" stroke="#3D405B" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="10" x2="20" y2="75" stroke="#3D405B" strokeWidth="8" strokeLinecap="round" />
        </g>
      </>
    );
  }

  // Village path ("walking_path", "finding_pouch", "returning_pouch")
  return (
    <>
      <rect x="0" y="0" width="1920" height="720" fill="#BCE3FA" />
      <circle cx="1620" cy="150" r="75" fill="#FDB813" />
      {/* Hills */}
      <ellipse cx="420" cy="720" rx="650" ry="210" fill="#7BC47F" />
      <ellipse cx="1480" cy="720" rx="720" ry="230" fill="#63B368" />
      {/* Dirt path */}
      <polygon points="620,1080 1300,1080 1080,700 840,700" fill="#DFB887" />
      {/* Tree */}
      <rect x="230" y="450" width="38" height="270" fill="#6E472B" />
      <circle cx="249" cy="410" r="115" fill="#3E8E41" />
      <circle cx="170" cy="450" r="80" fill="#4CA64C" />
      <circle cx="330" cy="450" r="85" fill="#4CA64C" />
    </>
  );
};

interface StickFigureProps {
  x: number;
  y: number;
  color: string;
  frame: number;
  mode: "walk" | "bend" | "talk" | "idle";
  hasPouch?: boolean;
  flipX?: boolean;
  isElder?: boolean;
}

const StickFigure: React.FC<StickFigureProps> = ({
  x,
  y,
  color,
  frame,
  mode,
  hasPouch = false,
  flipX = false,
  isElder = false,
}) => {
  const stepCycle = Math.sin(frame * 0.25);
  const armWave = Math.sin(frame * 0.22);
  const blink = frame % 75 > 70;
  const bendAngle = mode === "bend" ? 28 : 0;

  const legLeftAngle = mode === "walk" ? stepCycle * 28 : 8;
  const legRightAngle = mode === "walk" ? -stepCycle * 28 : -8;

  const armLeftAngle =
    mode === "walk"
      ? -stepCycle * 25
      : mode === "talk"
      ? -45 + armWave * 22
      : mode === "bend"
      ? 55
      : 15;

  const armRightAngle =
    mode === "walk"
      ? stepCycle * 25
      : mode === "talk"
      ? -30 - armWave * 20
      : mode === "bend"
      ? 60
      : -12;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -1 : 1}, 1) rotate(${bendAngle})`}
    >
      {/* Torso */}
      <line
        x1="0"
        y1="-125"
        x2="0"
        y2="-20"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle
        cx="0"
        cy="-165"
        r="36"
        fill="#FFF5E4"
        stroke={color}
        strokeWidth="10"
      />
      {isElder && (
        <path
          d="M -34 -180 Q 0 -212 34 -180"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
        />
      )}
      {/* Eyes */}
      {blink ? (
        <>
          <line x1="-16" y1="-168" x2="-6" y2="-168" stroke="#1E1E1E" strokeWidth="4" />
          <line x1="6" y1="-168" x2="16" y2="-168" stroke="#1E1E1E" strokeWidth="4" />
        </>
      ) : (
        <>
          <circle cx="-11" cy="-168" r="5" fill="#1E1E1E" />
          <circle cx="11" cy="-168" r="5" fill="#1E1E1E" />
        </>
      )}
      {/* Mouth */}
      <path
        d={
          mode === "talk"
            ? `M -10 ${-148 + Math.sin(frame * 0.4) * 3} Q 0 ${-140 + Math.cos(frame * 0.4) * 4} 10 -148`
            : "M -10 -146 Q 0 -138 10 -146"
        }
        fill="none"
        stroke="#1E1E1E"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Left Arm */}
      <g transform={`translate(0, -112) rotate(${armLeftAngle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="62"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>

      {/* Right Arm + Optional Pouch */}
      <g transform={`translate(0, -112) rotate(${armRightAngle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="62"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {hasPouch && (
          <g transform="translate(0, 68)">
            <circle cx="0" cy="0" r="18" fill="#C87D32" stroke="#4A2E1B" strokeWidth="4" />
            <rect x="-8" y="-23" width="16" height="8" rx="3" fill="#FFD166" />
          </g>
        )}
      </g>

      {/* Left Leg */}
      <g transform={`translate(0, -20) rotate(${legLeftAngle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="82"
          stroke={color}
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>

      {/* Right Leg */}
      <g transform={`translate(0, -20) rotate(${legRightAngle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="82"
          stroke={color}
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

export const Stickman: React.FC<StickmanProps> = ({
  scenes = SACHAI_KO_JIT_SCENES,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { scene, localFrame } = getSceneAtFrame(scenes, frame);

  const zoom = interpolate(localFrame, [0, scene.durationInFrames], [1, 1.05], {
    extrapolateRight: "clamp",
  });

  const enterPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const walkX = interpolate(localFrame, [0, scene.durationInFrames], [360, 1480], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141414", fontFamily: "sans-serif" }}>
      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        <SceneBackground action={scene.action} localFrame={localFrame} />

        {/* Scene-specific action choreography */}
        {scene.action === "walking_path" && (
          <StickFigure
            x={walkX}
            y={820}
            color="#1D3557"
            frame={localFrame}
            mode="walk"
          />
        )}

        {scene.action === "market_crowd" && (
          <StickFigure
            x={interpolate(localFrame, [0, scene.durationInFrames], [1460, 560])}
            y={830}
            color="#1D3557"
            frame={localFrame}
            mode="walk"
            flipX
          />
        )}

        {scene.action === "finding_pouch" && (
          <>
            {/* Pouch on ground before picked up */}
            {localFrame < 75 && (
              <g transform="translate(1060, 885)">
                <circle cx="0" cy="0" r="22" fill="#C87D32" stroke="#4A2E1B" strokeWidth="5" />
                <rect x="-10" y="-28" width="20" height="9" rx="3" fill="#FFD166" />
              </g>
            )}
            <StickFigure
              x={880}
              y={820}
              color="#1D3557"
              frame={localFrame}
              mode={localFrame < 90 ? "bend" : "talk"}
              hasPouch={localFrame >= 75}
            />
          </>
        )}

        {scene.action === "home_talk" && (
          <g opacity={enterPop}>
            <StickFigure
              x={680}
              y={830}
              color="#1D3557"
              frame={localFrame}
              mode={scene.speaker === "Sonu" ? "talk" : "idle"}
            />
            <StickFigure
              x={1180}
              y={830}
              color="#9B2226"
              frame={localFrame}
              mode={scene.speaker === "Maa" ? "talk" : "idle"}
              flipX
            />
          </g>
        )}

        {scene.action === "returning_pouch" && (
          <g opacity={enterPop}>
            <StickFigure
              x={interpolate(localFrame, [0, 90], [640, 960], {
                extrapolateRight: "clamp",
              })}
              y={825}
              color="#1D3557"
              frame={localFrame}
              mode={localFrame < 90 ? "walk" : "talk"}
              hasPouch={localFrame < 95}
            />
            <StickFigure
              x={1240}
              y={825}
              color="#5C4033"
              frame={localFrame}
              mode={localFrame >= 95 ? "talk" : "idle"}
              flipX
              isElder
            />
          </g>
        )}
      </svg>

      {/* Bottom subtitle & speaker bar */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 42,
          padding: "20px 32px",
          borderRadius: 16,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          color: "#FFFFFF",
          borderLeft: "8px solid #F59E0B",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: "#FBBF24", marginBottom: 6 }}>
          BROZ TOON • {scene.speaker}
        </div>
        <div style={{ fontSize: 30, lineHeight: 1.4 }}>{scene.subtitle}</div>
      </div>
    </AbsoluteFill>
  );
};

export default Stickman;
