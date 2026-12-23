export const PLAYERS = [
  {id:"kai",name:"KAI MORI",surname:"MORI",initials:"KM",nation:"JPN",style:"BASELINER",desc:"빠른 발과 안정적인 랠리",power:77,control:92,speed:88,color:"#c8ff3c",kit:0xb8f338,skin:0xc9916e},
  {id:"leo",name:"LEO VARGAS",surname:"VARGAS",initials:"LV",nation:"ESP",style:"POWER SERVER",desc:"강력한 서브와 포핸드",power:94,control:76,speed:79,color:"#ff805a",kit:0xf66a45,skin:0xb87955},
  {id:"noah",name:"NOAH PARK",surname:"PARK",initials:"NP",nation:"KOR",style:"ALL-COURTER",desc:"균형 잡힌 올라운드 플레이",power:84,control:85,speed:85,color:"#62cfff",kit:0x57bdf1,skin:0xe1b38c},
  {id:"mina",name:"MINA REED",surname:"REED",initials:"MR",nation:"GBR",style:"COUNTER",desc:"정교한 리턴과 코트 커버",power:73,control:94,speed:90,color:"#c5a4ff",kit:0xbfa1ff,skin:0xc28c70}
];
export const COURTS = [
  {id:"hard",name:"CENTRAL ARENA",surface:"HARD",sub:"하드 코트 · 야간",color:"#247cb6",outer:"#205a52",pace:"FAST"},
  {id:"clay",name:"SUNSET CLUB",surface:"CLAY",sub:"클레이 코트 · 저녁",color:"#bc6747",outer:"#7c5138",pace:"SLOW"},
  {id:"grass",name:"GREEN GARDEN",surface:"GRASS",sub:"잔디 코트 · 주간",color:"#47805c",outer:"#314e41",pace:"FAST"}
];
export function newMatch(format="game",preset="start"){
  let points=[0,0];
  if(preset==="deuce") points=format==="game"?[3,3]:[6,6];
  if(preset==="match-point") points=format==="game"?[3,1]:[6,3];
  if(preset==="opponent-point") points=format==="game"?[1,3]:[3,6];
  return {format,points,winner:null,total:0,history:[],server:0,last:null,seed:[...points]};
}
export function scoreLabels(state){
  if(state.format==="tiebreak") return state.points.map(String);
  const [a,b]=state.points;
  if(state.winner!==null)return state.winner===0?["G","–"]:["–","G"];
  if(a>=3&&b>=3){
    if(a===b)return ["40","40"];
    return a>b?["AD","40"]:["40","AD"];
  }
  return state.points.map(p=>["0","15","30","40"][Math.min(3,p)]);
}
export function award(state,side){
  if(state.winner!==null||![0,1].includes(side))return state;
  const points=[...state.points];points[side]++;
  const need=state.format==="tiebreak"?7:4;
  const winner=points[side]>=need&&points[side]-points[1-side]>=2?side:null;
  const total=state.total+1;
  const prior=state.seed[0]+state.seed[1];
  const server=state.format==="tiebreak"?Math.floor((prior+total+1)/2)%2:0;
  return {...state,points,winner,total,server,last:side,history:[...state.history,side]};
}
export function situation(state){
  if(state.winner!==null)return "MATCH COMPLETE";
  const [a,b]=state.points,need=state.format==="tiebreak"?7:4;
  if(a===b&&a>=need-1)return state.format==="game"?"DEUCE":"TIE";
  if(a+1>=need&&a+1-b>=2)return "MATCH POINT";
  if(b+1>=need&&b+1-a>=2)return "BREAK POINT";
  return "READY TO SERVE";
}
export function stats(state){
  const last=state.history;return {won:last.filter(x=>x===0).length,lost:last.filter(x=>x===1).length,total:last.length};
}
