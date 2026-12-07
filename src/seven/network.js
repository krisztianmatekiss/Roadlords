// Separate lobby/protocol; only the existing combat snapshot codec is shared.
export function installSevenNetwork(R,S){
 const VERSION=1;
 S.net={role:'practice',conn:null,peer:null,sent:0,received:0,action:0,ack:0,match:null};
 const net=S.net;
 const status=message=>{S.notice=message;S.changed();};
 S.sendAction=a=>{if(net.role!=='guest')return S.command(R.P,a);if(!net.conn?.open)return false;net.conn.send({type:'seven-action',version:VERSION,match:net.match,seq:++net.action,action:a});return true;};
 S.receiveAction=data=>{if(net.role!=='host'||data.version!==VERSION||data.match!==net.match||!Number.isSafeInteger(data.seq)||data.seq<=net.ack||JSON.stringify(data.action||{}).length>3000)return false;net.ack=data.seq;R.MP.lastGuestSeq=data.seq;const ok=S.command(R.E,data.action);R.mpSendSnapshot(true);return ok;};
 const send=R.mpSend;
 R.mpSend=data=>{if(net.role==='host'&&data.type==='snapshot'){
  if(!net.conn?.open)return;
  net.conn.send({type:'seven-state',version:VERSION,match:net.match,seq:++net.sent,snapshot:data,
   unitData:R.state.units.map(u=>({id:u.id,sevenSeal:u.sevenSeal,sevenSourceType:u.sevenSourceType,sevenDamage:u.sevenDamage,sevenInterval:u.sevenInterval}))});
 }else if(net.role==='practice')return send(data);};
 S.receiveSnapshot=async data=>{
  if(net.role!=='guest'||data.version!==VERSION||!Number.isSafeInteger(data.seq)||data.seq<=net.received||net.match&&net.match!==data.match)return false;
  net.received=data.seq;net.match=data.match;
  if(!S.started){if(!S.guestStarting)S.guestStarting=S.start('guest');await S.guestStarting;if(!S.started)return false;}
  // A newer state can arrive while unit artwork is loading.
  if(data.seq<net.received)return false;
  R.mpApplySnapshot(data.snapshot);R.$('#pauseBtn').classList.toggle('on',!R.state.running);R.$('#pauseBtn').textContent=R.state.running?'Ⅱ':'▶';
  const extra=new Map((data.unitData||[]).map(u=>[u.id,u]));for(const u of R.state.units)if(extra.has(u.id))Object.assign(u,extra.get(u.id));
  S.notice=R.E.seven?.offers.length?'Az ellenfél választ.':'';S.changed();return true;
 };
 const handle=async data=>{
  if(!data||typeof data!=='object')return;
  if(data.version!==VERSION){status('Eltérő tesztverzió. Mindketten frissítsétek az oldalt.');return;}
  if(data.type==='seven-ready'&&net.role==='host'){
   if(S.started)return;net.match=crypto.randomUUID();await S.start('host');R.mpSendSnapshot(true);
  }else if(data.type==='seven-state')await S.receiveSnapshot(data);
  else if(data.type==='seven-action')S.receiveAction(data);
 };
 const wire=conn=>{net.conn=conn;R.MP.conn=conn;conn.on('data',data=>{Promise.resolve(handle(data)).catch(e=>{console.error(e);status('Kapcsolati hiba. A meccs szünetel.');R.state.running=false;});});conn.on('close',()=>{R.state.running=false;status('A kapcsolat megszakadt. Új meccshez térj vissza a menübe.');});conn.on('error',()=>status('Nem sikerült kapcsolódni. Ellenőrizd a szobakódot.'));};
 S.host=()=>{
  net.peer?.destroy();net.role='host';net.sent=net.received=net.ack=0;
  const peer=net.peer=new window.Peer('roadlords-seven-'+Math.random().toString(36).slice(2,8));
  status('Szoba létrehozása…');
  peer.on('open',id=>{S.room=id;status('A szoba kész. Küldd el a kódot a másik játékosnak.');});
  peer.on('connection',conn=>{if(net.conn?.open){conn.close();return;}wire(conn);conn.on('open',()=>status('Az ellenfél csatlakozott. Egységképek betöltése…'));});
  peer.on('error',e=>status('A szoba nem érhető el: '+e.type));
 };
 S.join=room=>{
  room=String(room||'').trim();try{if(room.includes('?'))room=new URL(room).searchParams.get('room')||'';}catch{}
  if(!/^roadlords-seven-[a-z0-9]{6}$/.test(room)){status('Érvényes szobakódot vagy meghívólinket adj meg.');return false;}
  net.peer?.destroy();net.role='guest';net.sent=net.received=net.action=0;net.match=null;
  const peer=net.peer=new window.Peer();status('Csatlakozás…');
  peer.on('open',()=>{const conn=peer.connect(room,{reliable:true});wire(conn);conn.on('open',()=>{status('Kapcsolódva. Egységképek betöltése…');conn.send({type:'seven-ready',version:VERSION});});});
  peer.on('error',e=>status('Nem sikerült csatlakozni: '+e.type));return true;
 };
 const strategy=R.mpSendStrategy;R.mpSendStrategy=(...a)=>S.started?undefined:strategy(...a);
 setInterval(()=>{if(net.role==='host'&&S.started)R.mpSendSnapshot();},200);
 return net;
}
