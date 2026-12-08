// One authoritative simulation. Both clients use the same slot rules and combat codec.
export function installSevenNetwork(R,S){
 const VERSION=6;
 const races=new Set(['human','orc','undead']),name=v=>String(v||'Játékos').replace(/[<>]/g,'').trim().slice(0,18)||'Játékos';
 S.net={version:VERSION,role:'practice',conn:null,peer:null,sent:0,received:0,action:0,ack:0,match:null};
 const net=S.net;
 const status=message=>{S.notice=message;S.changed();};
 S.sendAction=a=>{if(net.role!=='guest')return S.command(R.P,a);if(!net.conn?.open)return false;net.conn.send({type:'seven-action',version:VERSION,match:net.match,seq:++net.action,action:a});return true;};
 S.receiveAction=data=>{if(net.role!=='host'||data.version!==VERSION||data.match!==net.match||!Number.isSafeInteger(data.seq)||data.seq<=net.ack||JSON.stringify(data.action||{}).length>3000)return false;net.ack=data.seq;R.MP.lastGuestSeq=data.seq;const ok=S.command(R.E,data.action);R.mpSendSnapshot(true);return ok;};
 // Install the transport underneath the shared snapshot decorators: statuses,
 // attack poses, faction payloads and in-flight projectiles must be preserved.
 R.mpSendTransport=data=>{if(net.role==='practice')return false;if(net.role==='host'&&data.type==='snapshot'){
  if(!net.conn?.open)return true;
  net.conn.send({type:'seven-state',version:VERSION,match:net.match,seq:++net.sent,snapshot:data,
   names:{left:name(R.MP.playerName),right:name(R.MP.opponentName)},
   unitData:R.state.units.map(u=>({id:u.id,...Object.fromEntries(['sevenSeal','sevenSourceType','sevenSourceId','sevenDamage','sevenInterval','sevenHpMult','sevenPoison','sevenSelfDamage','sevenReturnChance','sevenReturned'].filter(k=>k in u).map(k=>[k,u[k]]))}))});
 }return true;};
 S.receiveSnapshot=async data=>{
  if(net.role!=='guest'||data.version!==VERSION||!Number.isSafeInteger(data.seq)||data.seq<=net.received||net.match&&net.match!==data.match)return false;
  net.received=data.seq;net.match=data.match;
  if(!races.has(data.snapshot?.player?.race)||!races.has(data.snapshot?.enemy?.race))return false;
  const previous=[R.P.seven?.picks,R.E.seven?.picks];
  if(!S.started){if(!S.guestStarting)S.guestStarting=S.start('guest',{left:data.snapshot.enemy.race,right:data.snapshot.player.race});await S.guestStarting;if(!S.started)return false;}
  // A newer state can arrive while unit artwork is loading.
  if(data.seq<net.received)return false;
  R.MP.playerName=name(data.names?.right);R.MP.opponentName=name(data.names?.left);
  R.mpApplySnapshot(data.snapshot);window.__ROADLORDS_MP_NAMES__?.update();
  for(const [i,c]of [R.P,R.E].entries())if(previous[i]!=null&&c.seven.picks>previous[i]&&c.seven.lastChoice)S.onChoice?.(c,c.seven.lastChoice);
  R.$('#pauseBtn').classList.toggle('on',!R.state.running);R.$('#pauseBtn').textContent=R.state.running?'Ⅱ':'▶';
  const extra=new Map((data.unitData||[]).map(u=>[u.id,u]));for(const u of R.state.units)if(extra.has(u.id))Object.assign(u,extra.get(u.id));
  S.notice=R.E.seven?.offers.length?'Az ellenfél választ.':'';S.changed();return true;
 };
 const handle=async data=>{
  if(!data||typeof data!=='object')return;
  if(data.version!==VERSION){status('Eltérő játékverzió. Mindketten frissítsétek az oldalt.');return;}
  if(data.type==='seven-ready'&&net.role==='host'){
   if(S.started||S.loading||!races.has(data.race))return;net.match=crypto.randomUUID();R.MP.playerName=name(S.setup.playerName);R.MP.opponentName=name(data.name);await S.start('host',{left:S.setup.left,right:data.race});window.__ROADLORDS_MP_NAMES__?.update();R.mpSendSnapshot(true);
  }else if(data.type==='seven-state')await S.receiveSnapshot(data);
  else if(data.type==='seven-action')S.receiveAction(data);
 };
 const wire=conn=>{net.conn=conn;R.MP.conn=conn;conn.on('data',data=>{Promise.resolve(handle(data)).catch(e=>{console.error(e);status('Kapcsolati hiba. A meccs szünetel.');R.state.running=false;});});conn.on('close',()=>{R.state.running=false;status('A kapcsolat megszakadt. Új meccshez térj vissza a menübe.');});conn.on('error',()=>status('Nem sikerült kapcsolódni. Ellenőrizd a szobakódot.'));};
 S.host=()=>{
  net.peer?.destroy();net.role='host';net.sent=net.received=net.ack=0;net.match=null;net.conn=null;
  const peer=net.peer=new window.Peer('roadlords-seven-'+Math.random().toString(36).slice(2,8));
  status('Szoba létrehozása…');
  peer.on('open',id=>{S.room=id;status('A szoba kész. Küldd el a kódot a másik játékosnak.');});
  peer.on('connection',conn=>{if(net.conn?.open){conn.close();return;}wire(conn);conn.on('open',()=>status('Az ellenfél csatlakozott. Egységképek betöltése…'));});
  peer.on('error',e=>status('A szoba nem érhető el: '+e.type));
 };
 S.join=room=>{
  room=String(room||'').trim();try{if(room.includes('?'))room=new URL(room).searchParams.get('room')||'';}catch{}
  if(!/^roadlords-seven-[a-z0-9]{6}$/.test(room)){status('Érvényes szobakódot vagy meghívólinket adj meg.');return false;}
  net.peer?.destroy();net.role='guest';net.sent=net.received=net.action=0;net.match=null;net.conn=null;S.guestStarting=null;
  const peer=net.peer=new window.Peer();status('Csatlakozás…');
  peer.on('open',()=>{const conn=peer.connect(room,{reliable:true});wire(conn);conn.on('open',()=>{status('Kapcsolódva. Egységképek betöltése…');conn.send({type:'seven-ready',version:VERSION,race:S.setup.left,name:name(S.setup.playerName)});});});
  peer.on('error',e=>status('Nem sikerült csatlakozni: '+e.type));return true;
 };
 net.attach=wire;
 const strategy=R.mpSendStrategy;R.mpSendStrategy=(...a)=>S.started?undefined:strategy(...a);
 setInterval(()=>{if(net.role==='host'&&S.started)R.mpSendSnapshot();},200);
 return net;
}
