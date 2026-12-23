// UI-only simulation: fixed match values, no combat, physics, or networking.
export const MODES=[
 {id:'arena',name:'TEAM ARENA',sub:'5 vs 5 · 50 points',map:'BREAKWATER',description:'A fast 5 vs 5 team match. First team to 50 points wins.'},
 {id:'zone',name:'ZONE CONTROL',sub:'5 vs 5 · 100 points',map:'CONCOURSE',description:'A team playlist with three synthetic objective indicators.'},
 {id:'practice',name:'PRACTICE',sub:'Local UI lab',map:'BREAKWATER',description:'Inspect the HUD and feedback with no other real players.'}
];
export const KITS=[
 {id:'standard',name:'STRIKER',label:'STANDARD KIT',role:'Balanced',capacity:30,reserve:90},
 {id:'guard',name:'WARDEN',label:'DEFENSE KIT',role:'Shield',capacity:24,reserve:72},
 {id:'scout',name:'SPECTRE',label:'MOBILITY KIT',role:'Agility',capacity:36,reserve:108}
];
export const PLAYERS=[
 ['ECHO_07',1700,16,7,4],['MIRE',1450,12,9,5],['KITE',1175,9,10,6],['WAVE',950,7,12,3],['LOOP',750,6,11,2],
 ['NORTH',1550,14,8,3],['VANTA',1200,11,10,2],['OXIDE',1050,9,13,3],['FROST',850,7,10,2],['RUNE',700,5,9,4]
];
export function newMatch(mode='arena',kit='standard',preset='normal'){
 const m=MODES.find(x=>x.id===mode)||MODES[0],k=KITS.find(x=>x.id===kit)||KITS[0],target=m.id==='zone'?100:50;
 const s={mode:m.id,kit:k.id,target,blue:target===100?62:32,red:target===100?54:26,seconds:254,health:100,ammo:k.capacity,reserve:k.reserve,capacity:k.capacity,events:0,result:null,feedback:'',preset};
 if(preset==='critical'){s.health=20;s.feedback='LOW HEALTH'}
 if(preset==='empty'){s.ammo=0;s.feedback='RELOAD'}
 if(preset==='victory'){s.blue=target;s.result='victory';s.seconds=0}
 if(preset==='defeat'){s.red=target;s.result='defeat';s.seconds=0}
 return s;
}
export function transition(s,a){
 if(s.result)return s;
 switch(a){
 case 'pulse': return s.ammo>0?{...s,ammo:s.ammo-1,feedback:s.ammo===1?'RELOAD':'',events:s.events+1}:{...s,feedback:'RELOAD'};
 case 'reload': {const n=Math.min(s.reserve,s.capacity-s.ammo);return {...s,ammo:s.ammo+n,reserve:s.reserve-n,feedback:n?'READY':s.ammo===s.capacity?'FULL':'NO RESERVE'}}
 case 'damage': {const health=Math.max(0,s.health-28);return {...s,health,feedback:health===0?'RESPAWNING':health<=30?'LOW HEALTH':'HIT'}}
 case 'respawn': return s.health===0?{...s,health:100,feedback:'READY'}:s;
 case 'point':{const blue=Math.min(s.target,s.blue+1);return {...s,blue,result:blue===s.target?'victory':null,feedback:'+100 SCORE'};}
 case 'enemyPoint':{const red=Math.min(s.target,s.red+1);return {...s,red,result:red===s.target?'defeat':null,feedback:'RIVAL SCORED'};}
 case 'tick':{const seconds=Math.max(0,s.seconds-1);return {...s,seconds,result:seconds===0?(s.blue===s.red?'draw':s.blue>s.red?'victory':'defeat'):null};}
 default:return s;
 }
}
export const formatTime=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
