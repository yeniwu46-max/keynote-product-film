import React, {type CSSProperties} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource-variable/inter';
import story from './film.json';

const timing = story.timing;
const ink = '#292236';
const at = (left:number, top:number, width?:number, height?:number):CSSProperties => ({position:'absolute',left,top,width,height});
function progress(frame:number, start:number, end:number) {
  const t = interpolate(frame,[start,end],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return t*t*t*(10+t*(-15+6*t));
}
const between = (from:number,to:number,p:number) => from+(to-from)*p;

const button = {x:641,y:272,w:164,h:46};
const source = {x:47,y:205};
const destination = {x:837,y:207};
function Mark({filled=false,size=20}:{filled?:boolean;size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18l-7-5-7 5z" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}
function Pointer({x,y,pressed}:{x:number;y:number;pressed:number}) {
  return <svg width="36" height="45" viewBox="0 0 36 45" style={{...at(x-2,y-2),transformOrigin:'2px 2px',transform:'scale('+(1-.14*pressed)+')',filter:'drop-shadow(1px 3px 2px #23143950)'}}>
    <path d="M2 2L31 24 18 25 13 39Z" fill="white" stroke={ink} strokeWidth="2.5" strokeLinejoin="round"/></svg>;
}
function Notebook({frame}:{frame:number}) {
  const appear=progress(frame,36,timing.land);
  const save=progress(frame,timing.press,timing.arrive);
  const close=progress(frame,timing.outro,timing.hold);
  const contact=progress(frame,timing.land+2,timing.press-4);
  const press=progress(frame,timing.press-2,timing.press+1)*(1-progress(frame,timing.press+1,timing.press+7));
  const moveAway=progress(frame,timing.arrive+8,timing.arrive+34);
  const targetX=button.x+button.w*.52, targetY=button.y+button.h*.51;
  const px=between(360,targetX,contact)+Math.sin(contact*Math.PI)*33-185*moveAway;
  const py=between(362,targetY,contact)-Math.sin(contact*Math.PI)*52+95*moveAway;
  const scale=between(1.26,1,appear)*(1-.6*close);
  return <div style={{...at(90,137,1100,458),boxSizing:'border-box',borderRadius:21,overflow:'hidden',
    opacity:progress(frame,35,58)*(1-close),background:'#fff',color:ink,
    boxShadow:'0 24px 65px #26174436, 0 1px 4px #25133722',
    transform:'perspective(1700px) translateY('+between(190,0,appear)+'px) rotateY('+between(-6,0,appear)+'deg) rotateX('+between(4,0,appear)+'deg) scale('+scale+')'}}>
    <div style={{height:49,borderBottom:'1px solid #e5dfed',background:'#faf9fb',display:'flex',alignItems:'center',gap:10,padding:'0 23px'}}>
      <Mark filled size={16}/><b style={{fontSize:20,letterSpacing:-1.1}}>{story.product}</b>
      <span style={{color:'#8a8093',marginLeft:22,fontSize:16}}>{story.source}</span>
    </div>
    <div style={{...at(47,90),fontSize:22,color:'#7b6d8a'}}>{story.note}</div>
    <div style={{...at(47,124),fontSize:46,lineHeight:1,fontWeight:640,letterSpacing:-2.6,visibility:frame<timing.land?'hidden':'visible'}}>{story.headline.join(' ')}</div>
    <div style={{...at(47,183),fontSize:18,color:'#756c7a'}}>{story.before}</div>
    <div style={{...at(47,264),fontSize:18,color:'#756c7a'}}>{story.after}</div>
    <div style={{...at(824,50,276,408),background:'#f4f0fa',borderLeft:'1px solid #e2dbe9'}}/>
    <div style={{...at(838,126),display:'flex',gap:8,alignItems:'center',fontSize:22,letterSpacing:-.8,color:'#524061'}}><Mark size={20}/>Pinned
      <span style={{fontSize:16,padding:'1px 8px',borderRadius:20,background:'#e2d9ed'}}>{frame>=timing.arrive?1:0}</span></div>
    <div style={{...at(destination.x-5,destination.y-21,252,123),borderRadius:12,background:save>.95?'#fff':'transparent',border:'1px '+(save>.95?'solid #e7dff1':'dashed #c6b9d3')}}/>
    <div style={{...at(destination.x+20,destination.y+18),fontSize:17,color:'#8a7b97',opacity:1-progress(frame,timing.press,timing.press+10)}}>No passages yet</div>
    <div style={{...at(source.x-4,source.y+4,430,47),borderRadius:6,background:'#e9e2ff',opacity:.4+.6*(1-save)}}/>
    <div style={{...at(source.x+6,source.y+13),fontSize:24,color:ink,opacity:save,fontWeight:520}}>{story.quote}</div>
    <div style={{...at(between(source.x+6,destination.x+12,save),between(source.y+13,destination.y+4,save)-44*Math.sin(save*Math.PI),between(540,222,save)),
      color:save>.5?'#503692':ink,fontWeight:580,fontSize:between(25,28,save),lineHeight:1.1,letterSpacing:-1,
      transform:'rotate('+(-3*Math.sin(save*Math.PI))+'deg)'}}>{story.quote}</div>
    <div style={{...at(button.x,button.y,button.w,button.h),background:frame<timing.press?story.accent:'#ebe4fb',color:frame<timing.press?'#fff':'#4e3280',
      display:'flex',alignItems:'center',justifyContent:'center',gap:8,borderRadius:12,fontSize:18,fontWeight:620,transform:'scale('+(1-.05*press)+')'}}>
      <Mark filled={frame>=timing.press} size={17}/>{frame<timing.press?'Pin passage':'Pinned'}</div>
    <div style={{opacity:progress(frame,timing.land-5,timing.land+5)*(1-progress(frame,timing.arrive+26,timing.arrive+42))}}><Pointer x={px} y={py} pressed={press}/></div>
  </div>;
}
export function Film() {
  const f=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const unit=Math.min(width/1280,height/720);
  const [fontHandle]=React.useState(()=>delayRender('Load local Inter'));
  React.useEffect(()=>{
    document.fonts.load('650 40px "Inter Variable"').then(()=>continueRender(fontHandle),()=>continueRender(fontHandle));
  },[fontHandle]);
  const settle=progress(f,8,31), titleOut=progress(f,46,timing.land), end=progress(f,timing.outro,timing.hold);
  const titleColor=(start:number[])=>'rgb('+start.map((channel,i)=>Math.round(between(channel,[41,34,54][i],titleOut))).join(',')+')';
  return <AbsoluteFill style={{background:'#221331',fontFamily:'"Inter Variable", Arial, sans-serif'}}>
    <div style={{...at((width-1280*unit)/2,(height-720*unit)/2,1280,720),transformOrigin:'0 0',transform:'scale('+unit+')',overflow:'hidden',
      background:'radial-gradient(ellipse at 90% 17%,#dac4ff 0,transparent 55%),linear-gradient(134deg,#422278,#986bdb 55%,#d7c6ed)'}}>
      <div style={{...at(0,0,1280,720),background:'#241337',opacity:1-progress(f,25,70)}}/>
      <Notebook frame={f}/>
      {f<timing.land&&<div style={{...at(between(56,137,titleOut),between(237,261,titleOut)),color:titleColor([255,255,255]),
        transformOrigin:'8% 50%',transform:'scale('+between(3.8,1,settle)+')',whiteSpace:'nowrap',
        fontSize:between(153,46,titleOut),lineHeight:1,fontWeight:between(between(490,790,progress(f,5,18)),640,titleOut),letterSpacing:between(-10,-2.6,titleOut)}}>
        {story.headline[0]} <span style={{display:'inline-block',color:titleColor([211,177,255]),opacity:progress(f,16,29),transform:'translateX('+between(100,0,settle)+'px)'}}>{story.headline[1]}</span></div>}
      <div style={{...at(0,0,1280,720),background:'#f8f6fb',opacity:end}}/>
      <div style={{...at(0,260,1280),textAlign:'center',color:'#412071',opacity:progress(f,timing.outro+16,timing.hold),transform:'translateY('+between(32,0,end)+'px)'}}>
        <div style={{fontSize:110,lineHeight:1.1,fontWeight:720,letterSpacing:-9}}>{story.product}</div>
        <div style={{marginTop:10,fontSize:28,color:'#685575',letterSpacing:-.7}}>{story.category}</div></div>
    </div>
    <Audio src={staticFile('score.wav')}/>
  </AbsoluteFill>;
}
