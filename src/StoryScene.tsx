import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export interface DialogueLine {
  speaker: "mukul" | "mohan";
  name: string;
  text: string;
  startFrame: number;
  endFrame: number;
}

interface CharacterProps {
  x: number;
  y: number;
  skin: string;
  hair: string;
  shirt: string;
  accent: string;
  pants: string;
  isOld?: boolean;
  isTalking: boolean;
  walkCycle: number;
  facing?: 1 | -1;
}

const RiggedCharacter: React.FC<CharacterProps> = ({
  x,
  y,
  skin,
  hair,
  shirt,
  accent,
  pants,
  isOld = false,
  isTalking,
  walkCycle,
  facing = 1,
}) => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame * 0.08) * 2;
  const legSwing = Math.sin(walkCycle) * 28;
  const armSwing = Math.sin(walkCycle) * 25;
  const mouthOpen = isTalking ? Math.abs(Math.sin(frame * 0.45)) * 10 + 2 : 2;
  const gestureArm = isTalking ? -35 + Math.sin(frame * 0.25) * 18 : -armSwing;

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing}, 1)`}>
      {/* Floor shadow */}
      <ellipse cx={0} cy={0} rx={52} ry={12} fill="rgba(0,0,0,0.28)" />

      {/* Left Leg */}
      <g transform={`translate(-18, -82) rotate(${legSwing})`}>
        <rect x={-12} y={0} width={24} height={72} rx={10} fill={pants} />
        <rect x={-15} y={64} width={30} height={14} rx={7} fill="#3f2e21" />
      </g>

      {/* Right Leg */}
      <g transform={`translate(18, -82) rotate(${-legSwing})`}>
        <rect x={-12} y={0} width={24} height={72} rx={10} fill={pants} />
        <rect x={-15} y={64} width={30} height={14} rx={7} fill="#3f2e21" />
      </g>

      {/* Torso + Arms + Head */}
      <g transform={`translate(0, ${-82 + breath})`}>
        {/* Left Arm */}
        <g transform={`translate(-44, -98) rotate(${armSwing})`}>
          <rect x={-11} y={0} width={22} height={74} rx={11} fill={shirt} />
          <circle cx={0} cy={74} r={12} fill={skin} />
        </g>

        {/* Torso */}
        <rect x={-42} y={-112} width={84} height={116} rx={22} fill={shirt} />
        {isOld ? (
          <>
            <rect x={-42} y={-112} width={26} height={110} rx={12} fill={accent} />
            <rect x={16} y={-112} width={26} height={110} rx={12} fill={accent} />
            <circle cx={-20} cy={-65} r={4} fill="#fbbf24" />
            <circle cx={-20} cy={-35} r={4} fill="#fbbf24" />
          </>
        ) : (
          <>
            <rect x={-42} y={-86} width={84} height={14} fill={accent} />
            <rect x={-42} y={-52} width={84} height={12} fill="#fef08a" />
          </>
        )}

        {/* Right Arm (gestures when talking) */}
        <g transform={`translate(44, -98) rotate(${gestureArm})`}>
          <rect x={-11} y={0} width={22} height={74} rx={11} fill={shirt} />
          <circle cx={0} cy={74} r={12} fill={skin} />
        </g>

        {/* Head */}
        <g transform={`translate(0, -118) rotate(${isTalking ? Math.sin(frame * 0.2) * 3 : 0})`}>
          <rect x={-12} y={-12} width={24} height={20} rx={5} fill={skin} />
          <circle cx={-44} cy={-50} r={10} fill={skin} />
          <circle cx={44} cy={-50} r={10} fill={skin} />
          <rect x={-43} y={-96} width={86} height={88} rx={38} fill={skin} />

          {/* Hair */}
          <ellipse cx={0} cy={-92} rx={45} ry={24} fill={hair} />
          <circle cx={-34} cy={-78} r={14} fill={hair} />
          <circle cx={34} cy={-78} r={14} fill={hair} />

          {/* Eyes & Brows */}
          <ellipse cx={-16} cy={-55} rx={11} ry={12} fill="#ffffff" />
          <ellipse cx={16} cy={-55} rx={11} ry={12} fill="#ffffff" />
          <circle cx={-13} cy={-54} r={5.5} fill="#111827" />
          <circle cx={19} cy={-54} r={5.5} fill="#111827" />
          <rect x={-27} y={-74} width={22} height={5} rx={2.5} fill={hair} />
          <rect x={5} y={-74} width={22} height={5} rx={2.5} fill={hair} />

          {isOld && (
            <>
              <circle cx={-16} cy={-55} r={14} fill="none" stroke="#1f2937" strokeWidth={3} />
              <circle cx={16} cy={-55} r={14} fill="none" stroke="#1f2937" strokeWidth={3} />
              <line x1={-2} y1={-55} x2={2} y2={-55} stroke="#1f2937" strokeWidth={3} />
            </>
          )}

          {/* Moustache & Lip-sync mouth */}
          <ellipse cx={-8} cy={-31} rx={11} ry={5.5} fill={hair} />
          <ellipse cx={8} cy={-31} rx={11} ry={5.5} fill={hair} />
          <ellipse cx={0} cy={-19} rx={11} ry={mouthOpen} fill="#7f1d1d" />
        </g>
      </g>
    </g>
  );
};

export const StoryScene: React.FC<{ lines: DialogueLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const walkProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 100 },
  });

  const mukulX = interpolate(walkProgress, [0, 1], [260, 560]);
  const isWalking = frame > 10 && frame < 55;
  const walkCycle = isWalking ? frame * 0.45 : 0;

  const activeLine = lines.find(
    (line) => frame >= line.startFrame && frame <= line.endFrame
  );

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      {/* Warm Ayurvedic Shop / Village Room Background */}
      <rect width={1920} height={1080} fill="#3b281c" />
      {[180, 340, 500].map((y, idx) => (
        <g key={y}>
          <rect x={120} y={y} width={1680} height={22} fill="#6b4423" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={160 + i * 115}
              y={y - 54}
              width={44}
              height={52}
              rx={8}
              fill={["#d97706", "#16a34a", "#eab308", "#991b1b"][(i + idx) % 4]}
            />
          ))}
        </g>
      ))}

      {/* Floor */}
      <rect x={0} y={840} width={1920} height={240} fill="#57534e" />
      <rect x={0} y={810} width={1920} height={36} fill="#e2e8f0" />

      {/* Mohan Ji (Right) */}
      <RiggedCharacter
        x={1360}
        y={890}
        skin="#f1c27d"
        hair="#d1d5db"
        shirt="#9ca3af"
        accent="#4b5563"
        pants="#e5e7eb"
        isOld
        isTalking={activeLine?.speaker === "mohan"}
        walkCycle={0}
        facing={1}
      />

      {/* Mukul (Left -> Walks In) */}
      <RiggedCharacter
        x={mukulX}
        y={890}
        skin="#f5cba7"
        hair="#1f2937"
        shirt="#22c55e"
        accent="#ef4444"
        pants="#bae6fd"
        isTalking={activeLine?.speaker === "mukul"}
        walkCycle={walkCycle}
        facing={1}
      />

      {/* Subtitle Bar */}
      {activeLine && (
        <g transform="translate(260, 945)">
          <rect width={1400} height={92} rx={16} fill="rgba(15, 23, 42, 0.88)" />
          <text
            x={700}
            y={56}
            textAnchor="middle"
            fill="#fde68a"
            fontSize={32}
            fontFamily="sans-serif"
          >
            {activeLine.name}: &ldquo;{activeLine.text}&rdquo;
          </text>
        </g>
      )}
    </svg>
  );
};
