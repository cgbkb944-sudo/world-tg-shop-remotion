import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";

const cyan = "#36e4ff";
const white = "#f4fbff";
const scenes = [
  { title: "ТВОЙ МАГАЗИН", sub: "ПРЯМО В TELEGRAM", kicker: "WORLD TG SHOP", product: "✨", detail: "Цифровые товары — в одном месте", accent: "#1677ff" },
  { title: "TELEGRAM STARS", sub: "Пополняй звёзды для любимых функций", kicker: "ЗВЁЗДЫ TELEGRAM", product: "⭐", detail: "Выбирай количество и оформляй заказ", accent: "#8b5cf6" },
  { title: "TELEGRAM PREMIUM", sub: "Выбирай подходящий срок подписки", kicker: "PREMIUM", product: "💎", detail: "3 • 6 • 12 месяцев", accent: "#13b8a6" },
  { title: "ИГРОВЫЕ КЛЮЧИ", sub: "Находи цифровые товары для игр", kicker: "GAME KEYS", product: "🎮", detail: "Каталог пополняется новыми позициями", accent: "#1677ff" },
  { title: "УДОБНО И ПРОСТО", sub: "Открой магазин, выбери товар и оформи заказ", kicker: "ВСЁ В TELEGRAM", product: "📦", detail: "Твой цифровой шоп — всегда под рукой", accent: "#0ea5e9" },
  { title: "ЗАХОДИ В WORLD TG SHOP", sub: "Выбирай. Заказывай. Пользуйся.", kicker: "ТВОЙ МАГАЗИН ПРЯМО В TELEGRAM", product: "🚀", detail: "Подписывайся и следи за новинками", accent: "#1677ff" },
];
const fade = (f:number,s:number,e:number) => interpolate(f,[s,s+14,e-14,e],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const FloatOrb:React.FC<{x:number;y:number;size:number;delay:number;color:string}> = ({x,y,size,delay,color}) => {
 const f=useCurrentFrame(); const drift=Math.sin((f+delay)/17)*22;
 return <div style={{position:"absolute",left:x,top:y+drift,width:size,height:size,borderRadius:"50%",background:color,opacity:.18,filter:"blur(3px)",boxShadow:`0 0 70px ${color}`}}/>;
};
const ProductCard:React.FC<{scene:typeof scenes[number];frame:number}> = ({scene,frame}) => {
 const rise=interpolate(frame,[0,20],[100,0],{extrapolateRight:"clamp"});
 const scale=interpolate(frame,[0,20],[.75,1],{extrapolateRight:"clamp"});
 return <div style={{position:"absolute",top:700,left:110,right:110,height:510,borderRadius:46,background:"linear-gradient(145deg,#102b43,#071523)",border:`2px solid ${scene.accent}`,boxShadow:`0 0 65px ${scene.accent}55`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",transform:`translateY(${rise}px) scale(${scale})`}}>
  <div style={{fontSize:190,filter:"drop-shadow(0 0 30px #36e4ff55)"}}>{scene.product}</div>
  <div style={{fontSize:31,letterSpacing:7,color:cyan,fontWeight:900,marginTop:10}}>{scene.kicker}</div>
  <div style={{fontSize:27,color:"#a8c6d8",marginTop:24,textAlign:"center",padding:"0 30px"}}>{scene.detail}</div>
 </div>;
};
export const StoryAd:React.FC = () => {
 const f=useCurrentFrame(); const idx=Math.min(5,Math.floor(f/150)); const s=idx*150; const scene=scenes[idx]; const opacity=fade(f,s,s+150); const local=f-s;
 const pulse=1+Math.sin(f/9)*.025;
 return <AbsoluteFill style={{background:"radial-gradient(circle at 50% 35%,#123b5a 0%,#07172a 48%,#030914 100%)",fontFamily:"Arial,sans-serif",color:white,overflow:"hidden"}}>
  <AbsoluteFill style={{opacity:.18,backgroundImage:"linear-gradient(#36e4ff22 1px,transparent 1px),linear-gradient(90deg,#36e4ff22 1px,transparent 1px)",backgroundSize:"70px 70px"}}/>
  <FloatOrb x={-60} y={370} size={330} delay={0} color={cyan}/><FloatOrb x={730} y={520} size={250} delay={50} color={scene.accent}/><FloatOrb x={330} y={1250} size={290} delay={90} color="#1677ff"/>
  <div style={{position:"absolute",top:66,left:58,right:58,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:27,letterSpacing:3,color:cyan,fontWeight:900}}><span>WORLD TG SHOP</span><span>CYBER DARK</span></div>
  <div style={{position:"absolute",top:245,left:65,right:65,textAlign:"center",opacity}}>
   <div style={{fontSize:25,letterSpacing:8,color:cyan,marginBottom:30}}>{scene.kicker}</div>
   <div style={{fontSize:65,fontWeight:900,lineHeight:1.04,textShadow:"0 0 35px #36e4ff66",transform:`scale(${pulse})`}}>{scene.title}</div>
   <div style={{fontSize:32,color:"#c0d8e8",marginTop:28,lineHeight:1.3}}>{scene.sub}</div>
  </div>
  <ProductCard scene={scene} frame={local}/>
  <div style={{position:"absolute",top:1280,left:70,right:70,textAlign:"center",opacity:fade(f,s+18,s+132)}}>
   <div style={{fontSize:31,fontWeight:800,color:white}}>ТВОЙ ЦИФРОВОЙ МАГАЗИН</div>
   <div style={{fontSize:25,color:"#a8c6d8",marginTop:15}}>Открой бота и посмотри каталог</div>
  </div>
  <div style={{position:"absolute",bottom:110,left:45,right:45,display:"flex",flexDirection:"column",alignItems:"center",gap:13}}>
   <div style={{fontSize:29,fontWeight:900,color:white,textShadow:"0 0 18px #36e4ff88"}}>@World_tg_shop_bot</div>
   <div style={{fontSize:29,fontWeight:900,color:cyan,textShadow:"0 0 18px #36e4ff88"}}>@world_tg_shop</div>
  </div>
  <div style={{position:"absolute",bottom:48,left:58,right:58,height:5,background:"#17334a",borderRadius:5}}><div style={{height:5,width:(f/900*100)+"%",background:cyan,borderRadius:5}}/></div>
  <Audio src="https://elevenlabsusercontent.com/database/workspace/b6e9f77c317f4ea4910987ad9c5b8c53/content_generation/XIfJTOrn6mUUbwofAyvh/voUkj1EDoi2yyljzgwqG/content.mp3?Expires=1797973200&KeyName=assets-cdn-key-1&Signature=E3wxg0_xqochpCMqH4rjCFNy_H4=" volume={1} playbackRate={1.08} />\n </AbsoluteFill>;
};
