// Synthetic game UI state. No physics, enemies, targeting, or weapon implementation.
export const MISSIONS=[
 {id:'relay',number:'01',name:'RELAY STATION',subtitle:'RELAY 07 / ORBITAL RING',description:'통신이 끊긴 궤도 중계소에서 신호 코어를 회수하고 귀환하십시오.',count:3,item:'신호 코어',en:'SIGNAL CORES',code:'R-07',color:'#6ce4e4'},
 {id:'lab',number:'02',name:'DARK SECTOR',subtitle:'SECTOR 12 / RESEARCH BAY',description:'암전된 연구 구역에서 데이터 모듈을 복구하고 출구를 활성화하십시오.',count:2,item:'데이터 모듈',en:'DATA MODULES',code:'D-12',color:'#e3bc90'},
 {id:'exodus',number:'03',name:'EXODUS BAY',subtitle:'DOCK 03 / EVACUATION BAY',description:'귀환 경로의 비콘을 활성화하고 마지막 수송 지점으로 이동하십시오.',count:4,item:'귀환 비콘',en:'EVAC BEACONS',code:'E-03',color:'#a9b8f1'}
];
export const TOOLS=[
 {id:'pulse',name:'PULSE-12',type:'PULSE PROJECTOR',detail:'표준 에너지 모듈',capacity:12,reserve:24,color:'#ffa346',index:0},
 {id:'arc',name:'ARC-08',type:'ARC PROJECTOR',detail:'청록색 아크 코어',capacity:8,reserve:16,color:'#6fe7e7',index:1},
 {id:'nova',name:'NOVA-05',type:'NOVA PROJECTOR',detail:'고광량 플라즈마 코어',capacity:5,reserve:10,color:'#ffd372',index:2}
];
export function newRun(mission='relay',tool='pulse',difficulty='standard',preset='normal'){
 const m=MISSIONS.find(x=>x.id===mission)||MISSIONS[0],t=TOOLS.find(x=>x.id===tool)||TOOLS[0];
 const state={mission:m.id,tool:t.id,difficulty,health:100,shield:30,charge:t.capacity,reserve:t.reserve,capacity:t.capacity,goal:m.count,progress:0,pulses:0,refills:0,hits:0,outcome:null,last:'DEPLOYED'};
 if(preset==='critical'){state.health=20;state.shield=0;state.last='SUIT CRITICAL'}
 if(preset==='empty'){state.charge=0;state.last='RECHARGE REQUIRED'}
 if(preset==='ready'){state.progress=state.goal;state.last='EXTRACTION READY'}
 return state;
}
export function transition(s,action){
 if(s.outcome)return s;
 switch(action){
 case 'pulse':if(s.charge===0)return {...s,last:'RECHARGE REQUIRED'};return {...s,charge:s.charge-1,pulses:s.pulses+1,last:s.charge===1?'RECHARGE REQUIRED':'PULSE SIMULATED'};
 case 'reload':{let amount=Math.min(s.capacity-s.charge,s.reserve);if(amount<=0)return {...s,last:s.charge===s.capacity?'CELL FULL':'NO RESERVE'};return {...s,charge:s.charge+amount,reserve:s.reserve-amount,refills:s.refills+1,last:'CELL RECHARGED'}}
 case 'damage':{const d=s.difficulty==='veteran'?35:25,shield=Math.max(0,s.shield-d),health=Math.max(0,s.health-Math.max(0,d-s.shield));return {...s,shield,health,hits:s.hits+1,outcome:health===0?'failed':null,last:health===0?'SUIT OFFLINE':health<=25?'SUIT CRITICAL':'SUIT HIT'}}
 case 'interact':if(s.progress===s.goal)return {...s,outcome:'success',last:'EXTRACTION COMPLETE'};return {...s,progress:s.progress+1,last:s.progress+1===s.goal?'EXTRACTION READY':'SIGNAL RECOVERED'};
 default:return s;
 }
}
export function prompt(s){if(s.outcome)return s.outcome==='success'?'EXTRACTION COMPLETE':'SUIT OFFLINE';return s.progress===s.goal?'EXTRACT':'RECOVER '+MISSIONS.find(m=>m.id===s.mission).en.split(' ')[0]}
