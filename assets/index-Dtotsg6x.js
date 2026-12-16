(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`lanza-ignea`,name:`Lanza Ígnea`,kind:`ataque`,element:`fuego`,chain:[`cuernos`,`garra`,`calavera`],mana:20,cooldown:0,damage:20,text:`20 de daño y Quemadura: 5 más el turno siguiente.`},{id:`colmillo-escarcha`,name:`Colmillo de Escarcha`,kind:`ataque`,element:`escarcha`,chain:[`corona`,`luna`,`garra`],mana:20,cooldown:0,damage:18,text:`18 de daño. El rival regenera 10 de maná menos el turno siguiente.`},{id:`cadena-tormenta`,name:`Cadena de Tormenta`,kind:`ataque`,element:`tormenta`,chain:[`garra`,`cuernos`,`ojo`],mana:20,cooldown:0,damage:20,text:`20 de daño. El Muro de Huesos solo le reduce un 25%.`},{id:`cataclismo`,name:`Cataclismo`,kind:`ataque-mayor`,element:`sombra`,chain:[`serpiente`,`cuervo`,`ojo`,`garra`],mana:50,cooldown:3,damage:45,text:`45 de daño. No se puede reflejar. Lo cancela el Sello de Ruptura.`},{id:`muro-huesos`,name:`Muro de Huesos`,kind:`defensa`,chain:[`calavera`,`corona`],mana:10,cooldown:0,damage:0,text:`Reduce a la mitad el daño que recibís este turno.`},{id:`espejo-maldito`,name:`Espejo Maldito`,kind:`counter`,chain:[`ojo`,`corona`,`ojo`],mana:25,cooldown:2,damage:0,text:`Devuelve un ataque elemental. Si no te atacaron, quedás Expuesto.`},{id:`sello-ruptura`,name:`Sello de Ruptura`,kind:`counter`,chain:[`ojo`,`cuernos`],mana:15,cooldown:2,damage:0,text:`Cancela Cataclismo, Canalizar o Drenar Alma.`},{id:`canalizar`,name:`Canalizar`,kind:`utilidad`,chain:[`luna`,`ojo`],mana:0,cooldown:1,damage:0,text:`Ganás 35 de maná, pero recibís 50% más de daño este turno.`},{id:`drenar-alma`,name:`Drenar Alma`,kind:`utilidad`,element:`sombra`,chain:[`cuervo`,`luna`,`calavera`],mana:10,cooldown:2,damage:10,text:`10 de daño y le robás 20 de maná al rival.`}],t=t=>{let n=e.find(e=>e.id===t);if(!n)throw Error(`No existe el spell ${t}`);return n},n={"lanza-ignea":{good:[`colmillo-escarcha`,`canalizar`],bad:[`cadena-tormenta`,`espejo-maldito`],tip:`La Quemadura pega aunque después te defiendas: sirve para rematar.`},"colmillo-escarcha":{good:[`cadena-tormenta`,`canalizar`],bad:[`lanza-ignea`,`espejo-maldito`],tip:`Le frena el maná: tiralo cuando esté juntando para un Cataclismo.`},"cadena-tormenta":{good:[`lanza-ignea`,`canalizar`],bad:[`colmillo-escarcha`,`espejo-maldito`],tip:`El Muro casi no la frena. Si el rival se defiende mucho, es esta.`},cataclismo:{good:[`canalizar`,`espejo-maldito`],bad:[`sello-ruptura`,`muro-huesos`],tip:`Nadie lo refleja, pero la Ruptura lo borra. Conviene cuando el rival la tiene en espera.`},"muro-huesos":{good:[`cataclismo`,`espejo-maldito`],bad:[`canalizar`,`drenar-alma`],tip:`Barato y seguro. Si el rival no ataca, le regalaste un turno.`},"espejo-maldito":{good:[`lanza-ignea`,`colmillo-escarcha`,`cadena-tormenta`],bad:[`cataclismo`,`muro-huesos`],tip:`Tenés que leer el ataque. Si no viene, quedás Expuesto y el turno siguiente duele un 25% más.`},"sello-ruptura":{good:[`cataclismo`,`canalizar`,`drenar-alma`],bad:[`lanza-ignea`,`cadena-tormenta`],tip:`Guardala para cuando el rival llegue a 50 de maná.`},canalizar:{good:[`muro-huesos`,`espejo-maldito`],bad:[`cataclismo`,`sello-ruptura`],tip:`Es gratis, pero recibís 50% más. Usala cuando creas que se va a defender.`},"drenar-alma":{good:[`espejo-maldito`,`canalizar`],bad:[`sello-ruptura`,`cataclismo`],tip:`Poco daño, pero le sacás el maná que necesitaba.`}},r=`spellhands.idioma`;function i(){try{let e=new URLSearchParams(location.search);if(e.has(`en`))return`en`;if(e.has(`es`))return`es`;let t=localStorage.getItem(r);return t===`es`||t===`en`?t:navigator.language?.toLowerCase().startsWith(`es`)?`es`:`en`}catch{return`es`}}var a=i(),o=a===`en`;try{document.documentElement.lang=o?`en`:`es-AR`}catch{}var s=(e,t)=>o?t:e,c=e=>o?e.replace(/^The /,`the `):e;function l(e){if(e===a)return;try{localStorage.setItem(r,e)}catch{}let t=new URL(location.href);t.searchParams.delete(`en`),t.searchParams.delete(`es`),location.href=t.href}var u={"lanza-ignea":[`Fire Lance`,`20 damage and Burn: 5 more next turn.`,`The Burn lands even if you defend afterwards: good for finishing.`],"colmillo-escarcha":[`Frost Fang`,`18 damage. Your rival regains 10 less mana next turn.`,`It chokes their mana: cast it while they save up for a Cataclysm.`],"cadena-tormenta":[`Storm Chain`,`20 damage. The Bone Wall only blocks 25% of it.`,`The Wall barely stops it. If your rival keeps defending, this is the one.`],cataclismo:[`Cataclysm`,`45 damage. Can't be reflected. The Rupture Seal cancels it.`,`Nothing reflects it, but the Rupture erases it. Cast it while their Rupture is on cooldown.`],"muro-huesos":[`Bone Wall`,`Halves the damage you take this turn.`,`Cheap and safe. If your rival doesn't attack, you gave away a turn.`],"espejo-maldito":[`Cursed Mirror`,`Sends an elemental attack back. If nobody attacked you, you're Exposed.`,`You have to read the attack. If it doesn't come, you're Exposed and next turn hurts 25% more.`],"sello-ruptura":[`Rupture Seal`,`Cancels Cataclysm, Channel or Soul Drain.`,`Save it for when your rival reaches 50 mana.`],canalizar:[`Channel`,`Gain 35 mana, but take 50% more damage this turn.`,`It's free, but you take 50% more. Use it when you think they'll defend.`],"drenar-alma":[`Soul Drain`,`10 damage and you steal 20 mana from your rival.`,`Little damage, but you take the mana they needed.`]};if(o)for(let t of e){let e=u[t.id];e&&(t.name=e[0],t.text=e[1],n[t.id].tip=e[2])}var d=[{id:`encapuchado`,name:s(`El Encapuchado`,`The Hooded One`),title:s(`El que cuida la puerta`,`Keeper of the gate`),level:`facil`,climate:`claro`,crown:`aro`,how:s(`Lanza casi al azar y cada tanto se le rompe la cadena.`,`Casts almost at random, and now and then his chain breaks.`),intro:s(`Otro más que golpea la puerta.`,`Another one knocking at the gate.`),wins:s(`La puerta sigue cerrada. Volvé cuando sepas mirar.`,`The gate stays shut. Come back when you learn to see.`),falls:s(`Pasá. Adentro es peor.`,`Go on in. It's worse inside.`),rage:s(`Se terminó el juego.`,`Playtime is over.`),taste:{},cloth:3880772,hands:[.85,.28,.3],theme:`sombra`,css:`#ff8577`,scale:1.08,arms:2,gift:`obsidiana`,gives:[`cadena-tormenta`],kit:[`lanza-ignea`,`colmillo-escarcha`,`muro-huesos`,`canalizar`]},{id:`viuda`,name:s(`La Viuda de Ceniza`,`The Ash Widow`),title:s(`Quemó todo lo que quiso`,`She burned everything she loved`),level:`normal`,climate:`ceniza`,crown:`brasas`,how:s(`Ataca siempre que puede, y casi siempre con fuego. Cubrirse la desespera.`,`Attacks whenever she can, almost always with fire. Defending drives her mad.`),intro:s(`Acercate. Hace frío lejos de mí.`,`Come closer. It's cold away from me.`),wins:s(`Ya sos ceniza. Como todo lo que quise.`,`Now you're ash. Like everything I ever loved.`),falls:s(`Por fin… se apaga.`,`At last… it goes out.`),rage:s(`Me vas a ver arder entera.`,`You'll watch me burn whole.`),taste:{"lanza-ignea":13,cataclismo:6,"muro-huesos":-9,"espejo-maldito":-7,canalizar:2},cloth:4860452,hands:[1.15,.4,.1],theme:`fuego`,css:`#ff8a3c`,scale:1.04,arms:2,gift:`brasa`,gives:[`colmillo-escarcha`],kit:[`lanza-ignea`,`colmillo-escarcha`,`canalizar`,`muro-huesos`,`drenar-alma`]},{id:`hermano`,name:s(`El Hermano Mudo`,`The Mute Brother`),title:s(`Hizo voto de silencio y de invierno`,`Sworn to silence and to winter`),level:`normal`,climate:`nieve`,crown:`hielo`,how:s(`Paciente. Se cubre, te enfría el maná y te lo drena. No le regales turnos.`,`Patient. He guards, chills your mana and drains it. Don't give him free turns.`),intro:`…`,wins:s(`(Te da la espalda y vuelve a la nieve.)`,`(He turns his back and walks into the snow.)`),falls:s(`Gracias.`,`Thank you.`),rage:s(`Basta.`,`Enough.`),taste:{"colmillo-escarcha":9,"muro-huesos":6,"drenar-alma":8,"lanza-ignea":-8,"cadena-tormenta":-3},cloth:4017244,hands:[.25,.8,1.15],theme:`escarcha`,css:`#7fe3ff`,scale:1.12,arms:2,gift:`cristal`,gives:[`drenar-alma`],kit:[`colmillo-escarcha`,`muro-huesos`,`drenar-alma`,`canalizar`,`cadena-tormenta`]},{id:`tormentera`,name:s(`La Tormentera`,`The Stormcaller`),title:s(`El cielo le debe favores`,`The sky owes her favors`),level:`dificil`,climate:`tormenta`,crown:`astas`,how:s(`Recuerda lo que hacés y te lo devuelve. Si repetís, te espera con el Espejo.`,`Remembers what you do and turns it on you. Repeat yourself and her Mirror is waiting.`),intro:s(`Ya sé lo que vas a tirar primero.`,`I already know what you'll cast first.`),wins:s(`Te leí entero antes de que alzaras las manos.`,`I read all of you before you raised your hands.`),falls:s(`Eso no lo vi venir.`,`I didn't see that coming.`),rage:s(`Se acabó la paciencia del cielo.`,`The sky's patience is over.`),taste:{"cadena-tormenta":7,"espejo-maldito":6,"sello-ruptura":4,"muro-huesos":-3},cloth:3485775,hands:[.62,.42,1.3],theme:`tormenta`,css:`#c3a6ff`,scale:1.1,arms:2,gift:`rayo`,gives:[`espejo-maldito`,`sello-ruptura`],kit:[`cadena-tormenta`,`espejo-maldito`,`sello-ruptura`,`lanza-ignea`,`muro-huesos`,`canalizar`]},{id:`rey`,name:s(`El Rey Hueco`,`The Hollow King`),title:s(`Reina donde ya no queda nadie`,`He reigns where no one is left`),level:`dificil`,climate:`eclipse`,crown:`rey`,how:s(`Junta maná y suelta un Cataclismo. Guardá la Ruptura para cuando llegue a 50.`,`Hoards mana to unleash a Cataclysm. Save your Rupture for when he reaches 50.`),intro:s(`Arrodillate, y va a ser corto.`,`Kneel, and this will be quick.`),wins:s(`Uno más para mi corte de huesos.`,`One more for my court of bones.`),falls:s(`Entonces… la corona es tuya.`,`Then… the crown is yours.`),rage:s(`De rodillas. Ahora.`,`On your knees. Now.`),taste:{cataclismo:13,canalizar:6,"sello-ruptura":5,"drenar-alma":4},cloth:2762272,hands:[1.1,.78,.28],theme:`ruptura`,css:`#ffd98a`,scale:1.22,arms:4,gift:`oro`,gives:[`cataclismo`],kit:[`cataclismo`,`canalizar`,`sello-ruptura`,`drenar-alma`,`lanza-ignea`,`colmillo-escarcha`,`cadena-tormenta`,`muro-huesos`,`espejo-maldito`]}],f=e=>d.find(t=>t.gives.includes(e)),p=1e3,m=1001,h=1002,g=1003,_=1004,v=1005,y=1006,b=1007,x=1008,S=1009,C=1010,w=1011,T=1012,E=1013,D=1014,O=1015,k=1016,A=1017,ee=1018,te=1020,j=35902,M=35899,N=1021,ne=1022,re=1023,ie=1026,ae=1027,oe=1028,se=1029,P=1030,ce=1031,F=1033,le=33776,ue=33777,de=33778,fe=33779,pe=35840,me=35841,he=35842,ge=35843,_e=36196,ve=37492,ye=37496,be=37488,xe=37489,Se=37490,Ce=37491,we=37808,Te=37809,Ee=37810,De=37811,Oe=37812,ke=37813,Ae=37814,je=37815,Me=37816,Ne=37817,I=37818,Pe=37819,Fe=37820,Ie=37821,L=36492,Le=36494,R=36495,Re=36283,ze=36284,Be=36285,Ve=36286,He=2300,Ue=2301,We=2302,Ge=2303,Ke=2400,qe=2401,Je=2402,Ye=3200,Xe=`srgb`,Ze=`srgb-linear`,Qe=`linear`,$e=`srgb`,et=7680,tt=35044,nt=35048,rt=2e3;function it(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function at(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ot(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function st(){let e=ot(`canvas`);return e.style.display=`block`,e}var ct={};function lt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ut(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=ut(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=ut(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dt(...e){let t=e.join(` `);t in ct||(ct[t]=!0,z(...e))}function ft(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ht=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gt=1234567,_t=Math.PI/180,vt=180/Math.PI;function yt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ht[e&255]+ht[e>>8&255]+ht[e>>16&255]+ht[e>>24&255]+`-`+ht[t&255]+ht[t>>8&255]+`-`+ht[t>>16&15|64]+ht[t>>24&255]+`-`+ht[n&63|128]+ht[n>>8&255]+`-`+ht[n>>16&255]+ht[n>>24&255]+ht[r&255]+ht[r>>8&255]+ht[r>>16&255]+ht[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function bt(e,t){return(e%t+t)%t}function xt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function St(e,t,n){return e===t?0:(n-e)/(t-e)}function Ct(e,t,n){return(1-n)*e+n*t}function wt(e,t,n,r){return Ct(e,t,1-Math.exp(-n*r))}function Tt(e,t=1){return t-Math.abs(bt(e,t*2)-t)}function Et(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ot(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kt(e,t){return e+Math.random()*(t-e)}function At(e){return e*(.5-Math.random())}function jt(e){e!==void 0&&(gt=e);let t=gt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mt(e){return e*_t}function Nt(e){return e*vt}function Pt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ft(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function It(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Lt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Rt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Bt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Vt={DEG2RAD:_t,RAD2DEG:vt,generateUUID:yt,clamp:V,euclideanModulo:bt,mapLinear:xt,inverseLerp:St,lerp:Ct,damp:wt,pingpong:Tt,smoothstep:Et,smootherstep:Dt,randInt:Ot,randFloat:kt,randFloatSpread:At,seededRandom:jt,degToRad:Mt,radToDeg:Nt,isPowerOfTwo:Pt,ceilPowerOfTwo:Ft,floorPowerOfTwo:It,setQuaternionFromProperEuler:Lt,normalize:Bt,denormalize:zt},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ut.copy(this).projectOnVector(e),this.sub(Ut)}reflect(e){return this.sub(Ut.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ut=new U,Wt=new Ht,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Gt.makeScale(e,t)),this}rotate(e){return dt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Gt.makeRotation(-e)),this}translate(e,t){return dt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gt=new W,Kt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qt=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jt(){let e={enabled:!0,workingColorSpace:Ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Xt(e.r),e.g=Xt(e.g),e.b=Xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Zt(e.r),e.g=Zt(e.g),e.b=Zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Qe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ze]:{primaries:t,whitePoint:r,transfer:Qe,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:r,transfer:$e,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),e}var Yt=Jt();function Xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Qt,$t=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qt===void 0&&(Qt=ot(`canvas`)),Qt.width=e.width,Qt.height=e.height;let t=Qt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Qt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ot(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Xt(t[e]/255)*255):t[e]=Xt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},en=0,tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=yt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nn(r[t].image)):e.push(nn(r[t]))}else e=nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?$t.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var rn=0,an=new U,on=class e extends mt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=m,i=m,a=y,o=x,s=re,c=S,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=yt(),this.name=``,this.source=new tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(an).x}get height(){return this.source.getSize(an).y}get depth(){return this.source.getSize(an).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case p:e.x-=Math.floor(e.x);break;case m:e.x=e.x<0?0:1;break;case h:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case p:e.y-=Math.floor(e.y);break;case m:e.y=e.y<0?0:1;break;case h:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null,on.DEFAULT_MAPPING=300,on.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cn=class extends mt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:y,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new on({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:y,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ln=class extends cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},un=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=g,this.minFilter=g,this.wrapR=m,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dn=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=g,this.minFilter=g,this.wrapR=m,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pn.setFromMatrixColumn(e,0).length(),i=1/pn.setFromMatrixColumn(e,1).length(),a=1/pn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hn,e,gn)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),_n.crossVectors(n,yn),_n.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),_n.crossVectors(n,yn)),_n.normalize(),vn.crossVectors(yn,_n),r[0]=_n.x,r[4]=vn.x,r[8]=yn.x,r[1]=_n.y,r[5]=vn.y,r[9]=yn.y,r[2]=_n.z,r[6]=vn.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*te+c*ne,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*te+f*ne,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*te+g*ne,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pn.set(r[0],r[1],r[2]).length(),o=pn.set(r[4],r[5],r[6]).length(),s=pn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mn.copy(this);let c=1/a,l=1/o,u=1/s;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pn=new U,mn=new fn,hn=new U(0,0,0),gn=new U(1,1,1),_n=new U,vn=new U,yn=new U,bn=new fn,xn=new Ht,Sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xn.setFromEuler(this),this.setFromQuaternion(xn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER=`XYZ`;var Cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wn=0,Tn=new U,En=new Ht,Dn=new fn,On=new U,kn=new U,An=new U,jn=new Ht,Mn=new U(1,0,0),Nn=new U(0,1,0),Pn=new U(0,0,1),Fn={type:`added`},In={type:`removed`},Ln={type:`childadded`,child:null},Rn={type:`childremoved`,child:null},zn=class e extends mt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=yt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Sn,r=new Ht,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fn},normalMatrix:{value:new W}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.multiply(En),this}rotateOnWorldAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.premultiply(En),this}rotateX(e){return this.rotateOnAxis(Mn,e)}rotateY(e){return this.rotateOnAxis(Nn,e)}rotateZ(e){return this.rotateOnAxis(Pn,e)}translateOnAxis(e,t){return Tn.copy(e).applyQuaternion(this.quaternion),this.position.add(Tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mn,e)}translateY(e){return this.translateOnAxis(Nn,e)}translateZ(e){return this.translateOnAxis(Pn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?On.copy(e):On.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(kn,On,this.up):Dn.lookAt(On,kn,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),En.setFromRotationMatrix(Dn),this.quaternion.premultiply(En.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(In),Rn.child=e,this.dispatchEvent(Rn),Rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,e,An),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,jn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};zn.DEFAULT_UP=new U(0,1,0),zn.DEFAULT_MATRIX_AUTO_UPDATE=!0,zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vn={type:`move`},Hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Un={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Wn={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yt.workingColorSpace){if(e=bt(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kn(i,r,e+1/3),this.g=Kn(i,r,e),this.b=Kn(i,r,e-1/3)}return Yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Xe){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xe){let n=Un[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Zt(e.r),this.g=Zt(e.g),this.b=Zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xe){return Yt.workingToColorSpace(qn.copy(this),e),Math.round(V(qn.r*255,0,255))*65536+Math.round(V(qn.g*255,0,255))*256+Math.round(V(qn.b*255,0,255))}getHexString(e=Xe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(qn.copy(this),t);let n=qn.r,r=qn.g,i=qn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Xe){Yt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,r=qn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Gn);let n=Ct(Wn.h,Gn.h,t),r=Ct(Wn.s,Gn.s,t),i=Ct(Wn.l,Gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new G;G.NAMES=Un;var Jn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Yn=class extends zn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U,tr=new U,nr=new U,rr=new U,ir=new U,ar=new U,or=new sn,sr=new sn,cr=new sn,lr=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Xn.subVectors(e,t),r.cross(Xn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Xn.subVectors(r,t),Zn.subVectors(n,t),Qn.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Zn),s=Xn.dot(Qn),c=Zn.dot(Zn),l=Zn.dot(Qn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$n)!==null&&$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,$n)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,$n.x),s.addScaledVector(a,$n.y),s.addScaledVector(o,$n.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return or.setScalar(0),sr.setScalar(0),cr.setScalar(0),or.fromBufferAttribute(e,t),sr.fromBufferAttribute(e,n),cr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(or,i.x),a.addScaledVector(sr,i.y),a.addScaledVector(cr,i.z),a}static isFrontFacing(e,t,n,r){return Xn.subVectors(n,t),Zn.subVectors(e,t),Xn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Xn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;er.subVectors(r,n),tr.subVectors(i,n),rr.subVectors(e,n);let s=er.dot(rr),c=tr.dot(rr);if(s<=0&&c<=0)return t.copy(n);ir.subVectors(e,r);let l=er.dot(ir),u=tr.dot(ir);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(er,a);ar.subVectors(e,i);let f=er.dot(ar),p=tr.dot(ar);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(tr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return nr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(nr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ur=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fr):fr.fromBufferAttribute(r,t),fr.applyMatrix4(e.matrixWorld),this.expandByPoint(fr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fr),fr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),xr.subVectors(this.max,br),mr.subVectors(e.a,br),hr.subVectors(e.b,br),gr.subVectors(e.c,br),_r.subVectors(hr,mr),vr.subVectors(gr,hr),yr.subVectors(mr,gr);let t=[0,-_r.z,_r.y,0,-vr.z,vr.y,0,-yr.z,yr.y,_r.z,0,-_r.x,vr.z,0,-vr.x,yr.z,0,-yr.x,-_r.y,_r.x,0,-vr.y,vr.x,0,-yr.y,yr.x,0];return!wr(t,mr,hr,gr,xr)||(t=[1,0,0,0,1,0,0,0,1],!wr(t,mr,hr,gr,xr))?!1:(Sr.crossVectors(_r,vr),t=[Sr.x,Sr.y,Sr.z],wr(t,mr,hr,gr,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new U,new U,new U,new U,new U,new U,new U,new U],fr=new U,pr=new ur,mr=new U,hr=new U,gr=new U,_r=new U,vr=new U,yr=new U,br=new U,xr=new U,Sr=new U,Cr=new U;function wr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Cr.fromArray(e,a);let o=i.x*Math.abs(Cr.x)+i.y*Math.abs(Cr.y)+i.z*Math.abs(Cr.z),s=t.dot(Cr),c=n.dot(Cr),l=r.dot(Cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Tr=new U,Er=new H,Dr=0,Or=class extends mt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tt,this.updateRanges=[],this.gpuType=O,this.version=0,this._normalizationScale=e===void 0?void 0:Rt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix4(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyNormalMatrix(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.transformDirection(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?zt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bt(e,this.array):Math.round(e*t)}},kr=class extends Or{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ar=class extends Or{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends Or{constructor(e,t,n){super(new Float32Array(e),t,n)}},jr=new ur,Mr=new U,Nr=new U,Pr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?jr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Mr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Nr)),this.expandByPoint(Mr.copy(e.center).sub(Nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fr=0,Ir=new fn,Lr=new zn,Rr=new U,zr=new ur,Br=new ur,Vr=new U,Hr=class e extends mt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=yt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(it(e)?Ar:kr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ir.makeRotationFromQuaternion(e),this.applyMatrix4(Ir),this}rotateX(e){return Ir.makeRotationX(e),this.applyMatrix4(Ir),this}rotateY(e){return Ir.makeRotationY(e),this.applyMatrix4(Ir),this}rotateZ(e){return Ir.makeRotationZ(e),this.applyMatrix4(Ir),this}translate(e,t,n){return Ir.makeTranslation(e,t,n),this.applyMatrix4(Ir),this}scale(e,t,n){return Ir.makeScale(e,t,n),this.applyMatrix4(Ir),this}lookAt(e){return Lr.lookAt(e),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zr.setFromBufferAttribute(n),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,zr.min),this.boundingBox.expandByPoint(Vr),Vr.addVectors(this.boundingBox.max,zr.max),this.boundingBox.expandByPoint(Vr)):(this.boundingBox.expandByPoint(zr.min),this.boundingBox.expandByPoint(zr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(zr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Br.setFromBufferAttribute(n),this.morphTargetsRelative?(Vr.addVectors(zr.min,Br.min),zr.expandByPoint(Vr),Vr.addVectors(zr.max,Br.max),zr.expandByPoint(Vr)):(zr.expandByPoint(Br.min),zr.expandByPoint(Br.max))}zr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Vr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Vr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Vr.fromBufferAttribute(a,t),o&&(Rr.fromBufferAttribute(e,t),Vr.add(Rr)),r=Math.max(r,n.distanceToSquared(Vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Or(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Or(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vr.fromBufferAttribute(e,t),Vr.normalize(),e.setXYZ(t,Vr.x,Vr.y,Vr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Or(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ur=new U,Wr=new U,Gr=new W,Kr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ur.subVectors(n,t).cross(Wr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ur),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gr.getNormalMatrix(e),r=this.coplanarPoint(Ur).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qr=0,Jr=class extends mt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qr++}),this.uuid=yt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=et,this.stencilZFail=et,this.stencilZPass=et,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Kr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xr.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Xr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Qr.dot(this.direction),s=-Qr.dot(Zr),c=Qr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xr).addScaledVector(Zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yr.subVectors(e.center,this.origin);let n=Yr.dot(this.direction),r=Yr.dot(Yr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,re=T-M*D,ie=E-N*D,ae=O-M*A,oe=k-N*A,se=ee-M*j,P=te-N*j,ce=se*oe-P*ae,F=re*P-ie*se,le=ae*ie-oe*re;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=ne*(ce*D+F*A+le*j);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ti=new fn,ni=new $r,ri=new Pr,ii=new U,ai=new U,oi=new U,si=new U,ci=new U,li=new U,ui=new U,di=new U,q=class extends zn{constructor(e=new Hr,t=new ei){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){li.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ci.fromBufferAttribute(s,e),a?li.addScaledVector(ci,r):li.addScaledVector(ci.sub(t),r))}t.add(li)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ri.copy(n.boundingSphere),ri.applyMatrix4(i),ni.copy(e.ray).recast(e.near),ri.containsPoint(ni.origin)===!1&&(ni.intersectSphere(ri,ii)===null||ni.origin.distanceToSquared(ii)>(e.far-e.near)**2)||(ti.copy(i).invert(),ni.copy(e.ray).applyMatrix4(ti),(n.boundingBox===null||ni.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=pi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=pi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=pi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=pi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;di.copy(s),di.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(di);return l<n.near||l>n.far?null:{distance:l,point:di.clone(),object:e}}function pi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ai),e.getVertexPosition(c,oi),e.getVertexPosition(l,si);let u=fi(e,t,n,r,ai,oi,si,ui);if(u){let e=new U;lr.getBarycoord(ui,ai,oi,si,e),i&&(u.uv=lr.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=lr.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=lr.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};lr.getNormal(ai,oi,si,t.normal),u.face=t,u.barycoord=e}return u}var mi=class extends on{constructor(e=null,t=1,n=1,r,i,a,o,s,c=g,l=g,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hi=class extends Or{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gi=new fn,_i=new fn,vi=[],yi=new ur,bi=new fn,xi=new q,Si=new Pr,Ci=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),yi.copy(e.boundingBox).applyMatrix4(gi),this.boundingBox.union(yi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),Si.copy(e.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Si)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Si.copy(this.boundingSphere),Si.applyMatrix4(n),e.ray.intersectsSphere(Si)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gi),_i.multiplyMatrices(n,gi),xi.matrixWorld=_i,xi.raycast(e,vi);for(let e=0,n=vi.length;e<n;e++){let n=vi[e];n.instanceId=i,n.object=this,t.push(n)}vi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,oe,O));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wi=new Pr,Ti=new H(.5,.5),Ei=new U,Di=class{constructor(e=new Kr,t=new Kr,n=new Kr,r=new Kr,i=new Kr,a=new Kr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476+Ti.distanceTo(e.center),wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ei.x=r.normal.x>0?e.max.x:e.min.x,Ei.y=r.normal.y>0?e.max.y:e.min.y,Ei.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ei)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oi=new fn,ki=class e{constructor(){this.coordinateSystem=rt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Di),n[e].setFromProjectionMatrix(Oi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Di),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ai=class extends Jr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ji=new fn,Mi=new $r,Ni=new Pr,Pi=new U,Fi=class extends zn{constructor(e=new Hr,t=new Ai){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Ni.radius+=i,e.ray.intersectsSphere(Ni)===!1)return;ji.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(ji);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Pi.fromBufferAttribute(l,n),Ii(Pi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Pi.fromBufferAttribute(l,a),Ii(Pi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ii(e,t,n,r,i,a,o){let s=Mi.distanceSqToPoint(e);if(s<n){let n=new U;Mi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Li=class extends on{constructor(e,t,n,r,i=y,a=y,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Ri=class extends on{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends on{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends on{constructor(e,t,n=D,r,i,a,o=g,s=g,c,l=ie,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vi=class extends Bi{constructor(e,t=D,n=301,r,i,a=g,o=g,s,c=ie){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends Hr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends Hr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class e extends Hr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ki=class e extends Hr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class e extends Ki{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends Hr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Yi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new fn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xi=class extends Yi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zi=class extends Xi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Qi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var $i=new U,ea=new U,ta=new Qi,na=new Qi,ra=new Qi,ia=class extends Yi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ea.subVectors(r[0],r[1]).add(r[0]),c=ea);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:($i.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=$i),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ta.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),na.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ra.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ta.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),na.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ra.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ta.calc(s),na.calc(s),ra.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function aa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function oa(e,t){let n=1-e;return n*n*t}function sa(e,t){return 2*(1-e)*e*t}function ca(e,t){return e*e*t}function la(e,t,n,r){return oa(e,t)+sa(e,n)+ca(e,r)}function ua(e,t){let n=1-e;return n*n*n*t}function da(e,t){let n=1-e;return 3*n*n*e*t}function fa(e,t){return 3*(1-e)*e*e*t}function pa(e,t){return e*e*e*t}function ma(e,t,n,r,i){return ua(e,t)+da(e,n)+fa(e,r)+pa(e,i)}var ha=class extends Yi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,r.x,i.x,a.x,o.x),ma(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Yi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,r.x,i.x,a.x,o.x),ma(e,r.y,i.y,a.y,o.y),ma(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Yi{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Yi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Yi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(la(e,r.x,i.x,a.x),la(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Yi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(la(e,r.x,i.x,a.x),la(e,r.y,i.y,a.y),la(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(aa(o,s.x,c.x,l.x,u.x),aa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:Zi,CatmullRomCurve3:ia,CubicBezierCurve:ha,CubicBezierCurve3:ga,EllipseCurve:Xi,LineCurve:_a,LineCurve3:va,QuadraticBezierCurve:ya,QuadraticBezierCurve3:ba,SplineCurve:xa}),Ca=class extends Yi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wa=class extends Ca{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ya(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ha(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Xi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ta=class extends wa{constructor(e){super(e),this.uuid=yt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wa().fromJSON(n))}return this}};function Ea(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Da(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Pa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ka(a,o,n,s,c,l,0),o}function Da(e,t,n,r,i){let a;if(i===io(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=to(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=to(i/r|0,e[i],e[i+1],a);return a&&qa(a,a.next)&&(no(a),a=a.next),a}function Oa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(qa(n,n.next)||Ka(n.prev,n,n.next)===0)){if(no(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ka(e,t,n,r,i,a,o){if(!e)return;!o&&a&&za(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ja(e,r,i,a):Aa(e))t.push(c.i,e.i,l.i),no(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ma(Oa(e),t),ka(e,t,n,r,i,a,2)):o===2&&Na(e,t,n,r,i,a):ka(Oa(e),t,n,r,i,a,1);break}}}function Aa(e){let t=e.prev,n=e,r=e.next;if(Ka(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Wa(i,s,a,c,o,l,m.x,m.y)&&Ka(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ja(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ka(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Va(p,m,t,n,r),v=Va(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wa(s,u,c,d,l,f,y.x,y.y)&&Ka(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wa(s,u,c,d,l,f,b.x,b.y)&&Ka(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wa(s,u,c,d,l,f,y.x,y.y)&&Ka(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wa(s,u,c,d,l,f,b.x,b.y)&&Ka(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ma(e,t){let n=e;do{let r=n.prev,i=n.next.next;!qa(r,i)&&Ja(r,n,n.next,i)&&Qa(r,i)&&Qa(i,r)&&(t.push(r.i,n.i,i.i),no(n),no(n.next),n=e=i),n=n.next}while(n!==e);return Oa(n)}function Na(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ga(o,e)){let s=eo(o,e);o=Oa(o,o.next),s=Oa(s,s.next),ka(o,t,n,r,i,a,0),ka(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Pa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Da(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ha(o))}i.sort(Fa);for(let e=0;e<i.length;e++)n=Ia(i[e],n);return n}function Fa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ia(e,t){let n=La(e,t);if(!n)return t;let r=eo(n,e);return Oa(r,r.next),Oa(n,n.next)}function La(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(qa(e,n))return n;do{if(qa(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ua(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Qa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ra(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ra(e,t){return Ka(e.prev,e,t.prev)<0&&Ka(t.next,e,e.next)<0}function za(e,t,n,r){let i=e;do i.z===0&&(i.z=Va(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ba(i)}function Ba(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Va(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ha(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ua(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Wa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ua(e,t,n,r,i,a,o,s)}function Ga(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Za(e,t)&&(Qa(e,t)&&Qa(t,e)&&$a(e,t)&&(Ka(e.prev,e,t.prev)||Ka(e,t.prev,t))||qa(e,t)&&Ka(e.prev,e,e.next)>0&&Ka(t.prev,t,t.next)>0)}function Ka(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qa(e,t){return e.x===t.x&&e.y===t.y}function Ja(e,t,n,r){let i=Xa(Ka(e,t,n)),a=Xa(Ka(e,t,r)),o=Xa(Ka(n,r,e)),s=Xa(Ka(n,r,t));return!!(i!==a&&o!==s||i===0&&Ya(e,n,t)||a===0&&Ya(e,r,t)||o===0&&Ya(n,e,r)||s===0&&Ya(n,t,r))}function Ya(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Xa(e){return e>0?1:e<0?-1:0}function Za(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ja(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qa(e,t){return Ka(e.prev,e,e.next)<0?Ka(e,t,e.next)>=0&&Ka(e,e.prev,t)>=0:Ka(e,t,e.prev)<0||Ka(e,e.next,t)<0}function $a(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function eo(e,t){let n=ro(e.i,e.x,e.y),r=ro(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function to(e,t,n,r){let i=ro(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function no(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ro(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function io(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ao=class{static triangulate(e,t,n=2){return Ea(e,t,n)}},oo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];so(e),co(n,e);let a=e.length;t.forEach(so);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,co(n,t[e]);let o=ao.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function so(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function co(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lo=class e extends Hr{constructor(e=new Ta([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?uo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!oo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];oo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let N;if(p===0)N=oo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=oo.triangulateShape(e,t)}let ne=N.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=N[e];P(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=N[e];P(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];P(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];P(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function P(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return fo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sa[i.type]().fromJSON(i)),new e(r,t.options)}},uo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function fo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var po=class e extends Ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mo=class e extends Hr{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ho=class e extends Ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},go=class e extends Hr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class e extends Hr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vo=class e extends Hr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yo=class e extends Hr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},bo=class e extends Hr{constructor(e=new ba(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Co(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Co(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function So(e){let t={};for(let n=0;n<e.length;n++){let r=xo(e[n]);for(let e in r)t[e]=r[e]}return t}function Co(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function To(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Eo={clone:xo,merge:So},Do=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ko=class extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Do,this.fragmentShader=Oo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=wo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends ko{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},jo=class extends Jr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ye,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Po(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Fo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Io=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Lo=class extends Io{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ke,endingEnd:Ke}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qe:i=e,o=2*t-n;break;case Je:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case qe:a=e,s=2*n-t;break;case Je:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ro=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},zo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bo=class extends Io{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Uo(n,t,g,y,r);i[p]=Vo(x,o,_,b,m)}return i}};function Vo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ho(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Uo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Vo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ho(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Wo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Fo(e.settings)&&(n.settings={inTangents:Po(e.settings.inTangents,Array),outTangents:Po(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case He:t=this.InterpolantFactoryMethodDiscrete;break;case Ue:t=this.InterpolantFactoryMethodLinear;break;case We:t=this.InterpolantFactoryMethodSmooth;break;case Ge:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return He;case this.InterpolantFactoryMethodLinear:return Ue;case this.InterpolantFactoryMethodSmooth:return We;case this.InterpolantFactoryMethodBezier:return Ge}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Fo(this.settings)&&(Go(this.settings.inTangents,e),Go(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Fo(this.settings)&&(Ko(this.settings.inTangents,e),Ko(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&at(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===We,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Fo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Go(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ko(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Wo.prototype.ValueTypeName=``,Wo.prototype.TimeBufferType=Float32Array,Wo.prototype.ValueBufferType=Float32Array,Wo.prototype.DefaultInterpolation=Ue;var qo=class extends Wo{constructor(e,t,n){super(e,t,n)}};qo.prototype.ValueTypeName=`bool`,qo.prototype.ValueBufferType=Array,qo.prototype.DefaultInterpolation=He,qo.prototype.InterpolantFactoryMethodLinear=void 0,qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName=`color`;var Yo=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`number`;var Xo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},Zo=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName=`quaternion`,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Wo{constructor(e,t,n){super(e,t,n)}};Qo.prototype.ValueTypeName=`string`,Qo.prototype.ValueBufferType=Array,Qo.prototype.DefaultInterpolation=He,Qo.prototype.InterpolantFactoryMethodLinear=void 0,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName=`vector`;var es={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ts(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ts(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ts(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ns=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},rs=class{constructor(e){this.manager=e===void 0?ns:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rs.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var is=new WeakMap,as=class extends rs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=es.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=is.get(a);e===void 0&&(e=[],is.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ot(`img`);function s(){l(),t&&t(this);let n=is.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}is.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),es.remove(`image:${e}`);let n=is.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}is.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),es.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},os=class extends rs{constructor(e){super(e)}load(e,t,n,r){let i=new on,a=new as(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ss=class extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cs=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ls=new fn,us=new U,ds=new U,fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=S,this.map=null,this.mapPass=null,this.matrix=new fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;us.setFromMatrixPosition(e.matrixWorld),t.position.copy(us),ds.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ds),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ls.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ls,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ps=new U,ms=new Ht,hs=new U,gs=class extends zn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=rt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ps,ms,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,ms,hs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ps,ms,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,ms,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new U,vs=new H,ys=new H,bs=class extends gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_t*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vt*2*Math.atan(Math.tan(_t*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,vs,ys),t.subVectors(ys,vs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_t*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=class extends fs{constructor(){super(new bs(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends ss{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new xs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cs=class extends gs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ws=class extends fs{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new ws}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Es=class extends Hr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ds=-90,Os=1,ks=class extends zn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bs(Ds,Os,e,t);r.layers=this.layers,this.add(r);let i=new bs(Ds,Os,e,t);i.layers=this.layers,this.add(i);let a=new bs(Ds,Os,e,t);a.layers=this.layers,this.add(a);let o=new bs(Ds,Os,e,t);o.layers=this.layers,this.add(o);let s=new bs(Ds,Os,e,t);s.layers=this.layers,this.add(s);let c=new bs(Ds,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},As=class extends bs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},js=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ms.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ms(){this._document.hidden===!1&&this.reset()}var Ns=`\\[\\]\\.:\\/`,Ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),Fs=`[^\\[\\]\\.:\\/]`,Is=`[^`+Ns.replace(`\\.`,``)+`]`,Ls=`((?:WC+[\\/:])*)`.replace(`WC`,Fs),Rs=`(WCOD+)?`.replace(`WCOD`,Is),zs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Fs),Bs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Fs),Vs=RegExp(`^`+Ls+Rs+zs+Bs+`$`),Hs=[`material`,`materials`,`bones`,`map`],Us=class{constructor(e,t,n){let r=n||Ws.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ws=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ps,``)}static parseTrackName(e){let t=Vs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Hs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ws.Composite=Us,Ws.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ws.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ws.prototype.GetterByBindingType=[Ws.prototype._getValue_direct,Ws.prototype._getValue_array,Ws.prototype._getValue_arrayElement,Ws.prototype._getValue_toArray],Ws.prototype.SetterByBindingTypeAndVersioning=[[Ws.prototype._setValue_direct,Ws.prototype._setValue_direct_setNeedsUpdate,Ws.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_array,Ws.prototype._setValue_array_setNeedsUpdate,Ws.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_arrayElement,Ws.prototype._setValue_arrayElement_setNeedsUpdate,Ws.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_fromArray,Ws.prototype._setValue_fromArray_setNeedsUpdate,Ws.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Gs(e,t,n,r){let i=Ks(r);switch(n){case N:return e*t;case oe:case se:return e*t/i.components*i.byteLength;case P:case ce:return e*t*2/i.components*i.byteLength;case ne:return e*t*3/i.components*i.byteLength;case re:case F:return e*t*4/i.components*i.byteLength;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:case ge:return Math.max(e,16)*Math.max(t,8)/4;case pe:case he:return Math.max(e,8)*Math.max(t,8)/2;case _e:case ve:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case Se:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Fe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ie:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case L:case Le:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Re:case ze:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Be:case Ve:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ks(e){switch(e){case S:case C:return{byteLength:1,components:1};case T:case w:case k:return{byteLength:2,components:1};case A:case ee:return{byteLength:2,components:4};case D:case E:case O:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function qs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Js(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Ys={basic:{uniforms:So([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:So([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:So([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:So([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:So([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:So([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:So([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:So([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:So([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:So([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:So([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:So([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:So([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Ys.physical={uniforms:So([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Xs={r:0,b:0,g:0},Zs=new fn,Qs=new W;Qs.set(-1,0,0,0,1,0,0,0,1);function $s(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new Ui(1,1,1),new ko({name:`BackgroundCubeMaterial`,uniforms:xo(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qs),l.material.toneMapped=Yt.getTransfer(i.colorSpace)!==$e,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new go(2,2),new ko({name:`BackgroundMaterial`,uniforms:xo(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(i.colorSpace)!==$e,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xs,To(e)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ec(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Kr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ic=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ui(5,5,5),i=new ko({name:`CubemapFromEquirect`,uniforms:xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=y),new ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ac=256,oc=3,sc=20,cc=256,lc=16,uc=3,dc=new U,fc=new G,pc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new q(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fc));let h=new ks(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ac,It(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ac:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mc(e,!1,!1),n=Math.log2(e)-oc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gc(),this._integrationMaterial=_c());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-uc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function mc(e,t,n){return new ic(e,{minFilter:x,generateMipmaps:t,type:k,colorSpace:Ze,depthBuffer:n})}function hc(e,t,n){return new ko({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gc(){return hc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _c(){return hc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vc(){return hc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yc(){return hc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bc(){return hc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ic(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Sc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ar:kr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function wc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ec(e,t,n){let r=new WeakMap,i=new sn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new un(h,p,m,u);g.type=O,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Dc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Oc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function kc(e,t,n,r,i,a){let o=new ln(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Hr;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new Cs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ln(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}),c=new ln(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bi(t,n),a===!0&&(l.format=ae,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Oc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ac=new on,jc=new Bi(1,1),Mc=new Vi(1),Nc=new un,Pc=new dn,Fc=new Ri,Ic=[],Lc=[],Rc=new Float32Array(16),zc=new Float32Array(9),Bc=new Float32Array(4);function Vc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ic[i];if(a===void 0&&(a=new Float32Array(i),Ic[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Uc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wc(e,t){let n=Lc[t];n===void 0&&(n=new Int32Array(t),Lc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2fv(this.addr,t),Uc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hc(n,t))return;e.uniform3fv(this.addr,t),Uc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4fv(this.addr,t),Uc(n,t)}}function Yc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Bc.set(r),e.uniformMatrix2fv(this.addr,!1,Bc),Uc(n,r)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;zc.set(r),e.uniformMatrix3fv(this.addr,!1,zc),Uc(n,r)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Rc.set(r),e.uniformMatrix4fv(this.addr,!1,Rc),Uc(n,r)}}function Qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2iv(this.addr,t),Uc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3iv(this.addr,t),Uc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4iv(this.addr,t),Uc(n,t)}}function nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2uiv(this.addr,t),Uc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3uiv(this.addr,t),Uc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4uiv(this.addr,t),Uc(n,t)}}function ol(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ol(jc):Ac,n.setTexture2D(t||a,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pc,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ol(Mc):Fc,n.setTextureCube(t||a,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nc,i)}function dl(e){switch(e){case 5126:return Gc;case 35664:return Kc;case 35665:return qc;case 35666:return Jc;case 35674:return Yc;case 35675:return Xc;case 35676:return Zc;case 5124:case 35670:return Qc;case 35667:case 35671:return $c;case 35668:case 35672:return el;case 35669:case 35673:return tl;case 5125:return nl;case 36294:return rl;case 36295:return il;case 36296:return al;case 35678:case 36198:case 36298:case 36306:case 35682:return sl;case 35679:case 36299:case 36307:return cl;case 35680:case 36300:case 36308:case 36293:return ll;case 36289:case 36303:case 36311:case 36292:return ul}}function fl(e,t){e.uniform1fv(this.addr,t)}function pl(e,t){let n=Vc(t,this.size,2);e.uniform2fv(this.addr,n)}function ml(e,t){let n=Vc(t,this.size,3);e.uniform3fv(this.addr,n)}function hl(e,t){let n=Vc(t,this.size,4);e.uniform4fv(this.addr,n)}function gl(e,t){let n=Vc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _l(e,t){let n=Vc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vl(e,t){let n=Vc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yl(e,t){e.uniform1iv(this.addr,t)}function bl(e,t){e.uniform2iv(this.addr,t)}function xl(e,t){e.uniform3iv(this.addr,t)}function Sl(e,t){e.uniform4iv(this.addr,t)}function Cl(e,t){e.uniform1uiv(this.addr,t)}function wl(e,t){e.uniform2uiv(this.addr,t)}function Tl(e,t){e.uniform3uiv(this.addr,t)}function El(e,t){e.uniform4uiv(this.addr,t)}function Dl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ol(jc):Ac;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ol(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pc,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ol(Mc):Fc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Al(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nc,a[e])}function jl(e){switch(e){case 5126:return fl;case 35664:return pl;case 35665:return ml;case 35666:return hl;case 35674:return gl;case 35675:return _l;case 35676:return vl;case 5124:case 35670:return yl;case 35667:case 35671:return bl;case 35668:case 35672:return xl;case 35669:case 35673:return Sl;case 5125:return Cl;case 36294:return wl;case 36295:return Tl;case 36296:return El;case 35678:case 36198:case 36298:case 36306:case 35682:return Dl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return kl;case 36289:case 36303:case 36311:case 36292:return Al}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dl(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jl(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Il(e,t){e.seq.push(t),e.map[t.id]=t}function Ll(e,t,n){let r=e.name,i=r.length;for(Fl.lastIndex=0;;){let a=Fl.exec(r),o=Fl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Il(n,l===void 0?new Ml(s,e,t):new Nl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pl(s),Il(n,e)),n=e}}}var Rl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ll(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bl=37297,Vl=0;function Hl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ul=new W;function Wl(e){Yt._getMatrix(Ul,Yt.workingColorSpace,e);let t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(e)){case Qe:return[t,`LinearTransferOETF`];case $e:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hl(e.getShaderSource(t),r)}return i}function Kl(e,t){let n=Wl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ql={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jl(e,t){let n=ql[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yl=new U;function Xl(){return Yt.getLuminanceCoefficients(Yl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yl.x.toFixed(4)}, ${Yl.y.toFixed(4)}, ${Yl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eu).join(`
`)}function Ql(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $l(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eu(e){return e!==``}function tu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ru=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(e){return e.replace(ru,au)}function au(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return iu(n)}var ou=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(e){return e.replace(ou,cu)}function cu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var uu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function du(e){return uu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fu={302:`ENVMAP_MODE_REFRACTION`};function pu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:mu[e.combine]||`ENVMAP_BLENDING_NONE`}function gu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=du(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pu(n),d=hu(n),f=Zl(n),p=Ql(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eu).join(`
`),g.length>0&&(g+=`
`)):(h=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eu).join(`
`),g=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Jl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Kl(`linearToOutputTexel`,n.outputColorSpace),Xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eu).join(`
`)),o=iu(o),o=tu(o,n),o=nu(o,n),s=iu(s),s=tu(s,n),s=nu(s,n),o=su(o),s=su(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zl(i,i.VERTEX_SHADER,v),x=zl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gl(i,b,`vertex`),n=Gl(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Rl(i,m),w=$l(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Bl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _u=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=_u++,this.code=e,this.usedTimes=0}};function bu(e){return e===1030||e===37490||e===36285}function xu(e,t,n,r,i,a){let o=new Cn,s=new vu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ys[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,P=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:P,emissiveMap:ce,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&bu(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ys[t];n=Eo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new gu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Su(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cu),r.length>1&&r.sort(t||wu),i.length>1&&i.sort(t||wu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Eu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Tu,e.set(t,[i])):n>=r.length?(i=new Tu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Ou(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ku=0;function Au(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ju(e){let t=new Du,n=Ou(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new fn,o=new fn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Au);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ku++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Mu(e){let t=new ju(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Nu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Mu(e),t.set(n,[a])):r>=i.length?(a=new Mu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iu=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Lu=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ru=new fn,zu=new U,Bu=new U;function Vu(e,t,n){let r=new Di,i=new H,a=new H,o=new sn,s=new Mo,c=new No,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ko({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Pu,fragmentShader:Fu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Hr;m.setAttribute(`position`,new Or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ln(i.x,i.y,{format:P,type:k,minFilter:y,magFilter:y,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Bi(i.x,i.y,O),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ie,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g}else l.isPointLight?(d.map=new ic(i.x),d.map.depthTexture=new Vi(i.x,D)):(d.map=new ln(i.x,i.y),d.map.depthTexture=new Bi(i.x,i.y,D)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ie,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zu.setFromMatrixPosition(l.matrixWorld),e.position.copy(zu),Bu.copy(e.position),Bu.add(Iu[t]),e.up.copy(Lu[t]),e.lookAt(Bu),e.updateMatrixWorld(),n.makeTranslation(-zu.x,-zu.y,-zu.z),Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ln(i.x,i.y,{format:P,type:k}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hu(e,t){function n(){let t=!1,n=new sn,r=null,i=new sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new sn().fromArray(ie),se=new sn().fromArray(ae);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(j&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+te-1),ne!==t&&(e.activeTexture(t),ne=t)}function Ce(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+te-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function L(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:Re}}function Uu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ot(`canvas`)}function D(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Qe:Yt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){oe(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),N(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function oe(e){e.removeEventListener(`dispose`,re),N(e),ce(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[p]:e.REPEAT,[m]:e.CLAMP_TO_EDGE,[h]:e.MIRRORED_REPEAT},pe={[g]:e.NEAREST,[_]:e.NEAREST_MIPMAP_NEAREST,[v]:e.NEAREST_MIPMAP_LINEAR,[y]:e.LINEAR,[b]:e.LINEAR_MIPMAP_NEAREST,[x]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),M(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=ke(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=ee(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=j(o,t);if(o.isDepthTexture)m=te(o.format===ae,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&ve(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=Gs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=Gs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ae(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Ae(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ke(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=ee(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h);he(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=te(o.format===ae,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ae(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function De(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&De(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ie(t))}C.clear(),d.clear()}}function Wu(e,t){function n(n,r=``){let i,a=Yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ku=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ko({vertexShader:Gu,fragmentShader:Ku,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends mt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new qu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],C=new H,w=null,T=null,E=new bs;E.viewport=new sn;let O=new bs;O.viewport=new sn;let k=[E,O],A=new As,ee=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Hn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Hn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Hn,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ae:ie,a=_.stencil?te:D);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ln(d.textureWidth,d.textureHeight,{format:re,type:S,depthTexture:new Bi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:re,type:S,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=E.near=t,A.far=O.far=E.far=n,(ee!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ee=A.near,j=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),se(e,A,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let P=null;function ce(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new bs,o.layers.enable(n),o.viewport=new sn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Hi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let F=new qs;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Yu=new fn,Xu=new W;Xu.set(-1,0,0,0,1,0,0,0,1);function Zu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,To(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Qu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $u=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ed=null;function td(){return ed===null&&(ed=new mi($u,16,16,P,k),ed.name=`DFG_LUT`,ed.minFilter=y,ed.magFilter=y,ed.wrapS=m,ed.wrapT=m,ed.generateMipmaps=!1,ed.needsUpdate=!0),ed}var nd=class{constructor(e={}){let{canvas:t=st(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=S}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([F,ce,se]),g=new Set([S,D,T,te,A,ee]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,C=null,w=[],E=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ne=null,re=null,ie=null;this._outputColorSpace=Xe;let ae=0,oe=0,P=null,le=-1,ue=null,de=new sn,fe=new sn,pe=null,me=new G(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new sn(0,0,ge,_e),Se=new sn(0,0,ge,_e),Ce=!1,we=new Di,Te=new ki,Ee=!1,De=!1,Oe=new fn,ke=new U,Ae=new sn,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return P===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),B(`WebGLRenderer: `+e.message),e}function it(){Fe=new Sc(I),Fe.init(),et=new Wu(I,Fe),Ie=new nc(I,Fe,e,et),L=new Hu(I,Fe),Ie.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),ne=I.createFramebuffer(),re=I.createFramebuffer(),ie=I.createFramebuffer(),Le=new Tc(I),R=new Su,Re=new Uu(I,Fe,L,R,Ie,et,Le),ze=new xc(j),Be=new Js(I),tt=new ec(I,Be),Ve=new Cc(I,Be,Le,tt),He=new Dc(I,Ve,Be,tt,Le),Ze=new Ec(I,Ie,Re),qe=new rc(R),Ue=new xu(j,ze,Fe,Ie,tt,qe),We=new Zu(j,R),Ge=new Eu,Ke=new Nu(Fe),Ye=new $s(j,ze,L,He,p,s),Je=new Vu(j,He,Ie),nt=new Qu(I,Le,Ie,L),Qe=new tc(I,Fe,Le),$e=new wc(I,Fe,Le),Le.programs=Ue.programs,j.capabilities=Ie,j.extensions=Fe,j.properties=R,j.renderLists=Ge,j.shadowMap=Je,j.state=L,j.info=Le}m!==1009&&(O=new kc(m,t.width,t.height,o,r,i));let at=new Ju(j,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){at.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),Re.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),tt.dispose(),nt.dispose(),Ue.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,vt),at.removeEventListener(`sessionend`,yt),V.stop()};function ot(e){e.preventDefault(),lt(`WebGLRenderer: Context Lost.`),M=!0}function ct(){lt(`WebGLRenderer: Context Restored.`),M=!1;let e=Le.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;it(),Le.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ut(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),pt(t)}function pt(e){mt(e),R.remove(e)}function mt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Be.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ee===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),C=Ke.get(n),C.init(t),E.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),N!==null&&N.updateLights(C.state.lightsArray),De=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,De),Ee===!0&&qe.setGlobalState(this.clippingPlanes,t),N!==null&&Je.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),C=E.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){V.stop()}function yt(){V.start()}let V=new qs;V.setAnimationLoop(_t),typeof self<`u`&&V.setContext(self),this.setAnimationLoop=function(e){gt=e,at.setAnimationLoop(e),e===null?V.stop():V.start()},at.addEventListener(`sessionstart`,vt),at.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=O!==null&&(P===null||n)&&O.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),C=Ke.get(e,E.length),C.init(t),C.state.textureUnits=Re.getTextureUnits(),E.push(C),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,rt,t.reversedDepth),De=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,De),b=Ge.get(e,w.length),b.init(),w.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,j.sortObjects)}bt(e,t,0,j.sortObjects),b.finish(),N!==null&&N.updateLights(C.state.lightsArray),j.sortObjects===!0&&b.sort(ye,be),Me=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Me&&Ye.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&qe.beginShadows();let i=C.state.shadowsArray;if(Je.render(i,e,t),Ee===!0&&qe.endShadows(),(r&&O.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Me&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(b,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Me&&Ye.render(e),xt(b,e,t)}P!==null&&oe===0&&(Re.updateMultisampleRenderTarget(P),Re.updateRenderTargetMipmap(P)),r&&O.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),tt.resetDefaultState(),le=-1,ue=null,E.pop(),E.length>0?(C=E[E.length-1],Re.setTextureUnits(C.state.textureUnits),Ee===!0&&qe.setGlobalState(j.clippingPlanes,C.state.camera)):C=null,w.pop(),b=w.length>0?w[w.length-1]:null,N!==null&&N.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),Ee===!0&&qe.setGlobalState(j.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new ln(1,1,{generateMipmaps:!0,type:e?k:S,minFilter:x,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(me),he=j.getClearAlpha(),he<1&&j.setClearColor(0xffffff,.5),j.clear(),Me&&Ye.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),Ee===!0&&qe.setGlobalState(j.clippingPlanes,r),Ct(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(me,he),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=je),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=C.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;qe.setState(r,e,t)}let x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||S===!0)&&(w=S===!0?Dt(r,t,i,s,h):Et(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=v.uniforms;if(L.useProgram(w.program)&&(T=!0,E=!0,D=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,E=!0,D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,b.state.sunShadowMap,Re),b.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,Re),b.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,b.state.spotShadowMap,Re),b.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,b.state.pointShadowMap,Re)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,Re),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,Re),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,Re));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=td()),E){if(O.setValue(I,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&jt(k,D),a&&r.fog===!0&&We.refreshFogUniforms(k,a),We.refreshMaterialUniforms(k,r,ve,_e,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Rl.upload(I,Ot(v),k,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rl.upload(I,Ot(v),k,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,w),nt.bind(n,w)}}return w}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ne),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Nt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=P===null?null:R.get(P).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=P===null?null:R.get(P).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ft(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,re),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ae=0,oe=0,P=null,L.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}},rd={hp:100,mana:60,maxMana:100,regen:15,focus:10,breakCost:5,clashBonus:1.5,exposed:1.25,channeling:1.5,wall:.5,wallVsStorm:.75,burn:5,chill:10,channel:35,drain:20},id=()=>({hp:rd.hp,mana:rd.mana,cd:{},burn:0,chill:0,exposed:!1}),ad=(e,t)=>e.mana>=t.mana&&!(e.cd[t.id]>0),od={fuego:`escarcha`,escarcha:`tormenta`,tormenta:`fuego`},sd=(e,t)=>od[e]===t,cd=e=>e?.kind===`ataque`,ld=e=>!!e&&[`cataclismo`,`canalizar`,`drenar-alma`].includes(e.id),ud=t=>e.find(e=>e.id===t)??null;function dd(e,t,n){let r={a:fd(e.a),b:fd(e.b)},i={a:t,b:n},a={a:null,b:null},o={},s=[`a`,`b`],c={a:`b`,b:`a`};for(let e of s){let t=r[e];t.mana=Math.max(0,t.mana-rd.breakCost*Math.max(0,i[e].breaks|0));let n=ud(i[e].spell);a[e]=n&&ad(t,n)?n:null,a[e]&&(t.mana-=a[e].mana,a[e].cooldown&&(t.cd[a[e].id]=a[e].cooldown+1)),o[e]={spell:a[e]?.id??null,fate:a[e]?`funciona`:`nada`,hurt:0,burn:0,mana:0,regen:0,exposed:!1}}let l={a:{burn:0,chill:0,exposed:!1},b:{burn:0,chill:0,exposed:!1}},u=null,d={a:1,b:1};for(let e of s){let t=c[e];a[e]?.id===`sello-ruptura`&&(ld(a[t])?o[t].fate=`cancelado`:o[e].fate=`en-vano`)}let f=e=>o[e].fate===`cancelado`?null:a[e];for(let e of s){let t=c[e];if(a[e]?.id!==`espejo-maldito`)continue;let n=f(t);cd(n)?o[t].fate=`reflejado`:n?.id===`cataclismo`?o[e].fate=`en-vano`:(o[e].fate=`en-vano`,l[e].exposed=!0,o[e].exposed=!0)}let p=f(`a`),m=f(`b`);cd(p)&&cd(m)&&(sd(p.element,m.element)?(u=`a`,o.b.fate=`anulado`,d.a=rd.clashBonus):sd(m.element,p.element)?(u=`b`,o.a.fate=`anulado`,d.b=rd.clashBonus):(u=`nulo`,o.a.fate=o.b.fate=`anulado`));for(let t of s){let n=a[t],i=o[t].fate;if(!n?.damage||i===`cancelado`||i===`anulado`)continue;let s=i===`reflejado`?t:c[t],u=r[s],p=f(s),m=n.damage*d[t];e[s].exposed&&(m*=rd.exposed),p?.id===`canalizar`&&(m*=rd.channeling),p?.id===`muro-huesos`?(m*=n.element===`tormenta`?rd.wallVsStorm:rd.wall,o[t].fate=`bloqueado`):i!==`reflejado`&&(o[t].fate=`pega`),m=Math.round(m),o[s].hurt+=m,u.hp-=m,n.id===`lanza-ignea`&&(l[s].burn=rd.burn),n.id===`colmillo-escarcha`&&(l[s].chill=rd.chill)}for(let e of s)a[e]?.id===`muro-huesos`&&!o[e].hurt&&(o[e].fate=`en-vano`);for(let t of s)e[t].burn&&(o[t].burn=e[t].burn,r[t].hp-=e[t].burn);for(let e of s){let t=c[e],n=f(e);if(a[e]||(o[e].mana+=rd.focus),n?.id===`canalizar`&&(o[e].mana+=rd.channel),n?.id===`drenar-alma`){let n=Math.min(rd.drain,r[t].mana);o[e].mana+=n,o[t].mana-=n}}let h={a:r.a.hp,b:r.b.hp},g=h.a>0&&h.b>0?null:h.a===h.b?`empate`:h.a>h.b?`a`:`b`;for(let t of s){let n=r[t];o[t].regen=Math.max(0,rd.regen-e[t].chill),n.mana=Math.max(0,Math.min(rd.maxMana,n.mana+o[t].mana+o[t].regen)),n.hp=Math.max(0,n.hp),Object.assign(n,l[t]);for(let e of Object.keys(n.cd))--n.cd[e]<=0&&delete n.cd[e]}return{state:{turn:e.turn+1,a:r.a,b:r.b},outcome:{a:o.a,b:o.b,clash:u,winner:g}}}var fd=e=>({...e,cd:{...e.cd}}),pd=[`facil`,`normal`,`dificil`],md={facil:s(`Fácil`,`Easy`),normal:`Normal`,dificil:s(`Difícil`,`Hard`)};function hd(e,t,n){if(n)return n===`b`?220:n===`a`?-220:-20;let r=e=>17*Math.sqrt(Math.min(e.mana,85)/85),i=e=>e.hp+(100-e.hp)*-.15+r(e)-e.burn-e.chill*.3-(e.exposed?5:0);return i(e)-i(t)}var gd=(e,t)=>[null,...t.filter(t=>ad(e,t)).map(e=>e.id)],_d=class{level;known;rnd;taste;after=new Map;total=new Map;last=null;turns=0;constructor(t,n=e,r=Math.random,i={}){this.level=t,this.known=n,this.rnd=r,this.taste=i}observe(e){let t=t=>t.set(e,(t.get(e)??0)+1);this.after.has(this.last)||this.after.set(this.last,new Map),t(this.after.get(this.last)),t(this.total),this.last=e,this.turns++}choose(e){let t=gd(e.b,this.known);if(this.level===`facil`){if(this.rnd()<.14)return{spell:null,breaks:1};let e=t.filter(e=>e);return!e.length||this.rnd()<.08?{spell:null,breaks:0}:{spell:e[Math.floor(this.rnd()*e.length)],breaks:0}}let n=this.predict(e),r=this.level===`dificil`,i=t.map(t=>{let r=0;for(let[i,a]of n){let{state:n,outcome:o}=dd(e,{spell:i,breaks:0},{spell:t,breaks:0});r+=a*hd(n.b,n.a,o.winner)}return{m:t,v:r-(t?0:4)+(t?this.taste[t]??0:0)}}),a=Math.max(...i.map(e=>e.v)),o=r?3.2:8,s=i.map(e=>Math.exp((e.v-a)/o)),c=this.rnd()*s.reduce((e,t)=>e+t,0),l=s.findIndex(e=>(c-=e)<=0);return{spell:i[l<0?0:l].m,breaks:+(!r&&this.rnd()<.04)}}predict(t){let n=gd(t.a,e),r=new Map(n.map(n=>{let r=e.find(e=>e.id===n),i=r?r.kind===`ataque`?1.5:r.kind===`ataque-mayor`?1.8:r.kind===`counter`?.6:.8:.5;return r?.id===`canalizar`&&(i*=t.a.mana<30?2:.5),r?.kind===`defensa`&&(i*=t.a.hp<40?1.6:.8),[n,i]}));if(this.level===`dificil`&&this.turns){let e=this.after.get(this.last);for(let t of n)r.set(t,r.get(t)+(this.total.get(t)??0)*.9+(e?.get(t)??0)*2.2)}let i=[...r.values()].reduce((e,t)=>e+t,0);for(let[e,t]of r)r.set(e,t/i);return r}};function vd(e,t,n=Math.random){let r={facil:1050,normal:780,dificil:600}[t];return(e?e.chain.length:2)*r*(.85+n()*.4)+350}var yd=(e,t)=>({turn:1,a:e,b:t});function bd(t,n,r,i=Math.random){let a=new Map,o=new Map,s=0,c=0,l=0,u=0,d=0;for(let f=0;f<t;f++){let t=new _d(n,e,i),f=new _d(r,e,i),p=yd(id(),id()),m={a:new Set,b:new Set};for(let e=0;e<60;e++){let n=t.choose({turn:p.turn,a:p.b,b:p.a}),r=f.choose(p),i=dd(p,n,r);for(let[e,t]of[[`a`,i.outcome.a],[`b`,i.outcome.b]])t.spell&&(m[e].add(t.spell),a.set(t.spell,(a.get(t.spell)??0)+1),d++);t.observe(i.outcome.b.spell),f.observe(i.outcome.a.spell),p=i.state,u++;let h=i.outcome.winner;if(!h)e===59&&l++;else{if(h===`a`?s++:h===`b`?c++:l++,h!==`empate`)for(let e of[`a`,`b`])for(let t of m[e]){let n=`${t}|${+(e===h)}`;o.set(n,(o.get(n)??0)+1)}break}}}return{games:t,a:s,b:c,draws:l,turns:u/t,spells:e.map(e=>{let t=o.get(`${e.id}|1`)??0,n=o.get(`${e.id}|0`)??0;return{id:e.id,name:e.name,use:(a.get(e.id)??0)/d,win:t/Math.max(1,t+n)}})}}var xd=class{samples=new Map;windG=null;far=0;c=null;out;wet;noise;hum=null;beat=0;muted=!1;volume=.85;unlock(){if(this.c){this.c.resume();return}let e=this.c=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.connect(e.destination),this.out=e.createGain(),this.out.gain.value=this.muted?0:this.volume,this.out.connect(t),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),n=0;for(let e=0;e<t.length;e++){let r=e/t.length;n+=(Math.random()*2-1-n)*(.55-.45*r),t[e]=n*(1-r)**3.2}}let i=e.createConvolver();i.buffer=r,this.wet=e.createGain(),this.wet.gain.value=.5,this.wet.connect(i).connect(this.out),this.wind(),this.load()}async load(){let e;try{e=await(await fetch(new URL(`./sonidos/lista.json`,document.baseURI))).json()}catch{return}Array.isArray(e)&&(await Promise.all(e.filter(e=>typeof e==`string`&&/^[a-z-]+$/.test(e)).map(async e=>{try{let t=await this.c.decodeAudioData(await(await fetch(new URL(`./sonidos/${e}.mp3`,document.baseURI))).arrayBuffer());this.samples.set(e,{buf:t,...Cd(t,e===`ambiente`)})}catch{}})),this.samples.has(`ambiente`)&&(this.play(`ambiente`,{gain:.32,loop:!0,send:0}),this.windG?.gain.setTargetAtTime(.01,this.c.currentTime,1.5)),this.distant())}has(e){return this.samples.has(e)}play(e,t={}){let n=this.c,r=this.samples.get(e);if(!n||!r)return!1;let i=n.createBufferSource(),a=n.createGain(),o=n.currentTime+(t.at??0);i.buffer=r.buf,i.loop=!!t.loop,i.playbackRate.value=t.rate??1;let s=r.gain*(t.gain??1);return a.gain.setValueAtTime(s,o),t.max&&(a.gain.setValueAtTime(s,o+t.max*.5),a.gain.exponentialRampToValueAtTime(1e-4,o+t.max)),i.connect(a),this.send(a,t.send??.25),i.start(o,t.loop?0:Math.max(r.from,t.skip??0)),t.max&&i.stop(o+t.max+.02),!0}distant(){clearTimeout(this.far),this.far=window.setTimeout(()=>{document.hidden||(Math.random()<.65?this.play(`trueno`,{gain:.07,rate:.5+Math.random()*.15,send:1.4}):this.play(`campana`,{gain:.06,rate:.75,send:1.2})),this.distant()},22e3+Math.random()*38e3)}setMuted(e){this.muted=e,this.c&&this.out.gain.setTargetAtTime(e?0:this.volume,this.c.currentTime,.05)}env(e,t,n,r,i=0){let a=this.c.currentTime+i;e.gain.setValueAtTime(1e-4,a),e.gain.exponentialRampToValueAtTime(t,a+n),e.gain.exponentialRampToValueAtTime(1e-4,a+n+r)}tone(e,t,n,r,i,a,o=.3,s=0){let c=this.c;if(!c)return;let l=c.createOscillator(),u=c.createGain(),d=c.currentTime+s;l.type=e,l.frequency.setValueAtTime(t,d),l.frequency.exponentialRampToValueAtTime(Math.max(n,1),d+i+a),this.env(u,r,i,a,s),l.connect(u),this.send(u,o),l.start(d),l.stop(d+i+a+.05)}hiss(e,t,n,r,i,a,o,s=.3,c=0){let l=this.c;if(!l)return;let u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain(),p=l.currentTime+c;u.buffer=this.noise,u.loop=!0,d.type=e,d.Q.value=r,d.frequency.setValueAtTime(t,p),d.frequency.exponentialRampToValueAtTime(n,p+a+o),this.env(f,i,a,o,c),u.connect(d).connect(f),this.send(f,s),u.start(p,Math.random()),u.stop(p+a+o+.05)}send(e,t){if(e.connect(this.out),t){let n=this.c.createGain();n.gain.value=t,e.connect(n).connect(this.wet)}}wind(){let e=this.c,t=e.createBufferSource(),n=e.createBiquadFilter(),r=e.createGain(),i=e.createOscillator(),a=e.createGain();t.buffer=this.noise,t.loop=!0,n.type=`bandpass`,n.frequency.value=260,n.Q.value=1.4,r.gain.value=.035,i.frequency.value=.09,a.gain.value=130,i.connect(a).connect(n.frequency),i.start(),t.connect(n).connect(r).connect(this.out),t.start(),this.windG=r}seal(e){let t=1+e*.19;this.play(`sello`,{gain:.9,rate:.86*t,send:.5})?(this.tone(`triangle`,415*t,408*t,.07,.01,.9,.9),this.tone(`triangle`,622*t,618*t,.04,.01,.7,.9)):(this.tone(`sine`,150*t,52*t,.8,.004,.26,.5),this.hiss(`bandpass`,1900*t,700,3,.55,.002,.055,.7),this.tone(`triangle`,415*t,408*t,.12,.01,.9,.9),this.tone(`triangle`,622*t,618*t,.07,.01,.7,.9))}charge(e){let t=this.c;if(!t)return;let n=t.currentTime;if(!this.hum){let e=t.createBiquadFilter(),n=t.createGain();e.type=`lowpass`,e.frequency.value=180,n.gain.value=0;let r=[1,1.498,2.01].map((n,r)=>{let i=t.createOscillator();return i.type=r?`sawtooth`:`triangle`,i.frequency.value=55*n,i.connect(e),i.start(),i});e.connect(n).connect(this.out),this.hum={o:r,f:e,g:n}}let r=55*2**(e*.75);this.hum.o.forEach((e,t)=>e.frequency.setTargetAtTime(r*[1,1.498,2.01][t],n,.12)),this.hum.f.frequency.setTargetAtTime(160+e*900,n,.12),this.hum.g.gain.setTargetAtTime(e*.13,n,e?.1:.05)}loaded(){this.tone(`sine`,70,98,.7,.03,.6,.5),this.hiss(`bandpass`,400,3200,1.2,.35,.16,.5,.7),this.startBeat()}startBeat(){this.stopBeat();let e=()=>{this.tone(`sine`,62,40,.65,.008,.16,.1),this.tone(`sine`,56,36,.45,.008,.16,.1,.19)};this.beat=window.setInterval(e,820),e()}stopBeat(){clearInterval(this.beat),this.beat=0}release(){this.stopBeat(),this.charge(0),this.play(`lanzar`,{gain:.95})?this.tone(`sine`,150,34,.55,.004,.4,.2):(this.tone(`sine`,190,34,1,.004,.55,.4),this.tone(`sawtooth`,320,60,.22,.004,.22,.5),this.hiss(`bandpass`,500,4600,.8,.9,.05,.42,.6),this.hiss(`lowpass`,2600,180,.6,.6,.01,.6,.5))}crackle(e,t,n,r=.16){for(let i=0;i<e;i++)this.hiss(`bandpass`,t+Math.random()*t*2,t*.7,6,r*Math.random()+.03,.002,.03,.3,Math.random()*n)}bell(e,t,n,r=0){for(let[i,a]of[[1,1],[2.76,.5],[5.4,.22]])this.tone(`sine`,e*i,e*i*.998,t*a,.003,n/i**.5,.9,r)}spell(e){if(e.startsWith(`clima-`)){this.weather(e.slice(6));return}let t=Sd[e];if(t&&this.play(t.s,t))t.sub&&this.tone(`sine`,t.sub,t.sub*.28,.75,.003,.6,.3);else switch(e){case`furia`:this.tone(`sawtooth`,92,46,.3,.06,1.3,.6),this.tone(`sawtooth`,97,44,.26,.06,1.3,.6),this.hiss(`bandpass`,420,160,1.5,.6,.05,1.2,.7),this.tone(`sine`,58,26,1.1,.004,1.6,.8),this.play(`trueno`,{gain:.6,rate:.8,send:1,at:.05});break;case`entrada`:this.tone(`sawtooth`,34,52,.22,.85,.6,.8),this.tone(`sine`,41,62,.5,.85,.5,.5),this.hiss(`bandpass`,140,900,2,.35,.85,.15,.9),this.play(`trueno`,{gain:.55,rate:.62,send:1.3,at:.9})||this.spell(`explosion`),this.tone(`sine`,70,22,1.2,.004,2.2,.9,.9);for(let[e,t]of[[1,.32],[2.02,.18],[2.74,.1]])this.tone(`sine`,65*e,64.5*e,t,.004,4.5/Math.sqrt(e),1,.95);break;case`latido`:this.tone(`sine`,60,38,.7,.008,.17,.05),this.tone(`sine`,54,34,.5,.008,.17,.05,.22);break;case`rayo-lejos`:case`rayo-cerca`:this.hiss(`lowpass`,420,60,.6,e===`rayo-cerca`?.3:.14,.05,2.2,1);break;case`choque`:this.tone(`sawtooth`,92,190,.22,.5,.5,.5),this.tone(`sawtooth`,97,183,.22,.5,.5,.5),this.hiss(`bandpass`,700,3800,1.2,.55,.7,.3,.6),this.crackle(22,1800,1,.3);break;case`quiebre`:this.tone(`sine`,140,40,.8,.003,.4,.5),this.hiss(`highpass`,2400,900,1,.6,.002,.25,.6);break;case`herida`:this.tone(`sine`,96,28,1.2,.002,.5,.3),this.hiss(`lowpass`,900,90,.6,.9,.002,.3,.3);for(let e=0;e<6;e++)this.bell(1800+Math.random()*2600,.04,.25,Math.random()*.1);this.tone(`sine`,2900,2880,.025,.05,1.3,0);break;case`rival`:this.hiss(`bandpass`,900,500,9,.35,.25,.7,1.2),this.hiss(`bandpass`,1500,820,12,.22,.3,.6,1.2,.12),this.tone(`sine`,72,58,.18,.2,.7,.6);break;case`campana`:for(let[e,t]of[[1,.4],[2.02,.22],[2.74,.14],[4.1,.07]])this.tone(`sine`,98*e,97*e,t,.004,3.2/Math.sqrt(e),.9);break;case`victoria`:[98,147,196,294].forEach((e,t)=>{this.tone(`sawtooth`,e,e,.09,.08,2.2-t*.2,.9,t*.16),this.tone(`sine`,e,e,.16,.05,2.4,.8,t*.16)}),this.tone(`sine`,62,34,.9,.005,1.2,.6);break;case`derrota`:[147,139,117,98].forEach((e,t)=>this.tone(`sawtooth`,e,e*.97,.1,.15,1.1,1,t*.38)),this.tone(`sine`,55,30,.9,.01,2.4,.7);break;case`fuego`:this.tone(`sine`,120,26,1.1,.003,.95,.6),this.tone(`square`,74,30,.2,.003,.3,.4),this.hiss(`lowpass`,5200,110,.5,1.1,.003,.75,.8),this.crackle(16,1400,2);break;case`quemadura`:this.hiss(`lowpass`,2600,220,.6,.45,.01,.35,.4),this.tone(`sine`,90,42,.5,.004,.25,.3);break;case`hielo-chico`:this.bell(1500+Math.random()*900,.09,.35),this.hiss(`highpass`,5200,3e3,1,.3,.001,.07,.4);break;case`hielo`:this.tone(`sine`,105,30,.9,.003,.7,.5),this.hiss(`highpass`,6500,1800,.8,.7,.002,.4,.8);for(let e=0;e<7;e++)this.bell(900+Math.random()*1900,.07,.9,e*.035);break;case`trueno`:for(let e=0;e<9;e++)this.hiss(`bandpass`,2400+Math.random()*3e3,600,1.2,.75*Math.random()+.25,.001,.05,.5,e*.065);this.tone(`sawtooth`,96,88,.2,.01,.6,.3),this.tone(`sine`,85,24,1.1,.01,1.5,.9,.1),this.hiss(`lowpass`,900,70,.5,.9,.03,1.7,.9,.12);break;case`cataclismo`:this.tone(`sawtooth`,41,98,.35,.7,.42,.6),this.tone(`sine`,34,62,.7,.6,.5,.4),this.hiss(`bandpass`,180,1300,2,.5,.8,.3,.7);break;case`implosion`:this.hiss(`bandpass`,3200,240,2.5,.8,.26,.06,.2),this.tone(`sine`,420,40,.5,.2,.12,.1);break;case`explosion`:this.tone(`sine`,88,18,1.3,.003,2.3,.9),this.tone(`sine`,52,22,.9,.01,1.8,.6),this.hiss(`lowpass`,7e3,60,.5,1.3,.003,1.9,1),this.hiss(`lowpass`,500,50,.6,.8,.1,2.6,1,.15),this.crackle(12,500,1.6,.25);break;case`muro`:this.tone(`sine`,72,38,.8,.02,.7,.4),this.hiss(`lowpass`,700,130,.7,.8,.03,.6,.6);for(let e=0;e<8;e++)this.hiss(`bandpass`,900+Math.random()*700,500,4,.5,.001,.05,.5,.05+e*.045),this.tone(`triangle`,210+Math.random()*120,160,.16,.002,.1,.5,.05+e*.045);break;case`muro-cae`:for(let e=0;e<12;e++){let e=Math.random()*.5;this.tone(`triangle`,190+Math.random()*260,130,.14,.002,.09,.5,e),this.hiss(`bandpass`,700+Math.random()*900,400,4,.25,.001,.05,.4,e)}break;case`bloqueo`:this.tone(`sine`,130,44,.9,.003,.4,.5),this.hiss(`lowpass`,1800,200,.7,.7,.002,.3,.5),this.tone(`triangle`,260,170,.3,.002,.15,.6);break;case`espejo`:this.bell(392,.2,2.2),this.bell(588,.12,1.9,.07),this.hiss(`bandpass`,900,5200,3,.22,.25,.3,.9);break;case`rebote`:this.bell(262,.4,1.6),this.tone(`sine`,160,520,.4,.01,.2,.5),this.hiss(`bandpass`,800,4800,1.5,.5,.01,.2,.6);break;case`golpe`:this.tone(`sine`,125,30,1,.003,.7,.6),this.hiss(`lowpass`,4200,130,.5,.9,.003,.5,.7);break;case`vidrio`:for(let e=0;e<14;e++)this.bell(1600+Math.random()*3400,.05,.3,Math.random()*.28);this.hiss(`highpass`,4200,3e3,1,.4,.001,.16,.5);break;case`ruptura`:this.hiss(`bandpass`,500,2600,2,.45,.2,.12,.5),this.tone(`sawtooth`,110,220,.12,.2,.12,.5);break;case`sello`:this.tone(`sine`,98,36,1.1,.002,.6,.7),this.bell(196,.3,1.3),this.hiss(`bandpass`,1500,500,1.5,.8,.001,.1,.7);break;case`canalizar`:[220,277,330,440].forEach((e,t)=>this.tone(`sine`,e*.98,e*1.01,.1,.5,1-t*.1,.9,t*.13)),this.hiss(`bandpass`,300,1800,3,.25,1,.4,.8);break;case`mana`:this.bell(660,.14,.9),this.bell(880,.12,1,.08);break;case`drenar`:this.tone(`sawtooth`,165,98,.13,.3,1.2,.8),this.tone(`sawtooth`,174,92,.13,.35,1.2,.8),this.hiss(`bandpass`,1500,420,7,.6,.3,1.2,.9),this.tone(`sine`,60,44,.5,.1,1.1,.3)}}broken(){if(this.stopBeat(),this.charge(0),this.play(`rota`,{gain:.9,send:.1}))this.tone(`sawtooth`,138,61,.16,.003,.3,.1);else{for(let e=0;e<7;e++)this.hiss(`highpass`,2400+Math.random()*2600,1500,2,.35,.001,.04+Math.random()*.06,.2,e*.018+Math.random()*.03);this.tone(`sawtooth`,138,61,.28,.003,.3,.1),this.tone(`sawtooth`,146,58,.28,.003,.34,.1)}}sky=null;weather(e){let t=this.c,n={tormenta:[`highpass`,1500,.3,.05],nieve:[`bandpass`,520,2.2,.05],ceniza:[`lowpass`,300,.5,.06],eclipse:[`bandpass`,130,3,.11]};if(!t||this.sky?.id===e)return;if(this.sky){let e=this.sky;this.sky=null,e.g.gain.setTargetAtTime(0,t.currentTime,.5),e.s.stop(t.currentTime+3)}let r=n[e];if(!r)return;let i=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain();i.buffer=this.noise,i.loop=!0,a.type=r[0],a.frequency.value=r[1],a.Q.value=r[2],o.gain.value=0,o.gain.setTargetAtTime(r[3],t.currentTime,1.2),i.connect(a).connect(o).connect(this.out),i.start(),this.sky={id:e,g:o,s:i}}pad=null;music(e){let t=this.c;if(!t||e===!!this.pad)return;if(!e){let e=this.pad;this.pad=null,clearTimeout(e.t),e.g.gain.setTargetAtTime(0,t.currentTime,.6),setTimeout(()=>e.g.disconnect(),4e3);return}let n=t.createGain(),r=t.createBiquadFilter(),i=t.createOscillator(),a=t.createGain();n.gain.value=0,n.gain.setTargetAtTime(.055,t.currentTime,2.5),r.type=`lowpass`,r.frequency.value=300,r.Q.value=.8,i.frequency.value=.06,a.gain.value=120,i.connect(a).connect(r.frequency),i.start();let o=[36.7,73.6,73.2,110.1,146.4,174.8].map((e,n)=>{let i=t.createOscillator(),a=t.createGain();return i.type=n?`sawtooth`:`sine`,i.frequency.value=e,a.gain.value=[1,.5,.5,.28,.16,.12][n],i.connect(a).connect(r),i.start(),i});r.connect(n),this.send(n,.8);let s=this.pad={g:n,t:0},c=[293.7,349.2,440,466.2,587.3,698.5,220],l=()=>{if(this.pad!==s){for(let e of[...o,i])e.stop();return}let e=c[Math.random()*c.length|0];document.hidden||(this.bell(e,.028,3.6),Math.random()<.4&&this.bell(e*1.498,.016,3,.45)),s.t=window.setTimeout(l,2600+Math.random()*3800)};s.t=window.setTimeout(l,1800)}hover(){this.hiss(`bandpass`,2600,1900,9,.045,.001,.03,.12)}swoosh(){this.hiss(`lowpass`,260,1500,.7,.13,.14,.38,.5),this.tone(`sine`,62,41,.11,.02,.55,.4)}page(){this.hiss(`highpass`,1800,5200,.7,.12,.01,.13,.25),this.hiss(`bandpass`,3200,1400,1.2,.08,.02,.18,.3,.09)}tick(){this.hiss(`bandpass`,1500,1200,5,.12,.001,.03,.2)}learned(){[392,494,587,784].forEach((e,t)=>this.bell(e,.16,1.8,t*.11)),this.tone(`sine`,65,98,.6,.05,1,.5)}good(){this.tone(`triangle`,415,412,.22,.005,.5,.7),this.tone(`triangle`,622,620,.18,.005,.7,.7,.09)}bad(){this.tone(`sawtooth`,110,82,.16,.004,.22,.1)}silence(){this.stopBeat(),this.charge(0)}},Sd={fuego:{s:`fuego`,sub:110},quemadura:{s:`fuego`,gain:.35,rate:1.45,max:.7},"hielo-chico":{s:`hielo-chico`,gain:.45},hielo:{s:`hielo`,gain:1.5,sub:95},trueno:{s:`trueno`,gain:1.05,sub:80},cataclismo:{s:`cataclismo`},explosion:{s:`explosion`,gain:1.2,sub:78,send:.4},muro:{s:`muro`,sub:70,skip:.6},"muro-cae":{s:`muro-cae`,gain:.7},bloqueo:{s:`bloqueo`,sub:100},espejo:{s:`espejo`,gain:.8,send:.6},rebote:{s:`rebote`,skip:.73},vidrio:{s:`vidrio`,gain:.7},sello:{s:`sello-golpe`,sub:90},canalizar:{s:`canalizar`,gain:.8,send:.5},drenar:{s:`drenar`,send:.6},herida:{s:`herida`,gain:1.1,sub:88},"rayo-lejos":{s:`trueno`,gain:.12,rate:.55,send:1.3},"rayo-cerca":{s:`trueno`,gain:.3,rate:.78,send:1},rival:{s:`rival`,gain:.6,send:.9},campana:{s:`campana`,gain:.7,send:.5},victoria:{s:`victoria`},derrota:{s:`derrota`}};function Cd(e,t=!1){let n=Array.from({length:e.numberOfChannels},(t,n)=>e.getChannelData(n)),r=e.length,i=Math.max(1,Math.floor(e.sampleRate*(t?2:.15))),a=0,o=0;for(let e=0;e<r;e+=i){let t=0,s=0;for(let o=e;o<Math.min(r,e+i);o++){let e=0;for(let t of n)e=Math.max(e,Math.abs(t[o]));t+=e*e,s++,a=Math.max(a,e)}o=Math.max(o,Math.sqrt(t/s))}if(a<1e-4)return{gain:0,from:0};let s=0;for(let t=0;t<r;t++)if(n.some(e=>Math.abs(e[t])>a*.04)){s=Math.max(0,t/e.sampleRate-.004);break}return{gain:Math.min(.3/o,1.05/a,6),from:t?0:s}}var wd=[`calavera`,`cuernos`,`ojo`,`cuervo`,`corona`,`luna`,`serpiente`,`garra`],Td=class extends Error{},Ed=`spellhands.camara`,Dd=()=>{try{return localStorage.getItem(Ed)??void 0}catch{return}};function Od(e){try{localStorage.setItem(Ed,e)}catch{}}async function kd(){try{return(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind===`videoinput`)}catch{return[]}}async function Ad(e,t){let n=await Md(t);for(let t of e.srcObject?.getTracks()??[])t.stop();e.srcObject=n,await e.play(),Od(t)}var jd=e=>({...e?{deviceId:{exact:e}}:{facingMode:`user`},width:{ideal:960},height:{ideal:540},frameRate:{ideal:60,min:24}});function Md(e){return navigator.mediaDevices.getUserMedia({audio:!1,video:jd(e)}).catch(t=>{if(e&&(t.name===`OverconstrainedError`||t.name===`NotFoundError`))return Md();if(t.name===`OverconstrainedError`)return navigator.mediaDevices.getUserMedia({audio:!1,video:!e||{deviceId:{exact:e}}});throw t})}async function Nd(e=Dd()){if(!navigator.mediaDevices?.getUserMedia)throw new Td(s(`Este navegador no deja usar la cámara acá. Abrí el juego en Chrome o Edge desde http://localhost.`,`This browser won't allow the camera here. Open the game in Chrome or Edge.`));let t;try{t=await Md(e)}catch(e){let t=e.name;throw t===`NotAllowedError`?new Td(s(`La cámara está bloqueada. Tocá el ícono de la cámara en la barra de direcciones, permitila y volvé a entrar.`,`The camera is blocked. Click the camera icon in the address bar, allow it and try again.`)):t===`NotFoundError`?new Td(s(`No encuentro ninguna cámara conectada. Enchufala y volvé a entrar.`,`I can't find any camera. Plug one in and try again.`)):t===`NotReadableError`?new Td(s(`Otro programa está usando la cámara (Discord, OBS, Zoom). Cerralo y volvé a entrar.`,`Another program is using the camera (Discord, OBS, Zoom). Close it and try again.`)):new Td(s(`No se pudo abrir la cámara: ${e.message}`,`Couldn't open the camera: ${e.message}`))}let n=document.createElement(`video`);return n.playsInline=!0,n.muted=!0,n.srcObject=t,await n.play(),n}function Pd(e){let t=document.createElement(`canvas`);t.width=32,t.height=18;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,32,18);let r=n.getImageData(0,0,32,18).data,i=0;for(let e=0;e<r.length;e+=4)i+=.3*r[e]+.59*r[e+1]+.11*r[e+2];return i/576/255}function Fd(e,t,n,r){return e.map((e,i)=>({side:n[i]===`Left`?`izq`:`der`,pts:e.map(e=>({x:(.5-e.x)*r,y:.5-e.y,z:-e.z*r})),world:t[i].map(e=>({x:-e.x,y:-e.y,z:-e.z}))}))}var Id=class{onFrame=()=>{};delegate=``;worker;busy=!1;lastT=0;async start(e,t=`GPU`){this.worker=new Worker(new URL(new URL(`handWorker-CB_N15vN.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),await new Promise((e,n)=>{this.worker.onerror=e=>n(Error(e.message||s(`No arrancó el detector de manos`,`The hand tracker didn't start`))),this.worker.onmessage=t=>{t.data.type===`ready`&&(this.delegate=t.data.delegate,e()),t.data.type===`error`&&n(Error(t.data.message))},this.worker.postMessage({type:`init`,base:new URL(`./`,document.baseURI).href,delegate:t})}),this.worker.onmessage=e=>{let t=e.data;this.busy=!1,t.type===`hands`&&this.onFrame({t:t.t,cost:t.cost,hands:Fd(t.landmarks,t.world,t.sides,t.aspect)})};let n=async()=>{if(!this.busy&&e.readyState>=2){this.busy=!0;try{let t=await createImageBitmap(e),n=Math.max(performance.now(),this.lastT+1);this.lastT=n,this.worker.postMessage({type:`frame`,bitmap:t,t:n},[t])}catch{this.busy=!1}}e.requestVideoFrameCallback(n)};e.requestVideoFrameCallback(n)}},Ld=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]],Rd=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),zd=(e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z}),Bd=(e,t)=>({x:e.x*t,y:e.y*t,z:e.z*t}),Vd=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Hd=e=>Math.hypot(e.x,e.y,e.z),Ud=e=>Bd(e,1/(Hd(e)||1e-6)),Wd=(e,t)=>Hd(Rd(e,t)),Gd=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}),Kd=(e,t)=>Math.acos(Math.max(-1,Math.min(1,Vd(Ud(e),Ud(t))))),qd=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n}),Jd=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Yd=e=>Math.max(Wd(e.pts[0],e.pts[9]),Wd(e.pts[5],e.pts[17])*1.45,1e-4),Xd=Math.PI/2;function Zd(e,t){let n=e.world,r=e.pts,i=Math.max(Wd(n[0],n[9]),1e-5);for(let[e,r,a,o]of Ld){let s=Rd(n[e],n[0]),c=Rd(n[r],n[e]),l=Rd(n[a],n[r]),u=Rd(n[o],n[a]);t.push(.5*(Kd(s,c)/Xd)),t.push(1.15*((Kd(c,l)+Kd(l,u))/Math.PI)*1.4),t.push(.9*Jd(Wd(n[o],n[0])/i,0,2.2))}let a=Rd(n[2],n[1]),o=Rd(n[3],n[2]),s=Rd(n[4],n[3]);t.push(.35*((Kd(a,o)+Kd(o,s))/Xd)),t.push(.45*Jd(Wd(n[4],n[17])/i,0,2)),t.push(.5*Jd(Wd(n[4],n[8])/i,0,2)),t.push(.35*Jd(Wd(n[8],n[12])/i,0,1.2)),t.push(.35*Jd(Wd(n[16],n[20])/i,0,1.2));let c=Ud(Rd(r[9],r[0])),l=Ud(Gd(Rd(r[5],r[0]),Rd(r[17],r[0])));t.push(.95*c.x,.95*c.y,.4*c.z),t.push(.5*l.x,.5*l.y,.6*l.z)}var Qd=e=>[...e].sort((e,t)=>e.pts[0].x+e.pts[9].x-(t.pts[0].x+t.pts[9].x)),$d=e=>({x:-e.x,y:e.y,z:e.z}),ef=e=>e.map(e=>({side:e.side===`izq`?`der`:`izq`,pts:e.pts.map($d),world:e.world.map($d)}));function tf(e){let t=Qd(e),n=[];for(let e of t)Zd(e,n);if(t.length===2){let[e,r]=t,i=(Yd(e)+Yd(r))/2,a=(e,t,r,a)=>{n.push(r*Jd((t.x-e.x)/i,-4.5,4.5),a*Jd((t.y-e.y)/i,-3,3))};a(e.pts[0],r.pts[0],.42,.5),a(e.pts[9],r.pts[9],.42,.5),n.push(.5*Jd(nf(e.pts[8],r.pts[8])/i,0,2.5)),n.push(.5*Jd(nf(e.pts[4],r.pts[4])/i,0,2.5))}return n}var nf=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),rf=(e,t)=>{let n=0;for(let r=0;r<e.length;r++)n+=(e[r]-t[r])**2;return Math.sqrt(n)};function af(e){let t=e.world,n=0;for(let[e,r,i,a]of Ld)n+=Kd(Rd(t[r],t[e]),Rd(t[i],t[r]))+Kd(Rd(t[i],t[r]),Rd(t[a],t[i]));return Jd(n/4/2.4)}var of=e=>({x:e[0],y:e[1],z:e[2]}),sf=Math.PI/180,cf=[12,24,16],lf=[82,100,55],uf=[12,62,48],df=[[48,18],[42,10],[36,6]],ff=[[42,48],[-12,48],[-68,12]],pf=[{x:.27,y:.95,z:0},{x:.03,y:1,z:.02},{x:-.19,y:.93,z:.01},{x:-.39,y:.8,z:-.02}],mf=[[.46,.28,.22],[.52,.32,.23],[.48,.3,.23],[.37,.22,.2]],hf=[.38,.32,.27];function gf(e){let t=Array(21);t[0]={x:0,y:0,z:0};let n={x:.2,y:.2,z:.06};t[1]=n,e.thumb.forEach(([e,r],i)=>{let a=e*sf,o=r*sf,s={x:Math.sin(a)*Math.cos(o),y:Math.cos(a)*Math.cos(o),z:Math.sin(o)};n=zd(n,Bd(s,hf[i])),t[2+i]=n});for(let n=0;n<4;n++){let r=e.spread[n]*sf,i={x:Math.sin(r),y:Math.cos(r),z:0},a=pf[n],o=0;t[5+n*4]=a;for(let r=0;r<3;r++){o+=e.fingers[n][r]*sf;let s=zd(Bd(i,Math.cos(o)),{x:0,y:0,z:Math.sin(o)});a=zd(a,Bd(s,mf[n][r])),t[6+n*4+r]=a}}let r=Ud(of(e.dir)),i=of(e.palm),a=Ud(Rd(i,Bd(r,Vd(i,r)))),o=Bd(Gd(r,a),e.side===`izq`?1:-1),s=of(e.wrist);return t.map(e=>zd(s,zd(zd(Bd(o,e.x),Bd(r,e.y)),Bd(a,e.z))))}var _f=(e,t={})=>({...e,side:e.side===`izq`?`der`:`izq`,dir:[-e.dir[0],e.dir[1],e.dir[2]],palm:[-e.palm[0],e.palm[1],e.palm[2]],wrist:[-e.wrist[0],e.wrist[1],e.wrist[2]],...t}),vf=(e,t)=>[e,_f(e,t)],yf=e=>[e,e,e,e],bf={calavera:vf({side:`izq`,dir:[.04,1,.06],palm:[.1,-.04,1],wrist:[-.85,-.6,0],fingers:yf(lf),spread:[2,0,-2,-4],thumb:ff}),cuernos:vf({side:`izq`,dir:[-.06,1,0],palm:[.05,0,1],wrist:[-1.05,-.8,0],fingers:[cf,lf,lf,cf],spread:[8,0,0,-14],thumb:[[42,46],[-4,50],[-50,22]]}),ojo:vf({side:`izq`,dir:[.18,.98,.05],palm:[.12,0,1],wrist:[-1.12,-.72,0],fingers:[[24,26,16],[14,24,14],[12,22,14],[10,22,14]],spread:[33,8,-5,-17],thumb:[[72,20],[84,12],[88,8]]}),cuervo:vf({side:`izq`,dir:[.78,.63,0],palm:[0,.05,-1],wrist:[.22,-.6,-.12],fingers:yf([10,22,14]),spread:[16,5,-7,-20],thumb:[[40,14],[30,8],[22,6]]},{wrist:[-.22,-.6,.12]}),corona:vf({side:`izq`,dir:[-.2,.98,0],palm:[0,0,1],wrist:[-.48,-.9,0],fingers:yf(cf),spread:[9,2,-6,-15],thumb:[[34,16],[16,10],[6,8]]}),luna:[{side:`der`,dir:[.12,1,.05],palm:[-1,0,.42],wrist:[.35,-.8,0],fingers:yf([38,42,28]),spread:[3,1,-1,-3],thumb:[[26,62],[4,74],[-6,60]]}],serpiente:[{side:`izq`,dir:[1,.04,.02],palm:[0,-.1,-1],wrist:[-1.1,-.62,.1],fingers:yf([8,18,12]),spread:[1,0,-1,-2],thumb:[[18,20],[8,10],[2,6]]},{side:`der`,dir:[-.62,.1,.78],palm:[-.78,0,-.62],wrist:[.6,.48,-.35],fingers:yf(lf),spread:[2,0,-2,-4],thumb:[[30,40],[-8,40],[-50,24]]}],garra:vf({side:`izq`,dir:[-.16,1,.08],palm:[.1,-.08,1],wrist:[-2.1,-.7,0],fingers:yf(uf),spread:[15,4,-8,-20],thumb:[[54,30],[44,46],[30,62]]})},xf=vf({side:`izq`,dir:[.12,.92,.25],palm:[.45,-.25,.8],wrist:[-1.3,-1.5,0],fingers:yf([20,26,16]),spread:[6,2,-3,-8],thumb:[[40,26],[30,24],[24,22]]}),Sf=vf({side:`izq`,dir:[-.08,1,.05],palm:[.02,0,1],wrist:[-.95,-.7,0],fingers:yf(cf),spread:[9,2,-6,-16],thumb:df});function Cf(e,t=.15,n={x:0,y:0,z:0}){return e.map(e=>{let r=gf(e);return{side:e.side,world:r.map(e=>Bd(e,.09)),pts:r.map(e=>zd(n,Bd(e,t)))}})}var wf=(e,t,n)=>t.map(t=>{let r=e.find(e=>e.side===t.side);return r?{side:t.side,pts:t.pts.map((e,t)=>qd(r.pts[t],e,n)),world:t.world.map((e,t)=>qd(r.world[t],e,n))}:t});function Tf(e,t){let n=t()*.12,r=t()*.1;return e.map(e=>({...e,dir:[e.dir[0]+t()*.16+n,e.dir[1]+t()*.1,e.dir[2]+t()*.22],palm:[e.palm[0]+t()*.2,e.palm[1]+t()*.2+r,e.palm[2]+t()*.12],wrist:[e.wrist[0]*(1+t()*.16)+t()*.06,e.wrist[1]+t()*.12,e.wrist[2]+t()*.1],fingers:e.fingers.map(e=>e.map(e=>e+t()*11)),spread:e.spread.map(e=>e+t()*5),thumb:e.thumb.map(([e,n])=>[e+t()*12,n+t()*12])}))}var Ef=1.75,Df=1.5,Of=2,kf=28,Af=1.14,jf=.34;function Mf(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296*2-1}}function Nf(e=18,t=7){let n=Mf(t);return wd.flatMap(t=>Array.from({length:e},(e,r)=>{let i=Cf(r?Tf(bf[t],n):bf[t]);return{seal:t,hands:i.length,f:tf(i)}}))}function Pf(){let e=Mf(21),t=(t,n)=>Array.from({length:n},()=>tf(Cf(Tf(t,e)))),n=wd.filter(e=>e!==`luna`).flatMap(e=>[...t(bf[e].slice(0,1),5),...t(bf[e].slice(1),5)]);return[...t(xf,14),...t(Sf,6),...t(xf.slice(0,1),8),...t(Sf.slice(0,1),6),...n]}var Ff=e=>[...e].sort((e,t)=>e-t)[e.length>>1]??0,If=class{templates=[];neutral=Pf();limits=new Map;apart=new Map;tolerance=1;constructor(e={}){this.load(e)}load(e){this.templates=[];let t=Nf();for(let n of wd){let r=e[n];if(r?.length){let e=r.map(e=>({seal:n,...e}));this.templates.push(...e);let t=e.map(t=>Ff(e.filter(e=>e!==t&&e.hands===t.hands).map(e=>rf(t.f,e.f))));this.limits.set(n,Math.max(Df,Math.min(Of,Ff(t)*2.4+.45)))}else this.templates.push(...t.filter(e=>e.seal===n)),this.limits.set(n,Ef)}this.measure()}measure(){let e=new Map;for(let t of this.templates){let n=`${t.seal}${t.hands}`,r=this.templates.filter(e=>e.seal===t.seal&&e.hands===t.hands);e.has(n)||e.set(n,t.f.map((e,t)=>r.reduce((e,n)=>e+n.f[t],0)/r.length))}this.apart.clear();for(let[t,n]of e)for(let[r,i]of e)t!==r&&n.length===i.length&&this.apart.set(`${t}|${r}`,rf(n,i)**2)}classify(e){if(!e.length)return{seal:null,confidence:0,ranking:[]};let t=[tf(e),tf(ef(e))],n=e.length===1?1.45:1,r=wd.map(r=>{let i=[];for(let a of this.templates)a.seal===r&&a.hands===e.length&&i.push(Math.min(...t.map(e=>rf(e,a.f)))*n);i.sort((e,t)=>e-t);let a=i.slice(0,3);return{seal:r,dist:a.length?a.reduce((e,t)=>e+t,0)/a.length:1/0,limit:this.limits.get(r)*this.tolerance}}).sort((e,t)=>e.dist/e.limit-t.dist/t.limit),[i,a]=r,o=i.dist/i.limit,s=a.dist/a.limit,c=Math.max(0,1-o*.5),l=Number.isFinite(s)?Math.min(1,Math.max(0,(s/Math.max(o,.001)-1)/.2799999999999998)):1,u=Math.min(...this.neutral.filter(e=>e.length===t[0].length).flatMap(e=>t.map(t=>rf(e,t)*n))),d=this.apart.get(`${i.seal}${e.length}|${a.seal}${e.length}`),f=d&&Number.isFinite(a.dist)?(a.dist**2-i.dist**2)/(d*n**2):0,p=i.dist<u&&o<=1,m=p&&(s/Math.max(o,.001)>=Af||f>=jf);return{seal:m?i.seal:null,confidence:Math.min(1,c*(.4+.6*l)*1.25),ranking:r,...p&&!m&&s<=1?{tie:[i.seal,a.seal]}:{}}}};function Lf(e,t,n,r){let i=e[t],a=r.ranking[0],o=r.ranking[1];if(!i?.length||a?.seal!==t||a.dist<.3||a.dist>a.limit*.85||o.dist/o.limit<a.dist/a.limit*1.3)return null;let s=[...i,{hands:n.length,f:tf(n)}];return s.length>44&&s.splice(kf,1),{...e,[t]:s}}function Rf(e){let t=[],n=wd.filter(t=>e[t]?.length);for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=[];for(let t of e[n[r]])for(let r of e[n[i]])t.hands===r.hands&&a.push(rf(t.f,r.f));a.sort((e,t)=>e-t),a.length&&a[Math.floor(a.length*.1)]<.85&&t.push([n[r],n[i]])}return t}var zf=class{onFrame=()=>{};from=Cf(xf);pose=xf;at=-1e9;pushAt=-1e9;last=0;scale=.16;set(e,t){this.go(e?bf[e]:xf,t)}push(e){this.go(Sf,e),this.pushAt=e+130}go(e,t){e!==this.pose&&(this.from=this.sample(t),this.pose=e,this.at=t)}sample(e){let t=Math.min(1,(e-this.at)/170),n=t*t*(3-2*t),r=(e-this.pushAt)/1e3,i=r<0?0:r<.16?r/.16:Math.max(0,1-(r-.35)/.5),a=this.scale*(1+.5*i),o={x:Math.sin(e/900)*.008,y:Math.sin(e/700)*.009+.02,z:0};return wf(this.from,Cf(this.pose,a,o),n)}tick(e){e-this.last<15||(this.last=e,this.pose===Sf&&e-this.pushAt>900&&this.go(xf,e),this.onFrame({t:e,cost:0,hands:this.sample(e)}))}},Bf=220,Vf=90,Hf=class{last=[];t=-1e9;bridging=0;feed(e){return e.hands.length<this.last.length&&e.t-this.t<Bf?(this.bridging=Math.max(1,e.t-this.t),this.last):(this.last=e.hands,this.t=e.t,this.bridging=0,e.hands)}accept(e){this.last=e.hands,this.t=e.t,this.bridging=0}};function Uf(e,t,n){let r=e.feed(n),i=t.classify(r);if(e.bridging>Vf&&n.hands.length===1){let r=t.classify(n.hands);if(r.seal===`luna`&&r.confidence>.35)return e.accept(n),{hands:n.hands,guess:r}}return{hands:r,guess:i}}var Wf={calavera:`M24 5 L38 15 L34 30 L30 30 L30 42 M24 5 L10 15 L14 30 L18 30 L18 42 M17 19 L21 23 M31 19 L27 23 M24 33 L24 43`,cuernos:`M24 44 L24 26 L10 17 L12 4 M24 26 L38 17 L36 4 M16 35 L32 35`,ojo:`M4 24 L24 8 L44 24 L24 40 Z M24 17 L24 31`,cuervo:`M24 43 L24 18 L5 6 L10 23 L24 31 M24 18 L43 6 L38 23 L24 31`,corona:`M8 41 L40 41 M8 41 L6 14 L16 26 L24 6 L32 26 L42 14 L40 41`,luna:`M34 5 L17 11 L9 24 L17 37 L34 43 L24 33 L21 24 L24 15 Z`,serpiente:`M36 5 L13 12 L35 22 L12 31 L36 42 M36 5 L43 12`,garra:`M11 5 L17 24 L10 43 M24 3 L29 24 L22 45 M38 5 L42 24 L34 43`},X={calavera:s(`Calavera`,`Skull`),cuernos:s(`Cuernos`,`Horns`),ojo:s(`Ojo`,`Eye`),cuervo:s(`Cuervo`,`Raven`),corona:s(`Corona`,`Crown`),luna:s(`Luna`,`Moon`),serpiente:s(`Serpiente`,`Serpent`),garra:s(`Garra`,`Claw`)},Gf={calavera:s(`Los dos puños en alto, con los dedos hacia la cámara y un puño de aire entre ellos.`,`Both fists up, fingers toward the camera, a fist of air between them.`),cuernos:s(`Las dos manos con índice y meñique arriba, el resto cerrado.`,`Both hands with index and pinky up, the rest closed.`),ojo:s(`Juntá las puntas de los pulgares y de los índices: queda un rombo en el medio.`,`Touch the tips of your thumbs and index fingers: a diamond forms in the middle.`),cuervo:s(`Cruzá las muñecas con las manos abiertas, como dos alas.`,`Cross your wrists with open hands, like two wings.`),corona:s(`Las dos palmas a la cámara, dedos hacia arriba, muñecas casi juntas.`,`Both palms to the camera, fingers up, wrists almost touching.`),luna:s(`Una sola mano en forma de C. La otra, fuera de cuadro.`,`One hand shaped like a C. The other, out of frame.`),serpiente:s(`Una mano acostada de canto y el otro puño encima, sin tocarla.`,`One hand lying on its edge and the other fist above it, not touching.`),garra:s(`Las dos manos bien separadas, con los dedos curvados como garras.`,`Both hands far apart, fingers curled like claws.`)},Kf=(e,t=``)=>`<svg class="runa ${t}" viewBox="0 0 48 48" aria-hidden="true"><path d="${Wf[e]}"/></svg>`,qf=new Map;function Jf(e){let t=qf.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`);r.translate(32,32),r.scale(4,4),r.lineJoin=`miter`,r.lineCap=`butt`;let i=new Path2D(Wf[e]);return r.strokeStyle=`rgba(255,255,255,.28)`,r.filter=`blur(6px)`,r.lineWidth=6,r.stroke(i),r.filter=`none`,r.strokeStyle=`#fff`,r.lineWidth=3.1,r.stroke(i),t=new zi(n),t.colorSpace=Xe,t.anisotropy=4,qf.set(e,t),t}var Yf=(e,t=`jpg`)=>new URL(`grimorio/${e}.${t}`,document.baseURI).href,Xf=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),Zf=e=>Math.hypot(e.x,e.y);function Qf(e,t){let n=Xf(e[0],e[1]),r=Zf(n)||1,i=[{x:e[0].x+n.x/r*t[0]*.6,y:e[0].y+n.y/r*t[0]*.6},...e.slice(1)],a=i.length,o=[];for(let e=0;e<a;e++){let t=i[Math.max(0,e-1)],n=Xf(i[Math.min(a-1,e+1)],t),r=Zf(n);o.push(r>.5?{x:n.x/r,y:n.y/r}:o[e-1]??{x:0,y:-1})}let s=e=>i.map((n,r)=>({x:n.x-o[r].y*t[r]/2*e,y:n.y+o[r].x*t[r]/2*e})),c=s(1),l=s(-1),u=i[a-1],d=o[a-1],f=t[a-1],p=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),m=new Path2D,h=e=>{e.moveTo(c[0].x,c[0].y);for(let t=1;t<a-1;t++){let n=p(c[t],c[t+1]);e.quadraticCurveTo(c[t].x,c[t].y,n.x,n.y)}e.lineTo(c[a-1].x,c[a-1].y),e.quadraticCurveTo(u.x+d.x*f*.75-d.y*f*.2,u.y+d.y*f*.75+d.x*f*.2,u.x+d.x*f*.85,u.y+d.y*f*.85),e.quadraticCurveTo(u.x+d.x*f*.75+d.y*f*.2,u.y+d.y*f*.75-d.x*f*.2,l[a-1].x,l[a-1].y);for(let t=a-2;t>0;t--){let n=p(l[t],l[t-1]);e.quadraticCurveTo(l[t].x,l[t].y,n.x,n.y)}e.lineTo(l[0].x,l[0].y)};h(m),m.closePath();let g=new Path2D;return h(g),{path:m,edge:g,dirs:o}}function $f(e){let t=new Path2D,n=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),r=n(e[e.length-1],e[0]);return t.moveTo(r.x,r.y),e.forEach((r,i)=>{let a=n(r,e[(i+1)%e.length]);t.quadraticCurveTo(r.x,r.y,a.x,a.y)}),t.closePath(),t}function ep(e,t,n=`#ffbf7a`){let r=Math.min(devicePixelRatio,2),i=e.clientWidth||260,a=e.clientHeight||200,o=Math.round(i*r),s=Math.round(a*r);(e.width!==o||e.height!==s)&&(e.width=o,e.height=s);let c=e.getContext(`2d`);if(c.setTransform(r,0,0,r,0,0),c.clearRect(0,0,i,a),!t.length)return;let l=9,u=-9,d=9,f=-9;for(let e of t)for(let t of e.pts)l=Math.min(l,t.x),u=Math.max(u,t.x),d=Math.min(d,t.y),f=Math.max(f,t.y);let p=.05,m=Math.min(i/(u-l+p*2),a/(f-d+p*2),a/.4),h=e=>i/2+(e-(l+u)/2)*m,g=e=>a/2-(e-(d+f)/2)*m,_=.0345*m,v=c.createRadialGradient(i/2,a*.58,0,i/2,a*.58,Math.max(i,a)*.6);v.addColorStop(0,np(n,.14)),v.addColorStop(1,np(n,0)),c.fillStyle=v,c.fillRect(0,0,i,a);let y=rp(`#17110d`,n,.09),b=rp(`#e9dcc2`,n,.3),x=t.map(e=>({h:e,z:e.pts.reduce((e,t)=>e+t.z,0)/e.pts.length})).sort((e,t)=>e.z-t.z);for(let{h:e}of x){let t=e.pts,r=t.map(e=>({x:h(e.x),y:g(e.y)})),o=[0,1,5,9,13,17],s=o.reduce((e,n)=>e+t[n].z,0)/o.length,l=Zf(Xf(r[5],r[17])),u=Math.max(_*.5,Math.min(_*.95,l*.27)),d=t[9].x-t[0].x,f=t[9].y-t[0].y,p=Math.hypot(d,f)||1,v=.024,x=(t[5].x-t[17].x)*f-(t[5].y-t[17].y)*d>0?1:-1,S=[1,-1].map(e=>({x:h(t[0].x-d*.14+e*x*f/p*v),y:g(t[0].y-f*.14-e*x*d/p*v)})),C={x:(r[0].x+r[9].x)/2,y:(r[0].y+r[9].y)/2},w=(e,t)=>{let n=Xf(e,C),r=Zf(n)||1;return{x:e.x+n.x/r*t,y:e.y+n.y/r*t}},T=$f([S[0],w(r[1],u*.2),w(r[5],u*.35),w(r[9],u*.4),w(r[13],u*.35),w(r[17],u*.3),S[1]]),E=[];E.push({z:s,path:T,draw:()=>{c.fillStyle=y,c.fill(T),c.save(),c.clip(T);let e=c.createRadialGradient(C.x,C.y,0,C.x,C.y,p*m*.8);e.addColorStop(0,np(n,.2)),e.addColorStop(1,np(n,0)),c.fillStyle=e,c.fillRect(0,0,i,a),c.restore()}});let D=[[[1,2,3,4],1.12],[Ld[0],1],[Ld[1],1.04],[Ld[2],.96],[Ld[3],.82]];for(let[e,i]of D){let a=e.map(e=>r[e]),o=u*i,{path:l,edge:d,dirs:f}=Qf(a,[o*1.05,o*.92,o*.8,o*.62]),p=(t[e[e.length-1]].z*2+t[e[1]].z)/3,m=Math.max(0,Math.min(1,(p-s)/.14+.45));E.push({z:p+(p>s?.002:-.002),path:l,draw:()=>{c.fillStyle=y,c.fill(l),c.strokeStyle=ip(n,.3+.55*m),c.lineWidth=1.2+m*.6,c.stroke(d),c.strokeStyle=np(n,.35),c.lineWidth=1;for(let e of[1,2]){let t=a[e],n=f[e],r=o*.22;c.beginPath(),c.moveTo(t.x-n.y*r,t.y+n.x*r),c.lineTo(t.x+n.y*r,t.y-n.x*r),c.stroke()}let e=a[3],t=Zf(Xf(e,a[2]));if(t>o*.55){let n=f[3],r=Math.min(t*.5,o*.9),i=o*.2;c.fillStyle=b,c.globalAlpha=.45+.4*m,c.beginPath(),c.ellipse(e.x-n.x*r*.25,e.y-n.y*r*.25,r/2,i,Math.atan2(n.y,n.x),0,Math.PI*2),c.fill(),c.globalAlpha=1}}})}c.lineJoin=`round`,c.strokeStyle=c.fillStyle=`#040507`,c.lineWidth=7;for(let e of E)c.stroke(e.path),c.fill(e.path);c.save(),c.shadowColor=n,c.shadowBlur=10,c.strokeStyle=ip(n,.85),c.lineWidth=2.6;for(let e of E)c.stroke(e.path);c.restore(),E.sort((e,t)=>e.z-t.z).forEach(e=>e.draw())}}var tp=e=>{if(e.startsWith(`rgb`))return e.match(/\d+/g).slice(0,3).map(Number);let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},np=(e,t)=>`rgba(${tp(e).join(`,`)},${t})`,rp=(e,t,n)=>{let r=tp(e),i=tp(t);return`rgb(${r.map((e,t)=>Math.round(e+(i[t]-e)*n)).join(`,`)})`};function ip(e,t){return`rgb(${tp(e).map(e=>Math.min(255,Math.round(e*t))).join(`,`)})`}var ap=new Map;function op(e,t){let n=ap.get(e);return n||(n=new Image,n.decoding=`async`,n.src=Yf(`sellos/${e}`,`webp`),ap.set(e,n)),n.complete&&n.naturalWidth?n:(n.addEventListener(`load`,t,{once:!0}),null)}function sp(){for(let e of[...wd,`push`])op(e,()=>{})}function cp(e,t){let n=Math.min(devicePixelRatio,2),r=e.clientWidth||260,i=e.clientHeight||200,a=Math.round(r*n),o=Math.round(i*n);(e.width!==a||e.height!==o)&&(e.width=a,e.height=o);let s=e.getContext(`2d`);s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,r,i);let c=Math.min(r/t.naturalWidth,i/t.naturalHeight),l=t.naturalWidth*c,u=t.naturalHeight*c;s.drawImage(t,(r-l)/2,(i-u)/2,l,u)}var lp=(e,t,n)=>{let r=op(t,()=>{e.dataset.arte===t&&cp(e,ap.get(t))});e.dataset.arte=t,r?cp(e,r):n()},up=(e,t,n)=>lp(e,t,()=>ep(e,Cf(bf[t]),n)),dp=(e,t)=>lp(e,`push`,()=>ep(e,Cf(t))),fp=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],pp=class{canvas;video;constructor(e,t){this.canvas=e,this.video=t}draw(e,t){let n=this.canvas,r=Math.min(devicePixelRatio,2),i=n.clientWidth,a=n.clientHeight;if(!i)return;n.width!==Math.round(i*r)&&(n.width=Math.round(i*r),n.height=Math.round(a*r));let o=n.getContext(`2d`);o.setTransform(r,0,0,r,0,0);let s=this.video?this.video.videoWidth/this.video.videoHeight:i/a,c=Math.max(a,i/s),l=c*s;if(this.video?(o.save(),o.translate(i,0),o.scale(-1,1),o.filter=`saturate(.55) contrast(1.08)`,o.drawImage(this.video,(i-l)/2,(a-c)/2,l,c),o.restore()):(o.fillStyle=`#121822`,o.fillRect(0,0,i,a)),!t.points)return;let u=e=>i/2+e*c,d=e=>a/2-e*c;o.lineWidth=Math.max(1.5,i/240),o.lineCap=`round`,o.strokeStyle=t.hot?`#ffb070`:`#cfe0f2`,o.fillStyle=`#fff`;for(let t of e){o.beginPath();for(let[e,n]of fp)o.moveTo(u(t.pts[e].x),d(t.pts[e].y)),o.lineTo(u(t.pts[n].x),d(t.pts[n].y));o.stroke()}}};function mp(e){let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild}var Z=(e,t)=>e.querySelector(t),hp=(e,t=1)=>o?e.toFixed(t):e.toFixed(t).replace(`.`,`,`),gp=750,_p=2200,vp=6e3,yp=class{app;list;el;i=0;steady=0;rec=[];recording=0;lost=0;prev=null;last=null;pause=0;wrongCount=0;factory=new If;taken={};mirror;constructor(e,t=[...wd]){this.app=e,this.list=t,this.el=mp(`<section class="ritual">
      <div class="paso">
        <p class="cuenta"></p>
        <h2></h2>
        <p class="como"></p>
        <canvas class="figura"></canvas>
      </div>
      <div class="vos">
        <div class="marco"><canvas></canvas><svg class="anillo" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="1"/></svg></div>
        <p class="aviso" role="status"></p>
      </div>
      <nav class="tira">${this.list.map(e=>`<span data-s="${e}">${Kf(e)}<small>${X[e]}</small></span>`).join(``)}</nav>
      <footer>
        <button data-a="atras" class="btn suave">${s(`Repetir el anterior`,`Redo the last one`)}</button>
        <button data-a="saltar" class="btn suave">${s(`Saltear este`,`Skip this one`)}</button>
        <button data-a="salir" class="btn suave">${s(`Terminar`,`Finish`)}</button>
      </footer>
    </section>`),this.mirror=new pp(Z(this.el,`.marco canvas`),e.video),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.a;t===`atras`&&this.i>0&&(this.i--,this.show()),t===`saltar`&&this.advance(),t===`salir`&&this.finish()}),requestAnimationFrame(()=>this.show())}get seal(){return this.list[this.i]}show(){let e=this.seal;Z(this.el,`.cuenta`).textContent=s(`Sello ${this.i+1} de ${this.list.length}`,`Seal ${this.i+1} of ${this.list.length}`),Z(this.el,`h2`).textContent=X[e],Z(this.el,`.como`).textContent=Gf[e],up(Z(this.el,`.figura`),e),this.el.querySelectorAll(`.tira span`).forEach((e,t)=>{e.classList.toggle(`hecho`,!!this.taken[e.dataset.s]),e.classList.toggle(`sigue`,t===this.i)}),this.steady=this.recording=this.lost=this.wrongCount=0,this.rec=[]}say(e){let t=Z(this.el,`.aviso`);t.textContent!==e&&(t.textContent=e)}ring(e,t=!1){let n=Z(this.el,`.marco`);n.style.setProperty(`--k`,String(e)),n.classList.toggle(`graba`,t)}frame(e,t,n){if(this.mirror.draw(e.hands,{points:!0,hot:this.recording>0}),this.pause>0){this.pause-=n,this.pause<=0&&this.advance();return}let r=this.app.light,i=bf[this.seal].length,a=e.hands.length?tf(e.hands):null,o=a&&this.prev&&a.length===this.prev.length?rf(a,this.prev)/(n/33):9;if(this.prev=a,this.recording>0){if(!a){this.lost+=n,this.lost>500&&(this.recording=0,this.rec=[],this.ring(0),this.say(s(`Perdí tus manos. Volvé a hacer el sello.`,`I lost your hands. Make the seal again.`)));return}this.recording+=n,this.rec.push({hands:e.hands.length,f:a}),this.ring(Math.min(1,this.recording/_p),!0),this.recording>=_p&&this.store();return}if(!a){this.steady=0,this.ring(0),this.say(r<.2?s(`Hay poca luz: prendé algo que te ilumine de frente.`,`Too dark: turn on a light in front of you.`):s(`Mostrá las manos a la cámara.`,`Show your hands to the camera.`));return}if(e.hands.length!==i){if(this.wrongCount+=n,i===1||this.wrongCount<5e3){this.steady=0,this.ring(0),this.say(i===1?s(`Sacá una mano de cuadro.`,`Take one hand out of frame.`):s(`Veo una sola mano. Separalas bien y volvé a juntarlas de a poco.`,`I see only one hand. Pull them well apart and bring them together slowly.`));return}}else this.wrongCount=Math.max(0,this.wrongCount-n*2);if(this.last&&this.last.length===a.length&&rf(this.last,a)<.75){this.steady=0,this.ring(0),this.say(s(`Ahora cambiá a ${X[this.seal]}.`,`Now switch to ${X[this.seal]}.`));return}this.steady=o<.5?this.steady+n:Math.max(0,this.steady-n*2);let c=this.factory.classify(e.hands),l=c.ranking.find(e=>e.seal===this.seal),u=!!l&&l.dist<l.limit*1.7;if(!u&&c.seal){this.steady=0,this.ring(0),this.say(s(`Eso se parece más a ${X[c.seal]}. Ahora toca ${X[this.seal]}.`,`That looks more like ${X[c.seal]}. Now it's ${X[this.seal]}.`));return}let d=u?gp:vp;this.ring(Math.min(1,this.steady/d)),this.say(u?s(`Bien. Quedate quieto un segundo.`,`Good. Hold still for a second.`):this.steady>900?s(`No se parece mucho al dibujo. Si te queda cómodo así, sostenelo y lo grabo igual.`,`It doesn't look much like the drawing. If it feels comfortable, hold it and I'll record it anyway.`):s(`Copiá el dibujo.`,`Copy the drawing.`)),this.steady>=d&&(this.recording=1,this.rec=[],this.lost=0,this.app.sfx.tick(),this.say(s(`Grabando. Movelas apenas, sin deshacer el sello.`,`Recording. Move them just a little, without breaking the seal.`)))}store(){let e=[1,2].map(e=>this.rec.filter(t=>t.hands===e)).filter(e=>e.length>this.rec.length*.25).flat(),t=Math.min(28,e.length);this.taken[this.seal]=Array.from({length:t},(n,r)=>e[Math.floor(r*e.length/t)]),this.last=e[e.length-1]?.f??null,this.app.sfx.good(),this.recording=0,this.ring(1),this.pause=700,this.say(s(`Listo.`,`Done.`)),this.el.querySelector(`[data-s="${this.seal}"]`)?.classList.add(`hecho`)}advance(){this.pause=0,this.ring(0),++this.i>=this.list.length?this.finish():this.show()}finish(){Object.keys(this.taken).length&&this.app.setCalibration({...this.app.calibration,...this.taken});let e=Rf(this.app.calibration)[0];this.app.go(this.app.back),e&&this.app.toast(s(`${X[e[0]]} y ${X[e[1]]} te quedaron muy parecidos. Probalos en "Medir sellos" y, si se confunden, regrabalos.`,`${X[e[0]]} and ${X[e[1]]} came out very similar. Try them in "Measure seals" and, if they get mixed up, record them again.`))}key(e){return e===`Escape`&&(this.finish(),!0)}},bp={encapuchado:[{name:s(`La puerta abierta`,`The Open Door`),tone:`bendicion`,text:s(`Romper una cadena no te cuesta maná.`,`Breaking a chain costs you no mana.`)}],viuda:[{name:s(`Ceniza`,`Ash`),tone:`maldicion`,text:s(`Cada tres turnos la ceniza te quema, salvo que ese turno levantes el Muro.`,`Every third turn the ash burns you, unless you raise the Wall that turn.`)}],hermano:[{name:s(`Invierno`,`Winter`),tone:`maldicion`,text:s(`Regenerás 5 de maná menos por turno. La Lanza Ígnea te calienta.`,`You regain 5 less mana per turn. The Fire Lance warms you.`)}],tormentera:[{name:s(`Te lee`,`She Reads You`),tone:`maldicion`,text:s(`Si repetís el spell del turno anterior, quedás Expuesto.`,`Repeat last turn's spell and you're Exposed.`)}],rey:[{name:s(`Corte hueca`,`Hollow Court`),tone:`maldicion`,text:s(`Arranca con el maná lleno.`,`He starts with full mana.`)},{name:s(`Regicidio`,`Regicide`),tone:`bendicion`,text:s(`Si le cortás el Cataclismo con la Ruptura, recuperás 20 de vida.`,`Cut his Cataclysm with the Rupture and you heal 20.`)}]},xp=e=>bp[e]??[],Sp=3,Cp=6,wp=5,Tp=20;function Ep(e,t){return e===`rey`?{...t,b:{...t.b,mana:rd.maxMana}}:t}function Dp(e,t,n,r,i){if(n.winner)return{state:t,note:null};let a={...t.a},o=t.turn-1,c=null;return e===`encapuchado`&&i&&(a.mana=Math.min(rd.maxMana,a.mana+rd.breakCost*i)),e===`viuda`&&o%Sp===0&&(n.a.spell===`muro-huesos`?c=s(`El Muro te cubre de la ceniza.`,`The Wall shields you from the ash.`):(a.burn=Math.max(a.burn,Cp),c=s(`La ceniza te quema.`,`The ash burns you.`))),e===`hermano`&&n.a.spell!==`lanza-ignea`&&(a.chill=Math.max(a.chill,wp)),e===`tormentera`&&n.a.spell&&n.a.spell===r&&(a.exposed=!0,c=s(`Te leyó: quedás Expuesto.`,`She read you: you're Exposed.`)),e===`rey`&&n.b.spell===`cataclismo`&&n.b.fate===`cancelado`&&(a.hp=Math.min(rd.hp,a.hp+Tp),c=s(`Regicidio: recuperás ${Tp} de vida.`,`Regicide: you heal ${Tp}.`)),{state:{...t,a},note:c}}var Op=e=>50+e*50;function kp(e){let t=1,n=Math.max(0,e);for(;n>=Op(t);)n-=Op(t),t++;return{level:t,into:n,need:Op(t)}}var Ap={duel:{facil:{win:60,draw:35,lose:20},normal:{win:110,draw:60,lose:35},dificil:{win:180,draw:90,lose:55}},online:{win:130,draw:70,lose:50},learn:40,alphabet:30,tutorial:60,medal:[15,25,40]},jp=e=>`${s((e/1e3).toFixed(1).replace(`.`,`,`),(e/1e3).toFixed(1))} s`,Mp=t=>e.find(e=>e.id===t).name,Np=(e,t)=>({id:`veloz-${e}`,name:s(`${Mp(e)} veloz`,`Swift ${Mp(e)}`),text:t=>s(`Completá los sellos de ${Mp(e)} en menos de ${jp(t)}.`,`Complete the seals of ${Mp(e)} in under ${jp(t)}.`),goals:t,less:!0,value:t=>t.mejor[e]??null,show:jp}),Pp=e=>e===1?s(`1 vez`,`once`):s(`${e} veces`,`${e} times`),Fp=[Np(`lanza-ignea`,[3e3,2e3,1300]),Np(`cadena-tormenta`,[3e3,2e3,1300]),Np(`cataclismo`,[4500,3e3,2100]),{id:`racha`,name:s(`Pulso firme`,`Steady Pulse`),text:e=>s(`Lanzá ${e} spells seguidos sin romper una cadena.`,`Cast ${e} spells in a row without breaking a chain.`),goals:[5,12,25],value:e=>e.marcas.racha||null,show:e=>s(`${e} seguidos`,`${e} in a row`)},{id:`rafaga`,name:s(`Ráfaga`,`Flurry`),text:e=>s(`Lanzá ${e} spells en 30 segundos.`,`Cast ${e} spells in 30 seconds.`),goals:[5,8,11],value:e=>e.marcas.rafaga||null,show:e=>s(`${e} en 30 s`,`${e} in 30 s`)},{id:`grimorio`,name:s(`El grimorio entero`,`The Whole Grimoire`),text:e=>s(`Lanzá los 9 spells, sin romper una cadena, en menos de ${Math.round(e/1e3)} segundos.`,`Cast all 9 spells, without breaking a chain, in under ${Math.round(e/1e3)} seconds.`),goals:[12e4,75e3,45e3],less:!0,value:e=>e.marcas.grimorio||null,show:jp},{id:`contrarreloj`,name:s(`Contra la luna`,`Against the Moon`),text:e=>s(`Sumá ${e} puntos en el contrarreloj.`,`Score ${e} points in Time Trial.`),goals:[150,350,650],value:e=>e.marcas.contrarreloj||null,show:e=>s(`${e} puntos`,`${e} points`)},{id:`espejos`,name:s(`Devolución`,`Return to Sender`),text:e=>s(`Devolvé ataques con el Espejo ${Pp(e)}.`,`Reflect attacks with the Mirror ${Pp(e)}.`),goals:[1,5,15],value:e=>e.marcas.reflejos||null,show:Pp},{id:`cortes`,name:s(`Ni lo intentes`,`Don't Even Try`),text:e=>s(`Cortale un spell al rival con la Ruptura ${Pp(e)}.`,`Cut a rival's spell with the Rupture ${Pp(e)}.`),goals:[1,5,15],value:e=>e.marcas.cortes||null,show:Pp},{id:`choques`,name:s(`Más fuerte que vos`,`Stronger Than You`),text:e=>s(`Ganá un choque de elementos ${Pp(e)}.`,`Win an elemental clash ${Pp(e)}.`),goals:[3,10,30],value:e=>e.marcas.choques||null,show:Pp},{id:`entero`,name:s(`Casi intacto`,`Nearly Untouched`),text:e=>s(`Ganá un duelo en Normal o Difícil con ${e} de vida o más.`,`Win a duel on Normal or Hard with ${e} life or more.`),goals:[40,65,90],value:e=>e.marcas.vida||null,show:e=>s(`${e} de vida`,`${e} life`)},{id:`fulminante`,name:s(`Fulminante`,`Swift Death`),text:e=>s(`Ganá un duelo en Normal o Difícil en ${e} turnos o menos.`,`Win a duel on Normal or Hard in ${e} turns or fewer.`),goals:[8,6,4],less:!0,value:e=>e.marcas.turnos||null,show:e=>s(`${e} turnos`,`${e} turns`)}],Ip=[``,`bronce`,`plata`,`oro`],Lp=[``,`Bronze`,`Silver`,`Gold`],Rp=(e,t)=>{let n=e.value(t);return n===null?0:e.goals.filter(t=>e.less?n<=t:n>=t).length};function zp(e,t){let n=kp(e.xp).level;e.xp+=Math.max(0,Math.round(t));let r=kp(e.xp).level;return Array.from({length:r-n},(e,t)=>({kind:`nivel`,level:n+t+1}))}function Bp(e){let t=[];for(let n of Fp){let r=Rp(n,e),i=e.medallas[n.id]??0;if(r<=i)continue;let a=Ap.medal.slice(i,r).reduce((e,t)=>e+t,0);e.medallas[n.id]=r,t.push({kind:`medalla`,name:n.name,tier:r,xp:a},...zp(e,a))}return t}var Vp=class{p;run=0;times=[];seen=new Map;constructor(e){this.p=e}cast(t,n){let r=this.p.marcas;if(r.racha=Math.max(r.racha,++this.run),this.times=[...this.times.filter(e=>n-e<3e4),n],r.rafaga=Math.max(r.rafaga,this.times.length),this.seen.set(t,n),this.seen.size===e.length){let e=n-Math.min(...this.seen.values());e>0&&(!r.grimorio||e<r.grimorio)&&(r.grimorio=Math.round(e))}}broke(){this.run=0,this.seen.clear()}},Hp=`spellhands.perfil`,Up=[`lanza-ignea`,`muro-huesos`,`canalizar`],Wp=e=>typeof e==`number`&&Number.isFinite(e)?Math.max(0,e):0,Gp=(e,t)=>Object.fromEntries(Object.entries(e&&typeof e==`object`?e:{}).filter(([e,n])=>(!t||t.includes(e))&&Wp(n)>0));function Kp(t){let n=t&&typeof t==`object`?t:{},r=e.map(e=>e.id),i=Array.isArray(n.desbloqueados)?n.desbloqueados:[],a=n.duelos??{},o=n.marcas??{},s=n.online??{},c={version:2,xp:Math.round(Wp(n.xp)),desbloqueados:r.filter(e=>Up.includes(e)||i.includes(e)),lanzados:Gp(n.lanzados,r),mejor:Gp(n.mejor,r),duelos:Object.fromEntries(pd.map(e=>{let t=a[e]??{};return[e,{ganados:Wp(t.ganados),perdidos:Wp(t.perdidos),empates:Wp(t.empates)}]})),rivales:Object.fromEntries(d.map(e=>{let t=(n.rivales??{})[e.id]??{};return[e.id,{ganados:Wp(t.ganados),perdidos:Wp(t.perdidos),empates:Wp(t.empates)}]})),online:{ganados:Wp(s.ganados),perdidos:Wp(s.perdidos),empates:Wp(s.empates)},medallas:Gp(n.medallas),marcas:{racha:Wp(o.racha),rafaga:Wp(o.rafaga),grimorio:Wp(o.grimorio),reflejos:Wp(o.reflejos),cortes:Wp(o.cortes),choques:Wp(o.choques),vida:Wp(o.vida),turnos:Wp(o.turnos),contrarreloj:Wp(o.contrarreloj)},hitos:Array.isArray(n.hitos)?n.hitos.filter(e=>typeof e==`string`):[]};if(!n.rivales)for(let[e,t]of[[`encapuchado`,`facil`],[`viuda`,`normal`],[`tormentera`,`dificil`]])c.rivales[e]={...c.duelos[t]};if(n.version===1||n.version===void 0&&i.length){c.xp=c.desbloqueados.filter(e=>!Up.includes(e)).length*Ap.learn;for(let e of pd){let t=c.duelos[e],n=Ap.duel[e];c.xp+=t.ganados*n.win+t.empates*n.draw+t.perdidos*n.lose}}for(let e of d)if(c.rivales[e.id].ganados)for(let t of e.gives)c.desbloqueados.includes(t)||c.desbloqueados.push(t);return c.desbloqueados=r.filter(e=>c.desbloqueados.includes(e)),c}var qp=(e,t)=>t===0||e.rivales[d[t-1].id].ganados>0||e.rivales[d[t].id].ganados>0,Jp=(e,t)=>t===`hueso`||t===`espectro`&&e.hitos.includes(`iniciacion`)||d.some(n=>n.gift===t&&e.rivales[n.id].ganados>0);function Yp(){try{return Kp(JSON.parse(localStorage.getItem(Hp)??`null`))}catch{return Kp(null)}}function Xp(e){try{localStorage.setItem(Hp,JSON.stringify(e))}catch{}}var Zp=e=>Object.entries(e.lanzados).sort((e,t)=>t[1]-e[1])[0]?.[0]??null,Qp=32,$p=(()=>{let e=new Uint8Array(Qp**3),t=91237;for(let n=0;n<e.length;n++)e[n]=(t=t*16807%0x7fffffff)%256;let n=new dn(e,Qp,Qp,Qp);return n.format=oe,n.minFilter=n.magFilter=y,n.wrapS=n.wrapT=n.wrapR=p,n.unpackAlignment=1,n.needsUpdate=!0,n})(),em=`
uniform sampler3D tN;
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture(tN,(i+f+.5)/${Qp}.).r; }
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+7.1; a*=.5; } return s; }
`,tm=class extends ko{constructor(e){super({...e,uniforms:{...e.uniforms,tN:{value:$p}}})}},nm=(e,t,n)=>new G(e,t,n),rm=(e,t,n)=>nm(e,t,n).multiplyScalar(Math.min(1,.5/(.2126*e+.7152*t+.0722*n))),im=(e,t,n,r,i,a,o,s)=>({css:e,light:t,hands:rm(n[0],n[1],n[2]),spark:nm(r[0],r[1],r[2]),ember:nm(i[0],i[1],i[2]),glow:nm(o[0],o[1],o[2]).multiplyScalar(.85),deep:nm(a[0],a[1],a[2]),mid:nm(o[0],o[1],o[2]),hot:nm(s[0],s[1],s[2]),rune:nm(r[0],r[1]*.75,r[2]*.65).multiplyScalar(1)}),Q={arcano:im(`#c9d8ea`,0x9fc0e0,[.72,.9,1.1],[1.3,1.6,2],[.1,.2,.4],[.04,.1,.22],[.42,.62,.95],[1.2,1.45,1.7]),fuego:im(`#ff8a3c`,0xff7a2a,[1.15,.36,.07],[2.2,1.15,.4],[.6,.06,.01],[.75,.07,.005],[1.25,.39,.05],[1.7,1.15,.5]),escarcha:im(`#7fe3ff`,5227775,[.2,.82,1.15],[.8,1.9,2.4],[.02,.16,.5],[.01,.12,.42],[.16,.75,1.2],[.95,1.6,1.8]),tormenta:im(`#c3a6ff`,0x9a6bff,[.62,.42,1.3],[1.7,1.4,2.6],[.2,.04,.6],[.16,.03,.5],[.62,.38,1.35],[1.5,1.35,1.9]),sombra:im(`#a5dc5a`,8376378,[.4,.85,.16],[1.1,1.9,.5],[.04,.2,.03],[.02,.14,.03],[.34,.8,.12],[1.1,1.6,.6]),hueso:im(`#eadfc2`,0xe0cda0,[.95,.82,.58],[1.7,1.45,1],[.25,.17,.08],[.2,.13,.06],[.8,.64,.4],[1.45,1.3,1]),plata:im(`#d3dcf2`,0xbccbff,[.78,.84,1.02],[1.6,1.75,2.1],[.18,.14,.32],[.14,.1,.26],[.6,.66,.92],[1.45,1.5,1.65]),ruptura:im(`#ffd98a`,0xffc860,[1.1,.78,.28],[2.1,1.65,.75],[.4,.16,.02],[.34,.15,.02],[1.05,.7,.2],[1.6,1.4,.85]),luna:im(`#8fb8ff`,7314943,[.36,.58,1.25],[.9,1.3,2.4],[.04,.08,.45],[.03,.08,.4],[.3,.5,1.25],[1.1,1.35,1.9])},am={"lanza-ignea":`fuego`,"colmillo-escarcha":`escarcha`,"cadena-tormenta":`tormenta`,cataclismo:`sombra`,"muro-huesos":`hueso`,"espejo-maldito":`plata`,"sello-ruptura":`ruptura`,canalizar:`luna`,"drenar-alma":`sombra`},om=e=>Q[am[e]??`arcano`],sm=`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uT,uWob; ${em}
  void main(){ vec3 p=position; float n=fbm(vec3(p.x*3.,p.y*3.-uT*0.,p.z*2.6+uT*7.)); p+=normal*(n-.45)*uWob;
  vP=position; vec4 m=modelViewMatrix*vec4(p,1.); vN=normalize(normalMatrix*normal); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }`,cm=e=>new tm({uniforms:{uT:{value:0},uA:{value:0},uWob:{value:e?.02:.16},uDeep:{value:new G},uMid:{value:new G},uHot:{value:new G}},vertexShader:sm,fragmentShader:`uniform float uT,uA; uniform vec3 uDeep,uMid,uHot; varying vec3 vN; varying vec3 vV; varying vec3 vP; ${em}
    void main(){ float f=abs(dot(normalize(vN),normalize(vV))); float n=fbm(vec3(vP.xy*4.5,vP.z*2.4+uT*6.5));
    ${e?`gl_FragColor=vec4(mix(uMid,uHot,pow(f,2.4)*(.55+.75*n))*uA,1.);`:`float a=smoothstep(.36,.75,n+f*.28-.06)*pow(f,.8); gl_FragColor=vec4(mix(uDeep,uMid,a)*a*uA,1.);`} }`,transparent:!0,depthWrite:!1,blending:2}),lm=class{root=new Bn;core;aura;halo;form=0;power=0;constructor(){this.core=new q(new vo(1,24,24),cm(!0)),this.aura=new q(new vo(1,40,40),cm(!1)),this.halo=new q(new go(1,1),new tm({uniforms:{uA:{value:0},uT:{value:0},uGlow:{value:new G}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); gl_Position=projectionMatrix*(c+vec4(position.xy*s,0.,0.)); }`,fragmentShader:`uniform float uA,uT; uniform vec3 uGlow; varying vec2 vUv; ${em} void main(){ vec2 p=vUv-.5; float d=length(p)*2.; float a=atan(p.y,p.x);
        float n=fbm(vec3(cos(a)*1.6,sin(a)*1.6,uT*1.8-d*1.5)); float v=pow(max(1.-d,0.),2.6)*(.35+n*1.1); gl_FragColor=vec4(uGlow*.72*v*uA,1.); }`,transparent:!0,depthWrite:!1,blending:2})),this.core.renderOrder=21,this.aura.renderOrder=20,this.halo.renderOrder=19,this.root.add(this.halo,this.aura,this.core),this.root.visible=!1,this.setTheme(Q.arcano)}setTheme(e){for(let t of[this.core,this.aura]){let n=t.material.uniforms;n.uDeep.value.copy(e.deep),n.uMid.value.copy(e.mid),n.uHot.value.copy(e.hot)}this.halo.material.uniforms.uGlow.value.copy(e.glow)}update(e){this.root.visible=this.power>.01;let t=this.power,n=this.form,r=1+Math.sin(e*21)*.05,i=(.05+.1*t)*r;this.core.scale.set(i*(.75-.42*n),i*(.75-.42*n),i*(.75+3.6*n)),this.aura.scale.set(i*(1.75-.7*n),i*(1.75-.7*n),i*(1.75+3.9*n)),this.halo.scale.setScalar(i*9);for(let n of[this.core,this.aura,this.halo]){let r=n.material.uniforms;r.uT.value=e,r.uA.value=Math.min(1,t*1.6)*(n===this.halo?.5+.4*t:1)}}},um=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,j=v-1+3*d,M=c&255,N=l&255,ne=u&255,re=this.perm[M+this.perm[N+this.perm[ne]]]%12,ie=this.perm[M+y+this.perm[N+b+this.perm[ne+x]]]%12,ae=this.perm[M+S+this.perm[N+C+this.perm[ne+w]]]%12,oe=this.perm[M+1+this.perm[N+1+this.perm[ne+1]]]%12,se=.6-g*g-_*_-v*v;se<0?r=0:(se*=se,r=se*se*this._dot3(this.grad3[re],g,_,v));let P=.6-T*T-E*E-D*D;P<0?i=0:(P*=P,i=P*P*this._dot3(this.grad3[ie],T,E,D));let ce=.6-O*O-k*k-A*A;ce<0?a=0:(ce*=ce,a=ce*ce*this._dot3(this.grad3[ae],O,k,A));let F=.6-ee*ee-te*te-j*j;return F<0?o=0:(F*=F,o=F*F*this._dot3(this.grad3[oe],ee,te,j)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,j=+(E>D),M=O+k+A+ee+te+j,N=+(a[M][0]>=3),ne=+(a[M][1]>=3),re=+(a[M][2]>=3),ie=+(a[M][3]>=3),ae=+(a[M][0]>=2),oe=+(a[M][1]>=2),se=+(a[M][2]>=2),P=+(a[M][3]>=2),ce=+(a[M][0]>=1),F=+(a[M][1]>=1),le=+(a[M][2]>=1),ue=+(a[M][3]>=1),de=w-N+c,fe=T-ne+c,pe=E-re+c,me=D-ie+c,he=w-ae+2*c,ge=T-oe+2*c,_e=E-se+2*c,ve=D-P+2*c,ye=w-ce+3*c,be=T-F+3*c,xe=E-le+3*c,Se=D-ue+3*c,Ce=w-1+4*c,we=T-1+4*c,Te=E-1+4*c,Ee=D-1+4*c,De=h&255,Oe=g&255,ke=_&255,Ae=v&255,je=o[De+o[Oe+o[ke+o[Ae]]]]%32,Me=o[De+N+o[Oe+ne+o[ke+re+o[Ae+ie]]]]%32,Ne=o[De+ae+o[Oe+oe+o[ke+se+o[Ae+P]]]]%32,I=o[De+ce+o[Oe+F+o[ke+le+o[Ae+ue]]]]%32,Pe=o[De+1+o[Oe+1+o[ke+1+o[Ae+1]]]]%32,Fe=.6-w*w-T*T-E*E-D*D;Fe<0?l=0:(Fe*=Fe,l=Fe*Fe*this._dot4(i[je],w,T,E,D));let Ie=.6-de*de-fe*fe-pe*pe-me*me;Ie<0?u=0:(Ie*=Ie,u=Ie*Ie*this._dot4(i[Me],de,fe,pe,me));let L=.6-he*he-ge*ge-_e*_e-ve*ve;L<0?d=0:(L*=L,d=L*L*this._dot4(i[Ne],he,ge,_e,ve));let Le=.6-ye*ye-be*be-xe*xe-Se*Se;Le<0?f=0:(Le*=Le,f=Le*Le*this._dot4(i[I],ye,be,xe,Se));let R=.6-Ce*Ce-we*we-Te*Te-Ee*Ee;return R<0?p=0:(R*=R,p=R*R*this._dot4(i[Pe],Ce,we,Te,Ee)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}};function dm(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Hr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fm(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fm(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fm(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Or(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function pm(e,t=Math.PI/3){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=r.count,a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(i*3);for(let e=0;e<i;e++)a[3*e+0]=r.getX(e),a[3*e+1]=r.getY(e),a[3*e+2]=r.getZ(e)}let o=Math.cos(t),s=(1+1e-10)*100,c=i/3,l=new Float64Array(c*3);for(let e=0;e<c;e++){let t=9*e,n=a[t+0],r=a[t+1],i=a[t+2],o=a[t+3],s=a[t+4],c=a[t+5],u=a[t+6],d=a[t+7],f=a[t+8],p=u-o,m=d-s,h=f-c,g=n-o,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);l[3*e+0]=y*S,l[3*e+1]=b*S,l[3*e+2]=x*S}let u=new Int32Array(i),d=new Float64Array(i*3),f=1;for(;f<i*2;)f<<=1;let p=f-1,m=new Int32Array(f),h=0;for(let e=0;e<i;e++){let t=3*e,n=Math.trunc(a[t+0]*s),r=Math.trunc(a[t+1]*s),i=Math.trunc(a[t+2]*s),o=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&p;for(;;){let t=m[o];if(t===0){let t=3*h;d[t+0]=n,d[t+1]=r,d[t+2]=i,m[o]=h+1,u[e]=h++;break}let a=3*(t-1);if(d[a+0]===n&&d[a+1]===r&&d[a+2]===i){u[e]=t-1;break}o=o+1&p}}let g=new Int32Array(h+1);for(let e=0;e<i;e++)g[u[e]+1]++;for(let e=0;e<h;e++)g[e+1]+=g[e];let _=new Int32Array(i),v=g.slice(0,h);for(let e=0;e<c;e++){let t=3*e;_[v[u[t+0]]++]=e,_[v[u[t+1]]++]=e,_[v[u[t+2]]++]=e}let y=new Float32Array(i*3);for(let e=0;e<c;e++){let t=3*e,n=l[t+0],r=l[t+1],i=l[t+2];for(let e=0;e<3;e++){let a=t+e,s=u[a],c=0,d=0,f=0;for(let e=g[s],t=g[s+1];e<t;e++){let t=3*_[e],a=l[t+0],s=l[t+1],u=l[t+2];n*a+r*s+i*u>o&&(c+=a,d+=s,f+=u)}let p=1/(Math.sqrt(c*c+d*d+f*f)||1);y[3*a+0]=c*p,y[3*a+1]=d*p,y[3*a+2]=f*p}}return n.setAttribute(`normal`,new Or(y,3,!1)),n}var mm=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffed);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296};function hm(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=e=>(e%n+n)%n,d=mm(u(i),u(a),r),f=mm(u(i+1),u(a),r),p=mm(u(i),u(a+1),r),m=mm(u(i+1),u(a+1),r);return d+(f-d)*c+(p-d)*l+(d-f-p+m)*c*l}function gm(e,t,n,r,i){let a=.5,o=0;for(let s=0;s<i;s++)o+=a*hm(e*n,t*n,n,r+s),n*=2,a*=.5;return o}function _m(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let e=-1;e<2;e++)for(let t=-1;t<2;t++){let u=((o+t)%n+n)%n,d=((s+e)%n+n)%n,f=Math.hypot(o+t+mm(u,d,r)-i,s+e+mm(u,d,r+1)-a);f<c?(l=c,c=f):f<l&&(l=f)}return l-c}var vm=xm(()=>{let e=new Float32Array(262144),t=new Float32Array(262144);for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=r/512,a=n/512,o=gm(i,a,4,40,3)*.09,s=gm(i,a,4,60,3)*.09,c=Math.min(1,_m(i+o*2.2,a+s*2.2,3,3)/.03)*.6+.4,l=Math.max(0,gm(i,a,48,5,2)-.5)*1.6,u=n*512+r;e[u]=gm(i,a,5,11,6)*1.05-(1-c)*.26-l*.35,t[u]=c}let n=new Uint8Array(1048576),r=(t,n)=>e[(n+512)%512*512+(t+512)%512];for(let i=0;i<512;i++)for(let a=0;a<512;a++){let o=i*512+a,s=(r(a+1,i)-r(a-1,i))*4.2,c=(r(a,i+1)-r(a,i-1))*4.2,l=e=>Math.max(0,Math.min(255,Math.round(e)));n[o*4]=l(127.5-s*127),n[o*4+1]=l(127.5-c*127),n[o*4+2]=l(e[o]*255),n[o*4+3]=l(t[o]*255)}let i=new mi(n,512,512,re);return i.wrapS=i.wrapT=p,i.magFilter=y,i.minFilter=x,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i});function ym(e){let t=new jo({color:e.color,roughness:e.rough??.95,metalness:0,side:e.side??0,flatShading:!!e.flat});e.alphaMap&&(t.alphaMap=e.alphaMap,t.alphaTest=.5);let n={tStone:{value:vm()},uS:{value:new sn(e.scale??.42,e.bump??.9,e.moss??0,e.wet??0)}};return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aSeed; varying vec3 vOp; varying vec3 vOn; varying float vUp; varying vec3 vWp;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vOp=position+aSeed*vec3(1.7,3.1,2.3); vOn=normal;
        mat4 wm=modelMatrix;
        #ifdef USE_INSTANCING
          wm=modelMatrix*instanceMatrix; vOp+=instanceMatrix[3].xyz;
        #endif
        vUp=normalize(mat3(wm)*normal).y; vWp=(wm*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D tStone; uniform vec4 uS; uniform mat3 normalMatrix; varying vec3 vOp; varying vec3 vOn; varying float vUp; varying vec3 vWp;
        vec4 triX,triY,triZ; vec3 triW; float stH,stK,stWet;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 nO=normalize(vOn); triW=pow(abs(nO),vec3(4.)); triW/=triW.x+triW.y+triW.z; vec3 q=vOp*uS.x;
        triX=texture2D(tStone,q.zy); triY=texture2D(tStone,q.xz); triZ=texture2D(tStone,q.xy);
        vec4 st=triX*triW.x+triY*triW.y+triZ*triW.z; stH=st.b; stK=st.a;
        float big=texture2D(tStone,vWp.xz*.061+vWp.y*.03).b;
        diffuseColor.rgb*=mix(.38,1.5,smoothstep(.22,.76,stH))*mix(.3,1.,stK)*mix(.72,1.15,big);
        float up=smoothstep(.25,.85,vUp);
        float moss=uS.z*smoothstep(.42,.62,big*.65+stH*.35+up*.16-.04)*(.35+.65*up);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.062,.03)*(.6+stH),clamp(moss,0.,.9));
        stWet=uS.w*up*smoothstep(.56,.4,big)*smoothstep(.75,.35,stH);
        diffuseColor.rgb*=1.-stWet*.55;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(clamp(roughnessFactor-(stH-.5)*.25,.2,1.),.09,stWet);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        { vec2 a=triX.rg*2.-1.,b=triY.rg*2.-1.,c=triZ.rg*2.-1.;
          vec3 dn=vec3(0.,a.y,a.x)*triW.x+vec3(b.x,0.,b.y)*triW.y+vec3(c.x,c.y,0.)*triW.z;
          normal=normalize(normal+normalMatrix*dn*uS.y*(1.-stWet*.85)); }`)},t}var bm=xm(()=>{let e=1024,t=document.createElement(`canvas`);t.width=e,t.height=640;let n=t.getContext(`2d`),r=77,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;n.fillStyle=`#fff`;let a=(e,t,r,i)=>{n.fillRect(e-t/2,r,t,640-r),n.beginPath(),n.moveTo(e-t/2-3,r),n.lineTo(e,i),n.lineTo(e+t/2+3,r),n.fill(),n.fillRect(e-1.2,i-13,2.4,16),n.fillRect(e-5,i-8,10,2.2);for(let a=1;a<7;a++)for(let o of[-1,1]){let s=a/7,c=e+o*t*s/2,l=i+(r-i)*s;n.beginPath(),n.moveTo(c-o*2,l+4),n.lineTo(c+o*5,l-4),n.lineTo(c-o,l-5),n.fill()}for(let i of[-1,1])n.beginPath(),n.moveTo(e+i*(t/2+4)-5,r+14),n.lineTo(e+i*(t/2+4),r-26),n.lineTo(e+i*(t/2+4)+5,r+14),n.fill(),n.fillRect(e+i*(t/2+4)-4,r+12,8,640)};a(392,92,250,62),a(604,92,268,96),a(498,46,236,30),n.fillRect(392,330,212,310),n.beginPath(),n.moveTo(436,332),n.lineTo(498,244),n.lineTo(560,332),n.fill(),n.beginPath(),n.moveTo(640,372),n.lineTo(720,356),n.lineTo(792,366),n.lineTo(806,398),n.lineTo(842,384),n.lineTo(868,440),n.lineTo(900,452),n.lineTo(930,540),n.lineTo(930,640),n.lineTo(640,640),n.fill();for(let e=0;e<6;e++){let t=664+e*44,r=372+e*e*3;n.fillRect(t,r-22,9,300),n.beginPath(),n.moveTo(t-4,r-20),n.lineTo(t+4.5,r-50),n.lineTo(t+13,r-20),n.fill()}a(300,40,372,268),a(214,26,438,366),n.fillRect(200,470,200,200);for(let t=0;t<40;t++){let t=i()*e;n.fillRect(t,560-i()*50*Math.exp(-(((t-500)/420)**2)),14+i()*36,200)}n.globalCompositeOperation=`destination-out`;let o=(e,t,r,i)=>{n.beginPath(),n.moveTo(e-r/2,t+i),n.lineTo(e-r/2,t+r*.7),n.quadraticCurveTo(e-r/2,t+r*.2,e,t-r*.3),n.quadraticCurveTo(e+r/2,t+r*.2,e+r/2,t+r*.7),n.lineTo(e+r/2,t+i),n.fill()};o(392,284,20,58),o(604,302,20,54);for(let e of[462,498,534])o(e,440,17,78);n.beginPath(),n.arc(498,372,27,0,7),n.fill(),n.globalCompositeOperation=`source-over`,n.lineWidth=3,n.strokeStyle=`#fff`;for(let e=0;e<8;e++)n.beginPath(),n.moveTo(498,372),n.lineTo(498+Math.cos(e*Math.PI/4)*28,372+Math.sin(e*Math.PI/4)*28),n.stroke();n.beginPath(),n.arc(498,372,11,0,7),n.stroke();let s=new zi(t);return s.anisotropy=4,s});function xm(e){let t;return()=>t??=e()}var Sm=new um({random:(()=>{let e=4242;return()=>(e=e*16807%0x7fffffff)/0x7fffffff})()}),Cm=(e,t,n)=>Sm.noise3d(e,t,n)*.6+Sm.noise3d(e*2.3,t*2.3,n*2.3)*.28+Sm.noise3d(e*5,t*5,n*5)*.12;function wm(e,t){return e.setAttribute(`aSeed`,new Or(new Float32Array(e.attributes.position.count).fill(t),1)),e}function Tm(e,t,n,r){let i=e.index?e.toNonIndexed():e,a=i.attributes.position,o=new U;for(let e=0;e<a.count;e++){o.fromBufferAttribute(a,e);let i=Cm(o.x*n+r,o.y*n,o.z*n),s=Cm(o.x*n,o.y*n+r+9,o.z*n),c=Cm(o.x*n,o.y*n,o.z*n+r+31);a.setXYZ(e,o.x+i*t,o.y+s*t*.6,o.z+c*t)}return wm(pm(i,.62),r)}var Em=ym({color:5661295,moss:.8,bump:1.1,scale:.3}),Dm=ym({color:4739678,moss:.4,wet:1,bump:.75,scale:.34}),Om=ym({color:4871008,moss:.5,bump:1.2,scale:.3}),km=new G(1.5,.62,.17),Am=new G(0xff9340),jm={claro:{moon:[1,1,1],air:[1,1,1],fog:1252646,light:0xa9c6ee,power:3,eclipse:0},ceniza:{moon:[1.35,.56,.3],air:[1.75,.78,.52],fog:2495502,light:0xffa878,power:2.7,eclipse:0,fall:{n:620,v:[.55,-.5,.15],w:.026,l:.026,sway:.5,c:[.34,.3,.29],hot:.34,a:.95}},nieve:{moon:[.95,1.08,1.2],air:[1.15,1.3,1.42],fog:1977658,light:0xc4e2ff,power:3.5,eclipse:0,fall:{n:1500,v:[.4,-.85,.2],w:.026,l:.026,sway:.35,c:[.75,.85,.95],hot:0,a:.8}},tormenta:{moon:[.5,.46,.75],air:[.8,.74,1.2],fog:1315615,light:0x9a92d8,power:2.1,eclipse:0,fall:{n:1500,v:[-1.6,-11,.4],w:.006,l:.42,sway:0,c:[.62,.68,.95],hot:0,a:.5},bolts:!0},eclipse:{moon:[1.5,.34,.16],air:[.85,.5,.5],fog:1378827,light:0xff8a62,power:2.1,eclipse:1,fall:{n:320,v:[.1,.32,.05],w:.02,l:.02,sway:.25,c:[.25,.1,.06],hot:.75,a:.9}}},Mm=[`cuernos`,`ojo`,`cuervo`,`corona`],Nm=[-.74,-.42,.42,.74],Pm=class{root=new Bn;env=new Bn;stones=[];sky;timed=[];circle;circleGlow=0;circleColor=new G(7311285);mood=null;flame=km.clone();lamps=[];bowls=[];flames;crows=[];tone={moon:{value:new G(1,1,1)},air:{value:new G(1,1,1)},ecl:{value:0},bolt:{value:0}};now=jm.claro;fogColor=new G(jm.claro.fog);moon=new Ts(0xa9c6ee,3);falls;nextBolt=4;onBolt=()=>{};soft=!1;menuOn=0;meadow;fill=new Ts(7308968,1.15);menuTo=0;acc=0;aspect=1.78;constructor(){this.root.add(this.env),this.sky=new tm({side:1,depthWrite:!1,fog:!1,uniforms:{uT:{value:0},uMoon:this.tone.moon,uAir:this.tone.air,uEcl:this.tone.ecl,uBolt:this.tone.bolt},vertexShader:`varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uT,uEcl,uBolt; uniform vec3 uMoon,uAir; varying vec3 vD; ${em}
        void main(){ vec3 d=normalize(vD); float h=d.y;
          vec3 c=mix(vec3(.05,.085,.112),vec3(.011,.013,.034),smoothstep(-.02,.5,h))*uAir;
          vec3 m=normalize(vec3(-.235,.37,-1.)); float k=dot(d,m), ang=acos(clamp(k,-1.,1.));
          // Luna con relieve: mares, cráteres y borde apenas más oscuro
          float R=.098; vec3 mx=normalize(cross(vec3(0.,1.,0.),m)), my=cross(m,mx);
          vec2 p=vec2(dot(d,mx),dot(d,my))/R; float r=length(p);
          float disc=smoothstep(1.,.975,ang/R);
          float seas=fbm(vec3(p*1.5,3.)), pit=fbm(vec3(p*6.5,9.));
          float tone=mix(.26,.86,smoothstep(.4,.62,seas))*(.7+.5*pit)*(1.-.3*r*r);
          // Estrellas
          vec3 sp=d*150.; vec3 ci=floor(sp); float st=h31(ci); vec3 f=fract(sp)-.5;
          float star=step(.9935,st)*smoothstep(.26,.0,length(f))*(.55+.45*sin(uT*(1.+st*40.)+st*900.));
          float cl=fbm(vec3(d.xz/(abs(d.y)+.24)*1.45+vec2(uT*.011,0.),uT*.008));
          float cloud=smoothstep(.38,.76,cl), edge=smoothstep(.34,.5,cl)*(1.-smoothstep(.5,.7,cl));
          c+=vec3(.75,.85,1.)*star*smoothstep(.03,.22,h)*(1.-cloud)*(1.-disc);
          c+=vec3(.17,.26,.36)*uMoon*exp(-ang*5.2)*.95; c+=vec3(.36,.48,.6)*uMoon*exp(-max(ang-R,0.)*24.)*(.5+uEcl*2.2);
          float ray=fbm(vec3(normalize(p)*2.2,uT*.05)); c+=uEcl*uMoon*vec3(1.,.9,.8)*exp(-max(ang-R,0.)*mix(30.,9.,ray))*.9*step(R*.96,ang);
          c=mix(c,mix(vec3(1.06,1.08,1.05)*uMoon*tone,vec3(.004,.002,.003)+uMoon*.02*pit,uEcl),disc);
          vec3 cc=vec3(.02,.03,.05)*uAir+(vec3(.22,.3,.4)*exp(-ang*4.2)*.75+vec3(.7,.82,.95)*edge*exp(-ang*6.5)*.75)*uMoon+vec3(.55,.5,.9)*uBolt*(.25+cl);
          c=mix(c,cc,cloud*mix(.86,.45,uEcl)*smoothstep(-.02,.14,h)); c+=vec3(.2,.18,.34)*uBolt*smoothstep(-.1,.5,h);
          // Cerros
          float az=atan(d.x,-d.z);
          for(int i=0;i<3;i++){ float q=float(i); float rg=.085-.027*q+(fbm(vec3(az*(5.+q*4.),q*9.,2.))-.45)*(.19-.045*q);
            c=mix(c,mix(vec3(.034,.056,.076),vec3(.011,.018,.027),q/2.)*uAir,smoothstep(rg+.0025,rg-.0025,h)); }
          c=mix(c,vec3(.052,.082,.105)*uAir,smoothstep(.07,-.03,h)*.75);
          gl_FragColor=vec4(c,1.); }`});let e=new q(new vo(90,40,24),this.sky);e.renderOrder=50,this.env.add(e);let t=new tm({transparent:!0,depthWrite:!1,fog:!1,uniforms:{tM:{value:bm()},uT:{value:0},uAir:this.tone.air,uBolt:this.tone.bolt},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tM; uniform float uT,uBolt; uniform vec3 uAir; varying vec2 vUv; ${em}
        void main(){ float a=texture2D(tM,vUv).a; float l=texture2D(tM,vUv+vec2(.0035,-.004)).a;
          float in_=texture2D(tM,vec2(vUv.x,vUv.y),4.5).a;
          vec3 c=mix(vec3(.062,.092,.118),vec3(.018,.028,.042),smoothstep(.05,.6,vUv.y))*uAir*(1.+uBolt);
          c+=vec3(.1,.14,.18)*uAir*clamp(a-texture2D(tM,vUv+vec2(-.0025,.0035)).a,0.,1.);
          float hole=(1.-a)*smoothstep(.55,.9,in_)*smoothstep(.62,.5,vUv.y);
          vec3 w=vec3(1.5,.62,.16)*(.75+.25*vn(vec3(vUv*30.,uT*1.6)))*smoothstep(.2,.34,vUv.y);
          gl_FragColor=vec4(mix(c,w,hole*.9),max(a,hole*.9)*smoothstep(.02,.2,vUv.y)); }`}),n=new q(new go(50,31),t);n.position.set(13,9.6,-72),n.renderOrder=-40,this.env.add(n),this.timed.push(t);let r=this.moon;r.position.set(-9,11,-16),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:45}),r.shadow.bias=-.0015,r.shadow.normalBias=.05,r.shadow.radius=2.5,r.target.position.set(0,0,-7);let i=this.fill;i.position.set(6,5,7),this.root.add(r,r.target,i,new cs(4874884,1118223,.8)),this.ground(),this.slabs(),this.circle=new ei({map:Gm(),transparent:!0,blending:2,depthWrite:!1,fog:!1});let a=new q(new go(9,9).rotateX(-Math.PI/2),this.circle);a.position.set(0,.26,-7.5),a.renderOrder=2,this.root.add(a),this.flames=Vm(),this.monoliths(),this.arches(),this.rubble(),this.trees(),this.grass(),this.fires(),this.flock(),this.mist(),this.weather()}ground(){let e=new go(60,50,170,140).rotateX(-Math.PI/2).translate(0,0,-16),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,zm(t.getX(e),t.getZ(e)));e.computeVertexNormals();let n=new q(wm(e,4),ym({color:2829353,moss:.9,wet:.9,bump:1.1,scale:.36}));n.receiveShadow=!0,this.env.add(n)}slabs(){let e=[];for(let t=0;t<3;t++){let n=[7,13,19][t],r=[.55,1.75,2.95][t],i=r+1.12;for(let a=0;a<n;a++){if((a*7+t*5)%11==0)continue;let o=.05/(t+1),s=a/n*Math.PI*2+t*.3+o/2,c=s+Math.PI*2/n-o,l=new Ta;l.absarc(0,0,i,s,c,!1),l.absarc(0,0,r,c,s,!0);let u=Tm(new lo(l,{depth:.12,bevelEnabled:!0,bevelSize:.022,bevelThickness:.022,bevelSegments:1,curveSegments:6}),.035,1.7,a+t*20).rotateX(-Math.PI/2);u.rotateX(Sm.noise(a,3)*.02).rotateZ(Sm.noise(a,7)*.02).translate(0,.02+Sm.noise(a,t)*.035,-7.5),e.push(u)}}e.push(Tm(new Ki(.5,.52,.16,18,1),.02,2,70).translate(0,.1,-7.5));let t=new q(dm(e.map(Bm)),Dm);t.receiveShadow=!0,this.env.add(t)}monoliths(){wd.forEach((e,t)=>{let n=t<4?-1:1,r=t<4?t:7-t,i=[1.16,.86,.58,.3][r],a=8.2,o=[3.5,3.1,3.7,3.2][r]+Sm.noise(t,1)*.5,s=new Ui(1.3,o,.6,8,20,4),c=s.attributes.position;for(let e=0;e<c.count;e++){let n=(c.getY(e)+o/2)/o,r=c.getX(e),i=n>.8?(n-.8)/.2:0;c.setX(e,r*(1.06-.2*n-i*.16)),c.setZ(e,c.getZ(e)*(1.1-.32*n)),c.setY(e,c.getY(e)+i*(.2-Math.abs(r)*.5+r*Sm.noise(t,12)*.5))}let l=new Bn,u=new q(Tm(s,.13,1.05,t*13+1),Em);u.castShadow=u.receiveShadow=!0,l.position.set(Math.sin(i)*a*n,o/2-.25,-7-Math.cos(i)*a*.82),l.lookAt(0,o/2-.1,-2),l.rotateZ(Sm.noise(t,5)*.09);let d=new go(.98,.98),f=Jf(e),p=new q(d,new ei({map:f,color:329482,transparent:!0,opacity:.85,depthWrite:!1})),m=new ei({map:f,transparent:!0,blending:2,depthWrite:!1,fog:!1}),h=new q(d,m),g=new ei({map:Um(),transparent:!0,blending:2,depthWrite:!1,fog:!1,color:0}),_=new q(new go(3.6,4.6),g);p.position.set(.012,o*.16-.014,.43),h.position.set(0,o*.16,.44),_.position.set(0,o*.1,-.5),_.renderOrder=-5,p.renderOrder=1,h.renderOrder=2,l.add(u,p,h,_),this.env.add(l);let v=new zn;v.position.copy(l.position),v.quaternion.copy(l.quaternion),this.stones.push({seal:e,mat:m,halo:g,light:0,color:new G(2.6,.95,.22),g:l,home:v,h:o,k:0,phase:t*1.7})})}arches(){let e=[],t=new zn;for(let[n,r,i,a,o,s]of[[-10.2,-20.5,1.5,.32,9,6],[9.6,-22,1.65,-.3,8,3],[-7.15,-30,2.25,.16,9,9],[18.5,-27,1.8,-.5,4,8]]){let c=[],l=(e,t,n)=>{c.push(Tm(new Ki(.3,.33,t,10,10),.05,1.3,n).translate(e,t/2-.2,0));for(let r=0;r<4;r++){let i=r/4*Math.PI*2+Math.PI/4;c.push(Tm(new Ki(.13,.14,t,7,8),.03,1.6,n+r).translate(e+Math.cos(i)*.32,t/2-.2,Math.sin(i)*.32))}c.push(Tm(new Ui(1.25,.5,1.25,3,2,3),.07,1.5,n+3).translate(e,.1,0)),t>4&&c.push(Tm(new Ki(.62,.42,.42,8,2),.05,1.5,n+5).translate(e,t-.2,0))};l(-1.9,4.5,5+n),l(1.9,s<5?2.6:4.5,9+n);for(let[e,r]of[[-1,o],[1,s]])for(let i=0;i<r;i++){if(e>0&&s<5)continue;let r=3.5,a=(i+.5)/9*1.09,o=e*(-1.6+Math.cos(a)*r),l=4.5+Math.sin(a)*r;t.position.set(o,l,0),t.rotation.set(0,0,e*(a+0)),t.scale.setScalar(1),t.updateMatrix(),c.push(Tm(new Ui(.66,.5,.8,2,2,2),.05,1.4,i+n).applyMatrix4(t.matrix))}t.position.set(n,zm(n,r)+.1,r),t.rotation.set(0,a,0),t.scale.setScalar(i),t.updateMatrix();for(let n of c)e.push(n.applyMatrix4(t.matrix))}let n=new q(dm(e.map(Bm)),Om);n.castShadow=!0,this.env.add(n)}rubble(){let e=new Ci(Tm(new po(.3,2),.16,2,2),ym({color:5199454,moss:.7,bump:0}),90),t=new zn;for(let n=0;n<90;n++){let r=n*2.399,i=4.9+n*37%90/9,a=Math.cos(r)*i,o=-8+Math.sin(r)*i;o>-2.5&&(o-=8),t.position.set(a,zm(a,o)+.02,o),t.rotation.set(n,n*2,n*3),t.scale.setScalar(.25+n*13%10/9),t.scale.y*=.7,t.updateMatrix(),e.setMatrixAt(n,t.matrix)}e.receiveShadow=e.castShadow=!0,this.env.add(e)}trees(){let e=[],t=new U(0,1,0),n=new Ht,r=new fn,i=new U(1,1,1),a=91,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff,s=(a,c,l,u,d)=>{let f=d>2?4:3,p=a.clone(),m=c.clone();for(let a=0;a<f;a++){m.add(new U((o()-.5)*.55,(o()-.35)*.3,(o()-.5)*.55)).normalize();let c=l/f,h=u*(1-a/f*.45),g=u*(1-(a+1)/f*.45);e.push(new Ki(g,h,c*1.08,d>1?6:4,1,!0).translate(0,c/2,0).applyMatrix4(r.compose(p,n.setFromUnitVectors(t,m),i))),p.addScaledVector(m,c),d>0&&a>0&&s(p,m.clone().add(new U((o()-.5)*2,.25+o()*.5,(o()-.5)*1.4)).normalize(),l*(.5+o()*.2),g*.62,d-1)}};for(let[e,t,n]of[[-13.5,-13.5,4.6],[13.8,-15,5.2],[-17.5,-24,6.4],[6.4,-27,5],[22,-20,6]])s(new U(e,zm(e,t)-.2,t),new U(-e*.02,1,.05).normalize(),n,.3,3);let c=new q(dm(e.map(Bm)),new jo({color:1382170,roughness:1}));this.env.add(c)}grass(){let e=3400,t=new go(.035,1,1,3).translate(0,.5,0),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getY(e);n.setX(e,n.getX(e)*(1-t*.9)),n.setZ(e,t*t*.35)}let r=new tm({side:2,uniforms:{uT:{value:0}},vertexShader:`uniform float uT; varying float vY; varying float vD; varying float vS;
        void main(){ vY=position.y; vec4 w=instanceMatrix*vec4(position,1.); vS=fract(instanceMatrix[3].x*7.31+instanceMatrix[3].z*3.7);
        float g=sin(uT*1.3+w.x*.8+w.z*.5)*.5+sin(uT*2.7+w.x*2.1)*.22; w.x+=g*vY*vY*.16; w.z+=g*vY*vY*.06;
        vec4 m=viewMatrix*w; vD=-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying float vY; varying float vD; varying float vS; void main(){ vec3 c=mix(vec3(.006,.009,.008),mix(vec3(.05,.068,.05),vec3(.1,.1,.07),vS),vY*vY); float f=1.-exp(-vD*vD*.0016); gl_FragColor=vec4(mix(c,vec3(.03,.045,.06),f),1.); }`}),i=new Ci(t,r,e),a=new zn,o=33,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<e;t++){if(t%9==0){let e=0,t=0;do e=(s()-.5)*34,t=-1.5-s()*22;while(Math.hypot(e,t+7.5)<4.5||Math.abs(e)<1.6&&t>-4);a.userData.x=e,a.userData.z=t}let e=a.userData.x+(s()-.5)*.34,n=a.userData.z+(s()-.5)*.34;a.position.set(e,zm(e,n)-.03,n),a.rotation.set(0,s()*6.3,0);let r=.22+s()*.5;a.scale.set(1+s(),r,r*1.4),a.updateMatrix(),i.setMatrixAt(t,a.matrix)}this.meadow=i,this.env.add(i),this.timed.push(r)}detail(e){this.meadow.count=Math.round(3400*e),this.dense=.4+.6*e}fires(){let e=new jo({color:2302239,roughness:.55,metalness:.75}),t=[];for(let n of[-1,1]){let r=n*4.15,i=-8.1,a=new Bn,o=new q(new mo([[.05,0],[.3,.05],[.46,.22],[.5,.4],[.45,.4],[.4,.26],[.05,.2]].map(([e,t])=>new H(e,t)),14),e);o.position.y=1.2,o.castShadow=!0,a.add(o);for(let t=0;t<3;t++){let n=t/3*Math.PI*2+.5,r=new q(new Ki(.028,.04,1.5,6),e);r.position.set(Math.cos(n)*.3,.66,Math.sin(n)*.3),r.rotation.set(Math.sin(n)*.28,0,-Math.cos(n)*.28),r.castShadow=!0,a.add(r)}let s=new q(new yo(.29,.022,6,18).rotateX(Math.PI/2),e);s.position.y=.6,a.add(s);for(let t=0;t<9;t++){let n=t*2.4+.3,r=new q(new qi(.03,.17,5),e);r.position.set(Math.cos(t/9*6.283)*.48,1.66,Math.sin(t/9*6.283)*.48),r.rotation.y=n,a.add(r)}a.position.set(r,.05,i),this.env.add(a);let c=new U(r,1.48,i);this.bowls.push(c),t.push({p:c,w:.95,h:1.35},{p:c.clone().add(new U(.12*n,0,.1)),w:.7,h:.95});let l=new Ss(0xff9340,14,11,1.7);l.position.set(r,2.15,-8),this.lamps.push(l),this.root.add(l)}let n=new Ci(new Ki(.045,.06,1,8).translate(0,.5,0),new jo({color:0xcdbb93,roughness:.6,emissive:8010256,emissiveIntensity:.55}),60),r=new zn,i=55,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<60;e++){let i=e%12,o,s;if(i<8){let e=this.stones[i].home.position,t=new U(-e.x,0,-2-e.z).normalize();o=e.x+t.x*.75,s=e.z+t.z*.75}else{let e=[.35,2.75,3.9,5.5][i-8];o=Math.cos(e)*4.5,s=-7.5+Math.sin(e)*4.5}o+=(a()-.5)*.85,s+=(a()-.5)*.4;let c=.1+a()*.26,l=zm(o,s)+.02;r.position.set(o,l,s),r.rotation.set(0,0,0),r.scale.set(1,c,1),r.updateMatrix(),n.setMatrixAt(e,r.matrix),t.push({p:new U(o,l+c,s),w:.1,h:.2})}this.env.add(n);let o=new Ci(new go(1,1).translate(0,.5,0),this.flames,t.length);t.forEach((e,t)=>{r.position.copy(e.p),r.rotation.set(0,0,0),r.scale.set(e.w,e.h,1),r.updateMatrix(),o.setMatrixAt(t,r.matrix)}),o.frustumCulled=!1,o.renderOrder=12,this.env.add(o),this.timed.push(this.flames)}flock(){let e=new Hr().setAttribute(`position`,new K([0,0,.5,0,0,-.5,1.5,0,-.35,0,0,.5,-1.5,0,-.35,0,0,-.5,.12,0,.4,0,.02,.95,-.12,0,.4],3));for(let t=0;t<9;t++){let n=new tm({side:2,uniforms:{uT:{value:0}},vertexShader:`uniform float uT; void main(){ vec3 p=position; p.y+=abs(p.x)*sin(uT*${(5+t*.37).toFixed(2)}+${t}.)*.55; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`void main(){ gl_FragColor=vec4(.008,.011,.016,1.); }`}),r=new q(e,n);r.scale.setScalar(.42+t%3*.1),r.frustumCulled=!1,this.timed.push(n),this.env.add(r),this.crows.push({m:r,r:7+t%4*2.6,s:.16+t%5*.022,y:15+t%3*2.2,p:t*.8})}}mist(){for(let e=0;e<5;e++){let t=new tm({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uT:{value:0},uAir:this.tone.air,uS:{value:e*7.3},uA:{value:[.5,.44,.34,.24,.15][e]}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uT,uS,uA; uniform vec3 uAir; varying vec2 vUv; ${em}
          void main(){ float n=fbm(vec3(vUv.x*7.+uT*.05+uS,vUv.y*2.2-uT*.015,uT*.04+uS));
          float a=smoothstep(.3,.82,n)*smoothstep(0.,.14,vUv.y)*smoothstep(1.,.12,vUv.y)*smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);
          gl_FragColor=vec4(vec3(.13,.19,.24)*uAir,a*uA); }`}),n=new q(new go(46,5.5),t);n.position.set(0,2.1-e*.25,-24+e*4.3),n.renderOrder=3+e,this.timed.push(t),this.env.add(n)}let e=new tm({transparent:!0,depthWrite:!1,fog:!1,blending:2,side:2,uniforms:{uT:{value:0},uMoon:this.tone.moon},vertexShader:`varying vec2 vUv; varying float vS; void main(){ vUv=uv; vS=modelMatrix[3].x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uT; uniform vec3 uMoon; varying vec2 vUv; varying float vS; ${em}
        void main(){ float n=fbm(vec3(vUv.x*5.+vS,vUv.y*1.2,uT*.07+vS)); float a=smoothstep(0.,.5,vUv.x)*smoothstep(1.,.5,vUv.x)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.55,vUv.y);
        gl_FragColor=vec4(vec3(.2,.29,.38)*uMoon*a*smoothstep(.25,.75,n)*.42,1.); }`});for(let[t,n,r,i]of[[-6.5,-15,3,17],[-1.5,-17,4.2,18],[4.6,-16,2.6,17],[-10.5,-12,2.2,15]]){let a=new q(new go(r,i),e);a.position.set(t,5.2,n),a.rotation.z=-.42,a.renderOrder=9,this.env.add(a)}this.timed.push(e)}weather(){let e=new Es,t=new go(2,2),n=new Float32Array(6e3);e.index=t.index,e.setAttribute(`position`,t.attributes.position);for(let e=0;e<n.length;e++)n[e]=Math.random();e.setAttribute(`aR`,new hi(n,4)),e.instanceCount=0;let r=new ko({transparent:!0,depthWrite:!1,fog:!1,side:2,uniforms:{uT:{value:0},uV:{value:new U},uW:{value:.01},uL:{value:.01},uSway:{value:0},uC:{value:new G},uHot:{value:0},uA:{value:0}},vertexShader:`attribute vec4 aR; uniform float uT,uW,uL,uSway; uniform vec3 uV; varying vec2 vP; varying float vR; varying float vF;
        void main(){ vec3 B=vec3(19.,9.,17.); float k=.7+.6*aR.w; vec3 p=fract(aR.xyz+uV*k*uT/B)*B-B*.5+vec3(0.,4.,-6.5);
        p.x+=sin(uT*(.6+aR.w)+aR.x*40.)*uSway; p.z+=cos(uT*(.5+aR.y)+aR.z*40.)*uSway*.6;
        vec4 m=viewMatrix*vec4(p,1.); vec2 d=normalize((viewMatrix*vec4(uV,0.)).xy+vec2(1e-4)); vec2 n=vec2(-d.y,d.x); float s=.6+.8*aR.y;
        m.xy+=n*position.x*uW*s+d*position.y*uL*s; vP=position.xy; vR=aR.w; vF=smoothstep(uL>.1?1.6:.6,uL>.1?4.:1.8,-m.z); gl_Position=projectionMatrix*m; }`,fragmentShader:`uniform vec3 uC; uniform float uHot,uA,uT; varying vec2 vP; varying float vR; varying float vF;
        void main(){ float a=smoothstep(1.,.2,abs(vP.x))*smoothstep(1.,.1,abs(vP.y)); float h=step(1.-uHot,vR);
        vec3 c=mix(uC,vec3(1.9,.6,.14)*(.6+.4*sin(uT*9.+vR*80.)),h); gl_FragColor=vec4(c,a*uA*vF); }`});this.falls=new q(e,r),this.falls.frustumCulled=!1,this.falls.renderOrder=28,this.timed.push(r),this.env.add(this.falls)}climate(e,t=!1){if(this.now=jm[e],t){let e=this.now;this.tone.moon.value.setRGB(...e.moon),this.tone.air.value.setRGB(...e.air),this.tone.ecl.value=e.eclipse,this.fogColor.set(e.fog),this.moon.color.set(e.light),this.moon.intensity=e.power}this.nextBolt=1.5+Math.random()*3}blend(e){let t=this.now,n=1-Math.exp(-2.2*e),r=this.falls.material.uniforms,i=t.fall;this.tone.moon.value.lerp(Fm.setRGB(...t.moon),n),this.tone.air.value.lerp(Fm.setRGB(...t.air),n),this.fogColor.lerp(Fm.set(t.fog),n),this.tone.ecl.value+=(t.eclipse-this.tone.ecl.value)*n,this.moon.color.lerp(Fm.set(t.light),n);let a=!!i&&r.uV.value.y===i.v[1],o=i&&a?i.a:0;if(r.uA.value+=(o-r.uA.value)*(1-Math.exp(-(o?2:6)*e)),i&&!a&&r.uA.value<.03&&(r.uV.value.set(...i.v),r.uW.value=i.w,r.uL.value=i.l,r.uSway.value=i.sway,r.uC.value.setRGB(...i.c),r.uHot.value=i.hot),this.falls.visible=r.uA.value>.01,this.falls.geometry.instanceCount=i?Math.round(i.n*this.dense):this.falls.geometry.instanceCount,this.tone.bolt.value*=Math.exp(-7*e),t.bolts&&this.env.visible&&(this.nextBolt-=e)<0){let e=Math.random();this.nextBolt=e>.6?.12:4+Math.random()*8,this.tone.bolt.value=(.35+.65*e)*(this.soft?.25:1),this.onBolt(e)}this.moon.intensity+=(t.power+this.tone.bolt.value*5-this.moon.intensity)*Math.min(1,n+this.tone.bolt.value)}dense=1;reflections(e){let t=new Yn,n=new q(new vo(50,32,20),this.sky),r=new pc(e);t.add(n);for(let e of[-1,1]){let n=new q(new vo(.7,8,6),new ei({color:new G(9,3.6,.9)}));n.position.set(e*9,1.6,-7),t.add(n)}let i=r.fromScene(t,.015,.1,100).texture;return r.dispose(),i}lightStone(e,t){let n=this.stones.find(t=>t.seal===e);n&&(n.light=1,n.color.copy(t))}tint(e){for(let t of this.stones)t.light&&t.color.copy(e)}lightAll(e,t){for(let n of this.stones)n.light=e,n.color.copy(t)}clearStones(){for(let e of this.stones)e.light=0}foot(e,t=!1){let n=this.stones.find(t=>t.seal===e);return n.g.localToWorld(new U(0,t?n.h*.16:-n.h/2-.02,.4))}menu(e){this.menuTo=+!!e}update(e,t,n){this.blend(e),this.sky.uniforms.uT.value=t;for(let e of this.timed)e.uniforms.uT.value=t;this.menuOn+=(this.menuTo-this.menuOn)*(1-Math.exp(-2.6*e)),this.fill.intensity=1.15+this.menuOn*1.5;let r=new U,i=new Ht,a=new zn;for(let n of this.stones){let o=n.mat.color,s=n.light,c=1-Math.exp(-(s?12:2.5)*e);n.k+=(s-n.k)*c;let l=.8+.2*Math.sin(t*.8+n.phase);o.r+=(.16*l+s*n.color.r-o.r)*c,o.g+=(.22*l+s*n.color.g-o.g)*c,o.b+=(.3*l+s*n.color.b-o.b)*c,n.halo.color.copy(n.color).multiplyScalar(.16*n.k*(.9+.1*Math.sin(t*7+n.phase)));let u=Mm.indexOf(n.seal);if(u<0)continue;if(this.menuOn<.001){n.g.position.copy(n.home.position),n.g.quaternion.copy(n.home.quaternion),n.g.scale.setScalar(1);continue}let d=u===0||u===3?7.4:8.6,f=d*Math.tan(52*Math.PI/360)*this.aspect;a.position.set(Nm[u]*f,n.h/2+.32+Math.sin(t*.9+n.phase)*.06+n.k*.16,1.1-d),a.lookAt(0,a.position.y+.1,3.4),a.rotateY(Math.sin(t*.5+n.phase)*.035);let p=this.menuOn*this.menuOn*(3-2*this.menuOn);r.copy(n.home.position).lerp(a.position,p),r.y+=Math.sin(p*Math.PI)*1.1,n.g.position.copy(r),n.g.quaternion.copy(i.copy(n.home.quaternion).slerp(a.quaternion,p)),n.g.scale.setScalar(1+p*(Math.min(1,this.aspect/1.7)*1.02-1))}let o=.22+this.circleGlow*(.85+.15*Math.sin(t*9));this.circle.color.copy(this.circleColor).multiplyScalar(o),this.flame.lerp(this.mood??km,1-Math.exp(-5*e)),this.flames.uniforms.uC.value.copy(this.flame);let s=Math.max(this.flame.r,this.flame.g,this.flame.b,.01);for(this.lamps.forEach((e,n)=>{e.color.copy(this.mood?this.flame:Am).multiplyScalar(this.mood?1/s:1),e.intensity=(this.env.visible?14:0)*(.82+.13*Math.sin(t*11+n*2)*Math.sin(t*6.3+n)+.07*Math.sin(t*23+n*5))}),this.acc+=e*11;n&&this.acc>1&&this.env.visible;){this.acc--;let e=this.bowls[Math.random()*2|0];n.emit({pos:r.copy(e).setY(e.y+.3),vel:Im,spread:.55,jitter:.16,life:2,size:.017,color:Lm.copy(this.flame).multiplyScalar(1.5),to:Rm.copy(this.flame).multiplyScalar(.25),gravity:-.25,drag:.3})}for(let e of this.crows){let n=e.p+t*e.s;e.m.position.set(-9+Math.cos(n)*e.r,e.y+Math.sin(n*2.3)*.8,-46+Math.sin(n)*e.r*.7),e.m.rotation.set(0,-n,.2)}}},Fm=new G,Im=new U(0,1.1,0),Lm=new G,Rm=new G;function zm(e,t){let n=Math.hypot(e,t+7.5),r=Vt.smoothstep(n,4.2,9);return Cm(e*.22,0,t*.22)*1.1*r+Cm(e*1.6,3,t*1.6)*.05+Math.max(0,n-15)*.12}function Bm(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`aSeed`].includes(e)||t.deleteAttribute(e);return t}function Vm(){return new tm({transparent:!0,depthWrite:!1,fog:!1,blending:2,uniforms:{uT:{value:0},uC:{value:km.clone()}},vertexShader:`varying vec2 vUv; varying float vS; varying float vB;
      void main(){ vUv=uv; vec4 at=instanceMatrix*vec4(0.,0.,0.,1.); vS=at.x*3.1+at.z*1.7; float w=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz); vB=step(.5,h);
      vec4 m=modelViewMatrix*at; m.x+=position.x*w; m.y+=position.y*h; gl_Position=projectionMatrix*m; }`,fragmentShader:`uniform float uT; uniform vec3 uC; varying vec2 vUv; varying float vS; varying float vB; ${em}
      void main(){ vec2 p=vec2((vUv.x-.5)*2.,vUv.y); float sp=mix(1.1,2.1,vB), fr=mix(1.2,2.6,vB);
        float n=fbm(vec3(p.x*fr+vS,p.y*fr-uT*sp,uT*.5+vS)); p.x+=(n-.47)*mix(.5,1.5,vB)*p.y;
        float w=.002+mix(.5,.62,vB)*pow(max(1.-p.y,0.),.62)*smoothstep(-.02,.2,p.y);
        float a=smoothstep(w,w*.18,abs(p.x)+(1.-n)*mix(.05,.42,vB)*p.y*1.2)*smoothstep(0.,.07,p.y)*smoothstep(.98,.8,p.y);
        vec3 c=mix(uC*vec3(.75,.42,.35),uC,smoothstep(.1,.6,a)); c=mix(c,uC*1.15+vec3(.55,.5,.36),smoothstep(.55,1.,a)*(1.-p.y*.7));
        gl_FragColor=vec4(c*a*1.15,1.); }`})}var Hm=null;function Um(){if(Hm)return Hm;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,.42)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Hm=new zi(e)}var Wm=null;function Gm(){if(Wm)return Wm;let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.translate(512,512),t.strokeStyle=t.fillStyle=`#fff`;let n=(e,n)=>{t.lineWidth=n,t.beginPath(),t.arc(0,0,e,0,7),t.stroke()};n(490,5),n(472,2),n(372,3),n(150,3),n(138,1.5),wd.forEach((e,n)=>{t.save(),t.rotate(n/8*Math.PI*2),t.translate(0,-422),t.rotate(Math.PI),t.scale(1.45,1.45),t.translate(-24,-24),t.lineWidth=2.6,t.stroke(new Path2D(Wf[e])),t.restore(),t.save(),t.rotate((n+.5)/8*Math.PI*2),t.lineWidth=2,t.beginPath(),t.moveTo(0,-472),t.lineTo(0,-372),t.stroke(),t.restore()}),t.lineWidth=2.5;for(let e of[0,Math.PI/4])t.save(),t.rotate(e),t.strokeRect(-263,-263,526,526),t.restore();for(let e=0;e<72;e++)t.save(),t.rotate(e/72*Math.PI*2),t.fillRect(-1,-372,2,e%9?10:24),t.restore();let r=new zi(e);return r.anisotropy=8,Wm=r,r}var $=(e=0,t=0,n=0)=>new U(e,t,n),Km=(e=1)=>(Math.random()*2-1)*e,qm=e=>1-(1-Math.min(1,Math.max(0,e)))**3,Jm=e=>{let t=Math.min(1,Math.max(0,e))-1;return 1+2.7*t*t*t+1.7*t*t},Ym=new G(.02,.018,.022),Xm=new G(.2,.19,.18),Zm=class{c;th;foe;held=new Bn;root=new Bn;age=0;busy=.8;kick=1;from=$();marks=new Set;hitAt=.4;demo=!0;text=null;constructor(e,t,n=!1){this.c=e,this.th=t,this.foe=n,this.root.visible=!1,this.held.visible=!1}begin(e,t){this.demo=!t,this.text=t?.text??null,this.age=0,this.from.copy(e),this.marks.clear(),this.root.visible=!0,this.start()}goal(){return this.foe?$(0,1.52,-.85):this.c.dummy.chest()}hand(e){if(this.foe)return this.c.rivalHand(e);let t=this.c.hands.visible;return t[e]?this.c.camera.localToWorld(t[e].center.clone()):this.from.clone().add($(e?.35:-.35,0,0))}shake(e){this.foe?this.c.quake(Math.abs(e)):this.c.dummy.hit(e)}land(e){this.foe?this.c.playerHit(this.th,e):this.c.boom(this.goal(),this.th,e)}tell(e,t,n){let r=this.text??e;r&&this.c.say(r,t&&/^\d+$/.test(r),n)}end(){this.root.visible=!1}at(e,t,n){this.age>=e&&!this.marks.has(t)&&(this.marks.add(t),n())}hold(e,t,n){}start(){}};function Qm(e){return new tm({uniforms:{uDeep:{value:e.deep},uMid:{value:e.mid},uHot:{value:e.hot},uA:{value:1}},vertexShader:`varying vec3 vP; void main(){ vec4 w=vec4(position,1.);
      #ifdef USE_INSTANCING
        w=instanceMatrix*w;
      #endif
      vec4 m=modelViewMatrix*w; vP=m.xyz; gl_Position=projectionMatrix*m; }`,fragmentShader:`uniform vec3 uDeep,uMid,uHot; uniform float uA; varying vec3 vP;
      void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); float f=1.-abs(dot(n,normalize(-vP)));
      float s=pow(max(dot(n,normalize(vec3(-.4,.8,.45))),0.),5.);
      vec3 c=uDeep*1.3+uMid*pow(f,1.5)*.85+uHot*(s*.75+pow(f,6.)*.5); gl_FragColor=vec4(c*uA,uA*.82); }`,transparent:!0,side:2})}var $m=()=>new qi(.5,1,5,1).translate(0,.5,0),eh=class{width;rough;mesh;n=22;pts=Array.from({length:22},()=>$());constructor(e,t,n){this.width=t,this.rough=n;let r=new Hr;r.setAttribute(`position`,new Or(new Float32Array(this.n*2*3),3).setUsage(nt));let i=[];for(let e=0;e<this.n-1;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}r.setIndex(i),this.mesh=new q(r,new ei({color:e.hot.clone().multiplyScalar(1.5),transparent:!0,blending:2,depthWrite:!1,side:2,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=22}strike(e,t,n){let r=t.clone().sub(e),i=r.length(),a=r.clone().cross($(0,1,.3)).normalize(),o=r.clone().cross(a).normalize(),s=0,c=0;for(let t=0;t<this.n;t++){let n=t/(this.n-1),l=Math.sin(n*Math.PI);s=s*.55+Km(),c=c*.55+Km(),this.pts[t].copy(e).addScaledVector(r,n).addScaledVector(a,s*l*this.rough*i).addScaledVector(o,c*l*this.rough*i)}let l=this.mesh.geometry.attributes.position,u=$(),d=$();for(let e=0;e<this.n;e++){d.subVectors(this.pts[Math.min(e+1,this.n-1)],this.pts[Math.max(e-1,0)]),u.subVectors(n,this.pts[e]).cross(d).normalize();let t=this.width*Math.min(1,this.pts[e].distanceTo(n)/5)*(.35+.65*Math.random())*(e===this.n-1?.2:1);l.setXYZ(e*2,this.pts[e].x+u.x*t,this.pts[e].y+u.y*t,this.pts[e].z+u.z*t),l.setXYZ(e*2+1,this.pts[e].x-u.x*t,this.pts[e].y-u.y*t,this.pts[e].z-u.z*t)}l.needsUpdate=!0}},th=class{orb=new lm;constructor(e){this.orb.setTheme(Q.sombra),e.add(this.orb.root)}set(e,t,n,r,i=!0){this.orb.root.position.copy(e),this.orb.power=t,this.orb.update(n),t>.1&&i&&(r.fire.emit({pos:e,spread:.5,life:.5,size:.11,color:Q.sombra.mid,to:Q.sombra.ember,jitter:.05,alpha:.35},5),r.light(e,Q.sombra,7*t))}},nh=class extends Zm{orb=new lm;hitAt=.34;constructor(e,t,n){super(e,t,n),this.orb.setTheme(t),this.root.add(this.orb.root)}step(e,t){let n=this.goal(),r=Math.min(1,this.age/.34),i=r**1.45,a=this.from.clone().lerp(n,i);return a.y+=Math.sin(i*Math.PI)*.12,this.orb.root.position.copy(a),this.orb.root.lookAt(a.clone().multiplyScalar(2).sub(n)),this.orb.form=1,this.orb.power=1.25+r*1.1,this.orb.update(t),this.c.fire.emit({pos:a,spread:.8,life:.5,size:.13+.12*r,color:this.th.mid,to:this.th.ember,jitter:.07,drag:1.5,alpha:.28},Math.ceil(e*620)),this.c.fire.emit({pos:a,spread:2.2,life:.7,size:.03,color:this.th.spark,to:this.th.ember,jitter:.1,gravity:2},Math.ceil(e*260)),this.c.light(a,this.th,15),r<1||(this.land(1),this.foe||this.c.dummy.ignite(this.demo),this.tell(`20`,!0,n),this.c.sound(`fuego`),!1)}},rh=class extends Zm{mat;ring=[];shots=[];spikes=[];busy=1;hitAt=.56;constructor(e,t,n){super(e,t,n),this.mat=Qm(t);let r=$m();for(let e=0;e<6;e++){let e=new q(r,this.mat);e.renderOrder=21,this.ring.push(e),this.held.add(e)}for(let e=0;e<7;e++){let t=new q(r,this.mat);t.renderOrder=21,this.root.add(t),this.shots.push({m:t,delay:e*.05,off:$(Km(.3),Km(.5),0),hit:!1})}for(let e=0;e<15;e++){let t=e/15*Math.PI*2+Km(.2),n=.35+e%3*.28,i=1.7-n*.95+Math.random()*.5,a=new q(r,this.mat);a.position.set(Math.cos(t)*n,0,Math.sin(t)*n),a.rotation.set(Math.sin(t)*n*.75,Km(3),-Math.cos(t)*n*.75),this.spikes.push({m:a,h:i,delay:.5+n*.16+Math.random()*.05}),this.root.add(a)}}hold(e,t){this.ring.forEach((n,r)=>{let i=r/6*Math.PI*2+t*1.6,a=.17;n.position.set(Math.cos(i)*a,Math.sin(i)*a,.05),n.rotation.set(-Math.PI/2+Math.sin(i)*.22,0,-Math.cos(i)*.22);let o=Jm(e*1.4-r*.06);n.scale.set(.07*o,.36*o,.07*o)})}start(){for(let e of this.shots)e.hit=!1,e.m.visible=!1,e.off.set(Km(.32),Km(.55),0);let e=this.c.dummy.root.position;for(let e of this.spikes)e.m.visible=!this.foe;for(let t of this.spikes)t.m.scale.setScalar(.001),t.m.userData.x??=t.m.position.clone(),t.m.position.copy(t.m.userData.x).add($(e.x,.12,e.z))}step(e){let t=this.goal();for(let[n,r]of this.shots.entries()){let i=(this.age-r.delay)/.26;if(r.m.visible=i>0&&i<1,i<=0)continue;let a=t.clone().add(r.off);if(i<1){let t=n/7*Math.PI*2,o=this.from.clone().add($(Math.cos(t)*.22,Math.sin(t)*.22,0)).lerp(a,i**1.3);r.m.position.copy(o),r.m.quaternion.setFromUnitVectors($(0,1,0),a.clone().sub(this.from).normalize()),r.m.scale.set(.15,.85,.15),this.c.fire.emit({pos:o,spread:.5,life:.45,size:.06,color:this.th.mid,to:this.th.ember,jitter:.04,alpha:.5},Math.ceil(e*120)),this.c.light(o,this.th,8)}else r.hit||(r.hit=!0,this.shake(.22),this.c.sound(`hielo-chico`),this.c.fire.emit({pos:a,vel:$(0,.6,1),spread:4.5,life:.6,size:.035,color:this.th.spark,to:this.th.ember,gravity:6,drag:1},26))}if(this.at(.56,`golpe`,()=>{this.land(.75),this.foe||this.c.dummy.freeze(2.3),this.tell(`18`,!0,t),this.c.sound(`hielo`)}),this.foe)return this.age<1;this.demo&&this.at(.95,`mana`,()=>this.c.say(s(`−10 maná`,`−10 mana`),!1,t.clone().setY(t.y-.7)));for(let e of this.spikes){let t=Jm((this.age-e.delay)/.16),n=1-qm((this.age-2.7)/.18),r=Math.max(.001,t*n);e.m.scale.set(.3*r,e.h*r,.3*r)}return this.age>.5&&this.age<2.7&&this.c.light(t.clone().setY(.9).add($(0,0,.9)),this.th,5),this.at(2.7,`rompe`,()=>{this.c.sound(`hielo-chico`),this.c.fire.emit({pos:t.clone().setY(.8),vel:$(0,1.2,.4),spread:4,jitter:.6,life:.9,size:.04,color:this.th.spark,to:this.th.ember,gravity:7},120)}),this.age<2.95}},ih=class extends Zm{arcs;bolts;next=0;busy=.9;hitAt=.14;constructor(e,t,n){super(e,t,n),this.arcs=[.012,.008,.006].map(e=>new eh(t,e,.1)),this.bolts=[.06,.06,.028,.028,.02,.02].map((e,n)=>new eh(t,e,n<2?.03:.06)),this.held.add(...this.arcs.map(e=>e.mesh)),this.root.add(...this.bolts.map(e=>e.mesh))}hold(e,t,n){if(this.next-=n,this.next>0)return;this.next=.04+Math.random()*.05;let r=this.c.hands.visible,i=this.held.position;for(let[t,n]of this.arcs.entries()){n.mesh.visible=Math.random()<.85*e;let a=[4,8,12,16,20],o=e=>r[e]?r[e].pts[a[Math.random()*5|0]].clone().sub(i):$(e?.3:-.3,Km(.1),0);n.strike(o(0),t===2?$(Km(.05),Km(.05),0):o(1),$(0,0,0).sub(i))}}start(){this.next=0,this.c.sound(`trueno`)}step(e){let t=this.goal(),n=.62,r=this.foe?2.6:1;if(this.next-=e,this.next<=0&&this.age<n){this.next=.034;let e=this.from.clone().lerp(t,.55);this.bolts.forEach((n,i)=>{n.mesh.visible=Math.random()<.88;let a=t.clone().add($(Km(.2)*r,Km(.35)*r,.1));if(i<2)n.strike(this.hand(i),a,this.c.camera.position);else if(i<4)n.strike(e.clone().add($(Km(.3),Km(.3),Km(.8))),a.clone().add($(Km(1.5),Km(.9),Km(.7))),this.c.camera.position);else{let e=t.clone().add($(Km(1.4),0,Km(.9)));e.y=.2,n.strike(a,e,this.c.camera.position)}}),this.c.fire.emit({pos:t,vel:$(0,.5,+!this.foe),spread:this.foe?3:6,life:.4,size:this.foe?.012:.035,color:this.th.spark,to:this.th.ember,gravity:5,jitter:.2},this.foe?8:16),this.shake(.16),this.c.flash(this.th,.07),this.c.quake(.35)}if(this.age<n)this.c.light(t.clone().add($(0,0,.8)),this.th,this.foe?5:15+Math.random()*5);else for(let e of this.bolts)e.mesh.visible=!1;if(this.at(.14,`golpe`,()=>{this.land(.7),this.tell(`20`,!0,t)}),!this.foe&&this.age>n&&Math.random()<e*9){let e=t.clone().add($(Km(.7),Km(.8),.2));this.c.fire.emit({pos:e,spread:2,life:.3,size:.03,color:this.th.spark,to:this.th.ember},8)}return this.age<1.5}},ah=class extends Zm{small;big;wave;busy=1.6;kick=1.5;mats=[];hitAt=1.12;constructor(e,t,n){super(e,t,n),this.small=this.hole(),this.big=this.hole(),this.held.add(this.small),this.root.add(this.big),this.wave=new q(new _o(.01,1,96,1).rotateX(-Math.PI/2),new tm({uniforms:{uA:{value:0},uC:{value:t.spark}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float r; void main(){ r=length(position.xz); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uA; uniform vec3 uC; varying float r; void main(){ float a=smoothstep(.45,.97,r)*smoothstep(1.,.97,r); gl_FragColor=vec4(uC*a*uA,1.); }`})),this.root.add(this.wave)}hole(){let e=new Bn,t=new q(new vo(1,32,24),new ei({color:0,fog:!1,transparent:!0})),n=new tm({uniforms:{uT:{value:0},uMid:{value:this.th.mid},uHot:{value:this.th.hot}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); gl_Position=projectionMatrix*(c+vec4(position.xy*s,s*1.02,0.)); }`,fragmentShader:`uniform float uT; uniform vec3 uMid,uHot; varying vec2 vUv; ${em}
        void main(){ vec2 p=(vUv-.5)*6.; float d=length(p); float a=atan(p.y,p.x);
        float n=fbm(vec3(cos(a+uT*2.2-d)*2.,sin(a+uT*2.2-d)*2.,d*2.2-uT*1.4));
        float rim=exp(-abs(d-1.03)*9.)*1.5; float disc=exp(-pow(p.y*3.2+p.x*.55,2.)*1.6)*smoothstep(.95,1.15,d)*exp(-(d-1.)*1.25)*(.4+n*1.5);
        float halo=smoothstep(.98,1.05,d)*exp(-(d-1.)*1.9)*n*.8; float edge=smoothstep(2.95,1.7,d); halo*=edge; disc*=edge; gl_FragColor=vec4(uMid*(halo+disc*1.5)+uHot*(rim+disc*.7),1.); }`});this.mats.push(n);let r=new q(new go(6,6),n);return t.renderOrder=20,r.renderOrder=21,r.frustumCulled=!1,e.add(t,r),e}pull(e,t,n){for(let r=0;r<n;r++){let n=$().randomDirection().multiplyScalar(t*(.6+Math.random()*.8));this.c.fire.emit({pos:e.clone().add(n),vel:n.multiplyScalar(-2.4),life:.42,size:.03,color:this.th.ember,to:this.th.spark})}}hold(e,t,n){this.small.scale.setScalar(Math.max(.001,.115*Jm(e)*(1+Math.sin(t*9)*.03))),this.mats[0].uniforms.uT.value=t,Math.random()<n*70&&this.pull(this.c.camera.localToWorld(this.held.position.clone()),.6,2),this.c.quake(.12*e)}start(){this.c.sound(`cataclismo`),this.c.world.lightAll(1,this.th.spark),this.wave.visible=!1,this.big.visible=!0}step(e,t){this.mats[1].uniforms.uT.value=t;let n=this.goal(),r=.78,i=1.12;if(this.age<i){let t=Math.min(1,this.age/r),i=t*t*(3-2*t),a=this.from.clone().lerp(n,i);a.y+=Math.sin(i*Math.PI)*.5;let o=this.age>r?1-qm((this.age-r)/.3400000000000001):1;this.big.position.copy(a),this.big.scale.setScalar(Math.max(.001,(.13+.62*i)*o)),this.pull(a,1.2+i*1.4,Math.ceil(e*420)),this.c.light(a,this.th,10+8*i),this.c.quake(.3+.35*i)}this.at(r,`traga`,()=>{this.c.sound(`implosion`),this.shake(-.5)}),this.at(i,`golpe`,()=>{if(this.big.visible=!1,this.land(2.2),this.shake(1.2),this.tell(`45`,!0,n),this.c.sound(`explosion`),this.foe)return;let e=n.clone().setY(.3);for(let t=0;t<46;t++){let n=t/46*Math.PI*2;this.c.smoke.emit({pos:e,vel:$(Math.cos(n)*5.5,.4,Math.sin(n)*5.5),life:1.6,size:.9,color:Ym,grow:1.5,drag:2.2,alpha:.4})}});let a=(this.age-i)/.9;return this.wave.visible=a>0&&a<1&&!this.foe,this.wave.visible&&(this.wave.position.set(n.x,.32,this.c.dummy.root.position.z),this.wave.scale.setScalar(.5+qm(a)*9),this.wave.material.uniforms.uA.value=(1-a)**1.5),this.age>i&&this.age<2.02&&this.c.light(n.clone().add($(0,0,1)),this.th,15*(1-(this.age-i)/.9)),this.age>2.4&&this.c.world.clearStones(),this.age<2.5}},oh=class extends Zm{bones=[];mini=[];threat;busy=1.2;kick=.25;constructor(e,t,n){super(e,t,n),n&&this.root.position.set(0,0,-2.5);let r=new jo({color:0xf0e6cc,roughness:.8,flatShading:!0,emissive:9075288,emissiveIntensity:.4});for(let e=0;e<12;e++){let t=e%2?1:-1,n=e>>1,i=.28+n*.36,a=2.35-n*.17,o=new ia([$(0,-.6,0),$(t*.2,a*.4,.1),$(t*.1,a*.78,.18),$(-t*.2,a,.28)]),s=new bo(o,14,.15,7),c=s.attributes.position;for(let e=0;e<=14;e++){let t=o.getPointAt(e/14),n=1-(e/14)**2.2*.86;for(let r=0;r<=7;r++){let i=e*8+r;c.setXYZ(i,t.x+(c.getX(i)-t.x)*n,t.y+(c.getY(i)-t.y)*n,t.z+(c.getZ(i)-t.z)*n)}}let l=new q(Tm(s,.035,3,e),r);l.position.set(t*i,0,-3.5+n*.11),l.rotation.y=-t*n*.09,l.castShadow=l.receiveShadow=!0,this.bones.push({m:l,delay:.03+n*.045,y:0}),this.root.add(l)}let i=Tm(new Wi(.02,.15,3,7),.008,12,3);for(let e=0;e<7;e++){let e=new q(i,new ei({color:t.mid,fog:!1}));this.mini.push(e),this.held.add(e)}this.threat=new th(this.root)}hold(e,t){this.mini.forEach((n,r)=>{let i=r/7*Math.PI*2+t*1.3;n.position.set(Math.cos(i)*.2,Math.sin(i*2)*.03,Math.sin(i)*.2),n.rotation.set(.2,0,Math.sin(i)*.5),n.scale.setScalar(Math.max(.001,Jm(e*1.3-r*.04)))})}start(){this.c.sound(`muro`),this.threat.orb.power=0}step(e,t){let n=2.5;for(let e of this.bones){let t=Jm((this.age-e.delay)/.2),r=qm((this.age-n-e.delay)/.45);e.m.position.y=-3+3*t-3.2*r,e.m.visible=this.age>e.delay}this.at(.06,`polvo`,()=>{this.c.quake(.7);for(let e=0;e<40;e++)this.c.smoke.emit({pos:$(Km(2.1),.25,-3.3+Km(.2)+this.root.position.z),vel:$(Km(.8),1.1,.5),spread:.6,life:1.3,size:.35,color:Xm,grow:2,drag:1.5,gravity:.6,alpha:.35})}),this.demo&&this.at(.5,`dice`,()=>this.c.say(s(`Mitad de daño`,`Half damage`),!1));let r=this.c.dummy.chest(),i=$(.1,1.45,-3.7),a=(this.age-.75)/.42;return this.demo&&a>-.8&&a<1?this.threat.set(a<0?r:r.clone().lerp(i,a**1.4),a<0?.9*(1+a/.8):1,t,this.c):this.threat.set(i,0,t,this.c),this.demo&&this.at(1.17,`choque`,()=>{this.c.sound(`bloqueo`),this.c.quake(.6),this.c.flash(Q.sombra,.1),this.c.fire.emit({pos:i,vel:$(0,.5,-1.5),spread:5,life:.6,size:.045,color:Q.sombra.spark,to:Q.sombra.ember,gravity:4,drag:1},130),this.c.smoke.emit({pos:i,vel:$(0,.4,0),spread:1.2,life:1.2,size:.35,color:Xm,grow:2,drag:1.5,alpha:.35},16)}),this.at(n,`cae`,()=>{this.c.sound(`muro-cae`),this.c.quake(.3)}),this.age<3.4}},sh=class extends Zm{glass;mirror=new Bn;mini;threat;busy=1.2;kick=.3;struck=9;constructor(e,t,n){super(e,t,n),this.glass=new tm({uniforms:{uT:{value:0},uHit:{value:9},uA:{value:1},uMid:{value:t.mid},uHot:{value:t.hot},uDeep:{value:t.deep}},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uT,uHit,uA; uniform vec3 uMid,uHot,uDeep; varying vec2 vUv; ${em}
        void main(){ vec2 p=(vUv-.5)*2.; float d=length(p); float w=sin((d-uHit*2.6)*26.)*exp(-abs(d-uHit*2.6)*5.)*exp(-uHit*2.2);
        float n=fbm(vec3(p*1.7+w*.35,uT*.35)); float s=smoothstep(.43,.62,n+p.y*.12-p.x*.1);
        vec3 c=mix(uDeep,uMid,s*.6)+uHot*(pow(n,6.)*1.1+max(w,0.)*.9+smoothstep(.88,1.,d)*.45); gl_FragColor=vec4(c,uA*smoothstep(1.,.985,d)*(.34+.3*s+.2*d)); }`});let r=new q(new Gi(1,56),this.glass);r.renderOrder=18;let i=new jo({color:5923186,roughness:.5,metalness:.6,flatShading:!0,emissive:1844288,emissiveIntensity:.9}),a=new q(Tm(new yo(1.04,.075,7,44),.05,4,2),i);this.mirror.add(r,a);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,n=new q($m(),i);n.position.set(Math.cos(t)*1.07,Math.sin(t)*1.07,0),n.rotation.z=t-Math.PI/2,n.scale.set(.1,e%3?.17:.34,.1),this.mirror.add(n)}this.mirror.position.copy(dh(n)),this.root.add(this.mirror),this.mini=new q(new Gi(.17,40),this.glass),this.mini.renderOrder=21,this.held.add(this.mini),this.threat=new th(this.root)}hold(e,t){this.glass.uniforms.uT.value=t,this.glass.uniforms.uHit.value=9,this.glass.uniforms.uA.value=1,this.mini.scale.set(Jm(e)*Math.max(.15,Math.abs(Math.cos(t*1.7))),Jm(e)*1.25,1)}start(){this.c.sound(`espejo`),this.threat.orb.power=0,this.struck=9}ripple(){this.struck=0}step(e,t){let n=this.glass.uniforms,r=1.05;n.uT.value=t,this.struck+=e,n.uHit.value=this.demo?this.age>r?this.age-r:9:this.struck,n.uA.value=1-qm((this.age-2)/.4);let i=Jm(this.age/.28)*(1-qm((this.age-2)/.4)*.5);this.mirror.scale.set(.82*i,1.08*i,i),this.mirror.rotation.y=(1-qm(this.age/.4))*1.4,this.mirror.visible=this.age<2.38;let a=this.c.dummy.chest(),o=$(.05,1.75,-3.65),c=(this.age-.66)/.39,l=(this.age-r)/.30000000000000004;return this.demo?c>-.8&&c<1?this.threat.set(c<0?a:a.clone().lerp(o,c**1.4),c<0?.9*(1+c/.8):1,t,this.c):l>=0&&l<1?this.threat.set(o.clone().lerp(a,l),1.5,t,this.c):this.threat.set(o,0,t,this.c):this.threat.set(o,0,t,this.c),this.demo&&this.at(r,`rebota`,()=>{this.c.sound(`rebote`),this.c.quake(.6),this.c.flash(this.th,.16),this.c.fire.emit({pos:o,vel:$(0,.3,-2),spread:4,life:.5,size:.04,color:this.th.spark,to:this.th.ember,drag:1},110)}),this.demo&&this.at(1.35,`golpe`,()=>{this.c.boom(a,Q.sombra,.9),this.c.say(s(`Reflejado`,`Reflected`),!1,a),this.c.sound(`golpe`)}),this.at(2,`rompe`,()=>{this.demo||this.tell(``,!1,this.foe?a:void 0),this.c.sound(`vidrio`),this.c.fire.emit({pos:this.mirror.position.clone(),vel:$(0,.4,.4),spread:3,jitter:.8,life:.8,size:.035,color:this.th.spark,to:this.th.ember,gravity:7},130)}),this.age<2.45}},ch=class extends Zm{disc;mini;mats=[];tiles=[];threat;busy=1;kick=.8;hitAt=.6;constructor(e,t,n){super(e,t,n),this.disc=this.seal(),this.mini=this.seal(),this.root.add(this.disc),this.held.add(this.mini),this.threat=new th(this.root);let r=this.mats[0];for(let e=0;e<6;e++)for(let t=0;t<6;t++){let n=new go(2/6,2/6),i=n.attributes.uv;for(let n=0;n<4;n++)i.setXY(n,(i.getX(n)+t)/6,(i.getY(n)+e)/6);let a=new q(n,r);a.renderOrder=23,a.visible=!1,this.root.add(a),this.tiles.push({m:a,v:$(),w:$(),p:$((t+.5)/6*2-1,(e+.5)/6*2-1,0)})}}seal(){let e=new Bn,t=(t,n)=>{let r=new ei({map:t,color:this.th.mid.clone().multiplyScalar(1.6),transparent:!0,blending:2,depthWrite:!1,side:2,fog:!1});this.mats.push(r);let i=new q(new go(n,n),r);i.renderOrder=22,e.add(i)};return t(Gm(),2),t(Jf(`ojo`),.62),e}hold(e,t){this.mini.scale.setScalar(Math.max(.001,.27*Jm(e))),this.mini.children[0].rotation.z=t*1.1,this.mini.rotation.y=Math.sin(t*1.4)*.3}start(){this.c.sound(`ruptura`),this.disc.visible=!0;for(let e of this.tiles)e.m.visible=!1;this.mats[0].color.copy(this.th.mid).multiplyScalar(1.6)}step(e,t){let n=this.foe?$(0,1.5,-2.1):this.c.dummy.chest().add($(0,.05,.55)),r=.34,i=.6,a=.95;if(this.threat.set(n.clone().add($(0,0,-.1)),this.demo&&this.age<i?.5+this.age*1.6:0,t,this.c,!0),this.age<a){let e=Math.min(1,this.age/r),i=e**1.3;this.disc.position.copy(this.from).lerp(n,i);let a=this.age>r?1-.35*qm((this.age-r)/.25999999999999995):1;this.disc.scale.setScalar((.27+1.35*i)*a),this.disc.children[0].rotation.z=t*(2+9*(1-e)),this.c.light(this.disc.position,this.th,10)}if(this.at(i,`sella`,()=>{this.c.sound(`sello`),this.c.quake(.8),this.c.flash(this.th,.2),this.shake(.5),this.tell(s(`Cancelado`,`Cancelled`),!1,n),this.c.fire.emit({pos:n,spread:5,life:.6,size:.04,color:Q.sombra.spark,to:Q.sombra.ember,drag:1.5},90)}),this.at(a,`rompe`,()=>{this.c.sound(`vidrio`),this.disc.visible=!1;let e=this.disc.scale.x;for(let t of this.tiles)t.m.visible=Math.hypot(t.p.x,t.p.y)<1.02,t.m.position.copy(t.p).multiplyScalar(e).add(this.disc.position),t.m.scale.setScalar(e),t.m.rotation.set(0,0,0),t.v.set(t.p.x*3.4+Km(1.2),t.p.y*2.6+1.4+Km(1),1+Km(1.5)),t.w.set(Km(9),Km(9),Km(9))}),this.age>a){let t=1-(this.age-a)/.85;this.mats[0].color.copy(this.th.mid).multiplyScalar(Math.max(0,1.6*t));for(let t of this.tiles)t.v.y-=9*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=t.w.x*e,t.m.rotation.y+=t.w.y*e,t.m.rotation.z+=t.w.z*e}return this.age<1.7999999999999998}},lh=class extends Zm{busy=1.5;kick=.1;start(){this.c.sound(`canalizar`),this.c.world.lightAll(.6,this.th.spark)}step(e){let t=this.foe?this.c.rivalHand():this.c.camera.localToWorld(this.c.hands.focus($())),n=Math.min(1,this.age/1.5);if(this.age<1.25)for(let n=0;n<Math.ceil(e*340);n++){let e=Math.random()*Math.PI*2,n=1.5+Math.random()*3.4,r=Math.random()<.3?$(Km(7),.6+Math.random()*2,-12+Km(2)):$(Math.cos(e)*n,.3,-5.5+Math.sin(e)*n),i=.45+Math.random()*.4,a=t.clone().sub(r).divideScalar(i);a.y+=1.1,this.c.fire.emit({pos:r,vel:a,life:i*1.05,size:.05,color:this.th.mid,to:this.th.spark,gravity:2.6,alpha:.9})}return this.foe||(this.c.hands.boost=Math.sin(n*Math.PI)*1.1),this.c.light(t.clone().add($(0,-.2,-.5)),this.th,9*Math.sin(n*Math.PI)),this.c.quake(.15*Math.sin(n*Math.PI)),this.at(1.25,`listo`,()=>{this.tell(s(`+35 maná`,`+35 mana`),!1,this.foe?t:void 0),this.c.sound(`mana`),this.c.flash(this.th,.16),this.c.world.clearStones(),this.c.fire.emit({pos:t,spread:3,life:.7,size:.035,color:this.th.spark,to:this.th.ember,drag:2},90)}),this.age>=1.7?(this.c.hands.boost=0,!1):!0}end(){super.end(),this.c.hands.boost=0}},uh=class extends Zm{wisps=[];mini=[];busy=1.5;kick=.1;hitAt=.2;constructor(e,t,n){super(e,t,n);for(let e=0;e<3;e++){let e=new lm;e.setTheme(t),this.mini.push(e),this.held.add(e.root)}}hold(e,t){this.mini.forEach((n,r)=>{let i=t*3.1+r/3*Math.PI*2;n.root.position.set(Math.cos(i)*.17,Math.sin(i*1.3)*.08,Math.sin(i)*.17),n.power=.22*e,n.update(t+r)})}start(){this.c.sound(`drenar`),this.wisps=Array.from({length:12},(e,t)=>({k:-t*.085,sp:1.15+Math.random()*.5,a:$(Km(2.6),.8+Math.random()*2.2,2+Math.random()),b:$(Km(1),Km(.7),1),hand:t%2})),this.c.hands.boost=.1}step(e){let t=this.foe?this.c.camera.localToWorld(this.c.hands.focus($())):this.c.dummy.chest(),n=!1;for(let r of this.wisps){if(r.k+=e*r.sp,r.k<0){n=!0;continue}if(r.k>=1)continue;n=!0;let i=this.hand(r.hand),a=t,o=t.clone().add(this.foe?r.a.clone().setZ(-r.a.z):r.a),s=i.clone().add(this.foe?r.b:r.b.clone().setZ(-r.b.z)),c=r.k*r.k*(3-2*r.k),l=1-c,u=$().addScaledVector(a,l*l*l).addScaledVector(o,3*l*l*c).addScaledVector(s,3*l*c*c).addScaledVector(i,c*c*c);this.c.fire.emit({pos:u,spread:.12,life:.55,size:.13,color:this.th.mid,to:this.th.ember,alpha:.5},3),this.c.fire.emit({pos:u,spread:.25,life:.3,size:.05,color:this.th.hot,to:this.th.mid},1)}return this.c.light(t.clone().add($(0,0,.8)),this.th,this.age<1?8:2),this.age<1&&Math.random()<e*14&&this.shake(-.1),this.at(.2,`golpe`,()=>{this.tell(`10`,!0,this.foe?this.goal():t),this.foe?this.c.playerHit(this.th,.45):this.c.dummy.hit(.3)}),this.foe||(this.c.hands.boost=Math.min(1,this.age)*(n?.9:0)),this.at(1.35,`mana`,()=>{this.c.say(s(`+20 maná`,`+20 mana`),!1,this.foe?this.c.rivalHand():void 0),this.c.sound(`mana`),this.c.flash(this.th,.12)}),n||this.age<1.6?!0:(this.c.hands.boost=0,!1)}end(){super.end(),this.c.hands.boost=0}},dh=e=>e?$(0,1.95,-5.7):$(0,1.72,-3.5),fh=class e{c;root=new Bn;age=0;a=new lm;b=new lm;ta=Q.fuego;tb=Q.fuego;win=`nulo`;text=``;marks=new Set;from=$();static HIT=1.55;constructor(e){this.c=e,this.root.add(this.a.root,this.b.root)}begin(e,t,n,r,i){this.age=0,this.ta=e,this.tb=t,this.win=n,this.text=r,this.from.copy(i),this.marks.clear(),this.a.setTheme(e),this.b.setTheme(t),this.a.form=this.b.form=.7}at(e,t){this.age>=e&&!this.marks.has(e)&&(this.marks.add(e),t())}end(){this.a.power=this.b.power=0,this.a.update(0),this.b.update(0)}step(t,n){let r=this.c.rivalHand(),i=this.c.dummy.chest(),a=$(0,1.52,-.85),o=this.from.clone().lerp(r,.52).setY(1.72),c=.32,l=1.28,u=this.age<l?Math.sin(this.age*17)*.12+Math.sin(this.age*7.3)*.1:0,d=this.win===`nulo`?0:(this.win===`a`?-1:1)*Math.max(0,(this.age-.7)/.5800000000000001)**2*.8,f=o.clone().add($(0,0,u+(this.age<l?d:0))),p=(t,r,i,a,o)=>{let s=Math.min(1,this.age/c);this.age<l?(t.root.position.copy(r).lerp(f.clone().add($(0,0,i*.3)),s**1.3),t.power=.95+.25*Math.sin(n*31+i)):a?(t.root.position.copy(f).lerp(o,Math.min(1,(this.age-l)/(e.HIT-l))),t.power=this.age<e.HIT?1.6:0):t.power=0,t.root.rotation.set(0,i>0?0:Math.PI,0),t.update(n)};if(p(this.a,this.from,1,this.win===`a`,i),p(this.b,r,-1,this.win===`b`,a),this.age>c&&this.age<l){for(let e of[this.ta,this.tb])this.c.fire.emit({pos:f,vel:$(0,.4,0),spread:5.5,life:.4,size:.04,color:e.spark,to:e.ember,drag:1.5},Math.ceil(t*260));this.c.light(f,Math.sin(n*40)>0?this.ta:this.tb,12+6*Math.random()),this.c.quake(.35+this.age*.25)}return this.at(c,()=>{this.c.sound(`choque`),this.c.flash(this.ta,.22)}),this.at(l,()=>{let e=this.win===`a`?this.tb:this.ta;this.c.sound(this.win===`nulo`?`golpe`:`quiebre`),this.c.flash(e,.2);for(let t of this.win===`nulo`?[this.ta,this.tb]:[e])this.c.fire.emit({pos:f,spread:8,life:.8,size:.06,color:t.spark,to:t.ember,gravity:3,drag:1.4},190);this.win===`nulo`&&this.c.say(s(`Se anulan`,`They cancel out`),!1,f)}),this.win!==`nulo`&&this.at(e.HIT,()=>{this.win===`a`?(this.c.boom(i,this.ta,1.15),this.c.say(this.text,!0,i)):(this.c.playerHit(this.tb,1.15),this.c.say(this.text,!0,a)),this.c.sound(`golpe`)}),this.age<e.HIT+.45}},ph=class e{c;root=new Bn;age=0;orb=new lm;th=Q.fuego;byFoe=!1;text=``;hit=0;from=$();ripple=()=>{};static MIRROR=.32;static HIT=.64;constructor(e){this.c=e,this.root.add(this.orb.root)}begin(e,t,n,r,i){this.age=0,this.hit=0,this.th=e,this.byFoe=t,this.text=n,this.from.copy(r),this.ripple=i,this.orb.setTheme(e),this.orb.form=.8}end(){this.orb.power=0,this.orb.update(0)}step(t,n){let r=e.MIRROR,i=this.byFoe?this.c.rivalHand():this.from,a=dh(!this.byFoe).add($(0,0,this.byFoe?-.15:.15)),o=this.byFoe?this.c.dummy.chest():$(0,1.52,-.85),s=this.orb;return this.age<r?s.root.position.copy(i).lerp(a,(this.age/r)**1.3):s.root.position.copy(a).lerp(o,Math.min(1,(this.age-r)/(e.HIT-r))),s.power=this.age<e.HIT?1.35:0,s.update(n),s.power&&(this.c.fire.emit({pos:s.root.position,spread:.9,life:.5,size:.14,color:this.th.mid,to:this.th.ember,jitter:.06,drag:1.5,alpha:.35},Math.ceil(t*500)),this.c.light(s.root.position,this.th,14)),this.hit<1&&this.age>=r&&(this.hit=1,this.ripple(),this.c.sound(`rebote`),this.c.quake(.6),this.c.flash(Q.plata,.16),this.c.fire.emit({pos:a,spread:4,life:.5,size:.04,color:Q.plata.spark,to:Q.plata.ember,drag:1},110)),this.hit<2&&this.age>=e.HIT&&(this.hit=2,this.c.sound(`golpe`),this.byFoe?(this.c.boom(o,this.th,1),this.c.say(this.text,!0,o)):(this.c.playerHit(this.th,1),this.c.say(this.text,!0,o))),this.age<e.HIT+.4}},mh={"lanza-ignea":nh,"colmillo-escarcha":rh,"cadena-tormenta":ih,cataclismo:ah,"muro-huesos":oh,"espejo-maldito":sh,"sello-ruptura":ch,canalizar:lh,"drenar-alma":uh},hh=(e,t=!1)=>Object.fromEntries(Object.entries(mh).map(([n,r])=>[n,new r(e,om(n),t)])),gh=e=>{e instanceof sh&&e.ripple()};function _h(e,n,r,i){let a=[],o=(e,t)=>a.push({t:e,run:t}),c=()=>e.rival.focus(),l={a:e.fxs,b:e.foeFxs},u={a:`b`,b:`a`},d=e=>e.spell?t(e.spell):null,f=.6,p=e=>{f=Math.max(f,e)},m=(t,i,a,s)=>{let u=n[t].spell,d=l[t][u];return o(i,()=>{e.tone(om(u).css),e.play(d,()=>d.begin(t===`a`?r():c(),{text:a}))}),p(i+s),d},h={a:!1,b:!1};for(let t of[`a`,`b`]){let r=n[t],a=r.spell,c=u[t];a&&(r.fate===`cancelado`?o(.62,()=>t===`a`?e.broken():e.rival.fumble()):(a===`muro-huesos`&&(h[t]=!0,m(t,0,``,1.4)),a===`espejo-maldito`&&(h[t]=!0,m(t,0,n[c].fate===`reflejado`?``:r.exposed?s(`Expuesto`,`Exposed`):s(`No lo refleja`,`Nothing to reflect`),1.9)),a===`sello-ruptura`&&(h[t]=!0,m(t,0,n[c].fate===`cancelado`?s(`Cancelado`,`Cancelled`):s(`Sin efecto`,`No effect`),1.3)),a===`canalizar`&&(h[t]=!0,m(t,0,s(`+35 maná`,`+35 mana`),1.5)),a===`drenar-alma`&&(h[t]=!0,m(t,0,String(n[c].hurt||``),1.5),o(.2,()=>i.hurt(c)))))}if(n.clash){let t=om(n.a.spell),a=om(n.b.spell),s=n.clash===`a`?n.b.hurt:n.a.hurt;o(0,()=>{e.tone((n.clash===`b`?a:t).css),e.play(e.clash,()=>e.clash.begin(t,a,n.clash,String(s),r()))}),n.clash!==`nulo`&&o(fh.HIT,()=>{i.hurt(n.clash===`a`?`b`:`a`),n.clash===`a`&&n.a.spell===`lanza-ignea`&&e.rival.ignite(!1),n.clash===`a`&&n.a.spell===`colmillo-escarcha`&&e.rival.freeze(1.6)}),p(fh.HIT+.5)}else{let t=h.a||h.b?.5:0;for(let a of[`a`,`b`]){let s=n[a],c=d(s),f=u[a];if(c&&s.fate!==`cancelado`&&c.kind.startsWith(`ataque`)){if(s.fate===`reflejado`){let n=l[f][`espejo-maldito`];o(t,()=>{e.tone(om(c.id).css),e.play(e.bounce,()=>e.bounce.begin(om(c.id),a===`b`,String(s.hurt),r(),()=>gh(n)))}),o(t+ph.HIT,()=>{i.hurt(a),a===`b`&&c.id===`lanza-ignea`&&e.rival.ignite(!1)}),p(t+ph.HIT+.55)}else{let e=m(a,t,String(n[f].hurt),c.kind===`ataque-mayor`?1.75:.95);o(t+e.hitAt,()=>i.hurt(f)),t+=cd(c)?.75:1.5}}}}for(let t of[`a`,`b`])if(n[t].burn){let n=f;o(n,()=>{i.burn(t),e.tone(Q.fuego.css),t===`b`?e.burnTick():e.playerBurn()}),p(n+.55)}return{beats:a.sort((e,t)=>e.t-t.t),length:f+.1}}var vh=(e,t,n)=>new G(e,t,n),yh=[{id:`hueso`,name:s(`Hueso`,`Bone`),how:s(`Las tuyas.`,`Your own.`),light:vh(.78,.74,.64),dark:vh(.5,.47,.42),vein:vh(0,0,0),shine:.15,ghost:0,sleeve:2762544,trim:vh(.2,.15,.08)},{id:`espectro`,name:s(`Espectro`,`Specter`),how:s(`Completá la Iniciación.`,`Complete the Initiation.`),light:vh(.5,.66,.85),dark:vh(.3,.44,.64),vein:vh(.05,.1,.16),shine:.1,ghost:1,sleeve:1910579,trim:vh(.12,.2,.3)},{id:`obsidiana`,name:s(`Obsidiana`,`Obsidian`),how:s(`Vencé al Encapuchado.`,`Defeat the Hooded One.`),light:vh(.13,.12,.16),dark:vh(.035,.03,.05),vein:vh(.62,.06,.09),shine:1.5,ghost:0,sleeve:2824736,trim:vh(.35,.06,.07)},{id:`brasa`,name:s(`Brasa`,`Ember`),how:s(`Vencé a la Viuda de Ceniza.`,`Defeat the Ash Widow.`),light:vh(.14,.11,.1),dark:vh(.05,.035,.03),vein:vh(2.1,.62,.1),shine:.1,ghost:0,sleeve:3021332,trim:vh(.75,.22,.04)},{id:`cristal`,name:s(`Cristal`,`Crystal`),how:s(`Vencé al Hermano Mudo.`,`Defeat the Mute Brother.`),light:vh(.5,.78,.92),dark:vh(.14,.34,.52),vein:vh(.25,.62,.8),shine:1.8,ghost:.45,sleeve:2373706,trim:vh(.16,.5,.66)},{id:`rayo`,name:s(`Rayo`,`Lightning`),how:s(`Vencé a la Tormentera.`,`Defeat the Stormcaller.`),light:vh(.3,.27,.42),dark:vh(.11,.09,.2),vein:vh(1.15,.8,2.4),shine:.6,ghost:0,sleeve:2498880,trim:vh(.4,.28,.85)},{id:`oro`,name:s(`Oro del Rey`,`King's Gold`),how:s(`Vencé al Rey Hueco.`,`Defeat the Hollow King.`),light:vh(1,.66,.2),dark:vh(.5,.27,.06),vein:vh(.1,.05,0),shine:2.4,ghost:0,sleeve:3805206,trim:vh(.9,.6,.18)}],bh=e=>yh.find(t=>t.id===e)??yh[0],xh=.42,Sh=class{hist=[];growth=1.15;windowMs=500;progress=0;reset(){this.hist=[],this.progress=0}feed(e){let t=this.hist[this.hist.length-1];if(!e.hands.length)return t&&e.t-t.t<260&&t.curl<.52&&this.pushed()>=1.07?(this.reset(),!0):(t&&e.t-t.t>500&&this.reset(),!1);let n=e.hands.length,r=t=>e.hands.reduce((e,n)=>e+t(n),0)/n;if(t&&t.n!==n)for(let e of this.hist)e.size=NaN;if(this.hist.push({t:e.t,size:r(Yd),curl:r(af),n}),this.hist=this.hist.filter(t=>e.t-t.t<=this.windowMs),this.hist.length<3)return this.progress=0,!1;let[i,a]=this.hist.slice(-2),o=(a.curl+i.curl)/2,s=Math.max(...this.hist.map(e=>e.curl)),c=s>=.52?Math.min(1,Math.max(0,(s-o)/Math.max(.2,s-xh))):0,l=o<.55?Math.min(1,Math.max(0,(this.pushed()-1)/(this.growth-1))):0;return this.progress=Math.max(c,l),this.progress<1?!1:(this.reset(),!0)}pushed(){let e=this.hist.filter(e=>e.curl<.55&&Number.isFinite(e.size));if(e.length<4)return 1;let t=t=>(e[t].size+e[t+1].size)/2,n=1/0;for(let r=0;r<e.length-2;r++)n=Math.min(n,t(r));return t(e.length-2)/n}};function Ch(e,t){let n=t.filter(t=>e.every((e,n)=>t.chain[n]===e)),r=n.find(t=>t.chain.length===e.length);return r?{kind:`completa`,spell:r}:n.length?{kind:`parcial`,options:n}:{kind:`invalida`}}var wh=1e3,Th=class{spells;done=[];ready=null;candidate=null;hold=0;held=null;heldGone=0;lock=0;constructor(e){this.spells=e}get options(){let e=Ch(this.done,this.spells);return e.kind===`parcial`?e.options:e.kind===`completa`?[e.spell]:[]}fits(e){return Ch([...this.done,e],this.spells).kind!==`invalida`}settle(e){if(!e||!this.done.length)return null;let t=e.filter(e=>this.fits(e));return t.length===1?t[0]:null}holdFor(e){return Ch([...this.done,e],this.spells).kind===`invalida`?480:this.done.length?220:330}get locked(){return this.lock>0}reset(){this.done=[],this.ready=null,this.candidate=null,this.hold=0,this.lock=0}consume(){let e=this.ready;return this.reset(),e}feed(e,t){if(this.lock>0)return this.lock=Math.max(0,this.lock-t),this.track(e,t),this.candidate=null,this.hold=0,[];if(this.track(e,t),this.ready)return[];let n=this.candidate??e,r=t/(n?this.holdFor(n):220);if(e&&e!==this.held?e===this.candidate?this.hold+=r:this.hold>.35&&this.candidate?this.hold-=r*2:(this.candidate=e,this.hold=r):(this.hold-=r*1.5,this.hold<=0&&(this.hold=0,this.candidate=null)),this.hold<1||!this.candidate)return[];let i=this.candidate;return this.held=i,this.heldGone=0,this.candidate=null,this.hold=0,i===this.done[this.done.length-1]?[]:[this.register(i)]}track(e,t){this.held&&(this.heldGone=e===this.held?0:this.heldGone+t,this.heldGone>180&&(this.held=null))}register(e){let t=[...this.done,e],n=Ch(t,this.spells),r=t.length-1;if(n.kind===`completa`)return this.done=t,this.ready=n.spell,{type:`completo`,seal:e,index:r,spell:n.spell};if(n.kind===`parcial`)return this.done=t,{type:`sello`,seal:e,index:r,options:n.options};if(!this.done.length)return{type:`ignorado`,seal:e};let i=this.done;return this.done=[],this.lock=wh,{type:`rota`,seal:e,done:i}}},Eh=class{app;on;seq;rel=new Sh;t0=0;busyUntil=0;onGesture=null;enabled=!0;constructor(e,t,n){this.app=e,this.on=n,this.seq=new Th(t)}elapsed(e){return this.seq.done.length&&!this.seq.ready?e-this.t0:0}frame(e,t,n){let{stage:r,sfx:i}=this.app;if(!this.enabled||e.t<this.busyUntil){this.seq.feed(null,n);return}for(let a of this.seq.feed(t.seal??this.seq.settle(t.tie),n)){if(a.type===`ignorado`){this.on.ignored(a.seal);continue}if(a.type===`rota`){this.drop(),this.on.broken(a.seal);continue}a.index===0&&(this.t0=e.t),this.app.learn(a.seal,t);let n=a.type===`completo`,o=n?[a.spell]:a.options,s=Math.min(...o.map(e=>e.chain.length));i.seal(a.index),r.seal(a.seal,a.index+1,s,o.length===1?o[0].id:null),i.charge((a.index+1)/s),n&&(r.loaded(a.spell.id),i.loaded(),this.rel.reset(),this.on.ready(a.spell,e.t-this.t0)),this.on.change()}if(!this.seq.ready)return;let a=this.rel.feed(e);r.tension=this.rel.progress,a&&(this.onGesture?this.onGesture():this.release(e.t))}release(e){let t=this.seq.consume();return t?(this.app.sfx.release(),this.busyUntil=e+this.app.stage.release()*1e3,this.app.countCast(t.id),this.on.released(t),this.on.change(),!0):!1}fresh(e){this.seq.reset(),this.seq.spells=e,this.rel.reset()}drop(){this.app.onBreak(),this.app.sfx.broken(),this.app.stage.broken(),this.rel.reset()}fail(){this.seq.reset(),this.drop(),this.on.change()}stop(){this.app.sfx.silence(),this.app.stage.clear()}},Dh=(e,t)=>{let n=dd(e.st,{spell:t,breaks:e.a.breaks},e.b),r=n.outcome,i={a:r.a.hurt+n.state.a.burn,b:r.b.hurt+n.state.b.burn},a=n.state.a.mana-e.st.a.mana-(n.state.b.mana-e.st.b.mana);return{v:i.b-i.a+a*.22+(r.winner===`a`?60:r.winner===`b`?-60:0)-(r.a.exposed?8:0),o:r}};function Oh(e,n,r){let i=null;return e.forEach((e,a)=>{let o=Dh(e,e.a.spell),c={...e.st.a,mana:Math.max(0,e.st.a.mana-e.a.breaks*5)};for(let l of n){if(l.id===e.a.spell||!ad(c,l))continue;let n=Dh(e,l.id),u=n.v-o.v;if(u<14||i&&u<=i.gain)continue;let d=e.b.spell?t(e.b.spell).name:`nada`,f=o.o.a.hurt-n.o.a.hurt,p=n.o.winner===`a`?s(`ganabas ahí mismo`,`you would have won right there`):n.o.b.fate===`cancelado`?s(`se lo cortabas`,`you would have cut it`):n.o.b.fate===`reflejado`?s(`se lo devolvías, ${n.o.b.hurt} de daño`,`you would have sent it back, ${n.o.b.hurt} damage`):n.o.b.hurt>o.o.b.hurt?s(`le sacabas ${n.o.b.hurt}${f>0?` y recibías ${f} menos`:``}`,`you would have dealt ${n.o.b.hurt}${f>0?` and taken ${f} less`:``}`):f>0?s(`recibías ${f} menos`,`you would have taken ${f} less`):s(`salías mejor parado de maná`,`you would have come out ahead on mana`);i={gain:u,text:s(`Turno ${a+1}: ${r} ${e.b.spell?`usó ${d}`:`no lanzó nada`}. Con ${l.name} ${p}.`,`Turn ${a+1}: ${r} ${e.b.spell?`used ${d}`:`cast nothing`}. With ${l.name} ${p}.`)}}}),i?.text??null}function kh(e,n){let r=e=>e?`<b style="color:${om(e).css}">${t(e).name}</b>`:`<span>${s(`Se concentró`,`Focused`)}</span>`,i=document.createElement(`table`);return i.innerHTML=`<thead><tr><th></th><th>${s(`Vos`,`You`)}</th><th></th><th></th><th></th></tr></thead><tbody>${e.map((e,t)=>{let n=dd(e.st,e.a,e.b).outcome,i=e=>e?`−${e}`:``;return`<tr><td>${t+1}</td><td>${r(e.a.spell)}</td><td>${i(n.a.hurt+n.a.burn)}</td><td>${r(e.b.spell)}</td><td>${i(n.b.hurt+n.b.burn)}</td></tr>`}).join(``)}</tbody>`,i.querySelectorAll(`th`)[3].append(n),i}var Ah={tranquilo:{rest:4e3,window:14e3},agil:{rest:1900,window:1e4}},jh=1500,Mh=3400,Nh=[`I`,`II`,`III`,`IV`,`V`],Ph=class{app;el;phase=`menu`;time=0;paused=!1;level=`facil`;bot=null;who=d[0];foeAt=0;shownFoe=-1;reveal=0;chosen=!1;foeName=d[0].name;st=yd(id(),id());cast;known;breaks=0;locked=null;wants=!1;foe=null;beats=[];log=[];length=0;out=null;sawHands=!1;later=!1;shown=``;view={a:{hp:100,mana:60},b:{hp:100,mana:60}};constructor(t,n={}){this.app=t,this.known=n.known??e.filter(e=>t.profile.desbloqueados.includes(e.id)),this.cast=new Eh(t,this.known,{change:()=>this.paintChain(),ready:e=>{this.locked=e,this.say(this.foe?.done?s(`¡Lanzá!`,`Release!`):s(`Listo. Esperá al rival.`,`Ready. Wait for your rival.`)),this.rush()},broken:e=>{this.breaks++,this.view.a.mana=Math.max(0,this.view.a.mana-rd.breakCost),this.paintBars(),this.cast.seq.spells=this.usable(),this.paintSpells(),this.say(s(`Cadena rota: hiciste ${X[e]}. Perdés ${rd.breakCost} de maná.`,`Chain broken: you made ${X[e]}. You lose ${rd.breakCost} mana.`))},ignored:e=>this.say(s(`${X[e]} no abre ningún spell que puedas usar ahora.`,`${X[e]} doesn't open any spell you can use right now.`)),released:()=>{}}),this.cast.enabled=!1,this.cast.onGesture=()=>{this.wants=!0},this.el=mp(`<section class="duelo"></section>`),this.el.addEventListener(`click`,e=>this.click(e)),t.stage.face(`rival`),n.menu!==!1&&this.menu()}menu(){let e=this.app.profile;if(this.phase=`menu`,this.foeAt=Math.max(0,d.findIndex(e=>e.id===this.who.id)),!this.chosen){let t=0;d.forEach((n,r)=>{qp(e,r)&&(t=r)}),this.foeAt=t,this.chosen=!0}this.el.className=`duelo rivales`,this.el.innerHTML=`
      <nav aria-label="${s(`Rivales`,`Rivals`)}"><h2>${s(`El ascenso`,`The Ascent`)}</h2>${d.map((t,n)=>{let r=qp(e,n),i=e.rivales[t.id];return`<button data-f="${n}" style="--acento:${t.css};--i:${n}" class="${r?``:`cerrado`}${i.ganados?` vencido`:``}"><i class="num"><img src="${Yf(`rivales/${t.id}`,`webp`)}" alt=""><span>${Nh[n]}</span></i><b>${r?t.name:s(`Sin descubrir`,`Undiscovered`)}</b><small>${r?i.ganados?s(`Vencido ${i.ganados===1?`una vez`:`${i.ganados} veces`}`,`Defeated ${i.ganados===1?`once`:`${i.ganados} times`}`):i.perdidos?s(`Te ganó ${i.perdidos===1?`una vez`:`${i.perdidos} veces`}`,`Beat you ${i.perdidos===1?`once`:`${i.perdidos} times`}`):s(`Sin enfrentar`,`Not yet faced`):s(`Vencé a ${d[n-1].name}`,`Defeat ${c(d[n-1].name)}`)}</small></button>`}).join(``)}</nav>
      <article aria-live="polite"></article><button class="atras" data-a="salir"><kbd aria-hidden="true">Esc</kbd>${s(`Volver`,`Back`)}</button>`,this.app.stage.shift=innerWidth>900?.13:0,this.app.stage.look({y:-.28,z:-.8,pitch:.15}),this.showFoe(this.foeAt),this.reveal&&(this.reveal=900,this.app.stage.rival.hidden=!0,this.app.sfx.spell(`entrada`),this.el.classList.add(`revela`))}showFoe(e){let t=this.app.profile,n=d[e],r=qp(t,e),i=t.rivales[n.id],a=this.app.stage;this.foeAt=e,this.el.querySelectorAll(`[data-f]`).forEach((t,n)=>t.setAttribute(`aria-current`,String(n===e)));let o=e!==this.shownFoe;this.shownFoe=e,a.foe(n),a.rival.reset(),a.rival.wake(+!!r),a.rival.hidden=!r,a.world.mood=r?Q[n.theme].mid:null,o&&r&&e>0&&this.app.sfx.spell(`rival`);let l=Z(this.el,`article`);l.style.setProperty(`--acento`,n.css),o&&(l.classList.remove(`entra`),l.offsetWidth,l.classList.add(`entra`)),l.innerHTML=r?`${this.reveal?`<p class="nuevo">${s(`Nuevo rival`,`New rival`)}</p>`:``}
      <p class="sobre">${s(`Rival`,`Rival`)} ${Nh[e]} <i aria-hidden="true">◆</i> <span class="dif-${n.level}">${md[n.level]}</span></p>
      <h3>${n.name}</h3><p class="titulo">${n.title}</p><i class="orla" aria-hidden="true"></i>
      <p class="como">${n.how}</p>
      ${this.campaign(n)}
      <p class="marcador">${i.ganados||i.perdidos?`${s(`Vos`,`You`)} <b>${i.ganados}</b> <i>·</i> <b>${i.perdidos}</b> ${n.name.split(` `).slice(1).join(` `)||n.name}`:s(`Todavía no se cruzaron.`,`You have never crossed paths.`)}</p>
      <div class="acciones"><button class="btn" data-a="empezar">${s(`Desafiar`,`Challenge`)}<kbd aria-hidden="true">Enter</kbd></button><button class="btn suave" data-a="amigo">${s(`Contra un amigo`,`Against a friend`)}</button></div>`:`<p class="sobre">Rival ${Nh[e]}</p><h3 class="oculto">${s(`Sin descubrir`,`Undiscovered`)}</h3><p class="titulo">${s(`Vencé a ${d[e-1].name} y se abre esta puerta.`,`Defeat ${c(d[e-1].name)} and this gate opens.`)}</p><div class="acciones"><button class="btn suave" data-a="amigo">${s(`Contra un amigo`,`Against a friend`)}</button></div>`}campaign(e){let n=this.app.profile.desbloqueados,r=e.gives.every(e=>n.includes(e)),i=e.gives.map(e=>`<span style="--acento:${om(e).css}"><img src="grimorio/${e}.jpg" alt="">${t(e).name}</span>`).join(``)+`<span class="manos">${s(`Manos de ${bh(e.gift).name}`,`${bh(e.gift).name} Hands`)}</span>`;return`<dl class="campana"><div class="deja${r?` ya`:``}"><dt>${r?s(`Ya te dejó`,`Already gave`):s(`Te deja`,`Rewards`)}</dt><dd>${i}</dd></div>
      ${xp(e.id).map(e=>`<div class="rito ${e.tone}"><dt>${s(`Rito`,`Rite`)}</dt><dd><b>${e.name}.</b> ${e.text}</dd></div>`).join(``)}</dl>`}click(e){let t=e.target;if(t.closest(`.presenta`)){this.skipIntro();return}let n=t.closest(`button`);if(!n)return;if(n.blur(),n.dataset.f){this.app.sfx.tick(),this.showFoe(+n.dataset.f);return}let r=n.dataset.a;if(r===`empezar`){if(!qp(this.app.profile,this.foeAt))return;this.who=d[this.foeAt],this.start()}r===`revancha`&&this.start(),r===`sigue`&&(this.who=d[d.indexOf(this.who)+1],this.reveal=1,this.menu()),r===`menu`&&(this.app.stage.face(`rival`),this.menu()),r===`salir`&&this.app.go(`menu`),r===`amigo`&&this.app.go(`sala`),r===`probar`&&this.app.go(`santuario`,{spell:n.dataset.s})}start(){this.level=this.who.level,this.foeName=this.who.name,this.known=e.filter(e=>this.app.profile.desbloqueados.includes(e.id)),this.bot=this.newBot(),this.begin()}newBot(){return new _d(this.level,e.filter(e=>this.who.kit.includes(e.id)),Math.random,this.who.taste)}begin(){this.app.stage.look({pitch:.055}),this.app.stage.shift=0,this.app.stage.world.mood=null,this.st=yd(id(),id()),this.rited&&(this.st=Ep(this.who.id,this.st)),this.view={a:{hp:this.st.a.hp,mana:this.st.a.mana},b:{hp:this.st.b.hp,mana:this.st.b.mana}},this.app.stage.face(`rival`),this.app.stage.lowLife=!1,this.app.sfx.spell(`campana`),this.paused=!1,this.shown=``,this.log=[];let e=`<div class="barra vida"><u></u><i></i><b></b></div><div class="barra mana"><i></i><b></b></div>`;this.el.className=`duelo santuario`,this.el.innerHTML=`
      <nav class="spells" aria-label="${s(`Tus spells`,`Your spells`)}">${this.known.map(e=>`<div data-s="${e.id}" style="--acento:${om(e.id).css}" title="${e.text}"><img class="ico" src="grimorio/${e.id}.jpg" alt=""><b>${e.name}</b><span class="mini">${e.chain.map(e=>Kf(e)).join(``)}</span><em></em></div>`).join(``)}</nav>
      <header class="el" style="--acento:${this.who.css}"><h2>${Kf(`calavera`)}<span>${this.foeName}</span>${Kf(`calavera`)}</h2>${this.foeName===this.who.name?`<small class="epiteto">${this.who.title}</small>`:``}${this.rited?this.riteTags():``}${e}<p class="marcas-estado"></p></header>
      <div class="centro"><div class="reloj"><i></i></div><p class="estado" role="status"></p></div>
      <footer class="yo"><p class="marcas-estado"></p>${e}</footer>
      <aside class="guia"><canvas></canvas><h3></h3><p></p></aside>
`,this.paintBars(),this.rest()}enter(e){this.phase=e,this.time=0,this.el.dataset.fase=e}rest(){this.enter(`descanso`),this.cast.enabled=!1,this.cast.fresh([]),this.locked=null,this.wants=!1,this.breaks=0,this.out=null,this.app.stage.rival.rest(),this.app.stage.look({pitch:.055}),this.st.turn===1?(this.time=-3400,this.present(),this.raged=!1):!this.raged&&this.st.b.hp>0&&this.st.b.hp<=35&&this.foeName===this.who.name&&(this.raged=!0,this.time=-1700,this.enrage()),this.paintBars(),this.paintSpells(),this.paintChain(),this.later&&(this.later=!1,this.app.pause())}present(){let e=d.indexOf(this.who),t=this.foeName===this.who.name,n=this.app.stage,r=t&&e>=0?s(`Rival ${Nh[e]} de ${Nh[d.length-1]}`,`Rival ${Nh[e]} of ${Nh[d.length-1]}`):s(`Tu rival`,`Your rival`);this.el.dataset.entrada=``,this.el.append(mp(`<div class="presenta" style="--acento:${this.who.css}"><i class="franja"></i><i class="franja"></i>
      <div class="cartel"><small>${r}</small><h2></h2><span class="filo">${Kf(`calavera`)}</span><p>${t?this.who.title:``}</p><q>${this.who.intro}</q>${t&&this.rited?xp(this.who.id).map(e=>`<p class="rito ${e.tone}"><b>${e.name}.</b>${e.text}</p>`).join(``):``}</div></div>`)),Z(this.el,`.presenta h2`).textContent=this.foeName,n.rival.hidden=!0,n.world.mood=Q[this.who.theme].mid,Object.assign(n.rig,{x:0,y:-.42,z:.9,yaw:0,pitch:.2}),n.look({y:-.3,z:.5,pitch:.17,quick:9}),this.app.sfx.spell(`entrada`),this.summoned=!1}summoned=!0;raged=!1;unpresent(){if(this.el.querySelector(`.furia`)&&(this.el.querySelector(`.furia`).remove(),this.app.stage.look({pitch:.055,quick:1.8})),!this.el.querySelector(`.presenta`))return;this.el.querySelector(`.presenta`)?.remove(),delete this.el.dataset.entrada;let e=this.app.stage;this.summoned||(this.summoned=!0,e.summon()),e.look({pitch:.055,quick:1.8}),e.rival.wake(0),e.world.mood=null}enrage(){this.say(``),this.app.stage.enrage(),this.app.stage.look({y:-.2,z:-1.4,pitch:.12,quick:2.2}),this.el.append(mp(`<div class="furia" style="--acento:${this.who.css}"><q></q></div>`)),Z(this.el,`.furia q`).textContent=this.who.rage}skipIntro(){this.phase===`descanso`&&this.time<0&&(this.unpresent(),this.time=Math.max(this.time,this.pace.rest-900))}open(){this.enter(`casteo`),this.sawHands=!1,this.cast.fresh(this.usable()),this.cast.enabled=!0,this.foe=this.summon(),this.say(s(`¡Ahora! Hacé tu cadena.`,`Now! Make your chain.`)),this.app.sfx.tick(),this.app.sfx.spell(`rival`),this.paintSpells(),this.paintChain()}summon(){let e=this.bot.choose(this.st),n=e.spell?t(e.spell):null,r=Math.min(this.pace.window-1200,vd(n,this.level)),i=n?.chain.length??2;return{act:e,at:r,spell:n,done:!1,signs:Array.from({length:i},(e,t)=>400+(r-400)*t/i)}}rush(){let e=this.foe;if(!e||e.done)return;let t=e.at-this.time;if(t>550){let n=550/t;e.signs=e.signs.map(e=>e>this.time?this.time+(e-this.time)*n:e),e.at=this.time+550}}foeTick(){let e=this.foe,t=this.app.stage.rival;if(e&&!e.done){for(;e.signs.length&&this.time>=e.signs[0];){e.signs.shift();let n=(e.spell?.chain.length??2)-e.signs.length-1;t.sign(e.spell&&n===0?e.spell.chain[0]:null,n===0&&this.app.options.peek)}this.time<e.at||(e.done=!0,e.act.breaks?(t.fumble(),this.app.sfx.spell(`quiebre`),this.view.b.mana=Math.max(0,this.view.b.mana-rd.breakCost*e.act.breaks),this.paintBars(),this.locked||this.say(s(`Al rival se le rompió la cadena.`,`Your rival's chain broke.`))):e.spell?t.ready():t.fumble(),this.locked&&this.say(s(`¡Lanzá!`,`Release!`)))}}resolve(){let e=this.app.stage,n={spell:this.locked?.id??null,breaks:this.breaks},r=this.foe.act;this.cast.enabled=!1;let i=e.unleash();this.locked?(this.app.sfx.release(),this.app.countCast(this.locked.id)):(e.clear(),this.app.sfx.silence()),this.cast.fresh([]),e.rival.cast(this.foe.spell?om(this.foe.spell.id):null);let a=dd(this.st,n,r),o=this.log.at(-1)?.a.spell??null,c=this.rited?Dp(this.who.id,a.state,a.outcome,o,n.breaks):null;c&&(a.state=c.state),this.log.push({st:this.st,a:n,b:r}),this.frameShot(a.outcome),this.out=a.outcome,this.bot?.observe(a.outcome.a.spell);let l=_h(e,a.outcome,()=>{let t=i??e.focusWorld();return i=null,t},{hurt:e=>{this.view[e].hp=Math.max(0,this.view[e].hp-a.outcome[e].hurt),this.paintBars(),e===`b`&&this.view.b.hp<=0&&a.outcome.winner===`a`&&this.app.stage.rival.die()},burn:e=>{this.view[e].hp=Math.max(0,this.view[e].hp-a.outcome[e].burn),this.paintBars()}}),u=this.app.profile.marcas;if(a.outcome.b.fate===`reflejado`&&u.reflejos++,a.outcome.b.fate===`cancelado`&&u.cortes++,a.outcome.clash===`a`&&u.choques++,a.outcome.winner&&(this.app.stage.finale=!0),this.st=a.state,this.beats=l.beats,this.length=l.length*1e3,a.outcome.winner&&(this.length+=1700),this.enter(`resolucion`),this.say(`${n.spell?t(n.spell).name:s(`Nada`,`Nothing`)} ${s(`contra`,`versus`)} ${a.outcome.b.spell?t(a.outcome.b.spell).name:s(`nada`,`nothing`)}`),this.beats.push({t:Fh(a.outcome),run:()=>this.say(Ih(a.outcome,this.foeName))}),c?.note){let e=c.note;this.beats.push({t:Fh(a.outcome)+1.1,run:()=>{this.say(e),this.app.sfx.spell(`mana`)}})}this.beats.sort((e,t)=>e.t-t.t),this.paintSpells(),this.paintChain()}frameShot(e){let t=this.app.stage,n=[e.a.spell,e.b.spell].includes(`cataclismo`);e.clash?t.look({x:.55,yaw:.075,z:-.5,pitch:.05,quick:3.4}):e.b.hurt>e.a.hurt?t.look({z:n?.5:-.75,pitch:n?.1:.045,quick:3}):e.a.hurt?t.look({z:.45,pitch:.075,quick:3}):t.look({z:-.3,pitch:.055,quick:2.4})}settle(){for(let e of[`a`,`b`])this.view[e]={hp:this.st[e].hp,mana:this.st[e].mana};this.paintBars(),this.app.stage.lowLife=this.view.a.hp>0&&this.view.a.hp<=25,this.out?.winner?this.finish(this.out.winner):(this.app.checkMedals(),this.rest())}score(e,n){let r=this.app.profile,i=r.marcas,a=e===`a`?`ganados`:e===`b`?`perdidos`:`empates`,o=this.who,l=d[d.indexOf(o)+1],u=e===`a`&&!r.rivales[o.id].ganados;r.duelos[this.level][a]++,r.rivales[o.id][a]++,e===`a`&&this.level!==`facil`&&(i.vida=Math.max(i.vida,this.st.a.hp),i.turnos=i.turnos?Math.min(i.turnos,n):n),u&&this.app.gift(o.gift);let f=u?o.gives.filter(e=>this.app.unlock(e)):[],p=f.length?`<button class="btn${l?` suave`:``}" data-a="probar" data-s="${f[0]}">${s(`Probar`,`Try`)} ${t(f[0]).name}</button>`:``;return{prize:f,xp:Ap.duel[this.level][e===`a`?`win`:e===`b`?`lose`:`draw`],note:e===`empate`?``:e===`a`?o.falls:o.wins,buttons:u&&l?`<button class="btn" data-a="sigue">${s(`Que pase ${l.name}`,`Bring on ${c(l.name)}`)}</button>${p}<button class="btn suave" data-a="salir">${s(`Menú`,`Menu`)}</button>`:u?`${p}<button class="btn suave" data-a="salir">${s(`Menú`,`Menu`)}</button>`:`<button class="btn" data-a="revancha">${s(`Revancha`,`Rematch`)}</button><button class="btn suave" data-a="menu">${s(`Cambiar de rival`,`Change rival`)}</button><button class="btn suave" data-a="salir">${s(`Menú`,`Menu`)}</button>`}}finish(e){this.enter(`final`);let n=this.st.turn-1,r=kp(this.app.profile.xp),{xp:i,buttons:a,note:o,prize:c=[]}=this.score(e,n);this.app.stage.lowLife=!1,this.app.earn(i);let l=kp(this.app.profile.xp),u=l.level>r.level;e!==`b`&&this.app.stage.rival.die(),this.app.stage.look(e===`b`?{y:-.95,z:-.6,pitch:.05,quick:.7}:{y:-.15,z:-2.1,pitch:-.07,quick:.55}),this.app.sfx.spell(e===`a`?`victoria`:`derrota`);let f=d.indexOf(this.who),p=this.foeName===this.who.name&&f>=0?s(`El ascenso · Rival ${Nh[f]}`,`The Ascent · Rival ${Nh[f]}`):this.foeName,m=c.map(e=>{let n=t(e);return`<div class="botin" style="--acento:${om(e).css}"><img src="grimorio/${e}.jpg" alt=""><div><small>${s(`Te deja`,`Reward`)}</small><b>${n.name}</b><span>${n.text}</span></div></div>`}).join(``),h=!this.st.a.hp&&!this.st.b.hp,g=e===`a`?`gano`:e===`b`?`cayo`:`parejo`;if(this.el.append(mp(`<div class="desenlace ${g}" style="--acento:${this.who.css}">
      <div class="banda"><p class="sobre"></p><h2>${e===`a`?s(`Venciste`,`Victory`):e===`b`?s(`Caíste`,`You Fell`):s(`Cayeron los dos`,`Both Fell`)}</h2>
        ${h&&e!==`empate`?`<p class="aclara">${e===`a`?s(`Cayeron los dos, pero vos quedaste más entero.`,`You both fell, but you stood more whole.`):s(`Cayeron los dos, pero el rival quedó más entero.`,`You both fell, but your rival stood more whole.`)}</p>`:h?`<p class="aclara">${s(`El mismo golpe los tumbó a los dos.`,`The same blow brought you both down.`)}</p>`:``}
        ${o?`<p class="dice"><small></small><span></span></p>`:``}</div>
      <div class="velo fin cronica">
        <ul class="saldo"><li><b>${n}</b><span>${n===1?s(`turno`,`turn`):s(`turnos`,`turns`)}</span></li><li><b>${this.st.a.hp}</b><span>${s(`tu vida`,`your life`)}</span></li><li><b>${this.st.b.hp}</b><span>${s(`su vida`,`their life`)}</span></li></ul>
        ${m}
        <div class="nivel"><b>+${i}</b><div class="xp" style="--de:${u?0:r.into/r.need};--a:${l.into/l.need}"><i></i></div><span><small>${s(`Nivel`,`Level`)}</small> ${l.level}</span></div>
        <div class="moraleja"><small>${e===`a`?s(`Lo que pudo ser mejor`,`What could have been better`):s(`Lo que te costó el duelo`,`What cost you the duel`)}</small><p class="consejo-fin"></p></div>
        <details class="repaso"><summary>${s(`Repasar los ${n} turnos`,`Review all ${n} turns`)}</summary></details>
        <div class="acciones">${a}</div></div></div>`)),Z(this.el,`.desenlace .sobre`).textContent=p,o){Z(this.el,`.dice small`).textContent=this.foeName;let e=Z(this.el,`.dice span`);e.textContent=o,o.startsWith(`(`)&&e.classList.add(`acotacion`)}let _=Oh(this.log,this.known,this.foeName),v=document.createElement(`span`);v.textContent=this.foeName,Z(this.el,`.consejo-fin`).textContent=_??(e===`a`?s(`Nada: no regalaste ni un turno.`,`Nothing: you didn't waste a single turn.`):s(`Ningún error tuyo pesó tanto. Esta vez te leyó mejor.`,`No mistake of yours weighed that much. This time they read you better.`)),Z(this.el,`.repaso`).append(kh(this.log,v)),Z(this.el,`.cronica .acciones .btn`).insertAdjacentHTML(`beforeend`,`<kbd aria-hidden="true">Enter</kbd>`)}canPause(){return this.phase!==`menu`&&this.phase!==`final`&&this.phase!==`resolucion`}pauseItems(){return[[s(`Abandonar el duelo`,`Abandon the duel`),()=>{this.app.dropPause(),this.paused=!1,this.app.stage.face(`rival`),this.menu()}]]}onPause(e){this.paused=e,e?(this.app.sfx.silence(),this.app.stage.clear(),this.cast.enabled=!1):(this.rest(),this.time=this.pace.rest-1900,this.say(s(`Preparate…`,`Get ready…`)))}get rited(){return!0}riteTags(){return`<p class="ritos">${xp(this.who.id).map(e=>`<span class="${e.tone}" title="${e.text}">${e.name}</span>`).join(``)}</p>`}mayOpen(){return!0}get pace(){return Ah[this.app.options.pace]}tick(e){if(this.phase===`menu`&&this.reveal>0&&(this.reveal-=e,this.reveal<=0&&(this.reveal=0,this.app.stage.summon())),this.paused||this.phase===`menu`||this.phase===`final`)return;let t=this.time;this.time+=e;let n=e=>{Z(this.el,`.reloj i`).style.transform=`scaleX(${Math.max(0,Math.min(1,e))})`};if(this.phase===`descanso`){n(0);let e=this.time+Mh;!this.summoned&&e>=850&&(this.summoned=!0,this.app.stage.summon(),this.app.stage.look({y:-.16,z:-1.25,pitch:.1,quick:.55})),this.time>=this.pace.rest-900&&t<this.pace.rest-900&&this.unpresent(),this.time>this.pace.rest-700&&t<=this.pace.rest-700&&this.say(s(`Preparate…`,`Get ready…`)),this.time>=this.pace.rest&&this.mayOpen()&&this.open()}else if(this.phase===`casteo`){if(n(1-this.time/this.pace.window),this.foeTick(),this.locked&&this.foe.done){this.wants?this.resolve():this.enter(`lanzar`);return}if(this.time<this.pace.window)return;if(!this.sawHands){this.app.pause(s(`No vi tus manos en todo el turno.`,`I didn't see your hands the whole turn.`));return}this.locked||this.resolve()}else if(this.phase===`lanzar`)n(1-this.time/jh),(this.wants||this.time>=jh)&&this.resolve();else{for(;this.beats.length&&this.time>=this.beats[0].t*1e3;)this.beats.shift().run();this.time>=this.length&&this.settle()}}frame(e,t,n){if(this.phase!==`casteo`&&this.phase!==`lanzar`)return;e.hands.length&&(this.sawHands=!0),this.cast.frame(e,t,n);let r=this.cast.seq;for(let e of this.known)Z(this.el,`[data-s="${e.id}"]`).style.setProperty(`--hold`,r.candidate&&r.options.includes(e)&&e.chain[r.done.length]===r.candidate?String(Math.min(1,r.hold)):`0`)}usable(){let e={...this.st.a,mana:Math.max(0,this.st.a.mana-this.breaks*rd.breakCost)};return this.known.filter(t=>ad(e,t))}say(e){let t=this.el.querySelector(`.centro .estado`);t&&(t.textContent=e)}paintSpells(){let e=this.usable();for(let t of this.known){let n=Z(this.el,`[data-s="${t.id}"]`),r=this.st.a.cd[t.id]??0;n.classList.toggle(`no`,!e.includes(t)),Z(n,`em`).textContent=r?`${r} ${r===1?s(`turno`,`turn`):s(`turnos`,`turns`)}`:String(t.mana),n.classList.toggle(`espera`,r>0)}}paintChain(){if(this.phase===`menu`)return;let e=this.cast.seq,t=e.ready?[e.ready]:e.options,n=e.done.length>0;for(let r of this.known){let i=this.el.querySelector(`[data-s="${r.id}"]`);if(!i)return;let a=t.includes(r);i.classList.toggle(`posible`,n&&a),i.classList.toggle(`apagado`,n&&!a),i.querySelectorAll(`.runa`).forEach((t,r)=>t.classList.toggle(`hecha`,n&&a&&r<e.done.length))}let r=Z(this.el,`.guia`);if(r.hidden=!n,!n){this.shown=``;return}let i=e.ready?null:t[0]?.chain[e.done.length]??null,a=i??`lanzar`;if(a===this.shown)return;this.shown=a;let o=Z(r,`canvas`);i?up(o,i):dp(o,Sf),Z(r,`h3`).textContent=i?X[i]:s(`Lanzar`,`Release`),Z(r,`p`).textContent=i?`${t.length>1?s(`Para ${t[0].name}. `,`For ${t[0].name}. `):``}${Gf[i]}`:s(`Abrí las manos de golpe, o empujá las palmas hacia la cámara.`,`Snap your hands open, or push your palms toward the camera.`)}paintBars(){for(let[e,n]of[[`a`,`.yo`],[`b`,`.el`]]){let r=Z(this.el,n),i=this.view[e],a=this.st[e];if(Z(r,`.vida`).style.setProperty(`--v`,String(i.hp/100)),Z(r,`.vida b`).textContent=String(i.hp),Z(r,`.mana`).style.setProperty(`--v`,String(i.mana/100)),Z(r,`.mana b`).textContent=String(i.mana),Z(r,`.vida`).classList.toggle(`poca`,i.hp<=25),this.phase===`resolucion`)continue;let o=[a.burn&&s(`Quemado`,`Burning`),a.chill&&s(`Helado`,`Chilled`),a.exposed&&s(`Expuesto`,`Exposed`),...e===`b`?Object.entries(a.cd).map(([e,n])=>`${t(e).name}: ${n} ${n===1?s(`turno`,`turn`):s(`turnos`,`turns`)}`):[]].filter(Boolean);Z(r,`.marcas-estado`).innerHTML=o.map(e=>`<span>${e}</span>`).join(``)}}key(e){return(e===`Enter`||e===` `)&&this.phase===`descanso`&&this.time<0?(this.skipIntro(),!0):(e===`Escape`||e.toLowerCase()===`p`)&&this.phase===`resolucion`?(this.later=!0,!0):e===`Escape`&&(this.phase===`menu`||this.phase===`final`)?(this.app.go(`menu`),!0):this.phase===`menu`&&(e===`ArrowDown`||e===`ArrowUp`)?(this.app.sfx.tick(),this.showFoe((this.foeAt+(e===`ArrowDown`?1:d.length-1))%d.length),!0):e===`Enter`&&(this.phase===`menu`||this.phase===`final`)&&document.activeElement===document.body?(this.el.querySelector(this.phase===`menu`?`[data-a="empezar"]`:`.fin .btn`)?.click(),!0):e===` `&&!this.app.sim&&this.locked?(this.wants=!0,!0):!1}leave(){this.app.stage.look({}),this.app.stage.shift=0,this.app.stage.world.mood=null,this.app.stage.lowLife=!1,this.cast.stop(),this.app.stage.face(`muneco`)}},Fh=e=>e.clash?1.3:e.a.fate===`reflejado`||e.b.fate===`reflejado`?.85:e.a.fate===`cancelado`||e.b.fate===`cancelado`?.62:.9;function Ih(e,n=s(`El rival`,`Your rival`)){let r=n===d[0].name?s(`El rival`,`Your rival`):n,i=e.a.spell?t(e.a.spell).name:null,a=e.b.spell?t(e.b.spell).name:null;return e.clash===`nulo`?s(`${i} contra ${a}: mismo elemento, se anulan.`,`${i} versus ${a}: same element, they cancel out.`):e.clash?e.clash===`a`?s(`Tu ${i} le gana a ${a}.`,`Your ${i} beats ${a}.`):s(`Su ${a} le gana a tu ${i}.`,`Their ${a} beats your ${i}.`):e.a.fate===`reflejado`?s(`Su Espejo te devuelve ${i}.`,`Their Mirror sends ${i} back at you.`):e.b.fate===`reflejado`?s(`Tu Espejo le devuelve ${a}.`,`Your Mirror sends ${a} back.`):e.a.fate===`cancelado`?s(`Su Sello de Ruptura corta tu ${i}.`,`Their Rupture Seal cuts your ${i}.`):e.b.fate===`cancelado`?s(`Tu Sello de Ruptura corta su ${a}.`,`Your Rupture Seal cuts their ${a}.`):e.b.fate===`bloqueado`?s(`Tu Muro frena ${a}.`,`Your Wall holds back ${a}.`):e.a.fate===`bloqueado`?s(`Su Muro frena tu ${i}.`,`Their Wall holds back your ${i}.`):e.a.exposed&&e.b.exposed?s(`Dos espejos frente a frente: quedan Expuestos los dos.`,`Two mirrors face to face: both are left Exposed.`):e.a.exposed?s(`No te atacó: tu Espejo se rompe y quedás Expuesto.`,`No attack came: your Mirror shatters and you're Exposed.`):e.b.exposed?s(`Su Espejo no sirvió: queda Expuesto.`,`Their Mirror was wasted: they're Exposed.`):!i&&!a?s(`Los dos se concentran.`,`You both focus.`):i?a?s(`${i} contra ${a}.`,`${i} versus ${a}.`):s(`${i}. ${r} se concentra.`,`${i}. ${r} focuses.`):s(`No llegaste a lanzar: te concentrás. ${r} usa ${a}.`,`You didn't cast in time: you focus. ${r} uses ${a}.`)}var Lh={"lanza-ignea":`<path d="M20 4 10.5 7.5 16.5 13.5Z"/><path d="M13.5 10.5 4 20"/><path d="M5.5 13.5c-1.6-2.2-.2-4.3.9-5.2.3 1.9 1.9 2.4 1.8 4.4"/>`,"colmillo-escarcha":`<path d="M7 3c0 7 2.5 13 5 18 2.5-5 5-11 5-18Z"/><path d="M12 7v6M9.5 8.5l5 3M14.5 8.5l-5 3"/>`,"cadena-tormenta":`<path d="M13.5 2 5 13.5h6.5L9.5 22 19 9.5h-6.5L14.5 2Z"/>`,cataclismo:`<circle cx="12" cy="12" r="5.5"/><path d="M12 9a3 3 0 1 0 3 3"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1"/>`,"muro-huesos":`<path d="M6 6v12M12 4.5v15M18 6v12"/><circle cx="6" cy="4.5" r="1.6"/><circle cx="6" cy="19.5" r="1.6"/><circle cx="12" cy="3" r="1.6"/><circle cx="12" cy="21" r="1.6"/><circle cx="18" cy="4.5" r="1.6"/><circle cx="18" cy="19.5" r="1.6"/><path d="M3 12h18"/>`,"espejo-maldito":`<ellipse cx="12" cy="10" rx="6" ry="8"/><path d="M12 18v4M9 22h6"/><path d="M9.5 5.5 12 9.5 10 12.5l3.5 2"/>`,"sello-ruptura":`<circle cx="12" cy="12" r="8.5"/><path d="M5.5 18.5 10.5 13.5M13.5 10.5l5-5"/><path d="M9 9l2 2M13 13l2 2"/>`,canalizar:`<path d="M12 12.5a1.5 1.5 0 1 1 1.5-1.5 3.5 3.5 0 1 1-3.5-3.5 5.5 5.5 0 1 1-5.5 5.5"/><path d="M12 1.5v2.5M12 20v2.5"/>`,"drenar-alma":`<path d="M12 2.5c4 5 6.5 8.2 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3.3 2.5-6.5 6.5-11.5Z"/><path d="M12 8.5v7.5M9 13l3 3 3-3"/>`},Rh={dano:`<path d="M6 3.5l3.5 17M11.5 2.5l2 18M17 3.5l1 16"/>`,mana:`<path d="M12 2 18.5 11 12 22 5.5 11Z"/><path d="M12 7v10"/>`,espera:`<path d="M6 3h12M6 21h12"/><path d="M7.5 3c0 5.5 9 6.5 9 18M16.5 3c0 5.5-9 6.5-9 18"/>`},zh=(e,t)=>`<svg class="${t}" viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,Bh=e=>zh(Lh[e]??`<circle cx="12" cy="12" r="8"/>`,`sigilo-svg`),Vh=e=>zh(Rh[e],`cifra-svg`),Hh=class{app;sim=new zf;spell;t=0;step=0;steps=[];rounds=0;onStep=()=>{};constructor(e,n){this.app=e,this.spell=t(n),this.sim.onFrame=t=>e.stage.feed(t),this.plan()}plan(){let{stage:e,sfx:t}=this.app,n=this.spell.chain,r=[],i=(e,t)=>r.push({at:e,run:t});i(0,()=>{this.app.quiet=this.rounds>0,this.onStep(0)}),n.forEach((r,a)=>{i(500+a*720,()=>this.sim.set(r,performance.now())),i(500+a*720+330,()=>{e.seal(r,a+1,n.length,this.spell.id),this.app.quiet||t.seal(a),this.onStep(a+1)})});let a=500+n.length*720;i(a,()=>e.loaded(this.spell.id)),i(a+750,()=>this.sim.push(performance.now()));let o=0;i(a+900,()=>{o=e.release(),this.app.quiet||t.release()}),i(a+901,()=>{r.push({at:a+900+Math.max(1900,o*1e3+1300),run:()=>{this.rounds++,this.t=0,this.step=0,this.plan()}})}),this.steps=r}tick(e){for(this.t+=e,this.sim.tick(performance.now());this.step<this.steps.length&&this.t>=this.steps[this.step].at;)this.steps[this.step++].run()}stop(){this.app.stage.clear(),this.app.sfx.silence(),this.app.quiet=!1,this.step=1e9}},Uh=(e,t)=>`<img class="${t}" src="grimorio/${e}.jpg" alt="" draggable="false">`,Wh=o?{ataque:`Attack`,"ataque-mayor":`Greater attack`,defensa:`Defense`,counter:`Counter`,utilidad:`Utility`}:{ataque:`Ataque`,"ataque-mayor":`Ataque mayor`,defensa:`Defensa`,counter:`Counter`,utilidad:`Utilidad`},Gh={fuego:`Fire`,escarcha:`Frost`,tormenta:`Storm`,sombra:`Shadow`},Kh=class{app;el;id;demo=!0;show3d=null;constructor(t,n){this.app=t,this.id=n??e[0].id;let r=t.profile;this.el=mp(`<section class="grimorio">
      <article class="tomo"></article>
      <footer class="estante">
        <button class="atras" data-a="menu"><kbd aria-hidden="true">Esc</kbd>${s(`Volver`,`Back`)}</button>
        <nav aria-label="Spells">${e.map(e=>`<button data-s="${e.id}" class="sigilo ${r.desbloqueados.includes(e.id)?``:`cerrado`}" style="--acento:${om(e.id).css}" data-n="${e.name}" aria-label="${e.name}">${Uh(e.id,`icono`)}</button>`).join(``)}</nav>
        <p class="pista"><kbd>◄</kbd><kbd>►</kbd>${s(`Pasar página`,`Turn page`)}</p>
      </footer>
    </section>`),this.el.addEventListener(`click`,e=>{let n=e.target.closest(`button`);n&&(n.dataset.s&&this.open(n.dataset.s),n.dataset.a===`menu`&&t.go(`menu`),n.dataset.a===`practicar`&&t.go(`santuario`,{spell:this.id}),n.dataset.a===`desafiar`&&t.go(`duelo`))});let i=Z(this.el,`.pista`),a=i.innerHTML;this.el.querySelector(`.estante nav`).addEventListener(`pointerover`,e=>{let t=e.target.closest(`[data-n]`);t&&(i.style.setProperty(`--acento`,t.style.getPropertyValue(`--acento`)),i.innerHTML=`<b></b>`,i.firstElementChild.textContent=t.dataset.n)}),this.el.querySelector(`.estante nav`).addEventListener(`pointerleave`,()=>{i.innerHTML=a}),t.stage.shift=innerWidth>900?.25:0,requestAnimationFrame(()=>this.show(!1))}open(e){e!==this.id&&(this.id=e,this.show(!0))}locked(e){let t=f(e);if(!t)return``;let n=d.indexOf(t);return qp(this.app.profile,n)?`<p class="candado">${Bh(`sello-ruptura`)}${s(`Lo deja ${t.name}`,`Dropped by ${c(t.name)}`)}</p><button class="btn" data-a="desafiar">${s(`Desafiar`,`Challenge`)}<kbd aria-hidden="true">Enter</kbd></button>`:`<p class="candado">${Bh(`sello-ruptura`)}${s(`Lo deja ${t.name}, más adelante en el ascenso`,`Dropped by ${c(t.name)}, further up the Ascent`)}</p>`}show(e){this.show3d?.stop(),this.show3d=new Hh(this.app,this.id),this.show3d.onStep=e=>this.el.querySelectorAll(`.pasos li`).forEach((t,n)=>t.classList.toggle(`hecho`,n<e));let r=t(this.id),i=this.app.profile,a=n[r.id],c=i.desbloqueados.includes(r.id),l=i.mejor[r.id],u=i.lanzados[r.id]??0;this.el.querySelectorAll(`.estante [data-s]`).forEach(e=>e.setAttribute(`aria-current`,String(e.dataset.s===r.id)));let d=e=>e.map(e=>`<button data-s="${e}" class="cruce" style="--acento:${om(e).css}">${Uh(e,`icono`)}<span>${t(e).name}</span></button>`).join(``),f=(e,t,n)=>`<li class="${t?``:`nada`}">${Vh(e)}<b>${t||`—`}</b><span>${n}</span></li>`,p=Z(this.el,`.tomo`);p.style.setProperty(`--acento`,om(r.id).css),p.innerHTML=`
      <header>
        <div class="retrato">${Uh(r.id,`icono`)}</div>
        <p class="rubro">${o?`${r.element?`${Gh[r.element]} ${Wh[r.kind].toLowerCase()}`:Wh[r.kind]}`:`${Wh[r.kind]}${r.element?` de ${r.element}`:``}`}</p>
        <h3><span class="capital">${r.name[0]}</span>${r.name.slice(1)}</h3>
        <i class="orla" aria-hidden="true"></i>
      </header>
      <ul class="cifras">${f(`dano`,r.damage,s(`daño`,`damage`))}${f(`mana`,r.mana,s(`maná`,`mana`))}${f(`espera`,r.cooldown,r.cooldown===1?s(`turno de espera`,`turn cooldown`):s(`turnos de espera`,`turns cooldown`))}</ul>
      <p class="efecto">${r.text}</p>
      <ol class="pasos">${r.chain.map(e=>`<li><canvas data-seal="${e}"></canvas>${Kf(e)}<span>${X[e]}</span></li>`).join(``)}</ol>
      <div class="cruces"><div><h4>${s(`Le gana a`,`Beats`)}</h4>${d(a.good)}</div><div><h4>${s(`Le teme a`,`Fears`)}</h4>${d(a.bad)}</div></div>
      <p class="consejo">${a.tip}</p>
      <footer class="pie-tomo">${c?`<button class="btn" data-a="practicar">${s(`Practicar`,`Practice`)}<kbd aria-hidden="true">Enter</kbd></button>`:this.locked(r.id)}
        <span>${u?s(`Lo lanzaste ${u} ${u===1?`vez`:`veces`}.${l?` Tu mejor cadena: ${hp(l/1e3)} s.`:``}`,`Cast ${u} ${u===1?`time`:`times`}.${l?` Your best chain: ${hp(l/1e3)} s.`:``}`):c?s(`Todavía no lo lanzaste.`,`You haven't cast it yet.`):``}</span></footer>`,p.querySelectorAll(`canvas`).forEach(e=>up(e,e.dataset.seal)),e&&(p.classList.remove(`vuelta`),p.offsetWidth,p.classList.add(`vuelta`),this.app.sfx.page())}frame(){}tick(e){this.show3d?.tick(e)}leave(){this.show3d?.stop(),this.app.stage.shift=0}key(t){if(t===`Escape`)return this.app.go(`menu`),!0;if(t===`Enter`)return this.el.querySelector(`.pie-tomo .btn`)?.click(),!0;let n=e.findIndex(e=>e.id===this.id),r=t===`ArrowDown`||t===`ArrowRight`?1:t===`ArrowUp`||t===`ArrowLeft`?e.length-1:0;return r?(this.open(e[(n+r)%e.length].id),!0):!1}},qh=new G(2.4,.6,.45),Jh=new G(1.5,.3,.2),Yh=1050,Xh=class{app;el;items;on=2;hold=0;held=null;armed=!1;going=0;age=0;constructor(t){this.app=t;let n=t.profile,r=kp(n.xp),i=Object.values(n.medallas).filter(e=>e>0).length,a=Object.values(n.duelos).reduce((e,t)=>e+t.ganados,0)+n.online.ganados,o=!n.hitos.includes(`iniciacion`);this.items=[{to:`tutorial`,seal:`cuernos`,name:s(`Iniciación`,`Initiation`),note:o?s(`Empezá por acá`,`Start here`):s(`Completada`,`Completed`),say:s(`Aprendé a jugar, con las manos.`,`Learn to play, with your hands.`),th:Q.fuego,at:-.74},{to:`santuario`,seal:`ojo`,name:s(`Santuario`,`Sanctuary`),note:s(`Práctica libre`,`Free practice`),say:s(`Practicá y aprendé spells nuevos.`,`Practice and learn new spells.`),th:Q.luna,at:-.42},{to:`duelo`,seal:`calavera`,name:s(`Duelo`,`Duel`),note:a?s(`${a} ${a===1?`ganado`:`ganados`}`,`${a} won`):s(`Contra el Encapuchado`,`Against the Hooded One`),say:s(`Contra la máquina o contra un amigo.`,`Against the machine or a friend.`),th:{...Q.arcano,css:`#ff8577`,spark:qh,mid:Jh,light:0xff5a48},at:0},{to:`grimorio`,seal:`cuervo`,name:s(`Grimorio`,`Grimoire`),note:s(`${n.desbloqueados.length} de ${e.length} spells`,`${n.desbloqueados.length} of ${e.length} spells`),say:s(`Cómo se hace cada spell y contra qué sirve.`,`How each spell is made and what it beats.`),th:Q.tormenta,at:.42},{to:`perfil`,seal:`corona`,name:s(`Perfil`,`Profile`),note:s(`${i} de ${Fp.length} medallas`,`${i} of ${Fp.length} medals`),say:s(`Tu nivel, tus medallas y tus manos.`,`Your level, your medals and your hands.`),th:Q.ruptura,at:.74}],o&&!a&&(this.on=0),this.el=mp(`<section class="altar">
      <h1 aria-label="SpellHands"><span>Spell</span><span>Hands</span></h1>
      <nav>${this.items.map((e,t)=>`<button data-i="${t}" style="--acento:${e.th.css}"><svg class="aro" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="1"/></svg><b>${e.name}</b><span>${e.note}</span></button>`).join(``)}</nav>
      <div class="pie">
        <div class="nivel"><b>${s(`Nivel`,`Level`)} ${r.level}</b><div class="xp"><i style="transform:scaleX(${r.into/r.need})"></i></div><span>${r.into} ${s(`de`,`of`)} ${r.need}</span></div>
        <div class="voz" aria-live="polite"><canvas></canvas><p></p></div>
        <button class="btn suave" data-a="opciones">${s(`Opciones`,`Options`)}<kbd aria-hidden="true">O</kbd></button>
      </div>
    </section>`),this.el.addEventListener(`click`,e=>{let n=e.target.closest(`button`);n&&(n.dataset.a?(t.sfx.tick(),t.go(`opciones`)):this.choose(+n.dataset.i))}),this.el.addEventListener(`pointerover`,e=>{let t=e.target.closest(`[data-i]`);t&&this.point(+t.dataset.i)}),this.el.addEventListener(`focusin`,e=>{let t=e.target.closest(`[data-i]`);t&&this.point(+t.dataset.i)});let c=t.stage;c.setView(`primera`),c.face(`rival`),c.world.menu(!0),c.look({z:1.1,pitch:.11}),c.rig.z=4.2,c.rig.pitch=.3,requestAnimationFrame(()=>this.point(this.on,!0))}point(e,t=!1){if(this.going||e===this.on&&!t)return;t||this.app.sfx.tick(),this.on=e;let n=this.items[e],r=this.app.stage;this.el.querySelectorAll(`[data-i]`).forEach((t,n)=>t.classList.toggle(`elegido`,n===e)),this.el.style.setProperty(`--acento`,n.th.css),Z(this.el,`.voz p`).innerHTML=`${n.say}<small>${this.app.sim?`Enter`:s(`Sostené ${X[n.seal]}`,`Hold ${X[n.seal]}`)}</small>`,up(Z(this.el,`.voz canvas`),n.seal,n.th.css),r.world.clearStones(),r.world.lightStone(n.seal,n.th.spark),r.world.mood=n.th.mid,r.world.circleColor.set(n.th.light),r.world.circleGlow=n.to===`duelo`?.8:.35,r.rival.look=n.at,r.rival.wake(+(n.to===`duelo`)),r.look({z:1.1,pitch:.11,yaw:-n.at*.07,x:n.at*.22})}choose(e){if(this.going)return;this.point(e),this.going=1;let t=this.items[e],n=this.app.stage;this.app.sfx.good(),this.app.sfx.spell(t.to===`duelo`?`rival`:`sello`),this.el.classList.add(`sale`),n.look({z:-2.6,x:t.at*3.4,yaw:-t.at*.5,pitch:.04,quick:5}),n.pulse(t.th)}frame(e,t,n){if(this.going||this.age<900)return;let r=this.items.findIndex(e=>e.seal===t.seal);this.armed?(r>=0&&this.items[r].seal===this.held?this.hold+=n:r>=0?(this.held=this.items[r].seal,this.hold=0,this.point(r)):(this.hold=Math.max(0,this.hold-n*2.5),this.hold||(this.held=null)),this.hold>=Yh&&this.held&&this.choose(this.items.findIndex(e=>e.seal===this.held))):r<0&&(this.armed=!0)}tick(e){this.age+=e;let t=this.app.stage,n=innerWidth,r=innerHeight;if(this.el.querySelectorAll(`[data-i]`).forEach((e,i)=>{let a=this.items[i],o=t.anchor(a.seal,a.at===0);e.style.transform=`translate(${Math.round(Math.max(n*.07,Math.min(n*.93,o.x)))}px, ${Math.round(Math.min(o.y,r*.7))}px) translate(-50%, 0)`;let s=t.anchor(a.seal,a.at===0,!0);Z(e,`.aro`).style.bottom=`calc(100% + ${Math.round(Math.min(o.y,r*.7)-s.y)}px)`,e.style.setProperty(`--hold`,String(this.held===a.seal?Math.min(1,this.hold/Yh):0))}),this.going&&(this.going+=e,this.going>620)){let e=this.items[this.on].to;this.going=0,this.app.go(e)}}key(e){return e===`ArrowRight`||e===`ArrowLeft`?(this.point((this.on+(e===`ArrowRight`?1:4))%5),!0):e===`Enter`&&(document.activeElement===document.body||!document.activeElement)?(this.choose(this.on),!0):e.toLowerCase()===`o`&&(this.app.go(`opciones`),!0)}leave(){let e=this.app.stage;e.world.menu(!1),e.world.clearStones(),e.world.mood=null,e.world.circleGlow=0,e.world.circleColor.set(7311285),e.rival.look=0,e.rival.wake(0),e.face(`muneco`),e.look({}),e.setView(this.app.video?this.app.options.view:`primera`)}},Zh={"se-fue":e=>s(`${e} se fue.`,`${e} left.`),corte:e=>s(`Se cortó la conexión con ${e}.`,`The connection with ${e} dropped.`),version:e=>s(`${e} tiene otra versión del juego. Actualicen los dos a la misma.`,`${e} has a different version of the game. Both of you should update.`),desfase:()=>s(`Las dos partidas dejaron de coincidir. El duelo no cuenta.`,`The two games stopped matching. The duel doesn't count.`),trampa:e=>s(`Lo que mostró ${e} no es lo que había cerrado. El duelo no cuenta.`,`What ${e} revealed isn't what they had sealed. The duel doesn't count.`)},Qh=1500,$h=class extends Ph{match;seen=0;told=0;brokeSeen=0;sentHands=0;revealed=!1;leaving=0;constructor(e,n){super(e,{known:n.mySpells.map(t),menu:!1}),this.match=n,this.foeName=n.foe.name;let r=d[(n.n+n.foe.level+n.me.level)%d.length];this.who={...d[0],climate:r.climate,title:`${s(`Nivel`,`Level`)} ${n.foe.level}`,intro:s(`Mostrame qué sabés.`,`Show me what you know.`)},n.events={met:()=>{},ready:()=>this.paintReady(),start:()=>this.begin(),hands:t=>{this.phase!==`casteo`&&e.stage.rival.puppet(t,performance.now())},end:e=>this.cut(Zh[e](this.foeName))},this.begin()}begin(){super.begin(),this.app.stage.foe(this.who,{skin:bh(this.match.foe.skin)})}get rited(){return!1}get pace(){return this.match.rules.calm?{rest:4e3,window:14e3}:{rest:1900,window:1e4}}rest(){super.rest(),this.revealed=!1,this.seen=this.told=this.brokeSeen=0}mayOpen(){return this.match.arrive(this.st),this.match.open?!0:(this.time>this.pace.rest+900&&this.say(`Esperando a ${this.foeName}…`),!1)}summon(){return{act:{spell:null,breaks:0},at:1/0,signs:[],spell:null,done:!1}}rush(){this.say(this.match.sealed?s(`¡Lanzá!`,`Release!`):s(`Listo. Esperando a ${this.foeName}.`,`Ready. Waiting for ${this.foeName}.`))}foeTick(){let e=this.foe,t=this.match,n=this.app.stage.rival;if(e&&!e.done){for(;this.brokeSeen<t.breaks;)this.brokeSeen++,n.fumble(),this.app.sfx.spell(`quiebre`),this.view.b.mana=Math.max(0,this.view.b.mana-5),this.paintBars(),this.locked||this.say(s(`A ${this.foeName} se le rompió la cadena.`,`${this.foeName}'s chain broke.`));for(;this.seen<t.signs.length;){let e=t.signs[this.seen++];n.sign(e.i===0?e.seal:null,e.i===0&&this.app.options.peek)}t.sealed&&(e.done=!0,t.signs.length?n.ready():n.fumble(),this.locked&&this.say(s(`¡Lanzá!`,`Release!`)))}}tick(e){if(this.leaving>0&&(this.leaving-=e),this.match.over&&this.phase!==`resolucion`)return;if(this.phase!==`casteo`&&this.phase!==`lanzar`)return super.tick(e);this.time+=e;let n=this.match,r=this.pace.window,i=Z(this.el,`.reloj i`);this.phase===`casteo`?(i.style.transform=`scaleX(${Math.max(0,1-this.time/r)})`,this.foeTick(),!n.committed&&(this.locked||this.time>=r)&&(this.locked||(this.cast.enabled=!1,this.cast.fresh([]),this.app.stage.clear(),this.paintChain(),this.say(n.sealed?s(`No llegaste. Te concentrás.`,`Too late. You focus.`):s(`No llegaste. Esperando a ${this.foeName}.`,`Too late. Waiting for ${this.foeName}.`))),n.commit({spell:this.locked?.id??null,breaks:this.breaks})),n.committed&&this.foe.done&&this.enter(`lanzar`)):(i.style.transform=`scaleX(${Math.max(0,1-this.time/Qh)})`,!this.revealed&&(!this.locked||this.wants||this.time>=Qh)&&(this.revealed=!0,n.reveal()),n.act&&this.revealed&&(this.foe.act=n.act,this.foe.spell=n.act.spell?t(n.act.spell):null,this.resolve()))}frame(e,t,n){e.t-this.sentHands>66&&!this.match.over&&this.phase!==`casteo`&&(this.sentHands=e.t,this.match.showHands(e.hands)),super.frame(e,t,n)}paintChain(){if(super.paintChain(),this.phase!==`casteo`||!this.match)return;let e=this.cast.seq.ready?.chain??this.cast.seq.done;for(e.length<this.told&&(this.told=0);this.told<e.length;)this.match.showSeal(this.told,this.told===0?e[0]:null),this.told++;this.breaks>this.mineBroken?(this.mineBroken=this.breaks,this.match.showBreak()):this.breaks||(this.mineBroken=0)}mineBroken=0;score(e,t){let n=this.app.profile,r=n.marcas,i=e===`a`?`ganados`:e===`b`?`perdidos`:`empates`;return n.online[i]++,e===`a`&&(r.vida=Math.max(r.vida,this.st.a.hp),r.turnos=r.turnos?Math.min(r.turnos,t):t),{xp:Ap.online[e===`a`?`win`:e===`b`?`lose`:`draw`],note:``,buttons:`<button class="btn" data-a="otra">${s(`Revancha`,`Rematch`)}</button><button class="btn suave" data-a="salir">${s(`Salir`,`Leave`)}</button>`}}click(e){let t=e.target.closest(`button`)?.dataset.a;t===`otra`?this.match.getReady():t===`salir`&&this.phase!==`final`&&!this.match.over&&this.leaving<=0?(this.leaving=3500,this.say(s(`¿Seguro? Tocá de nuevo para abandonar.`,`Sure? Click again to abandon.`))):super.click(e)}paintReady(){let e=this.el.querySelector(`[data-a="otra"]`);e&&(e.disabled=this.match.mine,e.textContent=this.match.mine?s(`Esperando a ${this.foeName}…`,`Waiting for ${this.foeName}…`):this.match.theirs?s(`${this.foeName} quiere revancha`,`${this.foeName} wants a rematch`):s(`Revancha`,`Rematch`))}cut(e){this.cast.enabled=!1,this.app.sfx.silence(),this.app.stage.lowLife=!1;let t=this.el.querySelector(`[data-a="otra"]`);this.phase===`final`&&t?(t.disabled=!0,t.textContent=e):(this.el.append(mp(`<div class="velo fin"><h2>${s(`Se terminó`,`It's over`)}</h2><p></p><div class="acciones"><button class="btn" data-a="sala">${s(`Otra sala`,`Another room`)}</button><button class="btn suave" data-a="salir">${s(`Menú`,`Menu`)}</button></div></div>`)),Z(this.el,`.velo:last-child p`).textContent=e,this.el.querySelector(`.velo:last-child [data-a="sala"]`).addEventListener(`click`,()=>this.app.go(`sala`)))}canPause(){return!1}key(e){return e===`Escape`?(this.phase===`final`||this.match.over||this.leaving>0?this.app.go(`menu`):(this.leaving=3500,this.say(s(`¿Seguro? Esc de nuevo para abandonar.`,`Sure? Esc again to abandon.`))),!0):e.toLowerCase()===`p`||super.key(e)}leave(){this.match.leave(),super.leave()}},eg=`modulepreload`,tg=function(e,t){return new URL(e,t).href},ng={},rg={},ig=function(e){return e.pathname.endsWith(`.css`)},ag=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},og=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=tg(t,n);let r=s(t),i=ig(r);return ag(ng,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?rg[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:eg,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete rg[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(rg[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},sg=()=>({onMessage:()=>{},onOpen:()=>{},onClose:()=>{}});async function cg(e){let{joinRoom:t}=await og(async()=>{let{joinRoom:e}=await import(`./dist-Csgmfcbx.js`);return{joinRoom:e}},[],import.meta.url),n=t({appId:`spellhands.duelo.v1`,password:e,maxUsers:2,identity:`none`},e),r=n.makeAction(`duelo`),i=null,a=!1,o={...sg(),send:e=>{i&&r.send(JSON.stringify(e),{target:i}).catch(()=>{})},close:()=>{a||(a=!0,n.leave())}};return r.onMessage((e,t)=>{if(!(t.peerId!==i||typeof e!=`string`||e.length>4e3))try{o.onMessage(JSON.parse(e))}catch{}}),n.onPeerJoin(({peerId:e})=>{i||(i=e,o.onOpen())}),n.onPeerLeave(({peerId:e})=>{e===i&&!a&&(a=!0,o.onClose(),n.leave())}),o}function lg(e){let t=new BroadcastChannel(`spellhands-${e}`),n=Math.random().toString(36).slice(2),r=null,i={...sg(),send:e=>t.postMessage({from:n,to:r,m:e}),close:()=>{t.postMessage({from:n,bye:!0}),t.close()}};return t.onmessage=({data:e})=>{e.hi&&!r?(r=e.from,t.postMessage({from:n,hi:!0}),setTimeout(()=>i.onOpen(),30)):e.from===r&&(e.bye?i.onClose():e.to===n&&i.onMessage(e.m))},setTimeout(()=>t.postMessage({from:n,hi:!0}),10),i}var ug=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,Math.round(e))):t,dg=/^[0-9a-f]{64}$/,fg=/^[0-9a-f]{32}$/,pg=e.map(e=>e.id),mg=e=>[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``);async function hg(e,t,n,r){return mg(new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(`${n}|${r}|${e.spell??`-`}|${e.breaks}|${t}`))))}var gg=e=>(typeof e==`string`?e.replace(/[^\p{L}\p{N} _.-]/gu,``).replace(/\s+/g,` `).trim().slice(0,16):``)||s(`Sin nombre`,`Nameless`);function _g(e){let t=e&&typeof e==`object`?e:{};return{name:gg(t.name),level:ug(t.level,1,999),spells:Array.isArray(t.spells)?pg.filter(e=>t.spells.includes(e)):[],all:t.all===!0,calm:t.calm===!0,host:t.host===!0,skin:typeof t.skin==`string`&&/^[a-z]{2,12}$/.test(t.skin)?t.skin:`hueso`}}var vg=e=>e.slice(0,2).flatMap(e=>[e.side===`izq`?0:1,...e.pts.flatMap(e=>[e.x,e.y,e.z].map(e=>Math.round(e*1e3)))]);function yg(e){return!Array.isArray(e)||e.length%64||e.length>128?[]:Array.from({length:e.length/64},(t,n)=>{let r=t=>ug(e[n*64+1+t],-3e3,3e3)/1e3,i=Array.from({length:21},(e,t)=>({x:r(t*3),y:r(t*3+1),z:r(t*3+2)}));return{pts:i,world:i,side:e[n*64]?`der`:`izq`}})}var bg=class{link;me;now;foe=null;n=0;mine=!1;theirs=!1;signs=[];breaks=0;sealed=!1;act=null;over=!1;on;turn=0;foeTurn=0;hash=``;mySeal=null;sent=!1;want=!1;later=[];last=0;beat;states=new Map;constructor(e,t,n,r=()=>performance.now()){this.link=e,this.me=t,this.now=r,this.on=n,e.onMessage=e=>void this.read(e),e.onOpen=()=>{this.last=this.now(),this.say({k:`hola`,v:2,c:this.me})},e.onClose=()=>this.finish(`corte`),this.last=1/0,this.beat=setInterval(()=>{this.foe&&(this.say({k:`pulso`}),this.now()-this.last>12e3&&this.finish(`corte`))},2e3)}set events(e){this.on=e}get rules(){return{all:(this.me.host?this.me:this.foe).all,calm:this.me.calm||!!this.foe?.calm}}get mySpells(){return this.rules.all?pg:this.me.spells}get foeSpells(){return this.rules.all?pg:this.foe.spells}say(e){this.over||this.link.send(e)}getReady(){this.mine||(this.mine=!0,this.say({k:`listo`,n:this.n+1}),this.on.ready(),this.tryStart())}tryStart(){this.mine&&this.theirs&&(this.n++,this.mine=this.theirs=!1,this.turn=this.foeTurn=0,this.states.clear(),this.reset(),this.on.start(),this.drain())}reset(){this.signs=[],this.breaks=0,this.sealed=!1,this.act=null,this.hash=``,this.mySeal=null,this.sent=this.want=!1}arrive(e){if(this.turn===e.turn)return;this.turn=e.turn,this.reset();let t=[e.a.hp,e.a.mana,e.b.hp,e.b.mana];this.states.set(this.turn,t),this.say({k:`turno`,n:this.n,t:this.turn,e:t}),this.drain()}get open(){return this.foeTurn>=this.turn}showSeal(e,t){this.say({k:`sello`,n:this.n,t:this.turn,i:e,s:t})}showBreak(){this.say({k:`rota`,n:this.n,t:this.turn})}showHands(e){this.say({k:`manos`,d:vg(e)})}async commit(e){if(this.mySeal)return;let t=mg(crypto.getRandomValues(new Uint8Array(16))),n=this.n,r=this.turn;this.mySeal={a:{spell:e.spell,breaks:ug(e.breaks,0,20)},sal:t};let i=await hg(this.mySeal.a,t,n,r);n===this.n&&r===this.turn&&(this.sent=!0,this.say({k:`cierra`,n,t:r,h:i}),this.tryReveal())}get committed(){return!!this.mySeal}reveal(){this.want=!0,this.tryReveal()}tryReveal(){this.want&&this.sealed&&this.sent&&this.mySeal&&(this.want=!1,this.say({k:`abre`,n:this.n,t:this.turn,a:this.mySeal.a,sal:this.mySeal.sal}))}drain(){let e=this.later;this.later=[];for(let t of e)this.read(t)}async read(e){if(!this.over&&e&&typeof e==`object`){switch(this.last=this.now(),e.k){case`hola`:return this.foe?void 0:e.v===2?(this.foe=_g(e.c),this.foe.host===this.me.host&&(this.me.host=JSON.stringify(this.me)>JSON.stringify(this.foe)),this.on.met(this.foe)):this.finish(`version`);case`chau`:return this.finish(`se-fue`);case`pulso`:return;case`manos`:return this.on.hands(yg(e.d));case`listo`:e.n===this.n+1?(this.theirs=!0,this.on.ready(),this.tryStart()):e.n===this.n+2&&this.later.push(e);return}if(this.foe&&typeof e.n==`number`&&typeof e.t==`number`){if(e.n===this.n+1||e.n===this.n&&e.t>this.turn&&e.k!==`turno`)this.later.length<60&&this.later.push(e);else if(e.n===this.n){if(e.k===`turno`){if(e.t>this.turn+1)return;if(e.t>this.turn){this.later.length<60&&this.later.push(e),this.foeTurn=Math.max(this.foeTurn,e.t-1);return}let t=this.states.get(e.t),n=Array.isArray(e.e)?e.e:[];if(t&&(t[0]!==n[2]||t[1]!==n[3]||t[2]!==n[0]||t[3]!==n[1]))return this.finish(`desfase`);this.foeTurn=Math.max(this.foeTurn,e.t)}else if(e.t===this.turn){if(e.k===`sello`)!this.sealed&&this.signs.length<40&&this.signs.push({i:ug(e.i,0,3),seal:wd.includes(e.s)?e.s:null});else if(e.k===`rota`)this.sealed||this.breaks++;else if(e.k===`cierra`)!this.sealed&&typeof e.h==`string`&&dg.test(e.h)&&(this.sealed=!0,this.hash=e.h,this.tryReveal());else if(e.k===`abre`){if(!this.sealed||this.act)return;let t={spell:pg.includes(e.a?.spell)?e.a.spell:null,breaks:ug(e.a?.breaks,0,20)},n=typeof e.sal==`string`&&fg.test(e.sal)&&await hg(t,e.sal,e.n,e.t)===this.hash&&(!t.spell||this.foeSpells.includes(t.spell));if(e.n!==this.n||e.t!==this.turn)return;if(!n)return this.finish(`trampa`);this.act=t}}}}}}finish(e){this.over||(this.over=!0,clearInterval(this.beat),this.link.close(),this.on.end(e))}leave(){this.over||(this.say({k:`chau`}),this.over=!0,clearInterval(this.beat),setTimeout(()=>this.link.close(),300))}};function xg(e=()=>crypto.getRandomValues(new Uint32Array(1))[0]/2**32){let t=[];for(;t.length<5;){let n=wd[Math.floor(e()*wd.length)];n!==t[t.length-1]&&t.push(n)}return t}var Sg={skull:`calavera`,horns:`cuernos`,eye:`ojo`,raven:`cuervo`,crown:`corona`,moon:`luna`,serpent:`serpiente`,claw:`garra`},Cg=e=>(e.toLowerCase().match(/[a-záéíóú]+/g)??[]).map(e=>Sg[e]??e).filter(e=>wd.includes(e)).slice(0,5),wg=650,Tg=new URLSearchParams(location.search).has(`local`),Eg=class{app;el;step=`elegir`;code=[];match=null;host=!1;handed=!1;hold=0;last=null;fresh=!0;slow=0;tries=0;constructor(e,t){this.app=e;let n=e.options;this.el=mp(`<section class="sala lamina"><div class="tabla">
      <h2>${s(`Contra un amigo`,`Against a friend`)}</h2>
      <label class="placa"><span>${s(`Tu nombre`,`Your name`)}</span><input name="nombre" maxlength="16" autocomplete="off" spellcheck="false" placeholder="${s(`Sin nombre`,`Nameless`)}"></label>
      <div class="cuerpo"></div>
      <p class="estado" role="status"></p>
      <div class="acciones"></div>
    </div><button class="atras" data-a="atras"><kbd aria-hidden="true">Esc</kbd>${s(`Volver`,`Back`)}</button></section>`);let r=Z(this.el,`[name=nombre]`);r.value=n.name,r.addEventListener(`input`,()=>e.setOption(`name`,r.value.trim()?gg(r.value):``)),this.el.addEventListener(`click`,e=>this.click(e)),this.el.addEventListener(`input`,e=>{let t=e.target;if(t.name===`codigo`){let e=Cg(t.value);e.length&&(this.code=e,this.paintCode(),e.length===5&&this.join())}}),e.stage.face(`rival`),t?.length===5?(this.code=t,this.join()):this.show(`elegir`)}say(e,t=!1){let n=Z(this.el,`.estado`);n.textContent=e,n.classList.toggle(`mal`,t)}buttons(e){Z(this.el,`.acciones`).innerHTML=e.map(([e,t,n])=>`<button class="btn ${n?``:`suave`}" data-a="${e}">${t}</button>`).join(``)}show(e){this.step=e;let t=Z(this.el,`.cuerpo`),n=this.app.options;this.el.dataset.paso=e,this.say(``),e===`elegir`&&(this.code=[],t.innerHTML=`<div class="puertas">
          <button class="puerta" data-a="crear">${Kf(`corona`)}<b>${s(`Crear sala`,`Create room`)}</b><small>${s(`Le pasás el código`,`You send them the code`)}</small></button>
          <button class="puerta" data-a="entrar">${Kf(`ojo`)}<b>${s(`Tengo un código`,`I have a code`)}</b><small>${s(`Cinco sellos`,`Five seals`)}</small></button></div>
        <div class="fila-op elegido" data-a="todos"><span class="nombre">${s(`Spells en tu sala`,`Spells in your room`)}</span><span class="valor"><b>◂</b><span>${n.allSpells?s(`Los nueve`,`All nine`):s(`Los que sepa cada uno`,`Whatever each one knows`)}</span><b>▸</b></span></div>`,this.buttons([])),e===`entrar`&&(t.innerHTML=`<ol class="codigo"></ol>
        <div class="teclas">${wd.map(e=>`<button data-s="${e}" title="${X[e]}">${Kf(e)}</button>`).join(``)}</div>
        <label class="placa chica"><span>${s(`O pegalo`,`Or paste it`)}</span><input name="codigo" autocomplete="off" spellcheck="false" placeholder="${s(`cuervo luna garra ojo corona`,`raven moon claw eye crown`)}"></label>`,this.buttons([[`borrar`,s(`Borrar el último`,`Delete the last one`)]]),this.fresh=!1,this.paintCode()),e===`esperar`&&(t.innerHTML=`<ol class="codigo lleno"></ol>`,this.buttons(this.host?[[`copiar`,s(`Copiar código`,`Copy code`),!0]]:[]),this.paintCode(),this.say(this.host?s(`Esperando a que entre…`,`Waiting for them to join…`):s(`Conectando…`,`Connecting…`)),this.slow=0),e===`juntos`&&(t.innerHTML=`<ul class="mesa"></ul><p class="como reglas-sala"></p>`,this.paintTable()),e===`roto`&&this.buttons([[`reintentar`,s(`Probar de nuevo`,`Try again`),!0]])}paintCode(){let e=this.el.querySelector(`.codigo`);e&&(e.innerHTML=Array.from({length:5},(e,t)=>{let n=this.code[t];return`<li class="${n?`hay`:t===this.code.length?`sigue`:``}">${n?Kf(n):`<i></i>`}<span>${n?X[n]:``}</span></li>`}).join(``))}paintTable(){let e=this.match,t=e.foe,n=Z(this.el,`.mesa`),r=e.me;n.replaceChildren(...[[r,e.mine,s(`Vos`,`You`)],[t,e.theirs,s(`Rival`,`Rival`)]].map(([e,t,n])=>{let r=mp(`<li class="${t?`listo`:``}"><small>${n}</small><b></b><span>${s(`Nivel`,`Level`)} ${e.level}</span><em>${t?s(`Listo`,`Ready`):s(`Preparándose…`,`Getting ready…`)}</em></li>`);return Z(r,`b`).textContent=e.name,r}));let i=e.rules;Z(this.el,`.reglas-sala`).textContent=`${i.all?s(`Los nueve spells para los dos.`,`All nine spells for both.`):s(`Cada uno con lo suyo: vos ${e.mySpells.length}, ${t.name} ${e.foeSpells.length}.`,`Each with their own: you ${e.mySpells.length}, ${t.name} ${e.foeSpells.length}.`)} ${i.calm?s(`Ritmo tranquilo: 14 segundos por turno.`,`Calm pace: 14 seconds per turn.`):s(`10 segundos por turno.`,`10 seconds per turn.`)}`,this.buttons(e.mine?[]:[[`listo`,e.theirs?s(`Listo. A pelear`,`Ready. Let's fight`):s(`Estoy listo`,`I'm ready`),!0]]),this.say(e.mine?s(`Esperando a ${t.name}…`,`Waiting for ${t.name}…`):e.theirs?s(`${t.name} ya está listo.`,`${t.name} is ready.`):``)}async join(){let e=this.app,t={name:e.options.name||s(`Sin nombre`,`Nameless`),level:kp(e.profile.xp).level,spells:[...e.profile.desbloqueados],all:e.options.allSpells,calm:e.options.pace===`tranquilo`,host:this.host,skin:e.options.skin},n=this.code.join(`-`),r=++this.tries;this.show(`esperar`);try{let i=Tg?lg(n):await cg(n);if(r!==this.tries){i.close();return}this.match=new bg(i,t,{met:t=>{e.sfx.learned(),e.stage.foe(d[0],{skin:bh(t.skin)}),this.show(`juntos`)},ready:()=>{this.step===`juntos`&&this.paintTable()},start:()=>{this.handed=!0,e.go(`online`,{match:this.match})},hands:t=>e.stage.rival.puppet(t,performance.now()),end:e=>{let t=this.match?.foe?.name??s(`el otro`,`the other player`);this.match=null,this.show(`roto`),this.say(Zh[e](t),!0)}})}catch(e){this.show(`roto`),this.say(s(`No pude conectarme: ${e.message}`,`Couldn't connect: ${e.message}`),!0)}}drop(){this.tries++,this.match?.leave(),this.match=null}click(e){let t=e.target.closest(`button, [data-a]`);if(!t)return;if(t.dataset.s){this.add(t.dataset.s);return}let n=t.dataset.a;n===`crear`&&(this.host=!0,this.code=xg(),this.join()),n===`entrar`&&(this.host=!1,this.code=[],this.show(`entrar`)),n===`borrar`&&(this.code.pop(),this.paintCode()),(n===`inicio`||n===`salir`)&&(this.drop(),this.show(`elegir`)),n===`reintentar`&&(this.drop(),this.join()),n===`atras`&&this.key(`Escape`),n===`todos`&&(this.app.sfx.tick(),this.app.setOption(`allSpells`,!this.app.options.allSpells),Z(this.el,`[data-a="todos"] .valor span`).textContent=this.app.options.allSpells?s(`Los nueve`,`All nine`):s(`Los que sepa cada uno`,`Whatever each one knows`)),n===`listo`&&this.match?.getReady(),n===`copiar`&&navigator.clipboard?.writeText(this.code.map(e=>X[e].toLowerCase()).join(` `)).then(()=>{t.textContent=s(`Copiado`,`Copied`)},()=>this.say(this.code.join(` `)))}add(e){this.code.length>=5||(this.code.push(e),this.paintCode(),this.app.sfx.seal(this.code.length-1),this.app.stage.sealOk(e),this.code.length===5&&this.join())}tick(e){this.step===`esperar`&&(this.slow+=e,this.slow>2e4&&this.slow-e<=2e4&&this.say(this.host?s(`Todavía nadie. El código tiene que ser idéntico, y tu amigo tiene que dejar abierta esta pantalla.`,`Nobody yet. The code has to be identical, and your friend has to keep this screen open.`):s(`No encuentro la sala. Revisá el código con tu amigo, y que la tenga abierta. Algunas redes de trabajo o datos móviles bloquean esta conexión.`,`I can't find the room. Check the code with your friend, and make sure they keep it open. Some work networks or mobile data block this connection.`)))}sent=0;frame(e,t,n){this.step===`juntos`&&this.match&&e.t-this.sent>66&&(this.sent=e.t,this.match.showHands(e.hands)),this.step===`entrar`&&(t.seal?(this.hold=t.seal===this.last?this.hold+n:0,this.last=t.seal,this.hold>wg&&this.fresh!==!1&&this.code[this.code.length-1]!==t.seal&&(this.add(t.seal),this.hold=0)):(this.hold=0,this.last=null,this.fresh=!0))}key(e){return e===`Escape`&&(this.step===`elegir`?this.app.go(`duelo`):(this.drop(),this.show(`elegir`)),!0)}leave(){this.handed||(this.drop(),this.app.stage.face(`muneco`))}},Dg=4,Og={"veloz-lanza-ignea":`cuernos`,"veloz-cadena-tormenta":`cuervo`,"veloz-cataclismo":`calavera`,racha:`serpiente`,rafaga:`garra`,grimorio:`ojo`,contrarreloj:`luna`,espejos:`corona`,cortes:`calavera`,choques:`cuernos`,entero:`luna`,fulminante:`garra`};function kg(e,t){return`<svg viewBox="0 0 200 200" class="circulo" aria-hidden="true">
    <circle class="surco" cx="100" cy="100" r="70"/><circle class="surco fino" cx="100" cy="100" r="97"/>
    <circle class="arco" cx="100" cy="100" r="70" pathLength="1" style="stroke-dasharray:${t} 1"/>
    <g class="runas">${wd.map((e,n)=>{let r=n/wd.length*Math.PI*2-Math.PI/2,i=100+Math.cos(r)*86,a=100+Math.sin(r)*86;return`<path class="${n/wd.length<t?`viva`:``}" d="${Wf[e]}" transform="translate(${i-8} ${a-8}) scale(${16/48})"/>`}).join(``)}</g>
    <text x="100" y="84" class="nv">${s(`Nivel`,`Level`)}</text><text x="100" y="128" class="num">${e}</text></svg>`}var Ag=class{app;el;demo=!1;tab=`medallas`;at=0;sim=new zf;t=0;trying=0;constructor(e){this.app=e;let n=e.profile,r=kp(n.xp),i=Zp(n),a=Object.values(n.lanzados).reduce((e,t)=>e+t,0),o=Object.values(n.rivales).reduce((e,t)=>e+t.ganados,0)+n.online.ganados,c=Fp.filter(e=>Math.max(n.medallas[e.id]??0,Rp(e,n))>0).length,l=d.map((e,t)=>qp(n,t)?`<li style="--acento:${e.css}">${Kf(`calavera`)}<span>${e.name}</span><b>${n.rivales[e.id].ganados}<i>·</i>${n.rivales[e.id].perdidos}</b></li>`:`<li class="cerrado">${Kf(`calavera`)}<span>${s(`Sin descubrir`,`Undiscovered`)}</span><b></b></li>`).join(``);this.el=mp(`<section class="perfil lamina">
      <div class="ficha tabla">
        ${kg(r.level,r.into/r.need)}
        <p class="falta">${r.into} / ${r.need}</p>
        <ul class="epitafio"><li><b>${o}</b> ${o===1?s(`duelo ganado`,`duel won`):s(`duelos ganados`,`duels won`)}</li><li><b>${a}</b> ${s(`spells lanzados`,`spells cast`)}</li><li><b>${c}</b> ${s(`de ${Fp.length} medallas`,`of ${Fp.length} medals`)}</li>
        ${i?`<li>${s(`Prefiere`,`Favors`)} <b style="color:${om(i).css}">${t(i).name}</b></li>`:``}</ul>
        <ul class="record">${l}<li class="amigos">${Kf(`cuernos`)}<span>${s(`Amigos`,`Friends`)}</span><b>${n.online.ganados}<i>–</i>${n.online.perdidos}</b></li></ul>
      </div>
      <div class="vitrina">
        <div class="solapas" role="tablist"><button role="tab" data-t="medallas">${s(`Medallas`,`Medals`)}</button><button role="tab" data-t="manos">${s(`Manos`,`Hands`)}</button></div>
        <div class="insignias"></div>
        <div class="detalle" aria-live="polite"></div>
      </div>
      <button class="atras" data-a="menu"><kbd aria-hidden="true">Esc</kbd>${s(`Volver`,`Back`)}</button>
    </section>`),this.sim.onFrame=t=>e.stage.feed(t),this.el.addEventListener(`click`,t=>{let n=t.target.closest(`button`);n&&(n.dataset.a&&e.go(`menu`),n.dataset.t&&this.switch(n.dataset.t),n.dataset.n&&(this.pick(+n.dataset.n,!0),this.tab===`manos`&&this.wear()))}),this.el.addEventListener(`pointerover`,e=>{let t=e.target.closest(`[data-n]`);t&&this.pick(+t.dataset.n)}),this.show()}get count(){return this.tab===`manos`?yh.length:Fp.length}switch(e){e!==this.tab&&(this.app.sfx.tick(),this.tab=e,this.at=e===`manos`?Math.max(0,yh.findIndex(e=>e.id===this.app.options.skin)):0,this.show())}show(){let e=this.app.profile,t=this.app.stage,n=this.tab===`manos`;this.demo=n,this.el.dataset.tab=this.tab,t.shift=n&&innerWidth>900?.36:0,t.look(n?{z:.4,pitch:-.1}:{}),this.el.querySelectorAll(`[data-t]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.t===this.tab))),Z(this.el,`.insignias`).innerHTML=n?yh.map((t,n)=>`<button data-n="${n}" class="mano ${Jp(e,t.id)?``:`cerrado`} ${this.app.options.skin===t.id?`puesta`:``}" style="--a:#${t.light.getHexString()};--b:#${t.dark.getHexString()};--c:#${t.vein.clone().multiplyScalar(.6).getHexString()}" aria-label="${t.name}"><i></i></button>`).join(``):Fp.map((t,n)=>{let r=Math.max(e.medallas[t.id]??0,Rp(t,e));return`<button data-n="${n}" class="medalla ${Ip[r]||`sin`}" aria-label="${t.name}"><span class="sello">${Kf(Og[t.id]??`ojo`)}</span><span class="tres">${[1,2,3].map(e=>`<i class="${e<=r?`si`:``}"></i>`).join(``)}</span></button>`}).join(``),this.pick(Math.min(this.at,this.count-1),!0)}pick(e,t=!1){if(e===this.at&&!t)return;t||this.app.sfx.tick(),this.at=e,this.el.querySelectorAll(`[data-n]`).forEach((t,n)=>t.classList.toggle(`elegido`,n===e));let n=this.app.profile,r=Z(this.el,`.detalle`);if(this.tab===`manos`){let t=yh[e],i=Jp(n,t.id),a=this.app.options.skin===t.id;r.innerHTML=`<b>${t.name}</b><p>${a?s(`Puestas.`,`Equipped.`):i?s(`Enter o clic para ponértelas.`,`Enter or click to wear them.`):t.how}</p>`,i||this.peek(t.id);return}let i=Fp[e],a=Math.max(n.medallas[i.id]??0,Rp(i,n)),o=i.value(n);r.innerHTML=`<b>${i.name}</b><p>${a<3?i.text(i.goals[a]):s(`Oro.`,`Gold.`)}</p>${o===null?``:`<small>${s(`Tu marca`,`Your best`)}: ${i.show(o)}</small>`}`}wear(){let e=yh[this.at];Jp(this.app.profile,e.id)?(this.app.sfx.seal(1),this.app.setOption(`skin`,e.id),this.trying=0,this.show()):this.peek(e.id)}peek(e){for(let t of this.app.stage.hands.hands)t.skin(bh(e));this.trying=4e3}frame(){}tick(e){if(this.trying>0&&(this.trying-=e)<=0&&this.app.wear(),!this.demo)return;let t=performance.now();this.t+=e,this.sim.set(wd[Math.floor(this.t/1900)%wd.length],t),this.sim.tick(t)}key(e){let t=this.count;if(e===`Escape`)return this.app.go(`menu`),!0;if(e===`Tab`||e.toLowerCase()===`q`||e.toLowerCase()===`e`)return this.switch(this.tab===`manos`?`medallas`:`manos`),!0;let n=e===`ArrowRight`?1:e===`ArrowLeft`?-1:e===`ArrowDown`?Dg:e===`ArrowUp`?-4:0;return n?(this.pick(Math.max(0,Math.min(t-1,this.at+n))),!0):e===`Enter`&&this.tab===`manos`&&(this.wear(),!0)}leave(){this.app.wear(),this.app.stage.shift=0,this.app.stage.look({})}},jg=class{app;back;el;rows;at=0;sure=0;constructor(e,t){this.app=e,this.back=t;let n=!!e.video;this.rows=[{group:s(`Sonido`,`Sound`),label:s(`Volumen`,`Volume`),kind:`nivel`,key:`volume`,min:0,max:1,step:.1,ends:[``,``]},{group:s(`Sonido`,`Sound`),label:s(`Silencio`,`Mute`),kind:`elige`,key:`muted`,values:[[!1,s(`No`,`No`)],[!0,s(`Sí`,`Yes`)]]},...n?[{group:s(`Pantalla`,`Display`),label:s(`Vista`,`View`),kind:`elige`,key:`view`,values:[[`primera`,s(`Primera persona`,`First person`)],[`espejo`,s(`Espejo`,`Mirror`)]]}]:[],{group:s(`Pantalla`,`Display`),label:s(`Pantalla completa`,`Fullscreen`),kind:`elige`,key:`full`,values:[[!0,s(`Sí`,`Yes`)],[!1,s(`No`,`No`)]]},{group:s(`Pantalla`,`Display`),label:s(`Espejo chico`,`Small mirror`),kind:`elige`,key:`mirror`,values:[[!0,s(`Se ve`,`Shown`)],[!1,s(`Oculto`,`Hidden`)]]},{group:s(`Pantalla`,`Display`),label:s(`Destellos`,`Flashes`),kind:`elige`,key:`soft`,values:[[!1,s(`Fuertes`,`Strong`)],[!0,s(`Suaves`,`Soft`)]]},{group:s(`Pantalla`,`Display`),label:s(`Calidad`,`Quality`),kind:`elige`,key:`quality`,values:[[`auto`,s(`Automática`,`Automatic`)],[`alta`,s(`Alta`,`High`)],[`baja`,s(`Liviana`,`Light`)]]},{group:s(`Duelo`,`Duel`),label:s(`Ritmo`,`Pace`),kind:`elige`,key:`pace`,values:[[`agil`,s(`Ágil`,`Brisk`)],[`tranquilo`,s(`Tranquilo`,`Calm`)]]},{group:s(`Duelo`,`Duel`),label:s(`Primer sello del rival`,`Rival's first seal`),kind:`elige`,key:`peek`,values:[[!0,s(`Se ve`,`Shown`)],[!1,s(`Oculto`,`Hidden`)]]},{group:s(`Sellos`,`Seals`),label:s(`Lectura`,`Reading`),kind:`nivel`,key:`strict`,min:.8,max:1.2,step:.05,ends:[s(`Exigente`,`Strict`),s(`Permisiva`,`Lenient`)]},...n?[{group:s(`Sellos`,`Seals`),label:s(`Grabar los sellos de nuevo`,`Record the seals again`),kind:`accion`,run:()=>e.go(`calibracion`)},{group:s(`Sellos`,`Seals`),label:s(`Medir sellos`,`Measure seals`),kind:`accion`,run:()=>e.go(`medir`)}]:[],{group:s(`Idioma`,`Language`),label:s(`Jugar en inglés · English`,`Play in Spanish · Español`),kind:`accion`,run:()=>l(o?`es`:`en`)},{group:s(`Progreso`,`Progress`),label:s(`Borrar mi progreso`,`Erase my progress`),kind:`accion`,run:()=>this.wipe()}];let r=``;this.el=mp(`<div class="ajustes" role="menu">${this.rows.map((e,t)=>`${e.group===r?``:`<h4>${r=e.group}</h4>`}<div class="fila-op ${e.kind}" data-i="${t}" role="menuitem"><span class="nombre">${e.label}</span>${e.kind===`accion`?``:`<span class="valor"></span>`}</div>`).join(``)}</div>`),this.el.addEventListener(`pointerover`,e=>{let t=e.target.closest(`[data-i]`);t&&this.select(+t.dataset.i,!1)}),this.el.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-i]`);if(!n)return;let r=+n.dataset.i,i=this.rows[r];this.select(r,!1);let a=t.closest(`[data-p]`),o=t.closest(`[data-d]`);a&&i.kind===`nivel`?this.set(i,i.min+ +a.dataset.p*i.step):o?this.change(+o.dataset.d):this.change(1,!0)}),this.paint(),this.select(0,!1)}get o(){return this.app.options}select(e,t=!0){e!==this.at&&t&&this.app.sfx.tick(),this.at=e,this.el.querySelectorAll(`[data-i]`).forEach((t,n)=>t.classList.toggle(`elegido`,n===e)),t&&this.el.querySelector(`.elegido`)?.scrollIntoView({block:`nearest`})}set(e,t){e.kind===`nivel`&&(t=Math.round(Math.max(e.min,Math.min(e.max,t))*100)/100),t!==this.o[e.key]&&(this.app.setOption(e.key,t),e.key===`volume`||e.key===`muted`?this.app.sfx.good():this.app.sfx.tick(),this.paint())}change(e,t=!1){let n=this.rows[this.at];if(n.kind===`accion`){(e>0||t)&&n.run();return}if(n.kind===`nivel`){this.set(n,this.o[n.key]+e*n.step);return}let r=n.values.findIndex(([e])=>e===this.o[n.key]),i=n.values.length,a=t?(r+e+i)%i:Math.max(0,Math.min(i-1,r+e));this.set(n,n.values[a][0])}wipe(){let e=this.el.querySelector(`[data-i="${this.rows.length-1}"] .nombre`);performance.now()-this.sure<4e3?(this.app.resetProfile(),this.app.sfx.spell(`quiebre`),this.sure=0,e.textContent=s(`Progreso borrado`,`Progress erased`)):(this.sure=performance.now(),this.app.sfx.tick(),e.textContent=s(`¿Seguro? Otra vez para borrar todo`,`Sure? Once more to erase everything`),setTimeout(()=>{performance.now()-this.sure>=3900&&(e.textContent=s(`Borrar mi progreso`,`Erase my progress`))},4e3))}paint(){this.rows.forEach((e,t)=>{if(e.kind===`accion`)return;let n=this.el.querySelector(`[data-i="${t}"] .valor`);if(e.kind===`nivel`){let t=Math.round((e.max-e.min)/e.step),r=Math.round((this.o[e.key]-e.min)/e.step),i=e.key===`volume`;n.innerHTML=`${e.ends[0]?`<small>${e.ends[0]}</small>`:``}<span class="${i?`velas`:`pips`}">${Array.from({length:t+1},(e,t)=>i&&!t?``:`<i data-p="${t}" class="${t<=r?`si`:``}${t===r?` tope`:``}"></i>`).join(``)}</span>${e.ends[1]?`<small>${e.ends[1]}</small>`:``}`}else{let t=e.values.findIndex(([t])=>t===this.o[e.key]);n.innerHTML=`<b data-d="-1" class="${t<=0?`tope`:``}">◂</b><span>${e.values[t]?.[1]??``}</span><b data-d="1" class="${t>=e.values.length-1?`tope`:``}">▸</b>`}})}key(e){let t=this.rows.length;return e===`ArrowDown`||e===`ArrowUp`?(this.select((this.at+(e===`ArrowDown`?1:t-1))%t),!0):e===`ArrowLeft`||e===`ArrowRight`?(this.rows[this.at].kind!==`accion`&&this.change(e===`ArrowRight`?1:-1),!0):e===`Enter`||e===` `?(this.change(1,!0),!0):e===`Escape`&&(this.back(),!0)}},Mg=class{el;panel;constructor(e){this.panel=new jg(e,()=>e.go(`menu`)),this.el=mp(`<section class="opciones lamina"><div class="tabla con-opciones"><h2>${s(`Opciones`,`Options`)}</h2></div></section>`);let t=mp(`<button class="atras" data-a="menu"><kbd aria-hidden="true">Esc</kbd>${s(`Volver`,`Back`)}</button>`);this.el.querySelector(`.tabla`).append(this.panel.el,t),t.addEventListener(`click`,()=>e.go(`menu`))}frame(){}key(e){return this.panel.key(e)}},Ng=class{app;el;cast;known;pick;shown=``;rows=new Map;clear=0;constructor(t,n){this.app=t;let r=t.profile.desbloqueados;this.known=e.filter(e=>r.includes(e.id)),this.pick=this.known.find(e=>e.id===n)??this.known[0],this.cast=new Eh(t,this.known,{change:()=>this.paint(),ready:(e,n)=>{let r=t.profile.mejor[e.id],i=t.bestTime(e.id,n);this.say(s(`¡Lanzá! Cadena en ${hp(n/1e3)} s${i&&r?`, tu mejor marca`:``}`,`Release! Chain in ${hp(n/1e3)} s${i&&r?`, your best yet`:``}`))},broken:e=>this.say(s(`Cadena rota: hiciste ${X[e]}`,`Chain broken: you made ${X[e]}`),1700),ignored:e=>this.say(s(`${X[e]} no abre ningún spell tuyo`,`${X[e]} doesn't open any of your spells`),2200),released:e=>{this.pick=e,this.say(``),this.shown=``}}),this.el=mp(`<section class="santuario">
      <nav class="spells" aria-label="Spells">${e.map(e=>{let t=r.includes(e.id);return`<button data-s="${e.id}" class="${t?``:`cerrado`}" style="--acento:${om(e.id).css}" title="${e.text}">
          <img class="ico" src="grimorio/${e.id}.jpg" alt=""><b>${e.name}</b><span class="mini">${e.chain.map(e=>Kf(e)).join(``)}</span>${t?``:`<em>${f(e.id)?.name??``}</em>`}</button>`}).join(``)}</nav>
      <header class="hechizo"><h2></h2><p class="texto"></p><p class="estado" role="status"></p></header>
      <aside class="guia"><canvas></canvas><h3></h3><p></p></aside>
    </section>`);for(let e of this.el.querySelectorAll(`.spells button`))this.rows.set(e.dataset.s,e);this.el.addEventListener(`click`,t=>{let n=t.target.closest(`.spells button`);if(!n)return;n.blur();let i=e.find(e=>e.id===n.dataset.s);r.includes(i.id)?(this.pick=i,this.paint()):this.say(s(`${i.name} te lo deja ${f(i.id)?.name??`un jefe`} cuando lo vencés.`,`${c(f(i.id)?.name??`A boss`)} grants ${i.name} when you defeat them.`),2600)}),requestAnimationFrame(()=>this.paint())}say(e,t=0){Z(this.el,`.estado`).textContent=e,clearTimeout(this.clear),t&&(this.clear=window.setTimeout(()=>this.say(this.cast.seq.ready?s(`¡Lanzá!`,`Release!`):``),t))}paint(){let t=this.cast.seq,n=t.ready?[t.ready]:t.options,r=n.includes(this.pick)?this.pick:n[0]??this.pick,i=t.done.length>0;for(let a of e){let e=this.rows.get(a.id),o=n.includes(a);e.classList.toggle(`posible`,i&&o),e.classList.toggle(`apagado`,i&&!o),e.classList.toggle(`elegido`,a===r),e.querySelectorAll(`.runa`).forEach((e,n)=>e.classList.toggle(`hecha`,i&&o&&n<t.done.length))}this.el.classList.toggle(`cargado`,!!t.ready),this.el.style.setProperty(`--acento`,i&&n.length>1?``:om(r.id).css),Z(this.el,`h2`).textContent=r.name,Z(this.el,`.texto`).textContent=r.text;let a=t.ready?null:r.chain[t.done.length],o=a??`lanzar`;if(o===this.shown)return;this.shown=o;let c=Z(this.el,`.guia canvas`);a?up(c,a):dp(c,Sf),Z(this.el,`.guia h3`).textContent=a?X[a]:s(`Lanzar`,`Release`),Z(this.el,`.guia p`).textContent=a?Gf[a]:s(`Abrí las manos de golpe, o empujá las palmas hacia la cámara.`,`Snap your hands open, or push your palms toward the camera.`)}frame(e,t,n){this.cast.frame(e,t,n);let r=this.cast.seq,i=r.candidate;for(let e of this.known){let t=i&&r.options.includes(e)&&e.chain[r.done.length]===i;this.rows.get(e.id).style.setProperty(`--hold`,t?String(Math.min(1,r.hold)):`0`)}}pauseItems(){return[[s(`Duelo`,`Duel`),()=>this.app.go(`duelo`)],[s(`Contrarreloj`,`Time Trial`),()=>this.app.go(`contrarreloj`)],[s(`Entrenar sellos`,`Train seals`),()=>this.app.go(`entrenador`)]]}key(e){return e===` `&&!this.app.sim&&this.cast.release(performance.now())}leave(){clearTimeout(this.clear),this.cast.stop()}},Pg=o?[`index finger`,`middle finger`,`ring finger`,`pinky`]:[`índice`,`medio`,`anular`,`meñique`],Fg=(e,[t,n,r,i])=>{let a=e.world;return(Kd(Rd(a[n],a[t]),Rd(a[r],a[n]))+Kd(Rd(a[r],a[n]),Rd(a[i],a[r])))/2.4};function Ig(e,t){let n=Qd(Cf(bf[e])),r=Qd(t);if(!r.length)return s(`Mostrá las manos a la cámara.`,`Show your hands to the camera.`);if(r.length>n.length)return s(`Sacá una mano de cuadro.`,`Take one hand out of frame.`);if(r.length<n.length)return s(`Veo una sola mano. Separalas y volvé a juntarlas.`,`I only see one hand. Pull them apart and bring them together again.`);let i=[];r.forEach((e,t)=>Ld.forEach((r,a)=>i.push({d:Fg(e,r)-Fg(n[t],r),f:a,h:t})));let a=i.filter(e=>Math.abs(e.d)>.3),o=a.filter(e=>e.d>0),c=a.filter(e=>e.d<0),l=r.length*4;if(o.length>=l*.6)return s(`Abrí más las manos.`,`Open your hands more.`);if(c.length>=l*.6)return s(`Cerrá más los dedos.`,`Curl your fingers more.`);if(r.length===2){let e=e=>(e[1].pts[9].x-e[0].pts[9].x)/((Yd(e[0])+Yd(e[1]))/2),t=e(r)-e(n);if(t>.9)return s(`Juntá más las manos.`,`Bring your hands closer.`);if(t<-.9)return s(`Separá más las manos.`,`Move your hands further apart.`)}let u=a.sort((e,t)=>Math.abs(t.d)-Math.abs(e.d))[0];if(!u)return null;let d=a.filter(e=>e.f===u.f&&Math.sign(e.d)===Math.sign(u.d)).length,f=r.length===2&&d===1?s(` de la mano ${u.h?`derecha`:`izquierda`}`,` of your ${u.h?`right`:`left`} hand`):``;return s(`${u.d>0?`Estirá`:`Doblá`} el ${Pg[u.f]}${f}.`,`${u.d>0?`Straighten`:`Bend`} the ${Pg[u.f]}${f}.`)}var Lg=900,Rg=class{app;el;i=0;held=0;level=0;pause=0;hintT=0;steady=new Hf;done=new Set;constructor(e){this.app=e,this.el=mp(`<section class="santuario entrenador">
      <header class="hechizo"><h2></h2><p class="texto"></p></header>
      <aside class="guia"><canvas></canvas></aside>
      <div class="medidor"><div class="barra"><i></i><u></u></div><p role="status"></p></div>
      <nav class="tira">${wd.map(e=>`<button data-s="${e}">${Kf(e)}<small>${X[e]}</small></button>`).join(``)}</nav>
    </section>`),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.blur(),t.dataset.s&&(this.i=wd.indexOf(t.dataset.s),this.show()))}),requestAnimationFrame(()=>this.show())}get seal(){return wd[this.i]}show(){this.held=0,this.level=0,this.pause=0,Z(this.el,`h2`).textContent=X[this.seal],Z(this.el,`.texto`).textContent=Gf[this.seal],up(Z(this.el,`.guia canvas`),this.seal),this.el.querySelectorAll(`.tira button`).forEach((e,t)=>{e.classList.toggle(`sigue`,t===this.i),e.classList.toggle(`hecho`,this.done.has(e.dataset.s))})}frame(e,t,n){if(this.pause>0){this.pause-=n,this.pause<=0&&(this.i=(this.i+1)%wd.length,this.show());return}let r=t.ranking.find(e=>e.seal===this.seal),i=t.seal===this.seal,a=r&&Number.isFinite(r.dist)?Math.max(0,1-r.dist/(r.limit*2)):0,o=i?Math.max(.52,a):Math.min(.48,a);this.level+=(o-this.level)*Math.min(1,n/90),this.held=i?this.held+n:Math.max(0,this.held-n*2);let c=Z(this.el,`.medidor`);c.style.setProperty(`--nivel`,String(this.level)),c.style.setProperty(`--hold`,String(Math.min(1,this.held/Lg))),c.classList.toggle(`bien`,i),this.app.stage.match(i?1:this.level),this.hintT-=n;let l=Z(this.el,`.medidor p`);i?(l.textContent=s(`Ese es. Sostenelo.`,`That's it. Hold it.`),this.hintT=0):this.hintT<=0&&(this.hintT=450,l.textContent=(t.seal&&t.seal!==this.seal?s(`Eso es ${X[t.seal]}. `,`That's ${X[t.seal]}. `):``)+(Ig(this.seal,this.steady.feed(e))??s(`Casi. Acomodá las manos como en el dibujo.`,`Almost. Shape your hands like the drawing.`))),this.held<Lg||(this.done.add(this.seal),this.pause=900,this.done.size===wd.length&&this.app.milestone(`abecedario`,Ap.alphabet),this.app.learn(this.seal,t),this.app.sfx.seal(this.done.size%4),this.app.stage.sealOk(this.seal),l.textContent=this.done.size===wd.length?s(`Los ocho. Ya tenés todo el abecedario.`,`All eight. You know the whole alphabet now.`):s(`Bien.`,`Good.`),this.el.querySelector(`[data-s="${this.seal}"]`)?.classList.add(`hecho`))}pauseItems(){return[[s(`Volver al Santuario`,`Back to the Sanctuary`),()=>this.app.go(`santuario`)]]}key(e){return e===`Escape`&&(this.app.go(`santuario`),!0)}leave(){this.app.stage.match(null),this.app.stage.clear()}},zg=45e3,Bg=class{spells;rnd;points=0;casts=0;top=0;run=0;last=null;constructor(e,t=Math.random){this.spells=e,this.rnd=t}get mult(){return this.run>=7?3:this.run>=3?2:1}next(){let e=this.spells.filter(e=>e!==this.last);return this.last=e[Math.floor(this.rnd()*e.length)]??this.spells[0]}hit(e){let t=e.chain.length*10*this.mult;return this.points+=t,this.casts++,this.top=Math.max(this.top,++this.run),t}miss(){this.run=0}},Vg=e=>Math.min(40,Math.floor(e/12)),Hg=class{app;el;cast;run;now;left=zg;going=!1;over=!1;timer=0;shown=``;constructor(t){this.app=t;let n=e.filter(e=>t.profile.desbloqueados.includes(e.id));this.run=new Bg(n),this.now=this.run.next(),this.cast=new Eh(t,[this.now],{change:()=>{this.cast.seq.done.length&&(this.going=!0),this.paint()},ready:(e,n)=>{t.bestTime(e.id,n),this.say(s(`¡Lanzá!`,`Release!`))},broken:e=>{this.run.miss(),this.say(s(`Hiciste ${X[e]}. Se cortó el combo.`,`You made ${X[e]}. Combo broken.`)),this.score()},ignored:e=>{this.going&&this.say(s(`Ese es ${X[e]}. Va ${X[this.now.chain[0]]}.`,`That's ${X[e]}. It's ${X[this.now.chain[0]]}.`))},released:e=>{let t=this.run.hit(e);this.pop(`+${t}`),this.now=this.run.next(),this.cast.fresh([this.now]),this.say(``),this.score(),this.card()}}),this.el=mp(`<section class="santuario contra">
      <header class="hechizo"><h2></h2><ol class="cadena"></ol><div class="reloj"><i></i></div><p class="estado" role="status">${s(`45 segundos. El reloj arranca con tu primer sello.`,`45 seconds. The clock starts with your first seal.`)}</p></header>
      <aside class="guia" aria-hidden="true"><canvas></canvas></aside>
      <div class="puntaje"><b>0</b><span></span><small>${t.profile.marcas.contrarreloj?`${s(`Tu récord`,`Your record`)}: ${t.profile.marcas.contrarreloj}`:``}</small></div>
    </section>`),this.el.addEventListener(`click`,e=>{let n=e.target.closest(`[data-a]`)?.dataset.a;n===`otra`&&t.go(`contrarreloj`),n===`salir`&&t.go(`santuario`)}),this.score(),requestAnimationFrame(()=>this.card())}say(e){Z(this.el,`.estado`).textContent=e}pop(e){let t=mp(`<i class="suma">${e}</i>`);Z(this.el,`.puntaje`).append(t),setTimeout(()=>t.remove(),900)}score(){Z(this.el,`.puntaje b`).textContent=String(this.run.points);let e=this.run.mult,t=Z(this.el,`.puntaje span`);t.textContent=e>1?`×${e}`:``,t.className=`por${e}`}card(){let e=this.now;this.el.style.setProperty(`--acento`,om(e.id).css),Z(this.el,`h2`).textContent=e.name,Z(this.el,`.cadena`).innerHTML=e.chain.map(e=>`<li><span class="aro"></span>${Kf(e)}<span>${X[e]}</span></li>`).join(``),this.paint()}paint(){let e=this.cast.seq;this.el.querySelectorAll(`.cadena li`).forEach((t,n)=>{t.classList.toggle(`hecho`,e.ready!==null||n<e.done.length),t.classList.toggle(`sigue`,!e.ready&&n===e.done.length)}),this.el.classList.toggle(`cargado`,!!e.ready);let t=e.ready?null:this.now.chain[e.done.length],n=t??`lanzar`;if(n===this.shown)return;this.shown=n;let r=Z(this.el,`.guia canvas`);t?up(r,t):dp(r,Sf)}frame(e,t,n){if(this.over)return;this.cast.frame(e,t,n);let r=this.cast.seq,i=r.done.length,a=this.now.chain[i];this.el.querySelectorAll(`.cadena li`).forEach((e,t)=>e.style.setProperty(`--hold`,String(t===i&&!r.ready&&r.candidate===a?Math.min(1,r.hold):0)))}tick(e){if(!this.going||this.over)return;let t=Math.ceil(this.left/1e3);this.left-=e;let n=Math.ceil(this.left/1e3);Z(this.el,`.reloj i`).style.transform=`scaleX(${Math.max(0,this.left/zg)})`,this.el.classList.toggle(`poco`,this.left<5e3),n<t&&n>0&&n<=5&&this.app.sfx.tick(),this.left<=0&&this.end()}end(){this.over=!0,this.cast.stop(),this.say(``);let e=this.app.profile.marcas,t=this.run,n=e.contrarreloj,r=t.points>n,i=Vg(t.points);r&&(e.contrarreloj=t.points),this.timer=window.setTimeout(()=>{this.app.sfx.spell(r?`victoria`:`mana`),this.el.append(mp(`<div class="desenlace ${r?`gano`:`parejo`}"><div class="banda"><p class="sobre">${s(`Contrarreloj`,`Time Trial`)}</p><h2>${t.points} ${t.points===1?s(`punto`,`point`):s(`puntos`,`points`)}</h2>
        <p class="aclara">${r&&n?s(`Récord nuevo. El anterior era ${n}.`,`New record. The last one was ${n}.`):r?s(`Tu primera marca.`,`Your first record.`):s(`Tu récord sigue en ${n}.`,`Your record stays at ${n}.`)}</p></div>
        <div class="velo fin cronica"><ul class="saldo"><li><b>${t.casts}</b><span>${t.casts===1?`spell`:`spells`}</span></li><li><b>${t.top}</b><span>${s(`sin romper`,`unbroken`)}</span></li><li><b>${Math.max(n,t.points)}</b><span>${s(`récord`,`record`)}</span></li></ul>
        <div class="moraleja"><small>${i?s(`+${i} de experiencia`,`+${i} experience`):s(`Cómo te fue`,`How it went`)}</small><p class="consejo-fin">${t.casts?t.top>=8?s(`Desde el octavo sin romper, cada sello vale el triple. Ahí está el récord.`,`From the eighth unbroken spell, every seal is worth triple. That's where records live.`):t.top>=4?s(`Ya tocaste el doble. Sostené la cadena hasta el octavo y vale el triple.`,`You reached double. Hold the chain to the eighth and it's worth triple.`):s(`Desde el cuarto spell sin romper la cadena, cada sello vale el doble.`,`From the fourth spell without breaking the chain, every seal is worth double.`):s(`No llegaste a lanzar ninguno. Arrancá por la Lanza: son tres sellos.`,`You didn't cast a single one. Start with the Lance: it's three seals.`)}</p></div>
        <div class="acciones"><button class="btn" data-a="otra">${s(`Otra vez`,`Again`)}<kbd aria-hidden="true">Enter</kbd></button><button class="btn suave" data-a="salir">${s(`Volver al Santuario`,`Back to the Sanctuary`)}</button></div></div></div>`)),this.app.earn(i)},500)}canPause(){return!this.over}pauseItems(){return[[s(`Empezar de nuevo`,`Start over`),()=>this.app.go(`contrarreloj`)],[s(`Volver al Santuario`,`Back to the Sanctuary`),()=>this.app.go(`santuario`)]]}key(e){return e===`Escape`?(this.app.go(`santuario`),!0):e===`Enter`&&this.over?(this.app.go(`contrarreloj`),!0):e===` `&&!this.app.sim&&!this.over&&this.cast.release(performance.now())}leave(){clearTimeout(this.timer),this.cast.stop()}},Ug=1,Wg={calavera:2},Gg=`spellhands.calibracion`,Kg=`spellhands.opciones`,qg={view:`primera`,mirror:!0,muted:!1,debug:!1,peek:!0,pace:`agil`,volume:.85,soft:!1,strict:1,quality:`auto`,name:``,allSpells:!0,skin:`hueso`,full:!0},Jg=e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}},Yg=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},Xg=()=>({...qg,...Jg(Kg)}),Zg=e=>Yg(Kg,e),Qg=e=>({version:Ug,formas:Wg,sellos:Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.map(e=>({hands:e.hands,f:e.f.map(e=>Math.round(e*1e3)/1e3)}))]))});function $g(e){let t=e;if(!t||t.version!==Ug||typeof t.sellos!=`object`||!t.sellos)return null;let n={};for(let e of wd){let r=t.sellos[e];if(!Array.isArray(r)||(t.formas?.[e]??1)!==(Wg[e]??1))continue;let i=r.filter(e=>(e?.hands===1||e?.hands===2)&&Array.isArray(e.f)&&e.f.every(Number.isFinite));i.length&&(n[e]=i)}return n}function e_(){let e=Jg(Gg);return wd.filter(t=>e?.sellos?.[t]&&(e.formas?.[t]??1)!==(Wg[t]??1))}var t_=()=>$g(Jg(Gg))??{},n_=e=>Yg(Gg,Qg(e)),r_=class{rows=[];t=-1e9;add(e,t,n,r=90){if(e.t-this.t<r||this.rows.length>4e3)return;this.t=e.t;let i=(e,t)=>e.map(e=>[e.x,e.y,e.z].map(e=>+e.toFixed(t)));this.rows.push({t:Math.round(e.t),tag:n,cost:Math.round(e.cost),seal:t.seal,rank:t.ranking.slice(0,3).filter(e=>Number.isFinite(e.dist)).map(e=>[e.seal,+e.dist.toFixed(2),+e.limit.toFixed(2)]),hands:e.hands.map(e=>({side:e.side,pts:i(e.pts,4),world:i(e.world,4)}))})}get size(){return this.rows.length}async save(e,t){try{let n=JSON.stringify({...e,navegador:navigator.userAgent,calibracion:Qg(t),cuadros:this.rows}),r=await fetch(`/__diagnostico`,{method:`POST`,body:n});return r.ok?await r.text():null}catch{return null}}},i_=5,a_=5e3,o_=900,s_=class{app;el;order=[];tries=[];time=0;rest=1500;seen={n:[0,0,0],near:new Map};log=new r_;seq=new Th(e);mirror;constructor(e){this.app=e;for(let e=0;e<i_;e++){let e=[...wd].sort(()=>Math.random()-.5);e[0]===this.order[this.order.length-1]&&e.push(e.shift()),this.order.push(...e)}this.el=mp(`<section class="ritual medir">
      <div class="paso"><p class="cuenta"></p><h2></h2><p class="como"></p><canvas class="figura"></canvas></div>
      <div class="vos"><div class="marco"><canvas></canvas></div><div class="tiempo"><i></i></div><p class="aviso" role="status"></p></div>
      <footer><button data-a="salir" class="btn suave">${s(`Cortar acá`,`Stop here`)}</button></footer>
    </section>`),this.mirror=new pp(Z(this.el,`.marco canvas`),e.video),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.a;t===`salir`&&(this.tries.length?this.report():this.app.go(this.app.back)),t===`volver`&&this.app.go(this.app.back),t===`otra`&&this.app.go(`medir`),t===`regrabar`&&this.app.go(`calibracion`,{seals:this.weak()})}),requestAnimationFrame(()=>this.show())}show(){if(this.el.classList.contains(`informe`))return;let e=this.order[this.tries.length];Z(this.el,`.cuenta`).textContent=`Intento ${this.tries.length+1} de ${this.order.length}`,Z(this.el,`h2`).textContent=X[e],Z(this.el,`.como`).textContent=Gf[e],up(Z(this.el,`.figura`),e)}frame(e,t,n){if(this.tries.length>=this.order.length)return;this.mirror.draw(e.hands,{points:!0});let r=this.order[this.tries.length];if(this.rest>0){this.rest-=n,this.seq.feed(null,n);return}this.time+=n,this.seen.n[Math.min(2,e.hands.length)]++,t.ranking[0]&&Number.isFinite(t.ranking[0].dist)&&this.seen.near.set(t.ranking[0].seal,(this.seen.near.get(t.ranking[0].seal)??0)+1),this.log.add(e,t,`${this.tries.length} ${r}`),Z(this.el,`.tiempo i`).style.transform=`scaleX(${Math.max(0,1-this.time/a_)})`,this.seq.done=[],this.seq.ready=null;let i=this.seq.feed(t.seal,n)[0],a=this.order[this.tries.length-1];if(i&&i.seal===a&&this.time<1500||!i&&this.time<a_)return;let o=i?.seal===r,c=o?``:i?s(`leí ${X[i.seal]}`,`read ${X[i.seal]}`):this.reason(r);this.tries.push({seal:r,got:i?.seal??null,ms:Math.round(this.time),why:c}),o&&this.app.learn(r,t),this.seen={n:[0,0,0],near:new Map},o?this.app.sfx.good():this.app.sfx.bad();let l=Z(this.el,`.aviso`);l.textContent=o?s(`Reconocido.`,`Recognized.`):i?s(`Lo leí como ${X[i.seal]}.`,`I read it as ${X[i.seal]}.`):s(`No lo reconocí: ${c}.`,`Not recognized: ${c}.`),l.classList.toggle(`mal`,!o),this.time=0,this.rest=o_,this.tries.length>=this.order.length?this.report():this.show()}rows(){return wd.map(e=>{let t=this.tries.filter(t=>t.seal===e),n=t.filter(t=>t.got===e),r=t.filter(t=>t.got!==e).map(e=>e.why);return{s:e,n:t.length,ok:n.length,bad:[...new Set(r)]}})}weak(){let e=this.rows().filter(e=>e.n&&e.ok/e.n<.9).map(e=>e.s);return e.length?e:void 0}reason(e){let[t,n,r]=this.seen.n,i=t+n+r||1,a=e===`luna`?1:2;if(t/i>.5)return s(`no vi tus manos`,`I didn't see your hands`);if(a===2&&r/i<.4)return s(`vi una sola mano`,`I saw only one hand`);if(a===1&&r/i>.5)return s(`vi las dos manos`,`I saw both hands`);let o=[...this.seen.near].sort((e,t)=>t[1]-e[1])[0]?.[0];return o&&o!==e?s(`dudé con ${X[o]}`,`I mixed it up with ${X[o]}`):s(`distinto a como lo grabaste`,`different from how you recorded it`)}report(){this.log.save({tipo:`medicion`,intentos:this.tries},this.app.calibration);let e=this.rows(),t=this.tries.length,n=this.tries.filter(e=>e.got===e.seal).length;this.order.length=this.tries.length;let r=this.weak();this.el.className=`ritual informe`,this.el.innerHTML=`
      <h2>${Math.round(n/t*100)}% ${s(`reconocidos`,`recognized`)}</h2>
      <p class="como">${r?s(`La meta es 90% en cada sello. ${r.length===1?`Falta ${X[r[0]]}. Regrabalo`:`Faltan ${r.map(e=>X[e]).join(`, `)}. Regrabalos`} con la luz de frente.`,`The goal is 90% for every seal. ${r.length===1?`${X[r[0]]} falls short. Record it again`:`${r.map(e=>X[e]).join(`, `)} fall short. Record them again`} with light in front of you.`):s(`Todos pasaron la meta de 90%. El reconocimiento está listo para la Fase 1.`,`Every seal reached 90%. Recognition is ready.`)}</p>
      <table><tbody>${e.map(e=>`<tr class="${e.n&&e.ok/e.n<.9?`mal`:``}"><td>${Kf(e.s)}</td><th>${X[e.s]}</th>
        <td><span class="puntos">${Array.from({length:e.n},(t,n)=>`<i class="${n<e.ok?`si`:``}"></i>`).join(``)}</span></td>
        <td>${e.n?`${e.ok} ${s(`de`,`of`)} ${e.n}`:s(`sin probar`,`untested`)}</td><td>${e.bad.join(`, `)}</td></tr>`).join(``)}</tbody></table>
      <footer>${r?`<button data-a="regrabar" class="btn">${s(`Regrabar`,`Record again:`)} ${r.length===1?X[r[0]]:s(`esos sellos`,`those seals`)}</button>`:``}
      <button data-a="otra" class="btn suave">${s(`Medir otra vez`,`Measure again`)}</button><button data-a="volver" class="btn ${r?`suave`:``}">${s(`Volver`,`Back`)}</button></footer>`}key(e){return e===`Escape`&&(this.app.go(this.app.back),!0)}},c_=`lanza-ignea`,l_=`colmillo-escarcha`,u_=`muro-huesos`,d_=`canalizar`,f_=[{title:s(`Mostrá las manos`,`Show your hands`),text:s(`Sentate cómodo y levantá las dos manos frente a la cámara. Las de hueso son las tuyas.`,`Sit comfortably and raise both hands before the camera. The bone ones are yours.`)},{title:s(`Tu primer sello`,`Your first seal`),text:s(`Un sello es una forma que hacés con las manos. Este es Cuernos: índice y meñique arriba, el resto cerrado.`,`A seal is a shape you make with your hands. This is Horns: index and pinky up, the rest closed.`)},{title:s(`Tres sellos, un spell`,`Three seals, one spell`),text:s(`Encadenalos y la magia se junta entre tus manos. Esta es la Lanza Ígnea.`,`Chain them and the magic gathers between your hands. This is the Fire Lance.`),spells:[c_],after:s(`Eso. Veinte de daño y lo deja prendido fuego.`,`That's it. Twenty damage, and it leaves them burning.`)},{title:s(`Otra vez, de memoria`,`Again, from memory`),text:s(`La misma Lanza, sin el dibujo. Si hacés un sello que no va, la cadena se rompe y empezás de nuevo.`,`The same Lance, without the drawing. Make a wrong seal and the chain breaks, and you start over.`),spells:[c_],after:s(`Ya la tenés. Bajá las manos un momento, que viene alguien.`,`You've got it. Lower your hands a moment: someone is coming.`)},{title:s(`El Encapuchado`,`The Hooded One`),text:s(`En el duelo lanzan los dos a la vez. Sobre su cabeza ves su primer sello: Cuernos, o sea fuego. Cubrite con el Muro de Huesos.`,`In a duel you both cast at once. Above his head you see his first seal: Horns, which means fire. Shield yourself with the Bone Wall.`),spells:[u_],foe:c_,after:s(`El Muro frena la mitad: diez en vez de veinte.`,`The Wall stops half: ten instead of twenty.`)},{title:s(`Ganale al elemento`,`Beat the element`),text:s(`Ahora arranca con Corona: viene escarcha. Si tu elemento le gana al suyo, lo anulás y pegás un 50% más.`,`Now he opens with Crown: frost is coming. If your element beats theirs, you cancel it and hit 50% harder.`),spells:[c_,u_],foe:l_,extra:`triangulo`,check:e=>e.clash===`a`?null:s(`Te cubriste, y está bien. Pero el fuego le gana a la escarcha: probá con la Lanza.`,`You shielded, and that's fine. But fire beats frost: try the Lance.`),after:s(`Su hielo no llegó. Leer al rival vale más que ser rápido.`,`His ice never landed. Reading your rival is worth more than speed.`)},{title:s(`Juntá maná`,`Gather mana`),text:s(`Lanzar cuesta maná, la barra azul. Canalizar te da 35, pero ese turno recibís más daño. Él se está cubriendo: es el momento. La Luna va con una sola mano.`,`Casting costs mana, the blue bar. Channel gives you 35, but that turn you take more damage. He's shielding: now's the moment. Moon uses one hand only.`),spells:[d_],foe:u_,after:s(`Treinta y cinco de maná, gratis. Solo funciona si leés bien el turno.`,`Thirty-five mana, free. It only works if you read the turn right.`)},{title:s(`Terminalo`,`Finish him`),text:s(`Le quedan 20 de vida y está juntando maná, así que no se defiende. Es tuyo.`,`He has 20 life left and he's gathering mana, so he won't defend. He's yours.`),spells:[c_,u_,d_],foe:d_,hp:20,check:e=>e.winner===`a`?null:s(`Con eso no cae. Atacalo con la Lanza Ígnea.`,`That won't bring him down. Attack with the Fire Lance.`)}],p_=class{app;el;i=-1;step;cast;st=yd(id(),id());hold=0;level=0;steady=new Hf;hintT=0;idle=0;wait=0;t=0;foeSigns=0;beats=[];length=0;out=null;shown=``;ended=!1;constructor(e){this.app=e,this.cast=new Eh(e,[],{change:()=>{this.idle=0,this.paint()},ready:()=>this.say(this.step.foe?s(`¡Lanzá! Abrí las manos de golpe.`,`Release! Snap your hands open.`):s(`Está listo. Abrí las manos de golpe, o empujá las palmas hacia la cámara.`,`It's ready. Snap your hands open, or push your palms toward the camera.`)),broken:e=>{this.idle=0,this.say(s(`Cadena rota: hiciste ${X[e]}. Empezá de nuevo.${this.step.foe?` En un duelo te cuesta 5 de maná.`:``}`,`Chain broken: you made ${X[e]}. Start over.${this.step.foe?` In a duel it costs you 5 mana.`:``}`))},ignored:e=>this.say(s(`Eso es ${X[e]}. Empezá con ${X[this.spell.chain[0]]}.`,`That's ${X[e]}. Start with ${X[this.spell.chain[0]]}.`)),released:()=>this.pass(1500)}),this.el=mp(`<section class="santuario tutorial">
      <header class="leccion">
        <div class="avance" aria-hidden="true">${f_.map(()=>`<i></i>`).join(``)}</div>
        <h2></h2><p class="texto"></p>
        <p class="estado" role="status"></p>
      </header>
      <ol class="cadena"></ol>
      <aside class="guia"><canvas></canvas><h3></h3><p></p></aside>
      <div class="medidor"><div class="barra"><i></i></div></div>
      <figure class="triangulo" hidden><svg viewBox="0 0 220 200" aria-label="${s(`El fuego le gana a la escarcha, la escarcha a la tormenta y la tormenta al fuego`,`Fire beats frost, frost beats storm and storm beats fire`)}">
        <defs><marker id="pu" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#b9cadd"/></marker></defs>
        <path d="M131 46Q168 78 178 128M150 168Q110 182 72 168M42 128Q52 78 89 46" marker-end="url(#pu)"/>
        <g style="color:#ff8a3c"><circle cx="110" cy="32" r="21"/><text x="110" y="7">${s(`Fuego`,`Fire`)}</text></g>
        <g style="color:#7fe3ff"><circle cx="182" cy="154" r="21"/><text x="182" y="196">${s(`Escarcha`,`Frost`)}</text></g>
        <g style="color:#c3a6ff"><circle cx="38" cy="154" r="21"/><text x="38" y="196">${s(`Tormenta`,`Storm`)}</text></g></svg></figure>
    </section>`),this.el.addEventListener(`click`,t=>{let n=t.target.closest(`button`);n&&(n.dataset.a===`duelo`?e.go(`duelo`):e.go(`menu`))}),e.stage.face(`muneco`),requestAnimationFrame(()=>this.next())}get spell(){return this.step.spells?t(this.step.spells[0]):null}say(e){Z(this.el,`.estado`).textContent=e}next(){this.enter(this.i+1)}enter(e,n=``){this.i=e,this.step=f_[e];let r=this.step,i=this.app.stage,a=this.spell;this.hold=this.level=this.idle=this.t=this.foeSigns=this.wait=0,this.out=null,this.shown=``,this.el.classList.remove(`pasa`),this.el.style.setProperty(`--acento`,a?om(a.id).css:``),this.el.querySelectorAll(`.avance i`).forEach((t,n)=>{t.classList.toggle(`si`,n<e),t.classList.toggle(`ahora`,n===e)}),Z(this.el,`h2`).textContent=r.title,Z(this.el,`.texto`).textContent=n||r.text;let o=Z(this.el,`.leccion`);o.classList.remove(`entra`),o.offsetWidth,o.classList.add(`entra`),Z(this.el,`.cadena`).innerHTML=a?a.chain.map(e=>`<li><span class="aro"></span>${Kf(e)}<span>${X[e]}</span></li>`).join(``):``,Z(this.el,`.medidor`).hidden=e>1,Z(this.el,`.triangulo`).hidden=!r.extra,this.say(``),r.foe&&(i.target!==i.rival&&i.face(`rival`),i.rival.rest(),i.look({pitch:.1}),this.st=yd({...id(),mana:60,hp:90},{...id(),hp:r.hp??100})),this.cast.fresh((r.spells??[]).map(t)),this.cast.enabled=!!r.spells,this.cast.onGesture=r.foe?()=>this.resolve():null,this.paint()}pass(e,t=this.step.after){this.wait=e+(t?Math.max(1200,t.length*42):0),this.cast.enabled=!1,this.el.classList.add(`pasa`),this.say(t??s(`Bien.`,`Good.`)),this.app.sfx.good()}resolve(){let e=this.app.stage,n=this.cast.seq.ready;if(!n||this.out)return;let r=n.id,i=this.step.foe;this.cast.enabled=!1;let a=e.unleash();this.app.sfx.release(),this.cast.fresh([]),e.rival.cast(om(i));let o=dd(this.st,{spell:r,breaks:0},{spell:i,breaks:0});this.out=o.outcome,o.outcome.winner===`a`&&(e.finale=!0);let c=_h(e,o.outcome,()=>{let t=a??e.focusWorld();return a=null,t},{hurt:t=>{t===`b`&&o.outcome.winner===`a`&&e.rival.die()},burn:()=>{}});this.beats=c.beats,this.length=c.length*1e3+(o.outcome.winner?1900:500),this.t=0,this.say(`${n.name} ${s(`contra`,`versus`)} ${t(i).name}`),this.paint()}tick(e){if(!(this.i<0||this.ended)){if(this.t+=e,this.out){for(;this.beats.length&&this.t>=this.beats[0].t*1e3;)this.beats.shift().run();if(this.t<this.length)return;let e=this.step.check?.(this.out)??null;this.out=null,e?this.enter(this.i,e):this.i===f_.length-1?this.finish():this.pass(600)}else if(this.wait)this.wait-=e,this.wait<=0&&this.next();else{if(this.idle+=e,this.step.foe){let e=t(this.step.foe),n=this.app.stage.rival;this.foeSigns===0&&this.t>900&&(n.sign(e.chain[0],!0),this.app.sfx.spell(`rival`),this.foeSigns=1),this.foeSigns===1&&this.t>4200&&(n.sign(null,!1),this.foeSigns=2),this.foeSigns===2&&this.t>5200&&(n.ready(),this.foeSigns=3)}this.i===3&&this.idle>5e3&&!this.el.classList.contains(`ayuda`)&&(this.el.classList.add(`ayuda`),this.shown=``,this.paint())}}}frame(e,t,n){if(this.i<0||this.wait||this.out||this.ended)return;if(this.i===0)return this.showHands(e,n);if(this.i===1)return this.firstSeal(e,t,n);this.cast.frame(e,t,n);let r=this.cast.seq,i=r.done.length,a=this.spell.chain[i];this.el.querySelectorAll(`.cadena li`).forEach((e,t)=>e.style.setProperty(`--hold`,String(t===i&&!r.ready&&r.candidate===a?Math.min(1,r.hold):0)))}meter(e,t){let n=Z(this.el,`.medidor`);n.style.setProperty(`--nivel`,String(e)),n.style.setProperty(`--hold`,`1`),n.classList.toggle(`bien`,t)}showHands(e,t){let n=e.hands.length,r=n?e.hands.reduce((e,t)=>e+Yd(t),0)/n:0,i=n?n<2?s(`Veo una sola. Separalas un poco.`,`I see only one. Pull them apart a little.`):r>.3?s(`Muy cerca. Alejate un poco.`,`Too close. Move back a little.`):r<.075?s(`Muy lejos. Acercate un poco.`,`Too far. Come a little closer.`):``:this.app.light<.2?s(`Hay poca luz. Prendé algo que te ilumine de frente.`,`Too dark. Turn on a light in front of you.`):s(`Todavía no las veo.`,`I can't see them yet.`);this.hold=Math.max(0,this.hold+(i?-t*1.5:t)),this.meter(Math.min(1,this.hold/1400),!i),this.app.stage.match(i?null:1),this.say(i||s(`Perfecto. Dejalas ahí.`,`Perfect. Keep them there.`)),this.hold>1400&&(this.app.stage.match(null),this.pass(700,s(`Te veo bien. Movelas: son tuyas.`,`I see you well. Move them: they're yours.`)))}firstSeal(e,t,n){let r=`cuernos`,i=t.seal===r,a=t.ranking.find(e=>e.seal===r),o=a&&Number.isFinite(a.dist)?Math.max(0,1-a.dist/(a.limit*2)):0;this.level+=((i?1:o*.8)-this.level)*Math.min(1,n/110),this.hold=i?this.hold+n:Math.max(0,this.hold-n*2),this.meter(this.level,i),this.app.stage.match(i?1:this.level*.5),this.hintT-=n;let c=this.steady.feed(e);i?this.say(s(`Ese es. Sostenelo.`,`That's it. Hold it.`)):this.hintT<=0&&(this.hintT=500,this.say(Ig(r,c)??s(`Casi. Copiá el dibujo.`,`Almost. Copy the drawing.`))),this.hold<800||(this.app.learn(r,t),this.app.sfx.seal(0),this.app.stage.match(null),this.app.stage.sealOk(r),this.pass(700,s(`Bien. Hay ocho, y cada uno tiene su runa.`,`Good. There are eight, and each one has its rune.`)))}paint(){let e=this.cast.seq,t=this.spell,n=e.done.length;this.el.classList.toggle(`cargado`,!!e.ready),this.el.querySelectorAll(`.cadena li`).forEach((t,r)=>{t.classList.toggle(`hecho`,!!e.ready||r<n),t.classList.toggle(`sigue`,!e.ready&&r===n)});let r=e.ready??e.options[0]??t,i=this.i===1?`cuernos`:!t||e.ready||this.out?null:r.chain[n]??null,a=this.i===0?`manos`:i??`lanzar`,o=this.i===3&&!this.el.classList.contains(`ayuda`)&&!e.ready;if(Z(this.el,`.guia`).hidden=o||!!this.out,Z(this.el,`.cadena`).hidden=!!this.out,a===this.shown||o)return;this.shown=a;let c=Z(this.el,`.guia canvas`);i?up(c,i):dp(c,this.i===0?xf:Sf),Z(this.el,`.guia h3`).textContent=i?X[i]:this.i===0?s(`Así`,`Like this`):s(`Lanzar`,`Release`),Z(this.el,`.guia p`).textContent=i?Gf[i]:this.i===0?s(`Las dos en cuadro, a un brazo de la cámara y con luz de frente.`,`Both in frame, an arm's length from the camera, with light in front of you.`):s(`Abrí las manos de golpe, o empujá las palmas hacia la cámara.`,`Snap your hands open, or push your palms toward the camera.`)}finish(){this.ended=!0,this.cast.enabled=!1;let e=!this.app.profile.hitos.includes(`iniciacion`);this.app.sfx.spell(`victoria`),this.app.milestone(`iniciacion`,Ap.tutorial),this.el.append(mp(`<div class="velo fin gano"><h2>${s(`Iniciado`,`Initiated`)}</h2>
      <ul class="reglas">${s(`<li><b>Leé su primer sello.</b> Es lo único que te muestra.</li><li><b>Fuego, escarcha, tormenta, fuego.</b> Cada uno le gana al que sigue.</li><li><b>Cuidá el maná.</b> Si no te alcanza, Canalizá cuando se cubra.</li><li><b>Abajo los brazos</b> entre turno y turno. Cansa.</li>`,`<li><b>Read their first seal.</b> It's the only thing they show you.</li><li><b>Fire, frost, storm, fire.</b> Each one beats the next.</li><li><b>Mind your mana.</b> If you run short, Channel while they shield.</li><li><b>Lower your arms</b> between turns. It's tiring.</li>`)}</ul>
      ${e?`<p>${s(`+${Ap.tutorial} de experiencia`,`+${Ap.tutorial} experience`)}</p>`:``}
      <div class="acciones"><button class="btn" data-a="duelo">${s(`Mi primer duelo`,`My first duel`)}</button><button class="btn suave" data-a="menu">${s(`Menú`,`Menu`)}</button></div></div>`))}canPause(){return!this.ended}pauseItems(){return[[s(`Saltar la iniciación`,`Skip the initiation`),()=>this.app.go(`menu`)]]}key(e){return e===`Escape`?(this.app.go(`menu`),!0):e===`Enter`&&this.ended?(this.app.go(`duelo`),!0):e===` `&&!this.app.sim&&this.cast.seq.ready&&!this.out?(this.step.foe?this.resolve():this.cast.release(performance.now()),!0):!1}leave(){let e=this.app.stage;e.match(null),this.cast.stop(),e.finale=!1,e.face(`muneco`),e.look({})}},m_=null;function h_(){if(m_)return m_;let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.fillRect(0,0,512,256),t.fillStyle=`#000`;let n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<512;e+=11){let n=12+r()*88;t.beginPath(),t.moveTo(e,256),t.lineTo(e+5+r()*4,256-n),t.lineTo(e+9+r()*6,256),t.fill()}for(let e=0;e<15;e++)t.beginPath(),t.ellipse(r()*512,90+r()*130,2+r()*5,6+r()*16,r(),0,7),t.fill();let i=new zi(e);return i.wrapS=p,m_=i}var g_=ym({color:4864038,scale:.9,bump:1.3}),__=class{root=new Bn;body=new Bn;tilt=new H;vel=new H;push=0;pushV=0;cloth;flash=0;burn=0;ice=0;nextTick=0;onBurn=()=>{};acc=0;chest(e=new U){return this.body.localToWorld(e.set(0,1.95,.3))}hit(e=1){this.vel.x-=4.6*e,this.vel.y+=(Math.random()-.5)*3*e,this.pushV-=5*e,this.flash=1}ignite(e=!0){this.burn=3.4,this.nextTick=e?1.2:-1}freeze(e){this.ice=e,this.burn=0}update(e,t,n,r){if(this.vel.x+=(-62*this.tilt.x-5*this.vel.x)*e,this.vel.y+=(-62*this.tilt.y-5*this.vel.y)*e,this.tilt.addScaledVector(this.vel,e),this.pushV+=(-90*this.push-11*this.pushV)*e,this.push+=this.pushV*e,this.pose(t,e),this.ice=Math.max(0,this.ice-e),this.ice>0&&(this.vel.multiplyScalar(Math.exp(-22*e)),this.pushV*=Math.exp(-22*e)),this.flash*=Math.exp(-2.2*e),this.burn=Math.max(0,this.burn-e),this.cloth.emissive.setRGB(.32,.07,.01).multiplyScalar(Math.min(1,this.burn)*(.7+.3*Math.sin(t*23))),this.ice>0&&this.cloth.emissive.setRGB(.05,.2,.32).multiplyScalar(Math.min(1,this.ice*2)),this.burn>0&&this.burn<this.nextTick&&(this.nextTick=-1,this.onBurn()),this.burn>0){this.acc+=e*300*Math.min(1,this.burn);let t=new U;for(;this.acc>1;){this.acc--;let e=.7+Math.random()*1.8,i=e>1.85&&e<2.15?1.1:.34;this.body.localToWorld(t.set((Math.random()*2-1)*i,e,.22+Math.random()*.15)),n.emit({pos:t,vel:y_,spread:.3,life:.62,size:.2,color:b_,to:x_,drag:.5,gravity:-1.6,alpha:.3}),Math.random()<.08&&r.emit({pos:t,vel:y_,spread:.3,life:1.8,size:.4,color:S_,grow:2.2,gravity:-.5,alpha:.28})}}}calm(){this.burn=0,this.ice=0}},v_=class extends __{head=new Bn;eyes;strips=[];constructor(){super(),this.root.add(this.body);let e=(e,t,n)=>{let r=new q(Tm(new Ki(e*.85,e,t,7,9),.05,2.2,n),g_);return r.castShadow=!0,r},t=e(.11,3,1);t.position.y=1.3;let n=e(.085,2.5,5);n.rotation.z=Math.PI/2+.06,n.position.y=2.02,this.body.add(t,n),this.cloth=ym({color:3486523,scale:.8,bump:.8,side:2,alphaMap:h_()});let r=(e,t,n,r,i)=>{let a=new Ki(e,t,n,26,12,!0),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=Math.atan2(o.getZ(e),o.getX(e)),r=(n/2-o.getY(e))/n,a=1+Math.sin(t*9+i)*.13*r+Math.sin(t*5+i*2)*.08*r;o.setX(e,o.getX(e)*a),o.setZ(e,o.getZ(e)*a*.72)}a.computeVertexNormals();let s=new q(a,this.cloth);return s.position.y=r,s.castShadow=!0,s};this.body.add(r(.2,.6,1.5,1.4,1),r(.24,.52,.75,1.85,4));for(let e of[-1,1])for(let t=0;t<4;t++){let n=.75-t*.07+t%2*.18,r=new q(new go(.34,n,3,6).translate(0,-n/2,0),this.cloth);r.position.set(e*(.36+t*.22),2.06+e*-.012*(t+1),.03*(t%2?1:-1)),r.rotation.y=(t%2?.4:-.3)*e,r.castShadow=!0,this.strips.push(r),this.body.add(r)}let i=new q(Tm(new vo(.3,20,16).scale(.92,1.16,.95),.06,3.1,8),ym({color:8219213,scale:1.4,bump:.9}));i.castShadow=!0;let a=new q(new Ki(.13,.22,.2,10,1,!0),new jo({color:5522735,roughness:1,side:2}));a.position.y=-.36,this.eyes=new ei({map:C_(),transparent:!0,depthWrite:!1,blending:2,fog:!1});let o=new q(new go(.52,.52),this.eyes);o.position.set(0,0,.345);let s=new q(new go(.52,.52),new ei({map:C_(!0),transparent:!0,depthWrite:!1}));s.position.set(0,0,.34);let c=new q(Tm(new vo(.42,18,14,0,Math.PI*2,0,Math.PI*.62).rotateX(-.62).scale(.95,1.15,1),.07,2.3,3),ym({color:2894643,scale:.9,bump:.8,side:2}));c.position.set(0,.03,-.06),c.castShadow=!0,this.head.add(i,a,s,o,c),this.head.position.set(0,2.55,.1),this.head.rotation.set(.12,0,-.1),this.body.add(this.head),this.root.position.set(0,.1,-7.5)}pose(e){this.body.rotation.x=this.tilt.x,this.body.rotation.z=this.tilt.y+Math.sin(e*.7)*.012,this.body.position.z=this.push,this.head.rotation.x=.12-this.tilt.x*1.3,this.head.rotation.z=-.1+this.tilt.y*2+Math.sin(e*.5)*.03,this.strips.forEach((t,n)=>{t.rotation.x=Math.sin(e*1.3+n)*.07-this.tilt.x*1.6});let t=.75+.2*Math.sin(e*2.1)+this.flash*2.5;this.eyes.color.setRGB(.62*t,.95*t,.42*t)}},y_=new U(0,.9,0),b_=new G(1.3,.46,.08),x_=new G(.55,.05,.01),S_=new G(.015,.014,.016);function C_(e=!1){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=(e,t)=>{n.save(),n.translate(e,108),n.scale(t,1),n.beginPath(),n.moveTo(-34,-20),n.quadraticCurveTo(0,0,26,12),n.quadraticCurveTo(-12,30,-34,-20),n.closePath(),n.restore()};if(e){n.fillStyle=n.strokeStyle=`#050404`,n.lineWidth=14,n.lineJoin=`round`;for(let[e,t]of[[86,1],[170,-1]])r(e,t),n.fill(),n.stroke();n.lineWidth=5,n.beginPath(),n.moveTo(70,182),n.quadraticCurveTo(128,204,186,178),n.stroke(),n.lineWidth=4;for(let e=0;e<8;e++){let t=76+e*15;n.beginPath(),n.moveTo(t,172+e%2*4),n.lineTo(t+2,208-e%3*5),n.stroke()}}else{n.shadowColor=`#fff`,n.shadowBlur=16,n.fillStyle=`#fff`;for(let[e,t]of[[86,1],[170,-1]])r(e,t),n.fill()}return new zi(t)}var w_=4,T_=class{root=new Bn;runes=[];color=new G(2.2,.85,.25);add(e){let t=new ei({map:Jf(e),transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2,fog:!1}),n=new Bn;for(let e=0;e<w_;e++)for(let r=0;r<w_;r++){let i=new go(1/w_,1/w_),a=i.attributes.uv;for(let t=0;t<4;t++)a.setXY(t,(a.getX(t)+r)/w_,(a.getY(t)+e)/w_);let o=new q(i,t);o.position.set((r+.5)/w_-.5,(e+.5)/w_-.5,0),o.renderOrder=40,n.add(o)}this.root.add(n),this.runes.push({g:n,mat:t,age:0,vel:null,spin:[],slot:this.runes.filter(e=>!e.vel&&!e.leave).length,leave:!1})}shatter(){let e=[];for(let t of this.runes)t.vel||t.leave||(e.push(t.g.position.clone()),t.age=0,t.vel=t.g.children.map(e=>new U(e.position.x*5+(Math.random()-.5)*4,e.position.y*4+Math.random()*4,(Math.random()-.5)*5)),t.spin=t.g.children.map(()=>new U(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(22)));return e}setColor(e){this.color.copy(e)}absorb(){for(let e of this.runes)e.vel||(e.leave=!0,e.age=0)}update(e,t,n){let r=this.runes.filter(e=>!e.vel&&!e.leave).length;for(let i of[...this.runes]){if(i.age+=e,i.vel){i.g.children.forEach((t,n)=>{i.vel[n].y-=13*e,t.position.addScaledVector(i.vel[n],e),t.rotation.x+=i.spin[n].x*e,t.rotation.y+=i.spin[n].y*e,t.rotation.z+=i.spin[n].z*e});let t=Math.max(0,1-i.age/.8);i.mat.color.setRGB(.75*t,.8*t,.9*t),i.age>.8&&this.drop(i);continue}if(i.leave){let e=Math.min(1,i.age/.22);i.g.position.lerp(n,e),i.g.scale.setScalar(.3*(1-e)),e>=1&&this.drop(i);continue}let a=(i.slot-(r-1)/2)*.62,o=new U(n.x+Math.sin(a)*.62,n.y+.36+Math.cos(a)*.2+Math.sin(t*2+i.slot)*.018,n.z+.1);i.age<=e&&i.g.position.copy(n),i.g.position.lerp(o,1-Math.exp(-9*e));let s=i.age<.16?1+(1-i.age/.16)*1.1:1;i.g.scale.setScalar(.3*s*Math.min(1,i.age/.05)),i.g.rotation.z=-a*.35,i.g.rotation.y=Math.sin(t*1.3+i.slot*2)*.22;let c=Math.exp(-i.age*5);i.mat.color.copy(this.color).multiplyScalar(.8+c*2.4)}}drop(e){this.root.remove(e.g),this.runes.splice(this.runes.indexOf(e),1);for(let t of e.g.children)t.geometry.dispose();e.mat.dispose()}},E_=new jo({color:7034424,roughness:.42,metalness:.9}),D_=new jo({color:0xc08a35,roughness:.3,metalness:1,emissive:2758147}),O_=new jo({color:6116720,roughness:.55,metalness:.15}),k_=new jo({color:0x9fd8ee,roughness:.12,metalness:.1,emissive:1331310,emissiveIntensity:.9,transparent:!0,opacity:.86});function A_(e){let t=(t,n)=>{let r=new q(t,n);return r.castShadow=n!==e,r},n=new Bn;for(let[r,i]of[[.35,1.75],[2.35,1.2],[3.85,1.9]]){let a=t(new yo(.8,.026,8,40,i),E_);a.rotation.z=r,n.add(a,t(new _o(.745,.757,48,1,r,i),e))}for(let e=0;e<16;e++){let r=e/16*Math.PI*2,i=e%2==0;if(e===6||e===13)continue;let a=t(new qi(i?.034:.02,i?.34:.17,4),E_),o=i?.96:.89;a.position.set(Math.cos(r)*o,Math.sin(r)*o,0),a.rotation.z=r-Math.PI/2,n.add(a)}let r=new Bn,i=[];for(let n=0;n<13;n++){let a=Math.PI*(.5+(n-6)/13*1.25),o=.62+(n%2?.1:.42)*(1-Math.abs(n-6)/9),s=t(new qi(.03,o,5),O_);s.position.set(Math.cos(a)*(.42+o/2),Math.sin(a)*(.42+o/2)-.1,0),s.rotation.z=a-Math.PI/2+Math.cos(a)*.12;let c=t(new qi(.02,o*.5,5),e);c.position.copy(s.position).add(new U(Math.cos(a)*o*.27,Math.sin(a)*o*.27,.012)),c.rotation.z=s.rotation.z,i.push(c),r.add(s,c)}r.add(t(new yo(.46,.028,6,40,Math.PI*1.3).rotateZ(-Math.PI*.15),O_));let a=new Bn,o=[];for(let e=0;e<15;e++){let n=Math.PI*(-.12+e/14*1.24),r=.34+e*7%5*.1+(e===7?.3:0),i=t(new ho(.5,0).scale(.15,r,.13),k_);i.position.set(Math.cos(n)*.86,Math.sin(n)*.86,e%3*.06-.06),i.rotation.z=n-Math.PI/2+(e%3-1)*.12,i.userData={a:n,r:.86},o.push(i),a.add(i)}let s=new Bn,c=[],l=(e,n,r,i,a,o)=>{let u=e.clone(),d=n.clone(),f=new U(0,1,0);for(let e=0;e<5;e++){d.add(new U(-o*.05*e,.12,0)).normalize();let n=t(new Ki(i*(1-(e+1)*.15),i*(1-e*.15),r/5+.01,6).translate(0,r/10,0),O_);n.position.copy(u),n.quaternion.setFromUnitVectors(f,d),s.add(n),u.addScaledVector(d,r/5),a&&(e===1||e===3)&&l(u,new U(o*(e===1?.95:.25),.75,.12).normalize(),r*.46,i*.6,a-1,o)}c.push(u)};for(let e of[-1,1])l(new U(e*.2,.2,.1),new U(e*.85,.65,-.1).normalize(),1.15,.055,1,e);s.scale.setScalar(.78),s.position.y=-.08;let u=new Hr().setAttribute(`position`,new Or(new Float32Array(648),3)),d=new q(u,e);d.frustumCulled=!1,s.add(d);let f=0,p=()=>{let e=u.attributes.position,t=0,n=(n,r,i)=>{let a=new U().subVectors(r,n).cross(new U(0,0,1)).setLength(i);for(let i of[[n,1],[n,-1],[r,1],[n,-1],[r,-1],[r,1]])e.setXYZ(t++,i[0].x+a.x*i[1],i[0].y+a.y*i[1],i[0].z)};for(let e=0;e<4;e++){let e=c[Math.random()*c.length|0],t=c[Math.random()*c.length|0],r=e.clone();for(let i=1;i<=9;i++){let a=e.clone().lerp(t,i/9);i<9&&a.add(new U((Math.random()-.5)*.2,(Math.random()-.5)*.2,0)),n(r,a,.007),r=a}}e.needsUpdate=!0},m=new Bn,h=[],g=t(new Ki(.36,.33,.13,28,1,!0),D_);g.position.set(0,.2,.34),g.material.side=2,m.add(g);for(let e=0;e<11;e++){let n=e/11*Math.PI*2+Math.PI/2,r=e%2==0?.52:.28,i=t(new qi(.035,r,4),D_);i.position.set(Math.cos(n)*.36,.25+r/2,.34+Math.sin(n)*.36),i.rotation.set(Math.sin(n)*.16,0,-Math.cos(n)*.16),m.add(i)}let _=new ei({map:Gm(),color:0,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2});for(let e of[3.1,2.1]){let t=new q(new go(e,e),_);t.position.z=-.1,h.push(t),m.add(t)}return{aro:{g:n,tick:e=>{n.rotation.z=e*.07}},brasas:{g:r,tick:e=>i.forEach((t,n)=>{t.scale.set(1,.75+.35*Math.sin(e*5+n*1.9)*Math.sin(e*3.1+n),1)})},hielo:{g:a,tick:e=>o.forEach((t,n)=>{let r=t.userData.r+Math.sin(e*.9+n*1.3)*.035;t.position.x=Math.cos(t.userData.a)*r,t.position.y=Math.sin(t.userData.a)*r})},astas:{g:s,tick:e=>{(e>f||e<f-1)&&(f=e+.05+Math.random()*.07,p(),d.visible=Math.random()<.72)}},rey:{g:m,tick:(t,n,r)=>{h[0].rotation.z=t*.09,h[1].rotation.z=-t*.16,_.color.copy(e.color).multiplyScalar(.28+r*.3)}}}}var j_=[[0,1,.1,!1],[1,2,.085,!1],[2,3,.07,!1],[3,4,.062,!0],[0,5,.075,!1],[5,6,.068,!1],[6,7,.056,!1],[7,8,.05,!0],[0,9,.075,!1],[9,10,.07,!1],[10,11,.057,!1],[11,12,.051,!0],[0,13,.07,!1],[13,14,.064,!1],[14,15,.053,!1],[15,16,.048,!0],[0,17,.066,!1],[17,18,.057,!1],[18,19,.048,!1],[19,20,.044,!0]],M_=new Set([4,8,12,16]),N_=(e,t=10)=>new mo(e.map(([e,t])=>new H(e,t)),t),P_=N_([[.001,-.04],[.6,-.03],[1,.03],[.96,.1],[.6,.2],[.46,.42],[.46,.6],[.6,.8],[1.02,.91],[.98,.97],[.5,1.03],[.001,1.04]]),F_=N_([[.001,-.04],[.65,-.03],[1,.04],[.8,.16],[.55,.36],[.58,.6],[.4,.9],[.16,1.16],[.001,1.3]]),I_=N_([[.001,-.12],[.6,-.08],[.95,.05],[1,.25],[.92,.6],[.9,.95],[.55,1.08],[.001,1.12]],12);function L_(e){return new tm({uniforms:{uColor:{value:new G},uGlow:{value:0},uT:{value:0},uA:{value:1},uL:{value:new G(.78,.74,.64)},uD:{value:new G(.5,.47,.42)},uVein:{value:new G(0,0,0)},uShine:{value:.15},uGhost:{value:0},uTint:{value:.07}},defines:e?{FLESH:1}:{},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vY; attribute float aFade; varying float vFade; varying vec3 vL;
      void main(){ vL=position*vec3(.42,1.5,.42)+float(gl_InstanceID)*vec3(3.7,9.1,5.3); vec4 w=instanceMatrix*vec4(position,1.); vY=position.y; vP=w.xyz; vFade=aFade;
      vec4 m=modelViewMatrix*w; vN=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }`,fragmentShader:`uniform vec3 uColor,uL,uD,uVein; uniform float uGlow,uT,uA,uShine,uGhost,uTint; varying vec3 vL; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vY; varying float vFade;
      ${em}
      void main(){
        float f=1.-abs(dot(normalize(vN),normalize(vV)));
        float n=fbm(vP*9.+vec3(0.,-uT*.9,uT*.3));
        float fade=mix(1.,1.-smoothstep(.1,1.,vY),vFade);
        #ifdef FLESH
          float a=pow(f,2.9)*(.05+.26*n)*(uTint*1.6+uGhost*.9+uGlow*1.9);
          gl_FragColor=vec4(uColor*(1.+uGlow*.5)*a*uA*fade,1.);
        #else
          // Hueso: luz de luna desde atrás, fuego a los costados y el poder desde adentro
          vec3 N=normalize(vN), V=normalize(vV); float hot=min(uGlow,1.);
          float grain=fbm(vL*vec3(7.,4.,7.)), pore=smoothstep(.62,.4,fbm(vL*3.1+4.));
          float ao=mix(.34,1.,smoothstep(-.02,.16,vY)*smoothstep(1.05,.86,vY)*.75+.25);
          float key=max(dot(N,normalize(vec3(-.35,.75,.55))),0.), back=pow(f,2.4);
          float side=pow(max(abs(N.x)-.25,0.),1.5);
          vec3 bone=mix(uL,uD,clamp(pore*.6+grain*.35,0.,1.));
          float crack=1.-smoothstep(0.,.055,abs(fbm(vL*2.3+9.)-.5)), shine=pow(max(dot(N,normalize(normalize(vec3(-.3,.8,.5))+V)),0.),38.)+.5*pow(max(dot(N,normalize(vec3(.85,.1,.5)+V)),0.),16.);
          vec3 c=bone*ao*(vec3(.055,.075,.1)+key*key*vec3(.4,.46,.53)+side*vec3(.3,.15,.055));
          c=mix(c,c*.4+uColor*(.1+.5*n*ao),min(1.,uTint+.8*hot));
          c+=(mix(uL,uColor,min(1.,uTint*1.6+hot)))*back*(.2+uTint*.5+.8*uGlow)+vec3(.34,.42,.56)*back*min(uShine,1.5)*.5+uColor*hot*(.1+.42*n)*(.45+.55*f);
          c+=shine*uShine*mix(vec3(.9,.95,1.),uL*1.6,step(1.9,uShine))*.6; c+=uVein*crack*(.55+.45*sin(uT*2.2+vL.y*2.+vL.x))*(1.-hot*.5);
          gl_FragColor=vec4(c,uA*fade*mix(1.,.3+.7*pow(f,1.2)+.35*hot,uGhost));
        #endif
      }`,transparent:!0,blending:e?2:1,depthWrite:!1,depthFunc:3})}var R_=null,z_=new G(.2,.15,.08);function B_(){if(!R_){let e=new Ki(.86,.36,3.4,40,22,!0).translate(0,1.7,0),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=Math.atan2(t.getZ(e),t.getX(e)),r=t.getY(e)/3.4,i=Math.sin(r*3.1),a=1+Math.sin(n*7+r*5)*.06*(.4+r)+Math.sin(n*3-r*11)*.05*i+Math.sin(r*34+Math.sin(n*2)*2)*.035;t.setXYZ(e,t.getX(e)*a,t.getY(e)+(r<.01?Math.sin(n*5)*.05:0),t.getZ(e)*a*.92)}e.computeVertexNormals();let n=e.attributes.uv;for(let e=0;e<n.count;e++)n.setY(e,n.getY(e));let r=new yo(.37,.026,8,40).rotateX(Math.PI/2).translate(0,.46,0).scale(1.04,1,.96);R_=[e,ym({color:2762544,scale:1.1,bump:.55,rough:.92,side:2,alphaMap:h_()}),r,new jo({color:8018476,roughness:.35,metalness:.9,emissive:z_,emissiveIntensity:1})]}let[e,t,n,r]=R_,i=new Bn;for(let[a,o]of[[e,t],[n,r]]){let e=new q(a,o);e.frustumCulled=!1,e.renderOrder=-1,i.add(e)}return i}var V_=class{x=0;dx=0;on=!1;next(e,t,n=1.6,r=9){if(!this.on)return this.x=e,this.on=!0,e;let i=e=>1/(1+1/(2*Math.PI*e*t)),a=(e-this.x)/t;return this.dx+=(a-this.dx)*i(1),this.x+=(e-this.x)*i(n+r*Math.abs(this.dx)),this.x}reset(){this.on=!1}},H_=class e{group=new Bn;pts=Array.from({length:21},()=>new U);center=new U;alpha=0;seen=-1e9;raw={x:0,y:0,z:0};size=.15;target=Array.from({length:21},()=>new U);filt=Array.from({length:63},()=>new V_);lastT=0;bones;claws;flesh;boneMat=L_(!1);fleshMat=L_(!0);sleeve=null;sway=new U;skin(e,t=e.ghost*.4+.07){let n=this.boneMat.uniforms,r=this.fleshMat.uniforms;r.uGhost.value=e.ghost,r.uTint.value=n.uTint.value=t,n.uL.value.copy(e.light),n.uD.value.copy(e.dark),n.uVein.value.copy(e.vein),n.uShine.value=e.shine,n.uGhost.value=e.ghost,this.sleeve&&(R_[1].color.set(e.sleeve),z_.copy(e.trim))}bare=!1;constructor(e=!1){e&&(this.sleeve=B_(),this.group.add(this.sleeve));let t=(e,t,n,r,i=t)=>{let a=e.clone();a.setAttribute(`aFade`,new hi(Float32Array.from({length:t},(e,t)=>+(t>=i)),1));let o=new Ci(a,n,t),s=new Ci(a,new ei({colorWrite:!1,transparent:!0}),t);s.instanceMatrix=o.instanceMatrix;for(let e of[o,s])e.frustumCulled=!1,this.group.add(e);return s.renderOrder=r,o.renderOrder=r+1,o};this.bones=t(P_,24,this.boneMat,10,22),this.claws=t(F_,5,this.boneMat,10),this.flesh=t(I_,21,this.fleshMat,14,20)}feed(e,t,n){let r=Math.max(.004,Math.min(.1,(t-this.lastT)/1e3));if(t-this.seen>350)for(let e of this.filt)e.reset();this.lastT=t,this.seen=t,this.size=n,e.forEach((e,t)=>{this.target[t].set(this.filt[t*3].next(e.x,r),this.filt[t*3+1].next(e.y,r),this.filt[t*3+2].next(e.z,r,1,4))})}static up=new U(0,1,0);static m=new fn;static q=new Ht;static a=new U;static b=new U;static d=new U;static s=new U;put(t,n,r,i,a){let o=e,s=o.d.subVectors(i,r),c=s.length()||1e-4;o.q.setFromUnitVectors(o.up,s.divideScalar(c)),t.setMatrixAt(n,o.m.compose(r,o.q,o.s.set(a,c,a)))}update(t,n){let r=n-this.seen<260;if(this.alpha+=(+!!r-this.alpha)*(1-Math.exp(-(r?14:7)*t)),this.group.visible=this.alpha>.02,!this.group.visible)return;let i=1-Math.exp(-38*t);this.pts.forEach((e,t)=>r&&this.alpha<.15?e.copy(this.target[t]):e.lerp(this.target[t],i));let a=this.pts,o=e;this.center.copy(a[0]).add(a[5]).add(a[9]).add(a[17]).multiplyScalar(.25);let s=Math.max(a[0].distanceTo(a[9]),a[5].distanceTo(a[17])*1.45),c=0,l=0;j_.forEach(([e,t,n,r],i)=>{let u=M_.has(i)?o.a.copy(a[e]).lerp(a[t],.24):o.a.copy(a[e]);r?this.put(this.claws,l++,u,a[t],n*s):this.put(this.bones,c++,u,a[t],n*s),this.put(this.flesh,i,a[e],a[t],n*s*(i%4==0&&i?2.3:1.95))});let u=o.b.subVectors(a[5],a[17]).normalize(),d=new U().subVectors(a[9],a[0]).normalize();for(let e=0;e<7;e++){let t=e<4?0:1,n=t?e-5:e-1.5,r=new U().copy(a[0]).addScaledVector(u,n*.1*s).addScaledVector(d,(.03+t*.1)*s),i=r.clone().addScaledVector(d,.11*s);this.put(this.bones,c++,r,i,.068*s)}for(let e of[-1,1]){let t=new U().copy(a[0]).addScaledVector(u,e*.12*s).addScaledVector(d,-.05*s),n=t.clone().addScaledVector(d,-2*s);n.y-=.5*s,this.put(this.bones,c++,t,n,.1*s)}let f=new U().copy(a[0]).addScaledVector(d,-2*s);if(f.y-=.5*s,this.put(this.flesh,20,a[0],f,.3*s),this.sleeve){let e=this.sleeve,n=o.a.copy(a[0]).addScaledVector(d,-.42*s),r=o.b.copy(f).addScaledVector(d,-2.2*s);r.y-=1.1*s,this.sway.lerp(n,1-Math.exp(-9*t));let i=o.s.subVectors(this.sway,n).clampLength(0,.16);r.addScaledVector(i,.9),o.d.subVectors(r,n).normalize(),e.position.copy(n),e.quaternion.setFromUnitVectors(o.up,o.d),e.rotateY(Math.atan2(u.z,u.x)),e.scale.setScalar(s*(.6+.4*Math.min(1,this.alpha*1.5))),e.visible=this.alpha>.25&&!this.bare}for(let e of[this.bones,this.claws,this.flesh])e.instanceMatrix.needsUpdate=!0}},U_=2.1,W_=class{camera;root=new Bn;hands=[new H_(!0),new H_(!0)];mode=`primera`;videoAspect=16/9;color=new G(0x9fc0e0);cur=new G(0x9fc0e0);ember=new G(.5,.06,.01);glow=0;boost=0;curGlow=0;emitAcc=0;constructor(e){this.camera=e;for(let e of this.hands)this.root.add(e.group)}toCamera(e,t,n,r){let i=2*U_*Math.tan(this.camera.fov*Math.PI/360),a=(e.z-n)*i*.85;if(this.mode===`espejo`){let t=Math.max(1,this.camera.aspect/this.videoAspect);return r.set(e.x*i*t,e.y*i*t,-2.1-a*.4)}let o=Math.max(-.5,Math.min(1.5,(t-.16)*6)),s=(U_+o*.8)/U_;return r.set(e.x*i*.86*s,(e.y*.82-.17)*i*s,-2.1-o-a)}feed(e){let t=[0,1],n=n=>{let r=n.pts[0];return t.sort((t,n)=>{let i=t=>{let n=this.hands[t];return e.t-n.seen<400?Math.hypot(n.raw.x-r.x,n.raw.y-r.y):t===0==r.x<0?.5:.8};return i(t)-i(n)}),t.shift()},r=Array.from({length:21},()=>new U);for(let t of e.hands.slice(0,2)){let i=this.hands[n(t)],a=Yd(t);i.raw=t.pts[0],t.pts.forEach((e,n)=>this.toCamera(e,a,t.pts[0].z,r[n])),i.feed(r,e.t,a)}}get visible(){return this.hands.filter(e=>e.alpha>.3)}focus(e){let t=this.visible;if(!t.length)return e.set(0,-.55,-2.1-.2);e.set(0,0,0);for(let n of t)e.add(n.center);return e.multiplyScalar(1/t.length),e.y+=.12,e.z-=.16,e}update(e,t,n,r,i){this.curGlow+=(this.glow+this.boost-this.curGlow)*(1-Math.exp(-9*e)),this.cur.lerp(this.color,1-Math.exp(-7*e)),R_[3].emissive.copy(z_).lerp(this.cur,Math.min(1,this.curGlow)).multiplyScalar(.35+this.curGlow*1.2);let a=this.mode===`espejo`?.6+.4*Math.min(1,this.curGlow):1;for(let r of this.hands){r.bare=this.mode===`espejo`,r.update(e,n);for(let e of[r.boneMat,r.fleshMat])e.uniforms.uColor.value.copy(this.cur),e.uniforms.uGlow.value=Math.min(1.25,this.curGlow)*(.9+.1*Math.sin(t*17)),e.uniforms.uT.value=t,e.uniforms.uA.value=r.alpha*a}this.emitAcc+=e*(14+130*this.curGlow);let o=new U,s=new U(0,.25+this.curGlow*.5,0);for(;this.emitAcc>1;){this.emitAcc--;let e=this.visible;if(!e.length)continue;let t=e[Math.random()*e.length|0];this.camera.localToWorld(o.copy(t.pts[Math.random()*21|0])),Math.random()<this.curGlow?i.emit({pos:o,vel:s,spread:.35,life:.6,size:.022,color:this.cur,to:this.ember,jitter:.03,drag:1,gravity:-.5,alpha:.9}):r.emit({pos:o,vel:s,spread:.08,life:1.3,size:.12,color:G_,jitter:.03,grow:2,drag:.6,alpha:this.mode===`espejo`?.05:.1})}}},G_=new G(.16,.23,.32),K_=2.1,q_=class extends __{hands=[new H_,new H_];sim=new zf;color=new G(.85,.28,.3);curColor=new G(.85,.28,.3);glow=0;curGlow=0;veil=0;curVeil=0;shroud;orb=new lm;orbPower=0;rune;runeK=0;runeOn=!1;hem=[];cape=new Bn;dead=0;lights=new Bn;halo=new Bn;crowns;crown=`aro`;base=new G(.85,.28,.3);hood;rim2;extra=[new H_,new H_];sim2=new zf;arms=2;hidden=!1;curHidden=0;nextSign=0;haloMat;eyes;card;aura;sway={value:0};painted=!1;busy=0;curBusy=0;ground=new Bn;pool;foeId=``;moving=!1;ratio=1;headY=2.75;bolts=[];boltAt=0;breath;extraFx=null;look=0;curLook=0;alive=!0;ash=0;onAsh=()=>{};constructor(){super(),this.root.add(this.body),this.cloth=ym({color:3880772,scale:.75,bump:.8,side:2,alphaMap:h_()});let e=(e,t,n,r,i)=>{let a=new Ki(e,t,n,30,14,!0),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=Math.atan2(o.getZ(e),o.getX(e)),r=(n/2-o.getY(e))/n,a=1+Math.sin(t*8+i)*.15*r+Math.sin(t*13+i*2)*.06*r;o.setX(e,o.getX(e)*a),o.setZ(e,o.getZ(e)*a*.7)}a.computeVertexNormals();let s=new q(a,this.cloth);s.position.y=r,s.castShadow=!0,this.hem.push(s),this.cape.add(s)};e(.3,.78,2.1,1.35,1),e(.34,.62,1.2,1.85,4),e(.22,.56,.62,2.28,7);let t=ym({color:4538704,scale:.75,bump:.9,side:2});this.hood=t;let n=new q(Tm(new vo(.4,22,18,0,Math.PI*2,0,Math.PI*.66).rotateX(-.95).scale(.92,1.28,1.08),.05,2.1,5),t);n.position.set(0,2.66,.02),n.castShadow=!0;let r=new q(Tm(new qi(.25,.5,9,4),.05,3,2),t);r.position.set(0,3.06,-.16),r.rotation.x=-.6;let i=new q(new vo(.315,18,14).scale(.92,1.2,.7),new ei({color:0,fog:!1}));i.position.set(0,2.62,.08);for(let e of[-1,1]){let n=new q(Tm(new vo(.27,12,9).scale(1.2,.8,.9),.05,3,e+4),t);n.position.set(e*.36,2.24,0),n.castShadow=!0;let r=new q(new Ki(.12,.27,.85,12,5,!0),this.cloth);r.position.set(e*.6,2.02,.28),r.rotation.set(-1.15,0,e*.5),r.castShadow=!0,this.cape.add(n,r)}this.cape.add(n,r,i),this.eyes=new ei({map:i1(),transparent:!0,blending:2,depthWrite:!1,fog:!1});let a=new q(new go(.44,.22),this.eyes);a.position.set(0,2.66,.335),a.renderOrder=4,this.cape.add(a);let o=new tm({transparent:!0,depthWrite:!1,fog:!1,uniforms:{map:{value:null},uT:this.sway,uOp:{value:1},uLit:{value:1},uRim:{value:new G(.55,.68,1)},uPow:{value:new G},uEyes:{value:new sn(.47,.88,.53,.88)},uEye:{value:0},uAsp:{value:.6},uLin:{value:0}},vertexShader:`uniform float uT; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position; float k=pow(1.-uv.y,1.8);
        p.x += (sin(uT*1.1+p.y*2.2)*.07 + sin(uT*2.3+p.x*3.)*.025)*k;
        p.z += sin(uT*.9+p.x*2.)*.08*k;
        p.y += sin(uT*1.4)*.012*(1.-k);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D map; uniform float uT,uOp,uLit,uEye,uAsp,uLin; uniform vec3 uRim,uPow; uniform vec4 uEyes; varying vec2 vUv; ${em}
      void main(){
        vec2 uv=vUv; float low=smoothstep(.34,.0,uv.y);
        float n=fbm(vec3(uv.x*5.,uv.y*3.5-uT*.32,uT*.12));
        uv.x += (n-.5)*.05*low;
        vec4 c=texture(map,uv);
        // el video llega sin pasar a lineal, como sí pasa la lámina
        c.rgb=mix(c.rgb,pow(c.rgb,vec3(2.2)),uLin);
        // abajo se deshace en humo que sube
        float a=c.a*(1.-low*smoothstep(.62-low*.5,.95-low*.3,n+low*.25));
        vec3 col=c.rgb*uLit;
        // más oscuro hacia los pies: lo asienta en la escena
        col*=mix(.55,1.,smoothstep(.0,.5,uv.y));
        // contraluz de la luna: donde arriba a la izquierda ya no hay figura
        float edge=clamp(c.a-texture(map,uv+vec2(-.014,.01)).a,0.,1.);
        col+=uRim*edge*.3*smoothstep(.35,.8,uv.y);
        // su poder le sube desde adentro por los bordes
        float inner=clamp(c.a-texture(map,uv+vec2(.012,-.02)).a,0.,1.);
        col+=uPow*inner*.7;
        // ojos
        vec2 d1=(uv-uEyes.xy)*vec2(uAsp,1.), d2=(uv-uEyes.zw)*vec2(uAsp,1.);
        float e=exp(-dot(d1,d1)*9000.)+exp(-dot(d2,d2)*9000.); float h=exp(-dot(d1,d1)*900.)+exp(-dot(d2,d2)*900.);
        col+=uPow*(e*2.2+h*.35)*uEye;
        gl_FragColor=vec4(col,a*uOp);
      }`});this.card=new q(new go(1,1,6,24),o),this.card.visible=!1,this.aura=new q(new go(1,1),new ko({transparent:!0,depthWrite:!1,blending:2,uniforms:{map:{value:null},uColor:{value:new G}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; void main(){ float a=0.; for(int i=0;i<8;i++){ float r=float(i)*.785; a+=texture2D(map,vUv+vec2(cos(r),sin(r))*.012).a; } gl_FragColor=vec4(uColor*a*.125*smoothstep(.05,.4,vUv.y),1.); }`})),this.aura.visible=!1,this.aura.renderOrder=-2,this.card.renderOrder=-1,this.body.add(this.aura,this.card);let s=t1(),c=new q(new go(2.6,1.5),new ei({map:s,color:0,transparent:!0,opacity:.75,depthWrite:!1}));this.pool=new ei({map:s,transparent:!0,blending:2,depthWrite:!1});let l=new q(new go(3.4,2),this.pool);for(let e of[c,l])e.rotation.x=-Math.PI/2,this.ground.add(e);c.position.y=.02,l.position.y=.03,l.renderOrder=1,this.ground.visible=!1,this.root.add(this.ground);for(let e of Object.keys(Y_))e1(e);let u=n1();for(let e=0;e<3;e++){let e=new q(new go(.34,.9),new ei({map:u,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2}));e.visible=!1,e.renderOrder=5,this.bolts.push(e),this.body.add(e)}this.breath=new q(new go(.7,.45),new ei({map:r1(),transparent:!0,blending:2,depthWrite:!1,fog:!1,color:0x9fc8e8})),this.breath.position.set(0,2.42,.5),this.breath.renderOrder=5,this.breath.visible=!1,this.body.add(this.breath),this.haloMat=new ei({transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2}),this.crowns=A_(this.haloMat);for(let e of Object.values(this.crowns))e.g.visible=!1,this.halo.add(e.g);this.halo.position.set(0,2.78,-.34),this.body.add(this.halo),this.body.add(this.cape);for(let e of[...this.hands,...this.extra])this.body.add(e.group);this.sim2.onFrame=e=>{for(let t of e.hands){let n=t.side===`izq`?0:1,r=n?-1:1;this.extra[n].feed(t.pts.map(e=>new U(-e.x*K_*.9+r*.72,(e.y+.02)*K_*.9+2.95,.3+e.z*K_)),e.t,Yd(t))}},this.sim.onFrame=e=>this.feed(e.hands,e.t),this.body.add(this.orb.root),this.orb.setTheme(Q.sombra),this.rune=new q(new go(.62,.62),new ei({transparent:!0,blending:2,depthWrite:!1,fog:!1})),this.rune.position.set(0,3.55,.2),this.rune.renderOrder=24,this.root.add(this.rune),this.shroud=new tm({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uT:{value:0},uA:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uT,uA; varying vec2 vUv; ${em} void main(){ vec2 p=vUv-.5; float n=fbm(vec3(p.x*4.,p.y*4.-uT*.35,uT*.22)); float a=smoothstep(.5,.12,length(p*vec2(1.,1.15)))*smoothstep(.2,.62,n); gl_FragColor=vec4(mix(vec3(.02,.018,.03),vec3(.1,.09,.13),n),a*uA); }`});let d=new q(new go(2.6,1.7),this.shroud);d.position.set(0,2.15,1.05),d.renderOrder=23,this.body.add(d);let f=new Ss(9417983,16,5,1.6);f.position.set(-1.1,3.6,-1.1);let p=new Ss(0xff6a6a,7,4,1.6);p.position.set(1.3,2.2,-.8),this.lights.add(f,p),this.rim2=p,this.lights.position.set(0,0,-6.9),this.lights.scale.setScalar(1.08),this.root.position.set(0,0,-6.9),this.root.scale.setScalar(1.08),this.root.visible=!1}feed(e,t){for(let n of e)this.hands[n.side===`izq`?0:1].feed(n.pts.map(e=>new U(-e.x*K_*1.15,(e.y+.02)*K_*1.05+2.2,.72+e.z*K_)),t,Yd(n))}hand(e,t=new U){return this.body.localToWorld(t.copy(this.hands[e].alpha>.1?this.hands[e].center:J_))}focus(e=new U){return this.body.localToWorld(e.copy(J_))}puppet(e,t){this.busy=1,this.alive_=t,this.feed(e,t)}alive_=-1e9;dress(e=d[0],t=null){for(let[t,n]of Object.entries(this.crowns))n.g.visible=t===e.crown;this.foeId=e.id;let n=Y_[e.id];if(this.painted=!!n,n){this.card.material.uniforms.uEyes.value.set(...n.eyes),this.show(e.id,e1(e.id),n.ratio,!1);for(let e of Z_.values())e.video.pause();let t=X_?Q_(e.id):null;if(t){let n=()=>{this.foeId===e.id&&t.video.videoWidth&&this.show(e.id,t.tx,t.video.videoWidth/t.video.videoHeight,!0)};t.video.play().catch(()=>{}),t.video.readyState>=2?n():t.video.addEventListener(`loadeddata`,n,{once:!0})}this.headY=n.y+n.h*.86}this.extraFx=e.id===`tormentera`?`rayos`:e.id===`hermano`?`aliento`:null;for(let e of this.bolts)e.visible=!1;this.breath.visible=this.extraFx===`aliento`,this.crown=e.crown,this.arms=e.arms,this.base.setRGB(...e.hands),this.color.copy(this.base),this.cloth.color.set(e.cloth),this.hood.color.set(e.cloth).multiplyScalar(1.18),this.rim2.color.setRGB(...e.hands),this.orb.setTheme(Q[e.theme]),this.root.scale.setScalar(e.scale),this.lights.scale.setScalar(e.scale);for(let e of[...this.hands,...this.extra])e.skin(t??bh(`hueso`),t?.16:.42)}reset(){this.fury=0,this.hidden=!1,this.alive=!0,this.dead=0,this.rest(),this.calm()}rest(){this.busy=0,this.sim.set(null,performance.now()),this.veil=0,this.glow=0,this.orbPower=0,this.runeOn=!1,this.color.copy(this.base)}sign(e,t){this.busy=1,this.sim.set(e??wd[Math.random()*wd.length|0],performance.now()),this.veil=t&&e?.1:1,this.orbPower=Math.min(.75,this.orbPower+.22),this.glow=.25+this.orbPower*.6,t&&e&&(this.rune.material.map=Jf(e),this.rune.material.needsUpdate=!0,this.runeOn=!0)}ready(){this.orbPower=.85,this.glow=.9,this.veil=.8}fumble(){this.orbPower=0,this.glow=0,this.runeOn=!1,this.veil=0}cast(e){this.busy=1,this.sim.push(performance.now()),this.veil=0,this.orbPower=0,this.runeOn=!1,this.glow=+!!e,e&&this.color.copy(e.hands)}wake(e){this.glow=e*.9,this.orbPower=e*.35}die(){this.alive&&(this.alive=!1,this.rest())}fury=0;emerge(){this.hidden=!1,this.curHidden=0,this.flash=1.6,this.glow=1,this.orbPower=.6}pose(e,t){let n=performance.now();if(n-this.alive_>450&&this.sim.tick(n),!this.alive&&this.dead<.93)for(this.ash+=t*260;this.ash>1;)this.ash--,this.onAsh(this.body.localToWorld(new U((Math.random()-.5)*1.1,.7+Math.random()*2.3,(Math.random()-.5)*.7)));this.dead+=(+!this.alive-this.dead)*(1-Math.exp(-1.7*t));let r=Math.sin(e*1.1)*.05;this.body.position.set(Math.sin(e*.6)*.05,r+.2-this.dead*1.9,this.push),this.body.rotation.x=this.tilt.x*.8-this.dead*.5,this.body.rotation.z=this.tilt.y+Math.sin(e*.8)*.015,this.cape.scale.y=1-this.dead*.45,this.hem.forEach((t,n)=>{t.rotation.y=Math.sin(e*.7+n)*.06,t.rotation.x=-this.tilt.x*.5});let i=1-Math.exp(-8*t);this.curLook+=(this.look-this.curLook)*(1-Math.exp(-4*t)),this.root.rotation.y=this.curLook*.5,this.halo.scale.setScalar((1+this.curGlow*.07)*(1-this.dead*.7)),this.halo.position.y=2.78-this.dead*.9,this.curHidden+=(+!!this.hidden-this.curHidden)*(1-Math.exp(-5*t)),this.cape.visible=this.halo.visible=this.curHidden<.5&&!this.painted,this.card.visible=this.aura.visible=this.curHidden<.5&&this.painted,this.card.visible||(this.ground.visible=!1);let a=(.5+this.curGlow*1.5+this.flash+this.fury*.9)*(1-this.dead);this.crowns[this.crown].tick(e,t,this.curGlow),this.arms>2&&(n>this.nextSign&&(this.nextSign=n+900+Math.random()*1300,this.sim2.set(this.alive&&Math.random()<.75?wd[Math.random()*wd.length|0]:null,n)),this.sim2.tick(n));let o=(1-this.curHidden)*(1-this.dead);if(this.painted){this.sway.value=e;let t=this.card.material.uniforms;t.uLit.value=.84+this.curGlow*.2+this.flash*.6+this.fury*.12,t.uOp.value=o,t.uPow.value.copy(this.curColor).multiplyScalar(.12+this.curGlow*.5+this.flash*.8+this.fury*.4),t.uEye.value=+!this.moving*(.75+Math.sin(e*2.1)*.15+this.curGlow*.6+this.fury*.6)*(Math.sin(e*.61)>.996?.05:1)*o,this.ground.visible=o>.05,this.pool.color.copy(this.curColor).multiplyScalar((.16+this.curGlow*.4+this.flash*.6+this.fury*.3)*o),this.aura.material.uniforms.uColor.value.copy(this.curColor).multiplyScalar((.12+this.curGlow*.5+this.flash+this.fury*.5)*o),this.card.scale.y=this.aura.scale.y=this.card.scale.x/this.ratio*(1-this.dead*.45)}if(this.extraFx===`rayos`&&this.storm(o),this.extraFx===`aliento`){let t=e*.32%1,n=Math.sin(t*Math.PI)**2;this.breath.material.opacity=n*.32*o,this.breath.scale.set(.7+t*.7,.7+t*.5,1),this.breath.position.y=this.headY-.3+t*.22}this.haloMat.color.copy(this.curColor).multiplyScalar(a*1.1),this.eyes.color.copy(this.curColor).multiplyScalar((.9+this.curGlow*1.6+this.flash*2+this.fury*1.4)*(1-this.dead)*(Math.sin(e*.61)>.996?.1:1)),this.curGlow+=(this.glow-this.curGlow)*i,this.curBusy+=(this.busy-this.curBusy)*(1-Math.exp(-3*t)),this.curVeil+=(this.veil-this.curVeil)*(1-Math.exp(-4*t)),this.curColor.lerp(this.color,i);for(let e of this.extra)this.arms<3&&(e.group.visible=!1);for(let r of this.arms>2?[...this.hands,...this.extra]:this.hands){let i=this.extra.includes(r);r.update(t,n);for(let t of[r.boneMat,r.fleshMat]){let n=t.uniforms;n.uColor.value.copy(this.curColor),n.uGlow.value=this.curGlow+this.flash*.5,n.uT.value=e,n.uA.value=r.alpha*(this.painted?.3+this.curBusy*.7:1)*(1-this.curHidden)*(1-this.curVeil*(i?.25:.8))*(1-this.dead)*(this.ice>0?.5:1)}}this.shroud.uniforms.uT.value=e,this.shroud.uniforms.uA.value=Math.max(this.curVeil*.95,this.curHidden*1.1)*(1-this.dead),this.orb.power+=(this.orbPower-this.orb.power)*i,this.orb.root.position.copy(J_),this.orb.update(e),this.runeK+=(+!!this.runeOn-this.runeK)*(1-Math.exp(-7*t)),this.rune.visible=this.runeK>.02,this.rune.material.color.setRGB(1.5,.55,.5).multiplyScalar(this.runeK*(.85+.15*Math.sin(e*5))),this.rune.scale.setScalar(.8+.2*this.runeK),this.rune.position.y=3.5+r}show(e,t,n,r){let i=Y_[e],a=this.card.material.uniforms;a.map.value=t,this.aura.material.uniforms.map.value=t,a.uAsp.value=n,a.uLin.value=+!!r,this.moving=r,this.ratio=n,this.card.scale.set(i.h*n,i.h,1),this.card.position.set(0,i.y+i.h/2,0),this.aura.scale.set(i.h*n*1.03,i.h*1.015,1),this.aura.position.set(0,i.y+i.h/2,-.02)}storm(e){let t=performance.now();if(t>this.boltAt&&e>.5){this.boltAt=t+(1400-this.curGlow*900)*(.5+Math.random());let e=this.bolts.find(e=>!e.visible);if(e){let n=(Math.random()-.5)*2.6,r=.42+Math.random()*.25;e.position.set(Math.sin(n)*r,this.headY+Math.cos(n)*r*.7,.15+Math.random()*.2),e.rotation.z=-n*.9+(Math.random()-.5)*.6,e.scale.set(Math.random()<.5?-1:1,.7+Math.random()*.6,1),e.userData.until=t+90+Math.random()*120,e.visible=!0}}for(let n of this.bolts)n.visible&&(t>n.userData.until?n.visible=!1:n.material.color.copy(this.curColor).lerp(new G(.75,.55,1.4),.6).multiplyScalar((Math.random()<.3?.4:1.6)*e))}},J_=new U(0,2.2,.85),Y_={encapuchado:{h:3.45,ratio:583/1024,y:.05,eyes:[.469,.877,.529,.877]},viuda:{h:3.45,ratio:657/1024,y:.05,eyes:[.48,.909,.537,.909]},hermano:{h:3.45,ratio:565/1024,y:.05,eyes:[.46,.881,.547,.881]},tormentera:{h:3.5,ratio:663/1024,y:.05,eyes:[.48,.873,.54,.873]},rey:{h:3.6,ratio:681/1024,y:.05,eyes:[.477,.893,.531,.893]}},X_=!/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent),Z_=new Map;function Q_(e){let t=Z_.get(e);if(!t){let n=document.createElement(`video`);n.muted=!0,n.loop=!0,n.playsInline=!0,n.preload=`auto`,n.src=Yf(`jefes/${e}`,`webm`);let r=new Li(n);r.colorSpace=Xe,t={video:n,tx:r},Z_.set(e,t)}return t}var $_=new Map;function e1(e){let t=$_.get(e);return t||(t=new os().load(Yf(`jefes/${e}`,`webp`)),t.colorSpace=Xe,t.anisotropy=4,$_.set(e,t)),t}function t1(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.45,`rgba(255,255,255,.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new zi(e)}function n1(){let e=document.createElement(`canvas`);e.width=128,e.height=320;let t=e.getContext(`2d`),n=[[64,4]],r=64;for(let e=4;e<316;e+=18+Math.random()*16)r=Math.max(20,Math.min(108,r+(Math.random()-.5)*46)),n.push([r,e]);t.lineJoin=`miter`,t.strokeStyle=`#fff`,t.shadowColor=`#fff`;for(let[e,r]of[[9,26],[4,10],[1.6,0]])t.lineWidth=e,t.shadowBlur=r,t.beginPath(),n.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.stroke();let[i,a]=n[3]??[64,120];return t.lineWidth=1.4,t.shadowBlur=8,t.beginPath(),t.moveTo(i,a),t.lineTo(i+26,a+30),t.lineTo(i+18,a+62),t.stroke(),new zi(e)}function r1(){let e=document.createElement(`canvas`);e.width=128,e.height=96;let t=e.getContext(`2d`);for(let e=0;e<7;e++){let e=34+Math.random()*60,n=34+Math.random()*28,r=18+Math.random()*20,i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`rgba(255,255,255,.5)`),i.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=i,t.fillRect(0,0,128,96)}return new zi(e)}function i1(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);for(let e of[1,-1]){t.save(),t.translate(128,62),t.scale(e,1),t.shadowColor=`#fff`,t.fillStyle=`#fff`;for(let e of[34,12,0])t.shadowBlur=e,t.beginPath(),t.moveTo(26,8),t.quadraticCurveTo(52,-10,88,-14),t.quadraticCurveTo(62,10,26,8),t.fill();t.restore()}return new zi(e)}var a1=class{n;points;i=0;pos;col;siz;vel;life;max;c0;c1;prm;geo=new Hr;mat;constructor(e,t,n=t?1.6:1){this.n=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.siz=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e).fill(1),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.prm=new Float32Array(e*5),this.geo.setAttribute(`position`,new Or(this.pos,3).setUsage(nt)),this.geo.setAttribute(`aColor`,new Or(this.col,4).setUsage(nt)),this.geo.setAttribute(`aSize`,new Or(this.siz,1).setUsage(nt)),this.mat=new ko({uniforms:{uH:{value:800},uSoft:{value:n}},vertexShader:`attribute vec4 aColor; attribute float aSize; uniform float uH; varying vec4 vC;
        void main(){ vC=aColor; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m;
        gl_PointSize=min(aSize*uH*projectionMatrix[1][1]*.5/max(-m.z,.05), 420.); }`,fragmentShader:`uniform float uSoft; varying vec4 vC;
        void main(){ float d=length(gl_PointCoord-.5)*2.; float a=pow(max(1.-d,0.),uSoft); if(a*vC.a<.003) discard; gl_FragColor=vec4(vC.rgb,a*vC.a); }`,transparent:!0,depthWrite:!1,blending:t?2:1}),this.points=new Fi(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=t?30:29}emit(e,t=1){let n=()=>Math.random()*2-1;for(let r=0;r<t;r++){let t=this.i=(this.i+1)%this.n,r=e.jitter??0,i=e.spread??0,a=e.vel;this.pos.set([e.pos.x+n()*r,e.pos.y+n()*r,e.pos.z+n()*r],t*3);let o=n(),s=n(),c=n(),l=Math.hypot(o,s,c)||1,u=i*Math.random()/l;o*=u,s*=u,c*=u,this.vel.set([(a?.x??0)+o,(a?.y??0)+s,(a?.z??0)+c],t*3),this.life[t]=this.max[t]=(e.life??1)*(.6+Math.random()*.7);let d=e.to??e.color;this.c0.set([e.color.r,e.color.g,e.color.b],t*3),this.c1.set([d.r,d.g,d.b],t*3),this.prm.set([(e.size??.05)*(.5+Math.random()),e.gravity??0,e.drag??0,e.grow??0,e.alpha??1],t*5)}}update(e){for(let t=0;t<this.n;t++){if(this.life[t]<=0){this.siz[t]&&(this.siz[t]=0,this.col[t*4+3]=0);continue}this.life[t]-=e;let n=t*3,r=t*5,i=Math.max(0,this.life[t]/this.max[t]),a=Math.exp(-this.prm[r+2]*e);this.vel[n]*=a,this.vel[n+1]=this.vel[n+1]*a-this.prm[r+1]*e,this.vel[n+2]*=a,this.pos[n]+=this.vel[n]*e,this.pos[n+1]+=this.vel[n+1]*e,this.pos[n+2]+=this.vel[n+2]*e,this.siz[t]=this.prm[r]*(1+this.prm[r+3]*(1-i));for(let e=0;e<3;e++)this.col[t*4+e]=this.c1[n+e]+(this.c0[n+e]-this.c1[n+e])*i;this.col[t*4+3]=this.prm[r+4]*Math.min(1,i*2.2)*Math.min(1,(1-i)*12+.2)}for(let e of[`position`,`aColor`,`aSize`])this.geo.attributes[e].needsUpdate=!0}},o1={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},s1=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},c1=new Cs(-1,1,1,-1,0,1),l1=new class extends Hr{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},u1=class{constructor(e){this._mesh=new q(l1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,c1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},d1=class extends s1{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ko?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Eo.clone(e.uniforms),this.material=new ko({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new u1(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},f1=class extends s1{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},p1=class extends s1{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},m1=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:k}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new d1(o1),this.copyPass.material.blending=0,this.timer=new js}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}f1!==void 0&&(r instanceof f1?n=!0:r instanceof p1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},h1={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},g1=class e extends s1{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(i,a,{type:k,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ln(i,a,{type:k,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ln(i,a,{type:k,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=h1;this.highPassUniforms=Eo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ko({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Eo.clone(o1.uniforms),this.blendMaterial=new ko({uniforms:this.copyUniforms,vertexShader:o1.vertexShader,fragmentShader:o1.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new ei,this._fsQuad=new u1(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ko({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ko({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};g1.BlurDirectionX=new H(1,0),g1.BlurDirectionY=new H(0,1);var _1=class extends s1{scene;camera;target=new ln(1,1,{type:k,samples:4});quad=new u1(new ko({uniforms:{tD:{value:this.target.texture}},depthTest:!1,depthWrite:!1,blending:0,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform sampler2D tD; varying vec2 vUv; void main(){ gl_FragColor=texture2D(tD,vUv); }`}));constructor(e,t){super(),this.scene=e,this.camera=t,this.needsSwap=!1}setSize(e,t){this.target.setSize(e,t)}render(e,t,n){e.setRenderTarget(this.target),e.render(this.scene,this.camera),e.setRenderTarget(n),this.quad.render(e)}},v1={uniforms:{tDiffuse:{value:null},uT:{value:0},uCA:{value:0},uFlash:{value:0},uFlashColor:{value:new G(1,.72,.42)},uDesat:{value:0},uVig:{value:1},uHurt:{value:0},uAspect:{value:1.7},uExp:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uT,uCA,uFlash,uDesat,uVig,uAspect,uHurt; uniform vec3 uFlashColor; varying vec2 vUv;
    uniform float uExp;
    // La misma curva ACES de three, acá adentro para ahorrar un paso de pantalla completa
    vec3 film(vec3 c){ c*=uExp/.6;
      c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;
      c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
      c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c; c=clamp(c,0.,1.);
      return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 c=vUv-.5; float r2=dot(c*vec2(uAspect*.62,1.),c*vec2(uAspect*.62,1.));
      vec2 o=c*(.0016+uCA*.022)*(.4+r2*3.);
      vec3 col=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
      col=film(col);
      float l=dot(col,vec3(.3,.59,.11));
      // Color: sombras hacia el verde azulado, luces cálidas, un poco más de contraste
      col=mix(col,col*col*(3.-2.*col),.28);
      col+=vec3(-.006,.006,.012)*(1.-smoothstep(0.,.4,l)); col*=mix(vec3(1.),vec3(1.05,1.,.94),smoothstep(.35,.95,l));
      col=mix(col,vec3(l),uDesat);
      col+=uFlash*uFlashColor*(1.-r2*1.2);
      col*=mix(1.,smoothstep(.62,.06,r2),.78*uVig);
      col=mix(col,vec3(.3,.01,.015)+col*vec3(.6,.14,.14),smoothstep(.05,.55,r2)*min(uHurt,1.)*.85);
      col+=(h(vUv*vec2(1920.,1080.)+fract(uT)*91.)-.5)*.035*(1.-l);
      gl_FragColor=vec4(max(col,0.),1.);
    }`},y1=class{composer;scene;bloom;lens=new d1(v1);ca=0;flash=0;desat=0;hurt=0;constructor(e,t,n){this.composer=new m1(e,new ln(1,1,{type:k,depthBuffer:!1})),this.scene=new _1(t,n),this.composer.addPass(this.scene),this.bloom=new g1(new H(256,256),.3,.55,.9),this.composer.addPass(this.bloom),this.lens.uniforms.uExp.value=e.toneMappingExposure,this.composer.addPass(this.lens)}samples(e){let t=this.scene.target;t.samples!==e&&(t.samples=e,t.dispose())}resize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.bloom.setSize(e*n*.36,t*n*.36),this.lens.uniforms.uAspect.value=e/t}update(e,t){this.ca*=Math.exp(-5*e),this.flash*=Math.exp(-11*e),this.desat*=Math.exp(-2*e),this.hurt*=Math.exp(-1.7*e);let n=this.lens.uniforms;n.uT.value=t,n.uCA.value=this.ca,n.uFlash.value=this.flash,n.uDesat.value=this.desat,n.uHurt.value=this.hurt}render(){this.composer.render()}},b1=matchMedia(`(prefers-reduced-motion: reduce)`),x1=[{ratio:1.5,aa:4,grass:1},{ratio:1.15,aa:4,grass:.8},{ratio:1,aa:2,grass:.6},{ratio:.8,aa:0,grass:.4},{ratio:.62,aa:0,grass:.2}],S1=new G(0x9fc0e0),C1=new G(.5,1.05,.4),w1=new G(.95,.3,.24),T1=new G(.02,.018,.022),E1=class{ev;renderer;scene=new Yn;camera=new bs(52,1,.05,200);hands;world=new Pm;dummy=new v_;rival=new q_;target=this.dummy;fire=new a1(5e3,!0);smoke=new a1(900,!1);runes=new T_;orb=new lm;fxs;foeFxs;clash;bounce;held=null;live=[];accent=Q.arcano.css;theme=Q.arcano;lit={at:new U,k:0,color:new G};fx;glowLight=new Ss(0xff7a2a,0,14,1.6);ring;ringAge=9;hot=0;quality=0;soft=!1;lowLife=!1;beat=0;finale=!1;ringSize=3.4;t=0;shake=0;kick=0;kickV=0;freeze=0;slow=0;charge=0;chargeNow=0;ready=!1;formNow=0;tension=0;tensionNow=0;videoPlane;view=`primera`;shift=.2;shiftNow=.2;rig={x:0,y:0,z:0,yaw:0,pitch:0};aim={x:0,y:0,z:0,yaw:0,pitch:0,quick:2.6};constructor(e,t){this.ev=t,this.renderer=new nd({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.25,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.scene.fog=new Jn(1252646,.03),this.scene.background=new G(329483),this.hands=new W_(this.camera),this.camera.add(this.hands.root,this.runes.root,this.orb.root),this.scene.add(this.camera,this.world.root,this.dummy.root,this.rival.root,this.rival.lights,this.fire.points,this.smoke.points,this.glowLight),this.ring=new q(new _o(.02,1,64,1),new tm({uniforms:{uA:{value:0},uC:{value:new G}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float vR; void main(){ vR=length(position.xy); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uA; uniform vec3 uC; varying float vR; void main(){ float a=(.1*smoothstep(.3,.97,vR)+smoothstep(.86,.975,vR))*smoothstep(1.,.975,vR); gl_FragColor=vec4(uC*a*uA,1.); }`})),this.ring.renderOrder=25,this.ring.visible=!1,this.scene.add(this.ring),this.videoPlane=new q(new go(1,1),new tm({uniforms:{tV:{value:null},uT:{value:0},uHot:{value:0},uTint:{value:new G}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tV; uniform float uT,uHot; uniform vec3 uTint; varying vec2 vUv; ${em}
        void main(){ vec3 c=texture2D(tV,vec2(1.-vUv.x,vUv.y)).rgb; c=pow(c,vec3(1.35)); float l=dot(c,vec3(.3,.59,.11));
        c=mix(vec3(l),c,.28)*mix(vec3(.46,.62,.86),vec3(.5)+uTint*.6,uHot*.55); c=c*(.62+uHot*.25);
        float n=fbm(vec3(vUv.x*4.+uT*.05,vUv.y*2.5-uT*.02,uT*.05)); float f=smoothstep(.3,.8,n)*(1.-smoothstep(0.,.65,vUv.y));
        c=mix(c,vec3(.07,.1,.14),f*.85); gl_FragColor=vec4(c,1.); }`})),this.videoPlane.renderOrder=-100,this.videoPlane.visible=!1,this.videoPlane.frustumCulled=!1,this.camera.add(this.videoPlane),this.scene.environment=this.world.reflections(this.renderer),this.scene.environmentIntensity=.55,this.fx=new y1(this.renderer,this.scene,this.camera),this.camera.position.set(0,1.72,0);let n=this,r={scene:this.scene,camera:this.camera,fire:this.fire,smoke:this.smoke,world:this.world,hands:this.hands,get dummy(){return n.target},rivalHand:e=>e===void 0?this.rival.focus():this.rival.hand(e),playerHit:(e,t)=>this.playerHit(e,t),boom:(e,t,n)=>this.boom(e,t,n),say:(e,t,n)=>{let r=n?this.toScreen(n.clone().setY(n.y+(t?.065:.1)*n.distanceTo(this.camera.position))):this.toScreen(this.focusWorld().add(new U(0,.34,0)));this.ev.say(e,t,r,this.accent)},sound:e=>this.ev.sound(e),light:(e,t,n)=>{n>this.lit.k&&(this.lit.k=n,this.lit.at.copy(e),this.lit.color.set(t.light))},quake:e=>{this.shake=Math.max(this.shake,e)},flash:(e,t)=>this.flash(e,t)};this.fxs=hh(r),this.foeFxs=hh(r,!0),this.clash=new fh(r),this.bounce=new ph(r),this.scene.add(this.clash.root,this.bounce.root);for(let e of Object.values(this.fxs))this.scene.add(e.root),this.camera.add(e.held);for(let e of Object.values(this.foeFxs))this.scene.add(e.root);this.dummy.onBurn=()=>this.burnTick(),this.world.onBolt=e=>this.ev.sound(e>.6?`rayo-cerca`:`rayo-lejos`),this.rival.dress(d[0]);let i=new G(.06,.055,.07),a=new G(1.6,.4,.3),o=new G(.2,.02,.02);this.rival.onAsh=e=>{this.smoke.emit({pos:e,vel:new U(.5,.9,0),spread:.7,life:1.9,size:.13,color:i,grow:1.4,drag:.6,gravity:-.25,alpha:.6}),Math.random()<.35&&this.fire.emit({pos:e,vel:new U(.6,1.1,0),spread:.8,life:1.6,size:.022,color:a,to:o,gravity:-.3})},this.resize(),this.renderer.compile(this.scene,this.camera),addEventListener(`resize`,()=>this.resize())}burnTick(){let e=this.target.chest();this.target.hit(.28),this.fire.emit({pos:e,vel:new U(0,1,.5),spread:3,life:.7,size:.05,color:Q.fuego.spark,to:Q.fuego.ember,gravity:3,drag:1},70),this.ev.sound(`quemadura`),this.ev.say(`5`,!1,this.toScreen(e.setY(e.y+.5)),Q.fuego.css)}playerBurn(){this.fx.hurt=Math.max(this.fx.hurt,.5),this.shake=Math.max(this.shake,.4),this.flash(Q.fuego,.12),this.ev.sound(`quemadura`),this.ev.say(`5`,!1,{x:innerWidth/2,y:innerHeight*.6},Q.fuego.css)}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,x1[this.quality].ratio);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.world.aspect=e/t,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fx.resize(e,t,n),this.fire.mat.uniforms.uH.value=this.smoke.mat.uniforms.uH.value=t*n,this.fitVideo()}setQuality(e){e=Math.max(0,Math.min(x1.length-1,e)),e!==this.quality&&(this.quality=e,this.fx.samples(x1[e].aa),this.world.detail(x1[e].grass),this.resize())}setVideo(e){let t=new Li(e);t.colorSpace=Xe,this.videoPlane.material.uniforms.tV.value=t,this.hands.videoAspect=e.videoWidth/e.videoHeight,this.fitVideo()}fitVideo(){let e=40*Math.tan(52*Math.PI/360),t=this.hands?.videoAspect??16/9,n=Math.max(1,this.camera.aspect/t);this.videoPlane.position.z=-20,this.videoPlane.scale.set(e*t*n,e*n,1)}setView(e){this.view=this.hands.mode=e;let t=e===`espejo`;this.world.env.visible=!t,this.videoPlane.visible=t,this.dummy.root.position.x=this.rival.root.position.x=t?2.7:0,this.scene.fog=t?null:new Jn(1252646,.03)}look(e){this.aim={x:0,y:0,z:0,yaw:0,pitch:0,quick:2.6,...e}}pulse(e){this.flash(e,.22),this.fx.ca=1,this.shake=Math.max(this.shake,.35)}anchor(e,t=!1,n=!1){let r=t?this.rival.root.localToWorld(new U(0,n?2.6:.28,.3)):this.world.foot(e,n);return this.toScreen(r)}feed(e){this.hands.feed(e)}seal(e,t,n,r){let i=this.setTheme(r?om(r):Q.arcano);this.runes.add(e),this.world.lightStone(e,i.spark),this.charge=t/n,this.hands.glow=.25+.6*this.charge,this.fx.ca=.35,this.shake=Math.max(this.shake,.12+.1*t),this.fire.emit({pos:this.focusWorld(),spread:2.2,life:.5,size:.035,color:i.spark,to:i.ember,drag:3},36)}setTheme(e){return this.theme=e,this.hands.color=e.hands,this.hands.ember=e.ember,this.orb.setTheme(e),this.runes.setColor(e.rune),this.world.tint(e.spark),e}loaded(e){let t=this.setTheme(om(e));this.held=this.fxs[e],this.ready=!0,this.charge=1,this.formNow=0,this.hands.glow=1.15,this.world.circleColor.set(t.light),this.world.circleGlow=.9,this.world.mood=t.mid,this.flash(t,.1),this.shake=.35,this.fire.emit({pos:this.focusWorld(),spread:3.4,life:.7,size:.04,color:t.spark,to:t.ember,drag:2.5},90)}broken(){let e=this.runes.shatter(),t=new U;for(let n of e.length?e:[this.hands.focus(t).clone()])this.camera.localToWorld(t.copy(n)),this.smoke.emit({pos:t,vel:new U(0,.35,0),spread:.7,life:1.5,size:.3,color:T1,jitter:.12,grow:2.2,drag:1.5,alpha:.6},26);this.fx.desat=.85,this.shake=.4,this.fx.ca=.5,this.calm()}match(e){e===null?(this.hands.color=S1,this.hands.glow=0):(this.hands.color=e>=1?C1:w1.clone().lerp(S1,Math.min(1,e*2)),this.hands.glow=e>=1?.7:.4)}sealOk(e){let t=Q.sombra;this.world.lightStone(e,t.spark),this.shake=Math.max(this.shake,.2),this.fire.emit({pos:this.focusWorld(),spread:3,life:.6,size:.04,color:t.spark,to:t.ember,drag:2.5},60)}calm(){this.charge=0,this.ready=!1,this.held&&=(this.held.held.visible=!1,null),this.hands.glow=0,this.hands.color=S1,this.world.mood=null,this.world.circleGlow=0,this.world.circleColor.set(7311285),this.world.clearStones()}clear(){this.runes.absorb(),this.stopAll(),this.calm()}stopAll(){for(let e of this.live)e.end();this.live=[]}face(e){this.target=e===`rival`?this.rival:this.dummy,this.rival.root.visible=e===`rival`,this.dummy.root.visible=e===`muneco`,this.dummy.calm(),this.rival.reset(),this.finale=!1,e===`muneco`&&this.foe(d[0])}foe(e,t={}){this.rival.dress(e,t.skin??null);let n=t.climate??e.climate;this.world.climate(n),this.ev.sound(`clima-${n}`),this.foeTheme=Q[e.theme],this.aura=e.level===`facil`?.45:e.level===`normal`?.75:1.1}foeTheme=Q.sombra;aura=.45;enrage(){let e=this.rival,t=this.foeTheme,n=e.chest().setY(.25);e.fury=1,e.emerge(),this.shake=Math.max(this.shake,1),this.flash(t,.4),this.fx.ca=Math.max(this.fx.ca,1.4),this.ev.sound(`furia`),this.ring.position.copy(n),this.ringAge=0,this.ringSize=6.5,this.ring.material.uniforms.uC.value.copy(t.mid),this.fire.emit({pos:e.chest(),vel:new U(0,1.5,.8),spread:6,life:1.2,size:.055,color:t.spark,to:t.ember,gravity:1.5,drag:1},320)}summon(){let e=this.rival,t=this.foeTheme,n=e.chest().setY(.25);e.emerge(),this.shake=Math.max(this.shake,.7),this.flash(t,.32),this.fx.ca=Math.max(this.fx.ca,1.1),this.ring.position.copy(n),this.ringAge=0,this.ringSize=5.2,this.ring.material.uniforms.uC.value.copy(t.mid),this.fire.emit({pos:n,vel:new U(0,3.2,0),spread:3.4,life:1.6,size:.05,color:t.spark,to:t.ember,gravity:-.4,drag:.8},260),this.smoke.emit({pos:n,vel:new U(0,.6,.5),spread:2.6,life:2.6,size:1.1,color:T1,grow:2.2,drag:1.2,gravity:-.2,alpha:.55},46)}release(){let e=this.held;if(!e)return 0;let t=this.unleash();return this.stopAll(),this.play(e,()=>e.begin(t)),e.busy}play(e,t){this.live.includes(e)&&(e.end(),this.live.splice(this.live.indexOf(e),1)),t(),this.live.push(e)}tone(e){this.accent=e}unleash(){let e=this.held;if(!e)return null;let t=e.th,n=this.focusWorld();this.runes.absorb(),this.freeze=.045,this.tension=0,this.flash(t,.1+.16*Math.min(1,e.kick)),this.fx.ca=.2+.45*e.kick,this.kickV=-4.6*e.kick,this.shake=Math.max(this.shake,.55*e.kick);let r=this.target.chest().sub(n).normalize();return this.fire.emit({pos:n,vel:r.clone().multiplyScalar(3.5*e.kick),spread:4,life:.5,size:.05,color:t.spark,to:t.ember,drag:3},Math.round(30+50*Math.min(1,e.kick))),e.kick>.5&&this.smoke.emit({pos:n,vel:r.multiplyScalar(.8),spread:1.2,life:1,size:.25,color:t.ember.clone().multiplyScalar(.18).addScalar(.03),grow:2.5,drag:2,alpha:.25},22),this.calm(),this.chargeNow=0,this.formNow=0,this.tone(t.css),this.hands.color=t.hands,this.hands.glow=.9,this.hot=e.kick<.2?1.5:.55,n}flash(e,t){this.fx.flash=Math.max(this.fx.flash,t*(this.soft||b1.matches?.25:1)),this.fx.lens.uniforms.uFlashColor.value.copy(e.mid).lerp(new G(1,1,1),.35)}focusWorld(){return this.camera.localToWorld(this.hands.focus(new U))}toScreen(e){let t=e.clone().project(this.camera);return{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight}}playerHit(e,t){this.shake=Math.max(this.shake,.8+t),this.kickV+=3.4*Math.min(2,t),this.fx.hurt=Math.max(this.fx.hurt,.45+.45*t),this.fx.desat=Math.max(this.fx.desat,.35+.3*t),this.fx.ca=Math.max(this.fx.ca,.9+t*.5),this.freeze=.05*Math.min(1.5,t),this.slow=.18*Math.min(1.8,t),this.endBlow(),this.flash(e,.28*Math.min(1.4,t));let n=new U(0,1.6,-1.3);this.fire.emit({pos:n,vel:new U(0,.3,1.2),spread:3.4,jitter:.25,life:.55,size:.014,color:e.spark,to:e.ember,gravity:3,drag:1},Math.round(70*t)),this.ev.hurt(t)}endBlow(){this.finale&&(this.finale=!1,this.freeze=.14,this.slow=1.1,this.fx.ca=1.6)}boom(e,t,n){this.target.hit(n),this.freeze=.05*Math.min(1.6,n),this.slow=.22*Math.min(1.8,n),this.endBlow(),this.flash(t,.3*Math.min(1.1,n)),this.fx.ca=Math.max(this.fx.ca,n),this.shake=Math.max(this.shake,n),this.ring.position.copy(e),this.ringAge=0,this.ringSize=3.4*Math.sqrt(n),this.ring.material.uniforms.uC.value.copy(t.mid);let r=Math.sqrt(n);this.fire.emit({pos:e,vel:new U(0,1.4,1.2),spread:9*r,life:.95,size:.055,color:t.spark,to:t.ember,gravity:7,drag:1.1},Math.round(320*n)),this.fire.emit({pos:e,vel:new U(0,.7,.4),spread:5.2*r,life:.62,size:.5*r,color:t.mid,to:t.ember,drag:3.4,grow:1.2,alpha:.2/r},Math.round(120*r)),this.smoke.emit({pos:e,vel:new U(0,.9,0),spread:2*r,life:2.2,size:.8,color:T1,grow:2,drag:1.5,gravity:-.3,alpha:.4},Math.round(34*n))}update(e,t){e=Math.min(e,.05);let n=e;this.freeze>0?(this.freeze-=e,n=e*.02):this.slow>0&&(this.slow-=e,n=e*.45),this.t+=n;let r=this.t;this.hands.update(e,r,t,this.smoke,this.fire),this.kickV+=(-95*this.kick-13*this.kickV)*n,this.kick+=this.kickV*n,this.shake*=Math.exp(-4.6*e);let i=this.shake*.05,a=e=>Math.sin(t*.061*e+e*9)*Math.sin(t*.037*e),o=this.rig,s=this.aim,c=1-Math.exp(-s.quick*e);for(let e of[`x`,`y`,`z`,`yaw`,`pitch`])o[e]+=(s[e]-o[e])*c;this.camera.position.set(o.x+Math.sin(r*.4)*.02+a(1)*i,1.72+o.y+Math.sin(r*.9)*.012+a(1.3)*i,o.z+this.kick*1.1),this.camera.rotation.set(.035+o.pitch+a(1.7)*i*.5,o.yaw+a(2.1)*i*.4,a(1.1)*i*.6),this.tensionNow+=((this.ready?this.tension:0)-this.tensionNow)*(1-Math.exp(-24*e)),this.camera.fov=52-this.kick*26-this.tensionNow*3,this.shiftNow+=(this.shift-this.shiftNow)*(1-Math.exp(-3.2*e)),Math.abs(this.shiftNow)>.001?this.camera.setViewOffset(innerWidth,innerHeight,-this.shiftNow*innerWidth,0,innerWidth,innerHeight):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld();let l=this.hands.focus(new U);this.runes.update(e,r,l),this.chargeNow+=(this.charge-this.chargeNow)*(1-Math.exp(-8*n)),this.formNow+=(+!!this.ready-this.formNow)*(1-Math.exp(-7*n)),l.z-=this.tensionNow*.4;let u=this.held===this.fxs[`lanza-ignea`];this.orb.root.position.copy(l),this.orb.root.rotation.set(.1*this.formNow,0,0),this.orb.form=u?this.formNow:0,this.orb.power=this.chargeNow*(this.held&&!u?1-.72*this.formNow:1)*(this.hands.visible.length||this.ready?1:.4)+this.tensionNow*.45,this.orb.update(r),this.held&&(this.held.held.visible=!0,this.held.held.position.copy(l),this.held.held.scale.setScalar(1+this.tensionNow*.5),this.held.hold(this.formNow,r,n));let d=this.camera.localToWorld(l.clone());if(this.chargeNow>.05){this.lit.k=Math.max(this.lit.k,this.chargeNow*(2.4+this.formNow*2.4)*(.85+.15*Math.sin(r*31))),this.lit.at.copy(d),this.lit.color.set(this.theme.light);let e=Math.random()<n*90*this.chargeNow?1+(n*60|0):0;for(let t=0;t<e;t++){let e=new U().randomDirection().multiplyScalar(.55);this.fire.emit({pos:d.clone().add(e),vel:e.multiplyScalar(-2.1),life:.42,size:.022,color:this.theme.ember,to:this.theme.spark})}}this.hot>0&&(this.hot-=n,this.hot<=0&&!this.charge&&(this.hands.glow=0,this.hands.color=S1));for(let e of[...this.live])e.age+=n,e.step(n,r)||(e.end(),this.live=this.live.filter(t=>t!==e));let f=Math.min(1,this.target.burn);f>.02&&this.lit.k<8&&(this.lit.k=11*f*(.8+.2*Math.sin(r*27)),this.target.chest(this.lit.at),this.lit.at.z+=.7,this.lit.color.set(Q.fuego.light));let p=this.lit.k;this.glowLight.intensity=p,this.glowLight.position.copy(this.lit.at),this.glowLight.color.copy(this.lit.color),this.lit.k=0,this.ringAge+=n;let m=this.ringAge/.5;if(this.ring.visible=m<1,m<1&&(this.ring.scale.setScalar(.2+this.ringSize*(1-(1-m)**3)),this.ring.material.uniforms.uA.value=(1-m)**1.6),this.view===`primera`&&Math.random()<e*9&&this.smoke.emit({pos:new U((Math.random()-.5)*9,.3+Math.random()*3,-2-Math.random()*8),vel:new U(.12,.05,0),spread:.1,life:5,size:.014,color:new G(.5,.6,.75),alpha:.5}),this.target===this.rival&&this.rival.root.visible&&this.rival.alive&&!this.rival.hidden&&Math.random()<e*26*this.aura*(1+this.rival.fury*1.3)){let e=Math.random()*Math.PI*2,t=.7+Math.random()*1.1,n=this.foeTheme,r=this.rival.root.localToWorld(new U(Math.cos(e)*t,.1+Math.random()*.6,Math.sin(e)*t*.6));this.fire.emit({pos:r,vel:new U(0,.7+Math.random()*.8,0),spread:.25,life:2+Math.random()*1.4,size:.02+Math.random()*.02,color:n.spark,to:n.ember,gravity:-.1,drag:.4})}if(this.target.update(n,r,this.fire,this.smoke),this.world.soft=this.soft,this.world.update(n,r,this.fire),this.scene.fog&&this.scene.fog.color.copy(this.world.fogColor),this.fire.update(n),this.smoke.update(n),this.videoPlane.material.uniforms.uT.value=r,this.videoPlane.material.uniforms.uTint.value.copy(this.theme.mid),this.videoPlane.material.uniforms.uHot.value=Math.min(1,this.chargeNow*.8+p/30),this.lowLife){this.beat+=e;let t=this.beat%1.15,n=Math.exp(-t*9)+(t>.22?.7*Math.exp(-(t-.22)*9):0);this.fx.hurt=Math.max(this.fx.hurt,.2+.26*n),this.beat>1.15&&(this.beat-=1.15,this.ev.sound(`latido`))}this.fx.update(e,r)}odd=!1;render(){this.odd=!this.odd,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=this.odd,this.fx.render()}};function D1(e){let t=innerWidth,n=innerHeight,r=t*(.3+Math.random()*.4),i=n*(.3+Math.random()*.35),a=Math.round(7+e*7),o=[],s=[];for(let c=0;c<a;c++){let l=c/a*Math.PI*2+(Math.random()-.5)*.5,u=r,d=i,f=(.14+Math.random()*.34)*Math.max(t,n)*(.55+.35*e),p=[{x:u,y:d}],m=5+(Math.random()*4|0);for(let e=0;e<m;e++)l+=(Math.random()-.5)*.55,u+=Math.cos(l)*f/m,d+=Math.sin(l)*f/m,p.push({x:u,y:d});if(s.push(p),o.push(`M`+p.map(e=>`${e.x.toFixed(0)} ${e.y.toFixed(0)}`).join(`L`)),Math.random()<.6){let e=p[2+(Math.random()*2|0)],t=l+(Math.random()<.5?.7:-.7),n=f*.35;o.push(`M${e.x.toFixed(0)} ${e.y.toFixed(0)}l${(Math.cos(t)*n).toFixed(0)} ${(Math.sin(t)*n).toFixed(0)}`)}}for(let e of[1,2])for(let t=0;t<a;t++)if(Math.random()<.75){let n=s[t][e],r=s[(t+1)%a][e];o.push(`M${n.x.toFixed(0)} ${n.y.toFixed(0)}L${r.x.toFixed(0)} ${r.y.toFixed(0)}`)}let c=o.join(``),l=document.createElement(`div`);l.className=`rajado`,l.innerHTML=`<svg viewBox="0 0 ${t} ${n}"><path d="${c}" class="sombra"/><path d="${c}"/></svg>`,document.querySelector(`#numeros`).append(l),setTimeout(()=>l.remove(),1700)}var O1=[`luna`,`garra`,`serpiente`,`cuernos`,`cuervo`,`calavera`],k1=class{app;why;close;el=mp(`<div class="pausa-menu" role="dialog" aria-label="${s(`Pausa`,`Pause`)}"><div class="tabla"></div></div>`);items;at=0;options=null;constructor(e,t,n,r){this.app=e,this.why=n,this.close=r,this.items=[[s(`Seguir`,`Resume`),r],...t,[s(`Opciones`,`Options`),()=>this.openOptions()],[s(`Menú principal`,`Main menu`),()=>e.go(`menu`)]],this.el.addEventListener(`pointerover`,e=>{let t=e.target.closest(`nav [data-i]`);t&&this.select(+t.dataset.i)}),this.el.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`nav [data-i]`);n?this.run(+n.dataset.i):t.closest(`[data-a="atras"]`)?this.list():t===this.el&&r()}),this.list(),e.sfx.tick()}get table(){return this.el.firstElementChild}list(){let e=!!this.options;this.options=null,this.table.className=`tabla`,this.table.innerHTML=`<h2>${s(`Pausa`,`Pause`)}</h2>${this.why?`<p class="por"></p>`:``}<nav>${this.items.map(([e],t)=>`<button data-i="${t}">${Kf(t===this.items.length-2?`ojo`:t===this.items.length-1?`corona`:O1[t%O1.length])}<span>${e}</span></button>`).join(``)}</nav>`,this.why&&(this.table.querySelector(`.por`).textContent=this.why),this.select(e?this.items.length-2:0,!0)}openOptions(){this.options=new jg(this.app,()=>this.list()),this.table.className=`tabla con-opciones`,this.table.replaceChildren(mp(`<h2>${s(`Opciones`,`Options`)}</h2>`),this.options.el,mp(`<button class="atras" data-a="atras"><kbd aria-hidden="true">Esc</kbd>${s(`Volver`,`Back`)}</button>`))}select(e,t=!1){(e!==this.at||t)&&(t||this.app.sfx.tick(),this.at=e,this.el.querySelectorAll(`nav [data-i]`).forEach((t,n)=>t.classList.toggle(`elegido`,n===e)))}run(e){this.app.sfx.good(),this.items[e][1]()}key(e){if(this.options)return this.options.key(e);let t=this.items.length;return e===`ArrowDown`||e===`ArrowUp`?(this.select((this.at+(e===`ArrowDown`?1:t-1))%t),!0):e===`Enter`||e===` `?(this.run(this.at),!0):((e===`Escape`||e.toLowerCase()===`p`)&&this.close(),!0)}},A1={luz:{falta:s(`La luz de frente, no atrás`,`Light in front of you, not behind`),mal:s(`Falta luz: prendé una frente a vos`,`Too dark: turn on a light in front of you`),ok:s(`Hay luz`,`Good light`)},manos:{falta:s(`Las dos manos a la vista`,`Both hands in view`),mal:s(`Veo una sola mano`,`I see only one hand`),ok:s(`Veo tus dos manos`,`I see both hands`)},distancia:{falta:s(`A un brazo de la cámara`,`An arm's length from the camera`),mal:``,ok:s(`A buena distancia`,`Good distance`)}};function j1(e,t){let n=mp(`<section class="inicio umbral">
    <div class="conjuro">
      <p class="sobre">${s(`El umbral`,`The Threshold`)}</p>
      <h2>${s(`Tus manos son el grimorio`,`Your hands are the grimoire`)}</h2>
      <p class="lema">${s(`Acá no hay teclas. Hacés sellos con las manos frente a la cámara, y los spells salen de ellas.`,`There are no keys here. You form seals with your hands before the camera, and the spells flow from them.`)}</p>
      <ul class="senales">${Object.entries(A1).map(([e,t])=>`<li data-g="${e}">${Kf(e===`luz`?`luna`:e===`manos`?`calavera`:`ojo`)}<span>${t.falta}</span></li>`).join(``)}</ul>
      <div class="acciones"><button class="btn entrar" data-a="despertar">${s(`Despertar el espejo`,`Wake the mirror`)}<kbd aria-hidden="true">Enter</kbd></button></div>
      <p class="nota" role="status">${s(`Tu cámara no sale de tu compu.`,`Your camera never leaves your computer.`)}</p>
    </div>
    <figure class="espejo-umbral">
      <div class="marco"><canvas></canvas><div class="duerme">${Kf(`ojo`)}<span>${s(`El espejo duerme`,`The mirror sleeps`)}</span></div></div>
      <figcaption class="camaras" hidden><button data-a="antes" aria-label="${s(`Cámara anterior`,`Previous camera`)}">◂</button><span></span><button data-a="despues" aria-label="${s(`Cámara siguiente`,`Next camera`)}">▸</button></figcaption>
    </figure>
  </section>`),r=Z(n,`.nota`),i=Z(n,`[data-a=despertar]`),a=(e,t=!1)=>{r.textContent=e,r.classList.toggle(`mal`,t)},o=(e,t,r=A1[e][t])=>{let i=Z(n,`[data-g=${e}]`);i.dataset.m=t,Z(i,`span`).textContent=r},c=null,l=null,u=null,d=[],f=[],p=0,m=1,h=!1,g=!1,_=()=>{!h&&n.isConnected&&(u?.draw(d,{points:!0,hot:n.classList.contains(`te-ve`)}),requestAnimationFrame(_))},v=()=>{if(h||!n.isConnected||!c)return;m=Pd(c),o(`luz`,m<.22?`mal`:`ok`);let e=performance.now()-p<400?d:[];o(`manos`,e.length>=2?`ok`:e.length?`mal`:`falta`);let t=e.length?Math.max(...e.map(e=>Math.hypot(e.pts[0].x-e.pts[9].x,e.pts[0].y-e.pts[9].y))):0;t?o(`distancia`,t>.24||t<.065?`mal`:`ok`,t>.24?s(`Alejate un poco`,`Move back a little`):t<.065?s(`Acercate un poco`,`Come a little closer`):A1.distancia.ok):o(`distancia`,`falta`);let r=[...n.querySelectorAll(`.senales li`)].every(e=>e.dataset.m===`ok`);n.classList.toggle(`te-ve`,r),r&&a(s(`El espejo te ve.`,`The mirror sees you.`)),setTimeout(v,250)},y=async()=>{f=await kd();let e=Z(n,`.camaras`);e.hidden=f.length<2;let t=(c?.srcObject)?.getVideoTracks()[0]?.getSettings().deviceId,r=Math.max(0,f.findIndex(e=>e.deviceId===t));Z(e,`span`).textContent=f[r]?.label.replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,``)||`${s(`Cámara`,`Camera`)} ${r+1}`},b=async e=>{if(!c||f.length<2||g)return;let t=c.srcObject?.getVideoTracks()[0]?.getSettings().deviceId,n=f[(f.findIndex(e=>e.deviceId===t)+e+f.length)%f.length];g=!0;try{await Ad(c,n.deviceId),await y()}catch{a(s(`Esa cámara no respondió. Probá con otra.`,`That camera didn't respond. Try another one.`),!0)}g=!1},x=async()=>{if(!g){g=!0,i.disabled=!0;try{a(s(`Permití la cámara en el aviso del navegador.`,`Allow the camera in the browser prompt.`)),c=await Nd(),n.classList.add(`despierto`),u=new pp(Z(n,`.espejo-umbral canvas`),c),requestAnimationFrame(_),y(),a(s(`Despertando el detector de manos…`,`Waking the hand tracker…`)),l=new Id,l.onFrame=e=>{e.hands.length&&(d=e.hands,p=performance.now())},await l.start(c,e),a(s(`Levantá las manos frente al espejo.`,`Raise your hands before the mirror.`)),i.innerHTML=`${s(`Cruzar el umbral`,`Cross the threshold`)}<kbd aria-hidden="true">Enter</kbd>`,i.dataset.a=`cruzar`,v()}catch(e){a(e instanceof Td?e.message:s(`No arrancó el detector de manos: ${e.message}`,`The hand tracker didn't start: ${e.message}`),!0);for(let e of(c?.srcObject)?.getTracks()??[])e.stop();c=null,l=null,n.classList.remove(`despierto`)}g=!1,i.disabled=!1}},S=()=>{i.dataset.a===`cruzar`&&c&&l&&!h?(h=!0,t({video:c,tracker:l})):x()};return n.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.a;(t===`despertar`||t===`cruzar`)&&S(),t===`antes`&&b(-1),t===`despues`&&b(1)}),navigator.permissions?.query({name:`camera`}).then(e=>{e.state===`granted`&&x()}).catch(()=>{}),{el:n,enter:S,step:e=>void b(e)}}var M1=e=>`url("data:image/svg+xml,${encodeURIComponent(e)}")`,N1=(e,t,n)=>M1(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${n}"/></filter></defs>
  <path d="M3 3 25 13.5 16.5 16 12.5 26.5Z" fill="${t}" opacity=".55" filter="url(#g)"/>
  <path d="M3 3 25 13.5 16.5 16 12.5 26.5Z" fill="#16120f" stroke="${e}" stroke-width="1.6" stroke-linejoin="miter"/>
  <path d="M3 3 16.5 16" stroke="#000" stroke-width="1" opacity=".7"/>
  <path d="M3 3 9 6.2 6.2 9Z" fill="${t}"/>
</svg>`),P1=`button:not(:disabled), [data-a], [data-s], summary, .fila-op, label.placa`;function F1(e){let t=document.documentElement;t.style.setProperty(`--cursor`,`${N1(`#cdbf9f`,`#ffb067`,1.2)} 3 3, default`),t.style.setProperty(`--cursor-vivo`,`${N1(`#ffcf8a`,`#ff8a24`,2.4)} 3 3, pointer`);let n=e=>!!e.target.closest?.(`input, textarea`);addEventListener(`contextmenu`,e=>{n(e)||e.preventDefault()}),addEventListener(`dragstart`,e=>{n(e)||e.preventDefault()});let r=null,i=0;addEventListener(`pointerover`,t=>{let n=t.target.closest?.(P1)??null;if(n===r)return;r=n;let a=performance.now();n&&a-i>45&&(i=a,e.hover())});let a=matchMedia(`(prefers-reduced-motion: reduce)`).matches;addEventListener(`pointerdown`,e=>{if(a||e.button!==0)return;let t=!!e.target.closest?.(P1),n=document.createElement(`div`);n.className=`chispas`,n.style.left=`${e.clientX}px`,n.style.top=`${e.clientY}px`;let r=t?11:5;for(let e=0;e<r;e++){let i=e/r*Math.PI*2+Math.random()*.6,a=(t?26:14)+Math.random()*(t?34:16),o=document.createElement(`i`);o.style.setProperty(`--x`,`${Math.cos(i)*a}px`),o.style.setProperty(`--y`,`${Math.sin(i)*a-10}px`),o.style.animationDuration=`${380+Math.random()*320}ms`,n.append(o)}document.body.append(n),setTimeout(()=>n.remove(),800)}),a||L1();let o=document.createElement(`div`);return o.id=`corte`,o.setAttribute(`aria-hidden`,`true`),document.body.append(o),{cut(t=!0){o.classList.remove(`va`),o.offsetWidth,o.classList.add(`va`),t&&e.swoosh()}}}var I1=new Set([`inicio`,`menu`,`grimorio`,`perfil`,`opciones`,`sala`,`duelo`,`calibracion`,`medir`]);function L1(){let e=document.createElement(`canvas`);e.id=`ceniza`,e.setAttribute(`aria-hidden`,`true`),document.body.append(e);let t=e.getContext(`2d`),n=[],r=0,i=0,a=performance.now(),o=()=>{let n=Math.min(devicePixelRatio,1.5);r=innerWidth,i=innerHeight,e.width=r*n,e.height=i*n,t.setTransform(n,0,0,n,0,0)};o(),addEventListener(`resize`,o);let s=e=>{let t=Math.random()<.45;return{x:Math.random()*r,y:e?Math.random()*i:i+10,vx:(Math.random()-.5)*8,vy:-(10+Math.random()*(t?26:12)),r:t?.8+Math.random()*1.6:1+Math.random()*2.2,life:6+Math.random()*8,age:e?Math.random()*4:0,hot:t,sway:Math.random()*6.28}},c=o=>{requestAnimationFrame(c);let l=Math.min((o-a)/1e3,.05);a=o;let u=document.body.dataset.pantalla??``,d=I1.has(u)&&!(u===`duelo`&&document.querySelector(`.duelo[data-fase]:not([data-fase=menu])`));if(e.style.opacity=d?`1`:`0`,!d||document.hidden)n.length=0;else{for(;n.length<46;)n.push(s(!0));t.clearRect(0,0,r,i);for(let e=n.length-1;e>=0;e--){let r=n[e];r.age+=l,r.sway+=l*1.3,r.x+=(r.vx+Math.sin(r.sway)*9)*l,r.y+=r.vy*l;let i=r.age/r.life;if(i>=1||r.y<-10){n[e]=s(!1);continue}let a=Math.sin(Math.PI*Math.min(i*1.4,1))*(r.hot?.9:.35)*(.75+.25*Math.sin(o/90+r.sway*5));r.hot?(t.fillStyle=`rgba(255,${130+(1-i)*70|0},50,${a*.25})`,t.beginPath(),t.arc(r.x,r.y,r.r*3.2,0,6.29),t.fill(),t.fillStyle=`rgba(255,${190+(1-i)*50|0},120,${a})`):t.fillStyle=`rgba(150,145,140,${a*.6})`,t.beginPath(),t.arc(r.x,r.y,r.r,0,6.29),t.fill()}}};requestAnimationFrame(c)}function R1(){let e=vm().image,t=e.width,n=e.data,r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`),a=i.createImageData(t,t),o=a.data;for(let e=0;e<t*t;e++){let t=(n[e*4]-127.5)/127,r=(n[e*4+1]-127.5)/127,i=n[e*4+2]/255,a=n[e*4+3]/255,s=Math.sqrt(Math.max(0,1-t*t-r*r)),c=Math.max(0,t*-.55+r*-.62+s*.56),l=(15+i*20+c*24)*(.5+a*.5);o[e*4]=l*1.02,o[e*4+1]=l,o[e*4+2]=l*1.08,o[e*4+3]=255}i.putImageData(a,0,0),r.toBlob(e=>{e&&document.documentElement.style.setProperty(`--piedra`,`url(${URL.createObjectURL(e)})`)})}var z1=new G(2.2,1.05,.36),B1=[`santuario`,`duelo`,`entrenador`,`tutorial`,`online`,`contrarreloj`],V1=class{stage;sfx=new xd;quiet=!1;options=Xg();profile=Yp();streaks=new Vp(this.profile);calibration=t_();classifier=new If(this.calibration);video=null;sim=null;light=1;demo=new zf;demoAt=-1;tracker=null;mode=null;paused=null;screen=`inicio`;ui=Z(document,`#ui`);hud;mirror=null;lastFrame=0;steady=new Hf;hands=[];rec=null;lastLight=0;stats={fps:60,det:0,hz:0,hzN:0,hzT:0};last=performance.now();feel;constructor(){this.stage=new E1(Z(document,`#escena`),{say:(e,t,n,r)=>this.float(e,t,n,r),sound:e=>{this.quiet||this.sfx.spell(e)},hurt:e=>{this.sfx.spell(`herida`),D1(e)}}),this.sfx.muted=this.options.muted,this.sfx.volume=this.options.volume,this.stage.soft=this.options.soft,this.classifier.tolerance=this.options.strict,this.applyQuality(),this.wear(),R1();let e=document.documentElement.style;for(let[t,n]of[[`--marco-perfil`,`marco-perfil`],[`--marco-opciones`,`marco-opciones`],[`--portada`,`portada`],[`--titulo-arte`,`titulo`]])e.setProperty(t,`url("${Yf(n)}")`);e.setProperty(`--pagina`,`url("${Yf(`pagina`,`webp`)}")`),e.setProperty(`--marco-fin`,`url("${Yf(`marco-fin`,`webp`)}")`);for(let t of[`sin`,`bronce`,`plata`,`oro`])e.setProperty(`--med-${t}`,`url("${Yf(`medallas/${t}`,`webp`)}")`);sp(),this.feel=F1(this.sfx),this.hud=Z(document,`#hud`),this.buildHud(),this.intro(),addEventListener(`keydown`,e=>this.key(e)),addEventListener(`keyup`,e=>{this.sim&&/^[1-8]$/.test(e.key)&&this.sim.set(null,performance.now())}),this.demo&&(this.demo.onFrame=e=>this.stage.feed(e))}gate=null;intro(){let e=mp(`<section class="inicio portada">
      <video class="viva" muted loop playsinline preload="auto" aria-hidden="true" src="${Yf(`portada`,`mp4`)}"></video>
      <div class="titulo"><h1>SpellHands</h1><span class="filo-titulo"></span></div>
      <p class="invoca">${s(`Tocá cualquier tecla`,`Press any key`)}</p>
      <nav class="idioma" aria-label="Idioma / Language"><button data-l="es" aria-pressed="${!o}">Español</button><i aria-hidden="true">◆</i><button data-l="en" aria-pressed="${o}">English</button></nav>
    </section>`),t=e.querySelector(`video`);t.addEventListener(`playing`,()=>t.classList.add(`corre`),{once:!0}),t.addEventListener(`error`,()=>t.remove()),t.play().catch(()=>{});let n=new URLSearchParams(location.search).has(`teclado`),r=()=>{e.dataset.va||(e.dataset.va=`1`,this.sfx.unlock(),this.sfx.music(!0),this.fullscreen(),n?(this.gate=null,this.enterKeyboard()):(e.classList.add(`se-va`),setTimeout(()=>this.crossing(),650)))};e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-l]`)?.dataset.l;t===`es`||t===`en`?l(t):r()}),this.gate=r,this.ui.replaceChildren(e);let i=this.stage;i.face(`rival`),i.foe(d[4]),i.rival.wake(.45),i.look({y:-.2,z:1.4,pitch:.1})}crossing(){let e=j1(new URLSearchParams(location.search).has(`cpu`)?`CPU`:`GPU`,e=>this.enterCamera(e));this.gate=t=>{t===`Enter`&&e.enter(),t===`ArrowLeft`&&e.step(-1),t===`ArrowRight`&&e.step(1)},this.ui.replaceChildren(e.el)}enterCamera({video:e,tracker:t}){this.gate=null,this.video=e,this.tracker=t,this.tracker.onFrame=e=>this.onFrame(e),this.stage.setVideo(e),this.begin();let n=e_();Object.keys(this.calibration).length?n.length?(this.go(`calibracion`,{seals:n}),this.toast(s(`${n.map(e=>X[e]).join(` y `)} cambió de forma para que la cámara lo vea mejor. Grabalo de nuevo, lleva unos segundos.`,`${n.map(e=>X[e]).join(` and `)} changed shape so the camera sees it better. Record it again, it takes a few seconds.`),9e3)):this.go(`menu`):(this.go(`calibracion`),this.profile.hitos.includes(`iniciacion`)||(this.back=`tutorial`)),t.delegate===`CPU`&&!new URLSearchParams(location.search).has(`cpu`)&&this.toast(s(`La detección va por el procesador porque no pude usar la placa de video. Puede ir más lento.`,`Hand tracking is running on the CPU because the graphics card wasn't available. It may be slower.`))}enterKeyboard(){this.sfx.unlock(),this.sim=new zf,this.sim.onFrame=e=>this.onFrame(e),this.classifier=new If,this.classifier.tolerance=this.options.strict,this.begin(),this.go(`menu`);let e=mp(`<div class="leyenda">${wd.map((e,t)=>`<span><kbd>${t+1}</kbd>${Kf(e)}${X[e]}</span>`).join(``)}<span class="lanza"><kbd>Espacio</kbd>Lanzar</span></div>`);this.toast(e,9e3)}begin(){this.demo=null,this.checkMedals(),this.stage.shift=0,this.stage.clear(),this.stage.rival.wake(0),this.stage.face(`muneco`),this.stage.setView(this.options.view===`espejo`&&!this.video?`primera`:this.options.view),this.mirror=new pp(Z(this.hud,`.espejo canvas`),this.video)}back=`santuario`;go(e,t={}){this.mode?.leave?.(),this.quiet=!1,this.feel.cut(),this.fullscreen(),this.paused?.el.remove(),this.paused=null,this.sfx.music(e===`menu`||e===`perfil`||e===`opciones`),Z(document,`#toast`).classList.remove(`ver`),e===`calibracion`&&this.sim&&(this.toast(s(`Para calibrar hace falta la cámara.`,`You need the camera to calibrate.`)),e=`santuario`),(e===`calibracion`||e===`medir`)&&this.screen!==`calibracion`&&this.screen!==`medir`&&(this.back=this.screen===`opciones`?`opciones`:`santuario`),this.screen=e,this.mode=e===`calibracion`?new yp(this,t.seals):e===`medir`?new s_(this):e===`menu`?new Xh(this):e===`grimorio`?new Kh(this,t.spell):e===`perfil`?new Ag(this):e===`opciones`?new Mg(this):e===`sala`?new Eg(this,t.code):e===`online`?new $h(this,t.match):e===`tutorial`?new p_(this):e===`duelo`?new Ph(this):e===`entrenador`?new Rg(this):e===`contrarreloj`?new Hg(this):new Ng(this,t.spell),this.ui.replaceChildren(this.mode.el),this.hud.hidden=!B1.includes(e),document.body.dataset.pantalla=e,this.syncHud()}fullscreen(){let e=navigator.keyboard;this.options.full?!document.fullscreenElement&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:`hide`}).then(()=>e?.lock?.([`Escape`])).catch(()=>{}):document.fullscreenElement&&(e?.unlock?.(),document.exitFullscreen().catch(()=>{}))}learn(e,t){if(this.sim)return;let n=Lf(this.calibration,e,this.hands,t);n&&this.setCalibration(n)}saveProfile(){Xp(this.profile)}setOption(e,t){let n=this.options;e in n&&typeof n[e]==typeof t&&(n[e]=t,this.sfx.volume=this.options.volume,this.sfx.setMuted(this.options.muted),this.stage.soft=this.options.soft,this.classifier.tolerance=this.options.strict,e===`skin`&&this.wear(),e===`quality`&&this.applyQuality(),e===`full`&&this.fullscreen(),e===`view`&&this.video&&this.screen!==`opciones`&&this.stage.setView(this.options.view),Zg(this.options),this.syncHud())}resetProfile(){this.profile=Kp(null),this.streaks=new Vp(this.profile),Xp(this.profile),this.wear()}countCast(e){this.profile.lanzados[e]=(this.profile.lanzados[e]??0)+1,this.streaks.cast(e,performance.now()),this.checkMedals()}onBreak(){this.streaks.broke()}earn(e){this.celebrate(zp(this.profile,e)),this.checkMedals()}checkMedals(){this.celebrate(Bp(this.profile)),Xp(this.profile)}milestone(e,t){this.profile.hitos.includes(e)||(this.profile.hitos.push(e),this.earn(t))}wear(e=this.options.skin){let t=Jp(this.profile,e)?e:`hueso`;for(let e of this.stage.hands.hands)e.skin(bh(t));t!==this.options.skin&&(this.options.skin=t,Zg(this.options))}gift(e){let t=bh(e);this.celebrate([{kind:`manos`,name:t.name}])}queue=[];showing=!1;celebrate(e){this.queue.push(...e),this.showing||this.nextAward()}nextAward(){let e=this.queue.shift();if(this.showing=!!e,!e)return;let t=e.kind===`nivel`?mp(`<div class="premio subio"><b>${s(`Nivel`,`Level`)} ${e.level}</b><span>${s(`Seguí así`,`Keep going`)}</span></div>`):e.kind===`manos`?mp(`<div class="premio oro"><b>${s(`Manos de ${e.name}`,`${e.name} Hands`)}</b><span>${s(`Elegilas en tu Perfil`,`Choose them in your Profile`)}</span></div>`):mp(`<div class="premio ${Ip[e.tier]}"><b>${e.name}</b><span>${s(`Medalla de ${Ip[e.tier]}, +${e.xp} de experiencia`,`${Lp[e.tier]} medal, +${e.xp} experience`)}</span></div>`);Z(document,`#premios`).append(t),e.kind===`nivel`?this.sfx.learned():this.sfx.spell(`mana`),setTimeout(()=>{t.remove(),this.nextAward()},2800)}bestTime(e,t){return t>=(this.profile.mejor[e]??1/0)?!1:(this.profile.mejor[e]=Math.round(t),Xp(this.profile),!0)}unlock(e){return!this.profile.desbloqueados.includes(e)&&(this.profile.desbloqueados.push(e),this.earn(Ap.learn),!0)}setCalibration(e){this.calibration=e,n_(e),this.classifier.load(e)}onFrame(e){let t=Math.min(120,Math.max(1,e.t-this.lastFrame));this.lastFrame=e.t,this.stats.det+=(e.cost-this.stats.det)*.1,this.stats.hzN++,e.t-this.stats.hzT>1e3&&(this.stats.hz=this.stats.hzN*1e3/(e.t-this.stats.hzT),this.stats.hzN=0,this.stats.hzT=e.t),this.video&&e.t-this.lastLight>800&&(this.light=Pd(this.video),this.lastLight=e.t);let{hands:n,guess:r}=Uf(this.steady,this.classifier,e);this.hands=n,this.rec&&(this.rec.log.add(e,r,this.screen,30),e.t>this.rec.until&&this.stopRec()),this.mode?.demo||this.stage.feed(e),this.paused||this.mode?.frame(e,r,t),this.hud.hidden||this.paintHud(e,r)}pause(e=``){return this.paused?!0:!B1.includes(this.screen)||this.mode?.canPause?.()===!1?!1:(this.paused=new k1(this,this.mode?.pauseItems?.()??[],e,()=>this.resume()),this.ui.append(this.paused.el),this.mode?.onPause?.(!0),!0)}dropPause(){this.paused?.el.remove(),this.paused=null,this.syncHud()}resume(){this.paused&&(this.paused.el.remove(),this.paused=null,this.syncHud(),this.mode?.onPause?.(!1))}buildHud(){this.hud.innerHTML=`
      <figure class="espejo"><canvas></canvas><figcaption></figcaption></figure>
      <button class="pausar" data-k="pausa" aria-label="${s(`Pausa`,`Pause`)}" title="${s(`Pausa`,`Pause`)}"><i></i><i></i></button>
      <div class="debug"><pre></pre><div><button data-k="simu" class="btn suave">Simular 1000 duelos</button><button data-k="rec" class="btn suave">Grabar 20 s de diagnóstico</button><button data-k="exp" class="btn suave">Exportar calibración</button><button data-k="imp" class="btn suave">Importar</button><button data-k="del" class="btn suave">Volver a la de fábrica</button></div></div>`,this.hud.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(this.command(t.dataset.k),t.blur())})}syncHud(){let e=this.options;this.hud.classList.toggle(`sin-espejo`,!e.mirror),this.hud.classList.toggle(`con-debug`,e.debug)}command(e){let t=this.options;if([`duelo`,`online`,`tutorial`].includes(this.screen)&&`fretcv`.includes(e))return!1;if(e===`v`&&this.video)t.view=t.view===`primera`?`espejo`:`primera`,this.stage.setView(t.view);else if(e===`m`)t.mirror=!t.mirror;else if(e===`s`)t.muted=!t.muted,this.sfx.setMuted(t.muted);else if(e===`d`)t.debug=!t.debug;else if(e===`pausa`)return this.pause()||this.mode?.key?.(`Escape`),!0;else if(e===`f`)return this.go(`duelo`),!0;else if(e===`r`)return this.go(`contrarreloj`),!0;else if(e===`e`)return this.go(`entrenador`),!0;else if(e===`c`)return this.go(`calibracion`),!0;else if(e===`t`)return this.go(`medir`),!0;else if(e===`simu`)this.simulate();else if(e===`rec`)this.rec||(this.rec={log:new r_,until:performance.now()+2e4},this.toast(`Grabando 20 segundos. Hacé los sellos y lanzá como jugando. Guarda los puntos de tus manos, no el video.`,2e4));else if(e===`exp`)this.exportCal();else if(e===`imp`)this.importCal();else if(e===`del`)confirm(`¿Borrar tu calibración y usar los sellos de fábrica?`)&&(this.setCalibration({}),this.toast(`Calibración borrada.`));else return!1;return Zg(t),this.syncHud(),!0}async stopRec(){let e=this.rec;this.rec=null;let t=await e.log.save({tipo:`libre`},this.calibration);this.toast(t?`Listo: quedó en la carpeta diagnostico, archivo ${t}.`:`No pude guardar el diagnóstico. Solo funciona abriendo el juego con Jugar.bat.`)}simulate(){let e=bd(1e3,`dificil`,`dificil`);this.toast(`${hp(e.turns)} turnos por duelo, ${Math.round(e.draws/e.games*100)}% de empates. Gana quien usó: ${e.spells.map(e=>`${e.name} ${Math.round(e.win*100)}%`).join(`, `)}.`,2e4)}exportCal(){let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([JSON.stringify(Qg(this.calibration))],{type:`application/json`})),e.download=`calibracion-spellhands.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)}importCal(){let e=document.createElement(`input`);e.type=`file`,e.accept=`.json,application/json`,e.onchange=async()=>{let t=null;try{t=$g(JSON.parse(await e.files[0].text()))}catch{}t&&Object.keys(t).length?(this.setCalibration(t),this.toast(`Calibración importada: ${Object.keys(t).length} sellos.`)):this.toast(`Ese archivo no es una calibración de SpellHands, o es de una versión vieja.`)},e.click()}paintHud(e,t){if(this.options.mirror){this.mirror?.draw(e.hands,{points:this.options.debug||!this.video,hot:!!t.seal});let n=Z(this.hud,`.espejo figcaption`),r=t.seal?X[t.seal]:e.hands.length?``:this.light<.2?s(`Hay poca luz`,`Too dark`):s(`No veo tus manos`,`I can't see your hands`);n.textContent!==r&&(n.textContent=r),n.classList.toggle(`si`,!!t.seal)}this.options.debug&&(Z(this.hud,`.debug pre`).textContent=[`dibujo ${this.stats.fps.toFixed(0)} fps, calidad ${5-this.stage.quality} de 5`,`detección ${this.stats.hz.toFixed(0)} por segundo, ${hp(this.stats.det)} ms (${this.tracker?.delegate??`teclado`})`,`manos ${e.hands.map(e=>e.side).join(` `)||`0`}   luz ${Math.round(this.light*100)}%`,`confianza ${Math.round(t.confidence*100)}%`,``,...t.ranking.slice(0,5).map(e=>`${X[e.seal].padEnd(10)} ${Number.isFinite(e.dist)?hp(e.dist,2):`  - `} / ${hp(e.limit,2)}${e.seal===t.seal?`  ✔`:``}${this.calibration[e.seal]?.length?``:`  (fábrica)`}`)].join(`
`))}float(e,t,n,r){let i=mp(`<b class="dano ${/^\d+$/.test(e)?t?``:`chico`:`dicho`}" style="--acento:${r}"></b>`);i.textContent=e,i.style.left=`${n.x}px`,i.style.top=`${n.y}px`,Z(document,`#numeros`).append(i),setTimeout(()=>i.remove(),1500)}toastT=0;toast(e,t=6e3){let n=Z(document,`#toast`);n.replaceChildren(e),n.classList.add(`ver`),clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>n.classList.remove(`ver`),t)}key(e){if(!(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.key!==`Escape`&&e.target.closest?.(`input`))){if(this.paused)this.paused.key(e.key),e.preventDefault();else if(!this.mode)this.gate&&![`Shift`,`Control`,`Alt`,`Meta`,`Tab`].includes(e.key)&&(e.preventDefault(),this.gate(e.key));else if((e.key===`Escape`||e.key.toLowerCase()===`p`)&&this.pause())e.preventDefault();else{if(this.sim){let t=performance.now();if(/^[1-8]$/.test(e.key)){this.sim.set(wd[e.key-1],t);return}if(e.key===` `){this.sim.push(t),e.preventDefault();return}}this.mode?.key?.(e.key)?e.preventDefault():this.hud.hidden||this.command(e.key.toLowerCase())}}}slow={n:0,bad:0,rest:4};applyQuality(){this.slow={n:0,bad:0,rest:3},this.stage.setQuality(this.options.quality===`baja`?3:0)}watch(e){let t=this.slow;this.options.quality!==`auto`||document.hidden||e>.4||e<=0||(t.rest>0?t.rest-=e:(t.n++,e>1/46&&t.bad++,t.n<100||(t.bad>55&&this.stage.quality<x1.length-1&&(this.stage.setQuality(this.stage.quality+1),t.rest=1.5),t.n=t.bad=0)))}tick(e){let t=(e-this.last)/1e3;if(this.last=e,t>0&&(this.stats.fps+=(1/t-this.stats.fps)*.05),this.watch(t),this.sim?.tick(e),this.demo){let t=Math.floor(e/1700)%wd.length;t!==this.demoAt&&(this.demoAt=t,this.stage.world.clearStones(),this.stage.world.lightStone(wd[t],z1)),this.demo.set(wd[t],e),this.demo.tick(e)}this.paused||this.mode?.tick?.(Math.min(250,t*1e3)),this.stage.update(t,e),this.stage.render()}run(){let e=t=>{this.tick(t),requestAnimationFrame(e)};requestAnimationFrame(e)}};try{let e=new V1;new URLSearchParams(location.search).has(`pausa`)?Object.assign(window,{app:e}):e.run()}catch(e){document.querySelector(`#ui`).innerHTML=`<section class="inicio"><h1>SpellHands</h1><p class="lema">${s(`No pude iniciar los gráficos 3D. Fijate que la aceleración por hardware esté activada en Chrome o Edge (Configuración, Sistema) y recargá.`,`I couldn't start the 3D graphics. Make sure hardware acceleration is on in Chrome or Edge (Settings, System) and reload.`)}</p><p class="nota mal"></p></section>`,document.querySelector(`.nota`).textContent=String(e.message)}