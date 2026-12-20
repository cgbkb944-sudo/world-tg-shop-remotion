import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";

const cyan = "#36e4ff";
const voice = "https://elevenlabsusercontent.com/database/workspace/b6e9f77c317f4ea4910987ad9c5b8c53/content_generation/3b1evAISjLeHAqI2yRk6/kW2b3XjMirankXSj0T2X/content.mp3?Expires=1797973200&KeyName=assets-cdn-key-1&Signature=3n20InSREdvwLzd9pNOW1FZkO5M=";
const scenes = [
  { tag: "ЦИФРОВЫЕ ТОВАРЫ", title: "WORLD TG SHOP", sub: "Твой магазин прямо в Telegram", accent: "#1677ff" },
  { tag: "БОЛЬШОЙ ВЫБОР", title: "ЗВЁЗДЫ • PREMIUM • ИГРЫ", sub: "Выбирай товар и оформляй заказ", accent: "#8b5cf6" },
  { tag: "ЗАХОДИ СЕЙЧАС", title: "ТВОЙ МАГАЗИН В TELEGRAM", sub: "Открывай бота и покупай удобно", accent: "#13b8a6" }
];

const CatMascot: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame / 8) * 10;
  return <div style={{ position: "relative", width: 310, height: 360, transform: `translateY(${bob}px)` }}>
    <div style={{ position: "absolute", top: 28, left: 36, width: 90, height: 105, background: "#080d19", border: "3px solid #36e4ff", borderRadius: "18px 70px 10px 20px", transform: "rotate(-18deg)" }} />
    <div style={{ position: "absolute", top: 28, right: 36, width: 90, height: 105, background: "#080d19", border: "3px solid #36e4ff", borderRadius: "70px 18px 20px 10px", transform: "rotate(18deg)" }} />
    <div style={{ position: "absolute", top: 75, left: 28, width: 254, height: 240, borderRadius: "48% 48% 44% 44%", background: "radial-gradient(circle at 50% 30%,#25364b,#050914 72%)", border: "4px solid #36e4ff", boxShadow: "0 0 55px #168cff99", display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 48, paddingTop: 94 }}>
        <div style={{ width: 31, height: 19, borderRadius: "50%", background: "#62f5ff", boxShadow: "0 0 22px #36e4ff" }} />
        <div style={{ width: 31, height: 19, borderRadius: "50%", background: "#62f5ff", boxShadow: "0 0 22px #36e4ff" }} />
      </div>
      <div style={{ position: "absolute", top: 144, width: 28, height: 17, borderBottom: "4px solid #8cefff", borderRadius: "50%" }} />
    </div>
    <div style={{ position: "absolute", top: 0, left: 95, fontSize: 64, color: "#36e4ff", textShadow: "0 0 24px #36e4ff" }}>♛</div>
    <div style={{ position: "absolute", bottom: 4, left: 48, right: 48, textAlign: "center", color: cyan, fontSize: 21, fontWeight: 900, letterSpacing: 3 }}>WORLD CAT</div>
  </div>;
};

const ColtMascot: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame / 8 + 1.4) * 10;
  return <div style={{ position: "relative", width: 290, height: 350, transform: `translateY(${bob}px)` }}>
    <div style={{ position: "absolute", top: 54, left: 34, width: 222, height: 220, borderRadius: 62, background: "linear-gradient(145deg,#244c80,#101a35 70%)", border: "4px solid #8a9bff", boxShadow: "0 0 48px #6375ff88" }}>
      <div style={{ position: "absolute", top: 70, left: 38, right: 38, height: 55, borderRadius: 28, background: "#071426", border: "2px solid #9db5ff", display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
        <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#a9f5ff", boxShadow: "0 0 18px #7ceaff" }} />
        <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#a9f5ff", boxShadow: "0 0 18px #7ceaff" }} />
      </div>
      <div style={{ position: "absolute", bottom: 27, left: 68, right: 68, height: 9, borderRadius: 8, background: "#9db5ff", boxShadow: "0 0 16px #9db5ff" }} />
    </div>
    <div style={{ position: "absolute", top: 22, left: 96, width: 98, height: 52, borderRadius: "22px 22px 8px 8px", background: "#1d3260", border: "3px solid #9db5ff" }} />
    <div style={{ position: "absolute", top: 130, left: 3, width: 42, height: 90, borderRadius: 22, background: "#203d70", border: "3px solid #8a9bff" }} />
    <div style={{ position: "absolute", top: 130, right: 3, width: 42, height: 90, borderRadius: 22, background: "#203d70", border: "3px solid #8a9bff" }} />
    <div style={{ position: "absolute", bottom: 4, left: 65, right: 65, textAlign: "center", color: "#b9c5ff", fontSize: 22, fontWeight: 900, letterSpacing: 4 }}>COLT</div>
  </div>;
};

export const StoryAd: React.FC = () => {
  const f = useCurrentFrame();
  const idx = Math.min(2, Math.floor(f / 156));
  const local = f - idx * 156;
  const scene = scenes[idx];
  const fadeIn = interpolate(f, [0, 28], [0, 1], { extrapolateRight: "clamp" });
  const sceneOpacity = interpolate(local, [0, 14, 140, 156], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  const rise = interpolate(local, [0, 24], [42, 0], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 36%,#123b5a,#071426 58%,#020711)", fontFamily: "Arial,sans-serif", color: "#f4fbff", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: .16, backgroundImage: "linear-gradient(#36e4ff22 1px,transparent 1px),linear-gradient(90deg,#36e4ff22 1px,transparent 1px)", backgroundSize: "64px 64px" }} />
    <div style={{ position: "absolute", top: 64, left: 40, right: 40, textAlign: "center", fontSize: 30, fontWeight: 900, letterSpacing: 5, color: cyan, opacity: fadeIn }}>WORLD TG SHOP</div>
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 8, opacity: fadeIn }}>
      <CatMascot frame={f} /><ColtMascot frame={f} />
    </div>
    <div style={{ position: "absolute", top: 850, left: 46, right: 46, textAlign: "center", opacity: sceneOpacity, transform: `translateY(${rise}px)` }}>
      <div style={{ fontSize: 25, letterSpacing: 5, color: cyan, fontWeight: 900, marginBottom: 20 }}>{scene.tag}</div>
      <div style={{ fontSize: idx === 1 ? 49 : 62, fontWeight: 900, lineHeight: 1.08, textShadow: "0 0 28px #36e4ff55" }}>{scene.title}</div>
      <div style={{ fontSize: 31, color: "#c0d8e8", marginTop: 22, lineHeight: 1.25 }}>{scene.sub}</div>
    </div>
    <div style={{ position: "absolute", bottom: 180, left: 48, right: 48, textAlign: "center", border: `2px solid ${scene.accent}`, borderRadius: 30, padding: "25px 10px", background: "#061322dd", boxShadow: `0 0 35px ${scene.accent}66`, opacity: fadeIn }}>
      <div style={{ fontSize: 34, fontWeight: 900 }}>@World_tg_shop_bot</div>
      <div style={{ fontSize: 28, color: cyan, marginTop: 10 }}>@world_tg_shop</div>
    </div>
    <div style={{ position: "absolute", bottom: 64, left: 55, right: 55, height: 5, background: "#17334a", borderRadius: 5 }}>
      <div style={{ height: 5, width: (f / 467 * 100) + "%", background: cyan, borderRadius: 5 }} />
    </div>
    <Audio src={voice} volume={1} />
  </AbsoluteFill>;
};
