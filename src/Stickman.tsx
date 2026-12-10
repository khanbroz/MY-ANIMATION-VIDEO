import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Mood = 'tired' | 'panic' | 'smug' | 'dead';

interface SceneItem {
  speaker: 'ME' | 'BRAIN';
  label: string;
  line: string;
  bg: string;
  banner: string;
  meMood: Mood;
  brainMood: Mood;
  shake?: boolean;
}

const SCENES: SceneItem[] = [
  // Act 1: 2 AM Overthinking (0 - 30s)
  {speaker: 'ME', label: 'ME (Tired)', line: 'Aaj jaldi so jaata hoon yaar, kal subah 7 baje final exam hai.', bg: '#0f172a', banner: 'ACT 1: Raat ke 2 Baje aur Kal Exam Hai 💀', meMood: 'tired', brainMood: 'smug'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Sone se pehle ye soch—2018 mein tune relative ko "Same to you" kyun bola tha?', bg: '#1e1b4b', banner: 'ACT 1: Raat ke 2 Baje aur Kal Exam Hai 💀', meMood: 'panic', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Panicking)', line: 'Bhai woh 8 saal purani baat hai! Mujhe sone de please!', bg: '#0f172a', banner: 'ACT 1: Raat ke 2 Baje aur Kal Exam Hai 💀', meMood: 'panic', brainMood: 'smug', shake: true},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Achha thik hai, par chapter 4 mein "Mitochondria" ki spelling kya thi?', bg: '#31102f', banner: 'ACT 1: Raat ke 2 Baje aur Kal Exam Hai 💀', meMood: 'panic', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Full Panic)', line: 'Ab Google kiye bina neend nahi aayegi! Bas ek minute phone dekhta hoon.', bg: '#450a0a', banner: 'ACT 1: Raat ke 2 Baje aur Kal Exam Hai 💀', meMood: 'panic', brainMood: 'smug', shake: true},
  {speaker: 'BRAIN', label: 'ALARM (6:59 AM)', line: 'Good morning! Reels dekhte dekhte subah ke 7 baj gaye! 😂', bg: '#fef08a', banner: '5 HOURS LATER... ☀️', meMood: 'dead', brainMood: 'smug'},

  // Act 2: Exam Hall Chaos (30 - 60s)
  {speaker: 'ME', label: 'ME (Overconfident)', line: 'Koi baat nahi, bina padhe exam hall mein full confidence se jaunga!', bg: '#064e3b', banner: 'ACT 2: Exam Hall ka Mahol 📝', meMood: 'smug', brainMood: 'smug'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Question paper dekhte hi teri saari overconfidence hawa ho jayegi.', bg: '#1e293b', banner: 'ACT 2: Exam Hall ka Mahol 📝', meMood: 'tired', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Shocked)', line: 'Bhai pehla question hi out of syllabus hai! Ye kaunsi bhasha likhi hai?', bg: '#450a0a', banner: 'ACT 2: Exam Hall ka Mahol 📝', meMood: 'panic', brainMood: 'smug', shake: true},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Ye wahi chapter hai jo tune kal raat chhod diya tha, "easy hai" bolke!', bg: '#1e1b4b', banner: 'ACT 2: Exam Hall ka Mahol 📝', meMood: 'panic', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Whispering)', line: 'Piche wale topper se puchhta hoon. Oye bhai, question number 2 bata de!', bg: '#0f172a', banner: 'ACT 2: Exam Hall ka Mahol 📝', meMood: 'panic', brainMood: 'smug'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Topper khud extra sheet maang raha hai, aur tu abhi tak naam hi likh raha hai!', bg: '#31102f', banner: 'ACT 2: Exam Hall ka Mahol 📝', meMood: 'dead', brainMood: 'smug'},

  // Act 3: Fake Motivation (60 - 90s)
  {speaker: 'ME', label: 'ME (Creative)', line: 'Koi baat nahi, ab main apni khud ki kahani banake 5 page bhar dunga!', bg: '#172554', banner: 'ACT 3: Exam ke Baad Fake Motivation 🔥', meMood: 'smug', brainMood: 'tired'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Teacher copy check karte waqt has-has ke pagal ho jayenge!', bg: '#1e293b', banner: 'ACT 3: Exam ke Baad Fake Motivation 🔥', meMood: 'smug', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Determined)', line: 'Exam khatam! Aaj se kasam khata hoon, agle semester roz padhunga!', bg: '#065f46', banner: 'ACT 3: Exam ke Baad Fake Motivation 🔥', meMood: 'smug', brainMood: 'smug'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Ye dialogue tu pichhle 4 semester se bol raha hai, jhooth mat bol!', bg: '#31102f', banner: 'ACT 3: Exam ke Baad Fake Motivation 🔥', meMood: 'panic', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Planning)', line: 'Nahi bhai, is baar time-table bana liya hai! Subah 5 baje uthunga!', bg: '#1e3a8a', banner: 'ACT 3: Exam ke Baad Fake Motivation 🔥', meMood: 'smug', brainMood: 'tired'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Aur 5 baje ka alarm band karke phir 12 baje tak soyega!', bg: '#0f172a', banner: 'ACT 3: Exam ke Baad Fake Motivation 🔥', meMood: 'dead', brainMood: 'smug'},

  // Act 4: Result Day Twist (90 - 120s)
  {speaker: 'ME', label: 'ME (Chilling)', line: 'Abhi to bas ek episode web series dekhta hoon, phir padhai shuru!', bg: '#1e1b4b', banner: 'ACT 4: Result Day ka Darr 😱', meMood: 'smug', brainMood: 'smug'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Ek episode bolke poora season khatam ho gaya, aur result ka din aa gaya!', bg: '#450a0a', banner: 'ACT 4: Result Day ka Darr 😱', meMood: 'panic', brainMood: 'smug', shake: true},
  {speaker: 'ME', label: 'ME (Praying)', line: 'Bhagwan bas passing marks dilwa do, main mandir mein laddoo chadhaunga!', bg: '#0f172a', banner: 'ACT 4: Result Day ka Darr 😱', meMood: 'panic', brainMood: 'tired', shake: true},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Result khul gaya! Dekh, tu sirf 1 number se pass ho gaya bhai!', bg: '#064e3b', banner: 'ACT 4: Result Day ka Darr 😱', meMood: 'panic', brainMood: 'smug'},
  {speaker: 'ME', label: 'ME (Legend)', line: 'Kya baat hai! Dekha mera talent? Ek raat padhke bhi pass ho gaya! 😎', bg: '#fef08a', banner: 'HAPPY ENDING 😂', meMood: 'smug', brainMood: 'tired'},
  {speaker: 'BRAIN', label: 'MY BRAIN 🧠', line: 'Sudhar ja bhai, agle exam mein kismat har baar saath nahi degi! Subscribe kar lo dosto!', bg: '#1e1b4b', banner: 'LIKE & SUBSCRIBE FOR PART 2! 🔔', meMood: 'smug', brainMood: 'smug'},
];

const Stickman: React.FC<{
  x: number;
  facing: 'left' | 'right';
  isTalking: boolean;
  mood: Mood;
  color: string;
  label: string;
  isBrain?: boolean;
}> = ({x, facing, isTalking, mood, color, label, isBrain}) => {
  const frame = useCurrentFrame();
  const dir = facing === 'right' ? 1 : -1;

  const bounce = isTalking ? Math.abs(Math.sin(frame * 0.45)) * -8 : 0;
  const armAngle = isTalking ? Math.sin(frame * 0.4) * 35 - 50 : 15;
  const mouthOpen = isTalking ? Math.abs(Math.sin(frame * 0.55)) * 12 + 3 : 2;
  const shake = mood === 'panic' ? Math.sin(frame * 1.5) * 4 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x + shake,
        bottom: 130,
        transform: `translateY(${bounce}px)`,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontSize: 26,
          fontWeight: '900',
          color,
          backgroundColor: 'rgba(255,255,255,0.92)',
          padding: '4px 14px',
          borderRadius: 12,
          marginBottom: 6,
          display: 'inline-block',
        }}
      >
        {label}
      </div>

      <svg width="260" height="380" viewBox="-130 -190 260 380">
        <circle
          cx="0"
          cy="-110"
          r="38"
          stroke={color}
          strokeWidth="9"
          fill={isBrain ? '#fbcfe8' : '#ffffff'}
        />

        {mood === 'tired' && (
          <>
            <line x1="-20" y1="-118" x2="-6" y2="-118" stroke={color} strokeWidth="5" />
            <line x1="6" y1="-118" x2="20" y2="-118" stroke={color} strokeWidth="5" />
          </>
        )}
        {mood === 'panic' && (
          <>
            <circle cx="-12" cy="-120" r="8" stroke={color} strokeWidth="3" fill="#fff" />
            <circle cx="-12" cy="-120" r="2" fill={color} />
            <circle cx="12" cy="-120" r="8" stroke={color} strokeWidth="3" fill="#fff" />
            <circle cx="12" cy="-120" r="2" fill={color} />
          </>
        )}
        {mood === 'smug' && (
          <>
            <line x1="-22" y1="-130" x2="-6" y2="-124" stroke={color} strokeWidth="5" />
            <line x1="22" y1="-130" x2="6" y2="-124" stroke={color} strokeWidth="5" />
            <circle cx="-12" cy="-118" r="4" fill={color} />
            <circle cx="12" cy="-118" r="4" fill={color} />
          </>
        )}
        {mood === 'dead' && (
          <>
            <text x="-20" y="-112" fontSize="20" fontWeight="bold" fill={color}>X</text>
            <text x="6" y="-112" fontSize="20" fontWeight="bold" fill={color}>X</text>
          </>
        )}

        {isTalking ? (
          <ellipse cx="0" cy="-96" rx="10" ry={mouthOpen} fill={color} />
        ) : mood === 'smug' ? (
          <path d="M -14 -98 Q 0 -86 14 -100" stroke={color} strokeWidth="5" fill="none" />
        ) : (
          <path d="M -12 -92 Q 0 -102 12 -92" stroke={color} strokeWidth="5" fill="none" />
        )}

        <line x1="0" y1="-72" x2="0" y2="45" stroke={color} strokeWidth="9" strokeLinecap="round" />
        <line x1="0" y1="-45" x2={-48 * dir} y2="15" stroke={color} strokeWidth="9" strokeLinecap="round" />
        <line
          x1="0"
          y1="-45"
          x2={55 * dir}
          y2="10"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          transform={`rotate(${armAngle * dir}, 0, -45)`}
        />
        <line x1="0" y1="45" x2="-35" y2="140" stroke={color} strokeWidth="9" strokeLinecap="round" />
        <line x1="0" y1="45" x2="35" y2="140" stroke={color} strokeWidth="9" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const StickmanVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Each scene is 5 seconds (150 frames) -> 24 * 5s = 120 seconds (2 minutes)
  const sceneFrames = 5 * fps;
  const index = Math.min(Math.floor(frame / sceneFrames), SCENES.length - 1);
  const current = SCENES[index];
  const localFrame = frame % sceneFrames;

  const isSpeakingNow = localFrame < 4.4 * fps;
  const meTalk = current.speaker === 'ME' && isSpeakingNow;
  const brainTalk = current.speaker === 'BRAIN' && isSpeakingNow;
  const speakerColor = current.speaker === 'ME' ? '#0284c7' : '#e11d48';
  const screenShake = current.shake ? Math.sin(frame * 1.6) * 7 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: current.bg,
        fontFamily: 'sans-serif',
        transform: `translateX(${screenShake}px)`,
      }}
    >
      {/* 24 Synced Hindi Audio Tracks */}
      {SCENES.map((_, idx) => (
        <Sequence key={idx} from={idx * sceneFrames} durationInFrames={sceneFrames}>
          <Audio src={staticFile(`line${idx + 1}.mp3`)} />
        </Sequence>
      ))}

      {/* Top Act Banner */}
      <div style={{position: 'absolute', top: 40, width: '100%', textAlign: 'center'}}>
        <span
          style={{
            backgroundColor: '#facc15',
            color: '#0f172a',
            padding: '12px 32px',
            borderRadius: 50,
            fontSize: 34,
            fontWeight: '900',
          }}
        >
          {current.banner}
        </span>
      </div>

      {/* Caption Box */}
      <div
        style={{
          position: 'absolute',
          top: 145,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#ffffff',
            color: '#0f172a',
            padding: '28px 44px',
            borderRadius: 24,
            border: `6px solid ${speakerColor}`,
            fontSize: 40,
            fontWeight: '900',
            maxWidth: '84%',
            textAlign: 'center',
            boxShadow: '0 15px 35px rgba(0,0,0,0.35)',
          }}
        >
          <div style={{color: speakerColor, fontSize: 26, marginBottom: 6}}>
            {current.label}
          </div>
          {current.line}
        </div>
      </div>

      {/* Floor */}
      <div
        style={{
          position: 'absolute',
          bottom: 125,
          width: '100%',
          height: 8,
          backgroundColor: 'rgba(255,255,255,0.3)',
        }}
      />

      {/* Character 1: ME */}
      <Stickman
        x={440}
        facing="right"
        isTalking={meTalk}
        mood={current.meMood}
        color={current.bg === '#fef08a' ? '#0f172a' : '#38bdf8'}
        label="ME"
      />

      {/* Character 2: MY BRAIN */}
      <Stickman
        x={1160}
        facing="left"
        isTalking={brainTalk}
        mood={current.brainMood}
        color="#f43f5e"
        label="MY BRAIN 🧠"
        isBrain
      />
    </AbsoluteFill>
  );
};
