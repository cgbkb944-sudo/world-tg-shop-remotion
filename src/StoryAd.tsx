import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";
const cyan="#36e4ff";
const scenes=[
 {title:"WORLD TG SHOP",sub:"ТВОЙ МАГАЗИН ПРЯМО В TELEGRAM",tag:"ЦИФРОВЫЕ ТОВАРЫ",accent:"#1677ff"},
 {title:"ЗВЁЗДЫ • PREMIUM",sub:"Выбирай нужное и оформляй заказ",tag:"В ОДНОМ КАТАЛОГЕ",accent:"#8b5cf6"},
 {title:"ЗАХОДИ В МАГАЗИН",sub:"Открой бота и найди свой товар",tag:"WORLD TG SHOP",accent:"#13b8a6"}
];
const Mascot:React.FC<{frame:number}> = ({frame})=>{
 const bob=Math.sin(frame/8)*13;
 return <div style={{position:"absolute",top:450,left:0,right:0,display:"flex",justifyContent:"center",transform:`translateY(${bob}px)`}}>
  <div style={{width:430,height:430,borderRadius:220,background:"radial-gradient(circle at 50% 40%,#153d60,#071426 70%)",border:`3px solid ${cyan}`,boxShadow:"0 0 75px #168cff88",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
   <div style={{fontSize:265,filter:"drop-shadow(0 0 25px #168cff)"}}>🐈‍⬛</div>
   <div style={{position:"absolute",top:26,fontSize:66,textShadow:"0 0 25px #36e4ff"}}>♛</div>
   <div style={{position:"absolute",bottom:28,fontSize:34,fontWeight:900,color:cyan,letterSpacing:4}}>WORLD CAT</div>
  </div>
 </div>;
};
export const StoryAd:React.FC=()=>{
 const f=useCurrentFrame(); const idx=Math.min(2,Math.floor(f/150)); const local=f-idx*150; const scene=scenes[idx];
 const opacity=interpolate(local,[0,16,134,150],[0,1,1,0],{extrapolateRight:"clamp"});
 const rise=interpolate(local,[0,24],[55,0],{extrapolateRight:"clamp"});
 return <AbsoluteFill style={{background:"radial-gradient(circle at 50% 40%,#123b5a,#071426 58%,#020711)",fontFamily:"Arial,sans-serif",color:"#f4fbff",overflow:"hidden"}}>
  <AbsoluteFill style={{opacity:.15,backgroundImage:"linear-gradient(#36e4ff22 1px,transparent 1px),linear-gradient(90deg,#36e4ff22 1px,transparent 1px)",backgroundSize:"64px 64px"}}/>
  <div style={{position:"absolute",top:70,left:55,right:55,textAlign:"center",fontSize:28,fontWeight:900,letterSpacing:5,color:cyan}}>WORLD TG SHOP</div>
  <Mascot frame={f}/>
  <div style={{position:"absolute",top:970,left:55,right:55,textAlign:"center",opacity,transform:`translateY(${rise}px)`}}>
   <div style={{fontSize:25,letterSpacing:5,color:cyan,fontWeight:900,marginBottom:20}}>{scene.tag}</div>
   <div style={{fontSize:59,fontWeight:900,lineHeight:1.05,textShadow:"0 0 28px #36e4ff55"}}>{scene.title}</div>
   <div style={{fontSize:30,color:"#c0d8e8",marginTop:22,lineHeight:1.25}}>{scene.sub}</div>
  </div>
  <div style={{position:"absolute",bottom:185,left:50,right:50,textAlign:"center",border:`2px solid ${scene.accent}`,borderRadius:32,padding:"25px 10px",background:"#061322dd",boxShadow:`0 0 35px ${scene.accent}66`}}>
   <div style={{fontSize:31,fontWeight:900}}>@World_tg_shop_bot</div>
   <div style={{fontSize:27,color:cyan,marginTop:10}}>@world_tg_shop</div>
  </div>
  <div style={{position:"absolute",bottom:65,left:55,right:55,height:5,background:"#17334a",borderRadius:5}}><div style={{height:5,width:(f/450*100)+"%",background:cyan,borderRadius:5}}/></div>
  <Audio src="https://elevenlabsusercontent.com/database/workspace/b6e9f77c317f4ea4910987ad9c5b8c53/content_generation/XIfJTOrn6mUUbwofAyvh/voUkj1EDoi2yyljzgwqG/content.mp3?Expires=1797973200&KeyName=assets-cdn-key-1&Signature=E3wxg0_xqochpCMqH4rjCFNy_H4=" volume={1} playbackRate={2}/>
 </AbsoluteFill>;
};
