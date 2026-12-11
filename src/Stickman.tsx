import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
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
  voiceText: string;
  durationInFrames: number;
}

// 30 FPS * 600s (10 min) = 18,000 frames exact
export const SACHAI_KO_JIT_SCENES: StoryScene[] = [
  {
    id: 1,
    action: "walking_path",
    speaker: "Narrator",
    subtitle:
      "Ek chhote se gaon mein Sonu apni imandari ke liye jaana jaata tha. Subah ki dhoop mein woh bazar ki taraf chal pada.",
    voiceText:
      "Ek chhote se gaon mein Sonu apni imandari ke liye jaana jaata tha. Subah ki dhoop mein woh bazar ki taraf chal pada.",
    durationInFrames: 1000,
  },
  {
    id: 2,
    action: "walking_path",
    speaker: "Sonu",
    subtitle:
      "Aaj mujhe bazar jaakar zaroori samaan laana hai, aur samay par ghar bhi lautna hai taaki maa ki madad kar sakoon.",
    voiceText:
      "Aaj mujhe bazar jaakar zaroori samaan laana hai, aur samay par ghar bhi lautna hai taaki maa ki madad kar sakoon.",
    durationInFrames: 1000,
  },
  {
    id: 3,
    action: "walking_path",
    speaker: "Narrator",
    subtitle:
      "Gaon ki kachchi sadak aur hariyali ke beech Sonu shaanti aur imandari se aage badhta raha.",
    voiceText:
      "Gaon ki kachchi sadak aur hariyali ke beech Sonu shaanti aur imandari se aage badhta raha.",
    durationInFrames: 1000,
  },
  {
    id: 4,
    action: "market_crowd",
    speaker: "Narrator",
    subtitle:
      "Bazar mein logon ki bheed thi aur chahal-pahal thi. Apna kaam poora karke Sonu ab ghar ki taraf laut raha tha.",
    voiceText:
      "Bazar mein logon ki bheed thi aur chahal-pahal thi. Apna kaam poora karke Sonu ab ghar ki taraf laut raha tha.",
    durationInFrames: 1000,
  },
  {
    id: 5,
    action: "market_crowd",
    speaker: "Sonu",
    subtitle:
      "Samaan to mil gaya, ab dhyan se chalte hue ghar lautna hai. Raaste mein har kadam sambhal kar rakhna hoga.",
    voiceText:
      "Samaan to mil gaya, ab dhyan se chalte hue ghar lautna hai. Raaste mein har kadam sambhal kar rakhna hoga.",
    durationInFrames: 1000,
  },
  {
    id: 6,
    action: "market_crowd",
    speaker: "Narrator",
    subtitle:
      "Bazar se nikal kar Sonu wapas gaon ke raaste par aaya, jahan charon taraf khamoshi aur taazi hawa thi.",
    voiceText:
      "Bazar se nikal kar Sonu wapas gaon ke raaste par aaya, jahan charon taraf khamoshi aur taazi hawa thi.",
    durationInFrames: 1000,
  },
  {
    id: 7,
    action: "finding_pouch",
    speaker: "Narrator",
    subtitle:
      "Raaste mein achanak Sonu ki nazar zameen par padi. Wahan ek kapde ki potli giri hui thi, jisme paise the.",
    voiceText:
      "Raaste mein achanak Sonu ki nazar zameen par padi. Wahan ek kapde ki potli giri hui thi, jisme paise the.",
    durationInFrames: 1000,
  },
  {
    id: 8,
    action: "finding_pouch",
    speaker: "Sonu",
    subtitle:
      "Arre! Yeh potli kiski gir gayi? Iske andar paise hain. Kisi buzurag ya mehenat karne wale ki kamai ho sakti hai.",
    voiceText:
      "Arre! Yeh potli kiski gir gayi? Iske andar paise hain. Kisi buzurag ya mehenat karne wale ki kamai ho sakti hai.",
    durationInFrames: 1000,
  },
  {
    id: 9,
    action: "finding_pouch",
    speaker: "Narrator",
    subtitle:
      "Sonu ne potli utha li aur mann mein thaan liya ki woh ise chhupayega nahi balki iske asli malik ko dhoondh kar dega.",
    voiceText:
      "Sonu ne potli utha li aur mann mein thaan liya ki woh ise chhupayega nahi balki iske asli malik ko dhoondh kar dega.",
    durationInFrames: 1000,
  },
  {
    id: 10,
    action: "home_talk",
    speaker: "Sonu",
    subtitle:
      "Maa, ghar lautte waqt mujhe raaste mein yeh paise ki potli mili hai. Yeh hamari mehenat ki kamai nahi hai.",
    voiceText:
      "Maa, ghar lautte waqt mujhe raaste mein yeh paise ki potli mili hai. Yeh hamari mehenat ki kamai nahi hai.",
    durationInFrames: 1125,
  },
  {
    id: 11,
    action: "home_talk",
    speaker: "Maa",
    subtitle:
      "Beta Sonu, tumne bilkul sahi kiya. Jo cheez hamari mehenat ki nahi hai, uspar kabhi lobh nahi karna chahiye.",
    voiceText:
      "Beta Sonu, tumne bilkul sahi kiya. Jo cheez hamari mehenat ki nahi hai, uspar kabhi lobh nahi karna chahiye.",
    durationInFrames: 1125,
  },
  {
    id: 12,
    action: "home_talk",
    speaker: "Maa",
    subtitle:
      "Jiski yeh potli khoyi hai, woh zaroor pareshan hoga. Pata lagao ki yeh kiski hai aur aadar ke saath lauta do.",
    voiceText:
      "Jiski yeh potli khoyi hai, woh zaroor pareshan hoga. Pata lagao ki yeh kiski hai aur aadar ke saath lauta do.",
    durationInFrames: 1125,
  },
  {
    id: 13,
    action: "home_talk",
    speaker: "Sonu",
    subtitle:
      "Haan maa, main abhi gaon mein poochta hoon. Sachai ke raaste par chalne se hi asli khushi aur samman milta hai.",
    voiceText:
      "Haan maa, main abhi gaon mein poochta hoon. Sachai ke raaste par chalne se hi asli khushi aur samman milta hai.",
    durationInFrames: 1125,
  },
  {
    id: 14,
    action: "returning_pouch",
    speaker: "Narrator",
    subtitle:
      "Gaon mein pata karne par Sonu ko maloom hua ki yeh potli Budha Kaka ki thi, jo raaste mein gir gayi thi.",
    voiceText:
      "Gaon mein pata karne par Sonu ko maloom hua ki yeh potli Budha Kaka ki thi, jo raaste mein gir gayi thi.",
    durationInFrames: 1125,
  },
  {
    id: 15,
    action: "returning_pouch",
    speaker: "Sonu",
    subtitle:
      "Pranam Budha Kaka! Yeh potli mujhe raaste mein mili thi. Bina kisi der ke main aapki potli lautaane aaya hoon.",
    voiceText:
      "Pranam Budha Kaka! Yeh potli mujhe raaste mein mili thi. Bina kisi der ke main aapki potli lautaane aaya hoon.",
    durationInFrames: 1125,
  },
  {
    id: 16,
    action: "returning_pouch",
    speaker: "Budha Kaka",
    subtitle:
      "Jeete raho beta Sonu! Meri poore jeevan ki jama-poonji isme thi. Tumhari imandari ne mujhe badi chinta se bacha liya.",
    voiceText:
      "Jeete raho beta Sonu! Meri poore jeevan ki jama-poonji isme thi. Tumhari imandari ne mujhe badi chinta se bacha liya.",
    durationInFrames: 1125,
  },
  {
    id: 17,
    action: "returning_pouch",
    speaker: "Narrator",
    subtitle:
      "Us din ke baad poore gaon mein Sonu ki izzat aur badh gayi. Seekh: sachai aur imandari se mila samman kabhi kam nahi hota.",
    voiceText:
      "Us din ke baad poore gaon mein Sonu ki izzat aur badh gayi. Seekh: sachai aur imandari se mila samman kabhi kam nahi hota.",
    durationInFrames: 1125,
  },
];

export const FULL_STORY_VOICEOVER_TEXT = SACHAI_KO_JIT_SCENES.map(
  (s) => s.voiceText
).join(" ");

interface StickmanProps {
  scenes?: StoryScene[];
  hasVoiceover?: boolean;
}

const getSceneAtFrame = (scenes: StoryScene[], frame: number) => {
  let elapsed = 0;
  for (const scene of scenes) {
    if (frame < elapsed + scene.durationInFrames) {
      return {
        scene,
        localFrame: frame - elapsed,
        sceneStartFrame: elapsed,
      };
    }
    elapsed += scene.durationInFrames;
  }
  const last = scenes[scenes.length - 1];
  const lastStart = Math.max(0, frame - (last.durationInFrames - 1));
  return {
    scene: last,
    localFrame: last.durationInFrames - 1,
    sceneStartFrame: lastStart,
  };
};

export const Stickman: React.FC<StickmanProps> = ({
  scenes = SACHAI_KO_JIT_SCENES,
  hasVoiceover = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { scene, localFrame } = getSceneAtFrame(scenes, frame);

  const villageBg = staticFile("/village_bg.jpg");
  const sonuImg = staticFile("/sonu.png");
  const maaImg = staticFile("/maa.png");
  const kakaImg = staticFile("/kaka.png");
  const voiceSrc = staticFile("/voiceover.mp3");

  // Voice activity window during the first ~72% of each scene so talking motion matches narration
  const voiceActiveFrames = Math.floor(scene.durationInFrames * 0.72);
  const isSpeakingNow =
    scene.speaker !== "Narrator" && localFrame < voiceActiveFrames;

  const talkBounce = isSpeakingNow ? Math.sin(localFrame * 0.35) * 9 : 0;
  const talkTilt = isSpeakingNow ? Math.sin(localFrame * 0.22) * 2.5 : 0;
  const idleBreathing = Math.sin(localFrame * 0.14) * 4;
  const walkStep = Math.abs(Math.sin(localFrame * 0.22)) * 14;

  // Action-specific camera framing so action matches the story beat
  const cameraZoom =
    scene.action === "finding_pouch"
      ? interpolate(localFrame, [0, scene.durationInFrames], [1.06, 1.14], {
          extrapolateRight: "clamp",
        })
      : scene.action === "home_talk" || scene.action === "returning_pouch"
      ? interpolate(localFrame, [0, scene.durationInFrames], [1.04, 1.1], {
          extrapolateRight: "clamp",
        })
      : interpolate(localFrame, [0, scene.durationInFrames], [1.02, 1.08], {
          extrapolateRight: "clamp",
        });

  const cameraPanX =
    scene.action === "walking_path"
      ? interpolate(localFrame, [0, scene.durationInFrames], [-35, 35], {
          extrapolateRight: "clamp",
        })
      : scene.action === "market_crowd"
      ? interpolate(localFrame, [0, scene.durationInFrames], [30, -30], {
          extrapolateRight: "clamp",
        })
      : scene.action === "finding_pouch"
      ? interpolate(localFrame, [0, scene.durationInFrames], [15, -10], {
          extrapolateRight: "clamp",
        })
      : 0;

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // Pouch pickup & handoff progress tied directly to localFrame
  const pouchPickedUp = localFrame >= Math.floor(scene.durationInFrames * 0.38);
  const pouchHandedOver = localFrame >= Math.floor(scene.durationInFrames * 0.45);

  return (
    <AbsoluteFill
      style={{ backgroundColor: "#0B0F19", fontFamily: "sans-serif" }}
    >
      {hasVoiceover && <Audio src={voiceSrc} />}

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          transform: `scale(${cameraZoom}) translate(${cameraPanX}px, 0px)`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={villageBg}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        />

        {/* 1. WALKING_PATH: Sonu walks along the village path */}
        {scene.action === "walking_path" && (
          <div
            style={{
              position: "absolute",
              bottom: 120,
              left: interpolate(
                localFrame,
                [0, scene.durationInFrames],
                [180, 1180],
                { extrapolateRight: "clamp" }
              ),
              transform: `translateY(${-walkStep}px) rotate(${
                scene.speaker === "Sonu" ? talkTilt : 0
              }deg)`,
              width: 255,
              height: 485,
            }}
          >
            <Img
              src={sonuImg}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        )}

        {/* 2. MARKET_CROWD: Sonu walks back from market */}
        {scene.action === "market_crowd" && (
          <div
            style={{
              position: "absolute",
              bottom: 125,
              left: interpolate(
                localFrame,
                [0, scene.durationInFrames],
                [1220, 440],
                { extrapolateRight: "clamp" }
              ),
              transform: `scaleX(-1) translateY(${-walkStep}px) rotate(${
                scene.speaker === "Sonu" ? talkTilt : 0
              }deg)`,
              width: 255,
              height: 485,
            }}
          >
            <Img
              src={sonuImg}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        )}

        {/* 3. FINDING_POUCH: Pouch on ground -> Sonu bends & picks it up */}
        {scene.action === "finding_pouch" && (
          <div style={{ position: "absolute", inset: 0 }}>
            {!pouchPickedUp && (
              <div
                style={{
                  position: "absolute",
                  bottom: 155,
                  left: 980,
                  width: 54,
                  height: 48,
                  backgroundColor: "#C2752B",
                  borderRadius: "50%",
                  border: "3px solid #3E2413",
                  boxShadow: "0 6px 10px rgba(0,0,0,0.35)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -11,
                    left: 14,
                    width: 22,
                    height: 12,
                    backgroundColor: "#FFD166",
                    borderRadius: 3,
                  }}
                />
              </div>
            )}

            <div
              style={{
                position: "absolute",
                bottom: 125,
                left: interpolate(
                  localFrame,
                  [0, Math.floor(scene.durationInFrames * 0.38)],
                  [660, 820],
                  { extrapolateRight: "clamp" }
                ),
                transform: !pouchPickedUp
                  ? `rotate(14deg) translateY(${idleBreathing}px)`
                  : `rotate(${
                      scene.speaker === "Sonu" ? talkTilt : 0
                    }deg) translateY(${
                      scene.speaker === "Sonu" ? talkBounce : idleBreathing
                    }px)`,
                width: 265,
                height: 490,
              }}
            >
              <Img
                src={sonuImg}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              {pouchPickedUp && (
                <div
                  style={{
                    position: "absolute",
                    top: 265,
                    right: 26,
                    width: 44,
                    height: 40,
                    backgroundColor: "#C2752B",
                    borderRadius: "50%",
                    border: "3px solid #3E2413",
                  }}
                />
              )}
            </div>
          </div>
        )}

        {/* 4. HOME_TALK: Sonu & Maa talk (active speaker bounces & tilts) */}
        {scene.action === "home_talk" && (
          <div style={{ position: "absolute", inset: 0, opacity: enterSpring }}>
            <div
              style={{
                position: "absolute",
                bottom: 125,
                left: 450,
                transform: `translateY(${
                  scene.speaker === "Sonu" ? talkBounce : idleBreathing
                }px) rotate(${scene.speaker === "Sonu" ? talkTilt : 0}deg)`,
                width: 255,
                height: 485,
              }}
            >
              <Img
                src={sonuImg}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 125,
                right: 470,
                transform: `scaleX(-1) translateY(${
                  scene.speaker === "Maa" ? talkBounce : idleBreathing
                }px) rotate(${scene.speaker === "Maa" ? talkTilt : 0}deg)`,
                width: 265,
                height: 495,
              }}
            >
              <Img
                src={maaImg}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>
        )}

        {/* 5. RETURNING_POUCH: Sonu walks up to Budha Kaka & hands over pouch */}
        {scene.action === "returning_pouch" && (
          <div style={{ position: "absolute", inset: 0, opacity: enterSpring }}>
            <div
              style={{
                position: "absolute",
                bottom: 125,
                left: interpolate(
                  localFrame,
                  [0, Math.floor(scene.durationInFrames * 0.45)],
                  [340, 690],
                  { extrapolateRight: "clamp" }
                ),
                transform: `translateY(${
                  !pouchHandedOver
                    ? -walkStep * 0.6
                    : scene.speaker === "Sonu"
                    ? talkBounce
                    : idleBreathing
                }px) rotate(${scene.speaker === "Sonu" ? talkTilt : 0}deg)`,
                width: 245,
                height: 475,
              }}
            >
              <Img
                src={sonuImg}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              {!pouchHandedOver && (
                <div
                  style={{
                    position: "absolute",
                    top: 255,
                    right: 20,
                    width: 42,
                    height: 38,
                    backgroundColor: "#C2752B",
                    borderRadius: "50%",
                    border: "3px solid #3E2413",
                  }}
                />
              )}
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 120,
                right: 430,
                transform: `scaleX(-1) translateY(${
                  scene.speaker === "Budha Kaka" ? talkBounce : idleBreathing
                }px) rotate(${
                  scene.speaker === "Budha Kaka" ? talkTilt : 0
                }deg)`,
                width: 265,
                height: 495,
              }}
            >
              <Img
                src={kakaImg}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              {pouchHandedOver && (
                <div
                  style={{
                    position: "absolute",
                    top: 255,
                    left: 38,
                    width: 44,
                    height: 40,
                    backgroundColor: "#C2752B",
                    borderRadius: "50%",
                    border: "3px solid #3E2413",
                  }}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Speaker & Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: 48,
          width: "84%",
          padding: "22px 34px",
          borderRadius: 20,
          backgroundColor: "rgba(11, 15, 26, 0.92)",
          border: "3px solid #F59E0B",
          boxShadow: "0 10px 25px rgba(0,0,0,0.6)",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: "#FBBF24",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            BROZ TOON
          </span>
          <span style={{ color: "#4B5563" }}>•</span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: "#38BDF8",
              backgroundColor: "rgba(56, 189, 248, 0.15)",
              padding: "2px 10px",
              borderRadius: 6,
            }}
          >
            {scene.speaker}
          </span>
          <span style={{ fontSize: 16, color: "#9CA3AF", marginLeft: "auto" }}>
            Scene {scene.id}/{scenes.length}
          </span>
        </div>
        <div
          style={{
            fontSize: 27,
            lineHeight: 1.45,
            fontWeight: 500,
            color: "#F3F4F6",
          }}
        >
          {scene.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default Stickman;
