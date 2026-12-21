import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";

const cyan = "#43eaff";
const voice = "https://elevenlabsusercontent.com/database/workspace/b6e9f77c317f4ea4910987ad9c5b8c53/content_generation/oZDcmgva0uxtFfi8jVf2/i6VqmeSG5ttvaSEJH3Ix/content.mp3?response-content-disposition=attachment%3B%20filename%3D%22ElevenLabs_audio_elevenlabs-v4_Russian-languag_2026-12-20T20%3A34%3A59.mp3%22%3B%20filename%2A%3DUTF-8%27%27ElevenLabs_audio_elevenlabs-v4_Russian-languag_2026-12-20T20%253A34%253A59.mp3&Expires=1797973200&KeyName=assets-cdn-key-1&Signature=5o5dzdBCSRObx22nDDiWFk6R8W8=";
const scenes = [
  { kicker: "ТВОЙ МАГАЗИН ПРЯМО В TELEGRAM", title: "WORLD TG SHOP", sub: "Всё нужное — в одном месте", accent: "#24dfff" },
  { kicker: "ВЫБИРАЙ И ПОКУПАЙ", title: "ЗВЁЗДЫ • PREMIUM • ИГРЫ", sub: "Удобный каталог. Быстрое оформление.", accent: "#9b8cff" },
  { kicker: "ТВОИ ПОКУПКИ УЖЕ ЖДУТ", title: "ЗАХОДИ В БОТА", sub: "Открывай WORLD TG SHOP прямо сейчас", accent: "#31e4bd" }
];

const CatMascot: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame / 10) * 9;
  return <div style={{ position: "relative", width: 300, height: 330, transform: `translateY(${bob}px)`, filter: "drop-shadow(0 10px 12px #0007)" }}>
    <div style={{ position: "absolute", top: 26, left: 36, width: 86, height: 105, background: "#080d19", border: "3px solid #36e4ff", borderRadius: "18px 70px 10px 20px", transform: "rotate(-18deg)" }} />
    <div style={{ position: "absolute", top: 26, right: 36, width: 86, height: 105, background: "#080d19", border: "3px solid #36e4ff", borderRadius: "70px 18px 20px 10px", transform: "rotate(18deg)" }} />
    <div style={{ position: "absolute", top: 72, left: 26, width: 248, height: 226, borderRadius: "48% 48% 44% 44%", background: "radial-gradient(circle at 50% 25%,#30445b,#080d19 72%)", border: "4px solid #36e4ff", boxShadow: "0 0 18px #168cff55,inset 0 0 16px #36e4ff12", display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 48, paddingTop: 89 }}>
        <div style={{ width: 30, height: 18, borderRadius: "50%", background: "#8affff", boxShadow: "0 0 24px #36e4ff" }} />
        <div style={{ width: 30, height: 18, borderRadius: "50%", background: "#8affff", boxShadow: "0 0 24px #36e4ff" }} />
      </div>
      <div style={{ position: "absolute", top: 139, width: 28, height: 15, borderBottom: "4px solid #8cefff", borderRadius: "50%" }} />
      <div style={{ position: "absolute", bottom: 13, left: 50, right: 50, height: 8, borderRadius: 9, background: "#102a3c", border: "1px solid #36e4ff" }} />
    </div>
    <div style={{ position: "absolute", top: 0, left: 101, fontSize: 57, color: "#36e4ff", textShadow: "0 0 24px #36e4ff" }}>♛</div>
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", color: cyan, fontSize: 17, fontWeight: 900, letterSpacing: 4 }}>WORLD CAT</div>
  </div>;
};

const VoltMascot: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame / 10 + 1.4) * 9;
  return <div style={{ position: "relative", width: 270, height: 325, transform: `translateY(${bob}px)`, filter: "drop-shadow(0 22px 24px #0009)" }}>
    <div style={{ position: "absolute", top: 48, left: 27, width: 216, height: 214, borderRadius: 58, background: "linear-gradient(145deg,#345e9b,#101a35 70%)", border: "4px solid #9aaaff", boxShadow: "0 0 18px #6375ff44,inset 0 0 14px #aab8ff12" }}>
      <div style={{ position: "absolute", top: 67, left: 34, right: 34, height: 52, borderRadius: 28, background: "#071426", border: "2px solid #b4c1ff", display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
        <div style={{ width: 19, height: 19, borderRadius: "50%", background: "#a9f5ff", boxShadow: "0 0 18px #7ceaff" }} />
        <div style={{ width: 19, height: 19, borderRadius: "50%", background: "#a9f5ff", boxShadow: "0 0 18px #7ceaff" }} />
      </div>
      <div style={{ position: "absolute", bottom: 25, left: 65, right: 65, height: 8, borderRadius: 8, background: "#b9c5ff", boxShadow: "0 0 16px #9db5ff" }} />
    </div>
    <div style={{ position: "absolute", top: 17, left: 91, width: 92, height: 48, borderRadius: "22px 22px 8px 8px", background: "#1d3260", border: "3px solid #9db5ff" }} />
    <div style={{ position: "absolute", top: 119, left: 0, width: 39, height: 86, borderRadius: 22, background: "#203d70", border: "3px solid #8a9bff" }} />
    <div style={{ position: "absolute", top: 119, right: 0, width: 39, height: 86, borderRadius: 22, background: "#203d70", border: "3px solid #8a9bff" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", color: "#c2ccff", fontSize: 17, fontWeight: 900, letterSpacing: 4 }}>VOLT</div>
  </div>;
};

const ProductPill: React.FC<{ icon: string; label: string; color: string }> = ({ icon, label, color }) =>
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 20px", borderRadius: 22, background: "#0c2034ee", border: `1.5px solid ${color}88`, boxShadow: `0 0 22px ${color}22`, minWidth: 235 }}>
    <span style={{ fontSize: 30 }}>{icon}</span><span style={{ fontSize: 23, fontWeight: 800, letterSpacing: 1 }}>{label}</span>
  </div>;

export const StoryAd: React.FC = () => {
  const f = useCurrentFrame();
  const idx = Math.min(2, Math.floor(f / 156));
  const local = f - idx * 156;
  const scene = scenes[idx];
  const fadeIn = interpolate(f, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const sceneOpacity = interpolate(local, [0, 16, 138, 156], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  const rise = interpolate(local, [0, 24], [35, 0], { extrapolateRight: "clamp" });
  const pulse = 0.72 + Math.sin(f / 13) * 0.08;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 31%,#174b70 0%,#0a1c32 48%,#030812 100%)", fontFamily: "Arial,sans-serif", color: "#f5fbff", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: .09, backgroundImage: "linear-gradient(#36e4ff18 1px,transparent 1px),linear-gradient(90deg,#36e4ff18 1px,transparent 1px)", backgroundSize: "58px 58px", transform: `perspective(500px) rotateX(10deg) scale(1.3) translateY(${Math.sin(f/30)*8}px)` }} />
    <div style={{ position: "absolute", top: 300, left: -180, width: 650, height: 650, borderRadius: "50%", border: "2px solid #36e4ff22", boxShadow: "0 0 28px #168cff12", transform: `scale(${pulse})` }} />
    <div style={{ position: "absolute", top: 240, right: -210, width: 680, height: 680, borderRadius: "50%", border: "2px solid #8a9bff22", boxShadow: "0 0 30px #6375ff12", transform: `scale(${1.15-pulse/8})` }} />
    <div style={{ position: "absolute", top: 54, left: 48, right: 48, textAlign: "center", opacity: fadeIn }}>
      <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: 7, color: cyan, textShadow: "0 0 10px #36e4ff44" }}>WORLD TG SHOP</div>
      <div style={{ width: 180, height: 3, margin: "15px auto 0", borderRadius: 4, background: "linear-gradient(90deg,transparent,#43eaff,transparent)" }} />
    </div>
    <div style={{ position: "absolute", top: 255, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 4, opacity: fadeIn }}>
      <CatMascot frame={f} /><ColtMascot frame={f} />
    </div>
    <div style={{ position: "absolute", top: 730, left: 42, right: 42, textAlign: "center", opacity: sceneOpacity, transform: `translateY(${rise}px)` }}>
      <div style={{ fontSize: 21, letterSpacing: 3, color: scene.accent, fontWeight: 900, marginBottom: 17 }}>{scene.kicker}</div>
      <div style={{ fontSize: idx === 1 ? 43 : 58, fontWeight: 900, lineHeight: 1.06, letterSpacing: idx === 1 ? 0 : 1, textShadow: "0 4px 26px #36e4ff55" }}>{scene.title}</div>
      <div style={{ fontSize: 27, color: "#c8ddeb", marginTop: 18, lineHeight: 1.25 }}>{scene.sub}</div>
    </div>
    {idx === 1 ? <div style={{ position: "absolute", top: 965, left: 60, right: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 13, opacity: sceneOpacity }}>
      <ProductPill icon="⭐" label="TELEGRAM STARS" color="#43eaff" />
      <ProductPill icon="💎" label="TELEGRAM PREMIUM" color="#9b8cff" />
      <ProductPill icon="🎮" label="ИГРОВЫЕ КЛЮЧИ" color="#31e4bd" />
    </div> : null}
    <div style={{ position: "absolute", bottom: 164, left: 58, right: 58, textAlign: "center", border: `1.5px solid ${scene.accent}aa`, borderRadius: 26, padding: "22px 12px", background: "linear-gradient(120deg,#071827ee,#102b42ee)", boxShadow: `0 0 16px ${scene.accent}22,inset 0 0 12px #ffffff05`, opacity: fadeIn }}>
      <div style={{ fontSize: 31, fontWeight: 900, letterSpacing: 1 }}>@World_tg_shop_bot</div>
      <div style={{ fontSize: 24, color: cyan, marginTop: 9 }}>КАНАЛ: @world_tg_shop</div>
    </div>
    <div style={{ position: "absolute", bottom: 72, left: 58, right: 58, height: 4, background: "#17334a", borderRadius: 5 }}>
      <div style={{ height: 4, width: (f / 467 * 100) + "%", background: "linear-gradient(90deg,#1677ff,#43eaff)", borderRadius: 5, boxShadow: "0 0 12px #43eaff" }} />
    </div>
    <Audio src={voice} volume={1} />
  </AbsoluteFill>;
};
