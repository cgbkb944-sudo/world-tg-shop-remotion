import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const C = { bg:"#06101f", cyan:"#36e4ff", blue:"#1677ff", white:"#f4fbff", muted:"#a8c6d8", panel:"#0c2036" };
const scenes = [
  { start:0, end:360, title:"ВЕЧЕР В ГОРОДЕ", lines:["Два друга возвращаются домой","и планируют игровой вечер."], a:"Пойдём домой? Хочу сегодня поиграть!", b:"Я тоже. Давно не запускали нашу игру." },
  { start:360, end:660, title:"ИГРОВОЙ ВЕЧЕР", lines:["Дома всё готово: компьютер,","наушники и хорошее настроение."], a:"Ну что, запускаем?", b:"Подожди... Нам же нужен ключ!" },
  { start:660, end:930, title:"НУЖЕН КЛЮЧ", lines:["Один друг вспоминает, что ключа","для игры у него пока нет."], a:"И где теперь его искать?", b:"Покупай в WORLD TG SHOP. Там есть игровые ключи!" },
  { start:930, end:1290, title:"WORLD TG SHOP", lines:["Открывают каталог, выбирают игру","и оформляют заказ."], a:"Нашёл! NEON RACERS 2099.", b:"Оформляй заказ. Всё просто!" },
  { start:1290, end:1500, title:"КЛЮЧ АКТИВИРОВАН", lines:["Ключ получен. Игра готова","к запуску!"], a:"Есть! Ключ активирован!", b:"Тогда погнали!" },
  { start:1500, end:1740, title:"НОВОЕ ПОСТУПЛЕНИЕ", lines:["Новые игровые ключи уже","появляются в магазине."], a:"Следи за новыми поступлениями!", b:"WORLD TG SHOP. Твой магазин прямо в Telegram." }
];
const fade = (f:number,s:number,e:number) => interpolate(f,[s,s+18,e-18,e],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const Character:React.FC<{x:number; color:string; flip?:boolean; frame:number}> = ({x,color,flip=false,frame}) => {
 const bob=Math.sin(frame/10)*7;
 return <div style={{position:"absolute",left:x, bottom:250+bob, width:260,height:520, transform:flip?"scaleX(-1)":"none"}}>
  <div style={{position:"absolute",left:72,top:0,width:116,height:116,borderRadius:60,background:"#d9a77e",border:"5px solid #07182b",boxShadow:"0 0 24px #36e4ff55"}}/>
  <div style={{position:"absolute",left:48,top:108,width:164,height:260,borderRadius:"48px 48px 24px 24px",background:color,border:"5px solid #07182b"}}/>
  <div style={{position:"absolute",left:68,top:350,width:55,height:160,borderRadius:24,background:"#101d31"}}/>
  <div style={{position:"absolute",left:142,top:350,width:55,height:160,borderRadius:24,background:"#101d31"}}/>
  <div style={{position:"absolute",left:96,top:43,width:14,height:14,borderRadius:9,background:"#06101f"}}/>
  <div style={{position:"absolute",left:150,top:43,width:14,height:14,borderRadius:9,background:"#06101f"}}/>
 </div>
};
const Bubble:React.FC<{text:string;right?:boolean}> = ({text,right=false}) => <div style={{alignSelf:right?"flex-end":"flex-start",maxWidth:"82%",background:"#102b43",border:"2px solid #36e4ff",borderRadius:24,padding:"22px 28px",fontSize:34,lineHeight:1.25,color:C.white,boxShadow:"0 0 30px #1bbfe533"}}>{text}</div>;
export const StoryAd:React.FC = () => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const scene=scenes.find(s=>f>=s.start&&f<s.end) || scenes[5];
 const opacity=fade(f,scene.start,scene.end);
 const local=f-scene.start;
 return <AbsoluteFill style={{background:"radial-gradient(circle at 50% 35%,#123b5a 0%,#07172a 48%,#030914 100%)",fontFamily:"Arial,sans-serif",color:C.white,overflow:"hidden"}}>
  <AbsoluteFill style={{opacity:0.18,backgroundImage:"linear-gradient(#36e4ff22 1px,transparent 1px),linear-gradient(90deg,#36e4ff22 1px,transparent 1px)",backgroundSize:"70px 70px"}}/>
  <div style={{position:"absolute",top:70,left:60,right:60,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:28,letterSpacing:4,color:C.cyan,fontWeight:800}}><span>WORLD TG SHOP</span><span>CYBER DARK</span></div>
  <div style={{position:"absolute",top:210,left:70,right:70,textAlign:"center",opacity}}>
   <div style={{fontSize:26,letterSpacing:8,color:C.cyan,marginBottom:24}}>ИСТОРИЯ WORLD TG SHOP</div>
   <div style={{fontSize:64,fontWeight:900,lineHeight:1.05,textShadow:"0 0 30px #36e4ff66"}}>{scene.title}</div>
   <div style={{fontSize:32,color:C.muted,marginTop:28,lineHeight:1.35}}>{scene.lines.map((l,i)=><div key={i}>{l}</div>)}</div>
  </div>
  {scene.start<930 && <><Character x={190} color="#1677ff" frame={f}/><Character x={620} color="#16a6b5" flip frame={f}/></>}
  {scene.start>=930 && scene.start<1290 && <div style={{position:"absolute",left:90,right:90,top:760,bottom:400,borderRadius:34,background:"linear-gradient(145deg,#102b43,#071523)",border:"3px solid #36e4ff",boxShadow:"0 0 60px #1677ff55",padding:38}}>
   <div style={{fontSize:38,color:C.cyan,fontWeight:900}}>КАТАЛОГ ИГР</div><div style={{marginTop:40,fontSize:48,fontWeight:800}}>NEON RACERS 2099</div><div style={{marginTop:24,fontSize:30,color:C.muted}}>Цифровой ключ • Мгновенный заказ</div>
   <div style={{marginTop:60,background:"#1677ff",borderRadius:20,padding:26,textAlign:"center",fontSize:38,fontWeight:900}}>ОФОРМИТЬ ПОКУПКУ</div>
   <div style={{marginTop:36,fontSize:28,color:"#7af3ff"}}>WORLD TG SHOP • безопасный каталог</div>
  </div>}
  {scene.start>=1290 && scene.start<1500 && <div style={{position:"absolute",top:800,left:70,right:70,textAlign:"center",fontSize:68,fontWeight:900,color:"#7dffcf",textShadow:"0 0 45px #25ffb5"}}>✓ KEY ACTIVATED!</div>}
  {scene.start>=1500 && <div style={{position:"absolute",top:760,left:70,right:70,textAlign:"center",background:"#0c2036",border:"3px solid #36e4ff",borderRadius:34,padding:50,boxShadow:"0 0 70px #1677ff55"}}><div style={{fontSize:42,color:C.cyan,fontWeight:900}}>НОВЫЕ КЛЮЧИ В НАЛИЧИИ</div><div style={{fontSize:64,fontWeight:900,marginTop:34}}>WORLD TG SHOP</div><div style={{fontSize:42,color:C.white,marginTop:34}}>@World_tg_shop_bot</div><div style={{fontSize:28,color:C.muted,marginTop:26}}>ТВОЙ МАГАЗИН ПРЯМО В TELEGRAM</div></div>}
  {scene.start<1500 && <div style={{position:"absolute",left:60,right:60,bottom:90,display:"flex",flexDirection:"column",gap:18,opacity}}>
   <Bubble text={scene.a}/><Bubble text={scene.b} right/>
  </div>}
  <div style={{position:"absolute",bottom:30,left:60,right:60,height:5,background:"#17334a",borderRadius:5}}><div style={{height:5,width:(f/1740*100)+"%",background:C.cyan,borderRadius:5}}/></div>
 </AbsoluteFill>;
};
