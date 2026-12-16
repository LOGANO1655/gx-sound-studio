(()=>{
const games=[
["rush","🏃","ROOFTOP RUSH","A neon endless-runner challenge"],
["snake","🐍","SNAKE EVOLUTION","Classic Snake, upgraded"],
["survival","⚡","PULSE SURVIVAL","A fast reaction gauntlet"],
["dungeon","🗝️","RIFT RUNNER","Explore shifting rooms, collect relics, escape"],
["grid","🛡️","GRID WARS","Build, upgrade, survive endless waves"],
["mind","🧠","MIND MELT","Quick-fire logic and number puzzles"],
["arena","🏆","GX ARENA","Three-stage skill gauntlet"],
["drift","🚀","NEON DRIFT","Thread through a high-speed traffic grid"],
["beat","🎵","BEAT BLITZ","Hit the rhythm window for a perfect streak"],
["forge","🧩","PIXEL FORGE","Remember the pattern as it grows"]
];
const css=[
"#gxArcadeLaunch{background:linear-gradient(110deg,#ff315b,#a855f7)!important;color:white!important;font-weight:900!important}",
"#gxArcade{position:fixed;inset:0;z-index:99990;background:rgba(5,5,12,.98);color:white;display:none;overflow:auto;font-family:inherit}",
"#gxArcade.open{display:block}#gxArcade *{box-sizing:border-box}",
".gxa{max-width:1050px;margin:auto;padding:24px 16px 60px}",
".gxahead{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #40364e;padding-bottom:16px}",
".gxatitle{font-size:32px;font-weight:1000;letter-spacing:2px}.gxatitle span{color:#ff4772}",
".gxabtn{border:1px solid #51405e;background:#252033;color:white;padding:11px 15px;border-radius:9px;font-weight:800;cursor:pointer}",
".gxaprimary{background:linear-gradient(100deg,#ff315b,#a855f7);border:0}",
".gxastats{display:flex;gap:12px;margin:18px 0;color:#bbb}.gxastats b{color:white}",
".gxagrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-top:20px}",
".gxacard,.gxagame{background:#191625;border:1px solid #393047;border-radius:14px;padding:18px}",
".gxacard{display:flex;flex-direction:column;gap:9px;min-height:165px}.gxacard p,.gxamut{color:#aaa;font-size:13px;flex:1}",
".gxagame{margin-top:20px;min-height:260px}.gxascore{font-size:22px;font-weight:900;color:#ff7794;margin:14px 0}",
".gxacanvas{display:block;width:min(100%,500px);height:auto;background:#090912;border:1px solid #51405e;margin:15px auto;border-radius:9px}",
".gxacells{display:grid;grid-template-columns:repeat(5,48px);gap:5px;justify-content:center;margin:18px auto}",
".gxacell{height:48px;background:#282238;border:1px solid #51405e;border-radius:7px;color:white;cursor:pointer;font-size:18px}",
".gxacell.t{background:#9b50d9}.gxacell.e{background:#9d354b}", "#gxArcade{background:radial-gradient(ellipse at 50% -20%,#30204a 0%,#090812 55%,#05050a 100%);backdrop-filter:blur(18px)}", ".gxa{max-width:1280px;padding:clamp(16px,3vw,38px) clamp(14px,3vw,32px) 70px}", ".gxahead{position:sticky;top:0;z-index:5;background:rgba(9,8,18,.9);backdrop-filter:blur(16px);margin:0 -8px;padding:14px 8px;border-color:#ffffff20}", ".gxatitle{font-size:clamp(27px,4vw,42px);text-shadow:0 0 28px #a855f755}", ".gxacard,.gxagame{background:linear-gradient(145deg,#211b31,#11101c 70%);border:1px solid #ffffff18;box-shadow:0 14px 38px #0006}", ".gxacard{min-height:205px;position:relative;overflow:hidden;transition:transform .18s,border-color .18s,box-shadow .18s}.gxacard:before{content:\"\";position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,#ff315b,#a855f7,#22d3ee)}.gxacard:hover{transform:translateY(-4px);border-color:#b66cff88;box-shadow:0 18px 44px #0009}", ".gxabtn{transition:transform .14s,filter .14s,border-color .14s}.gxabtn:hover{filter:brightness(1.2);transform:translateY(-1px);border-color:#c084fc}.gxabtn:focus-visible{outline:2px solid #22d3ee;outline-offset:3px}", ".gxaprimary{box-shadow:0 6px 24px #a855f744}", ".gxagame{min-height:calc(100vh - 155px);padding:clamp(16px,3vw,30px)}", ".gxacanvas{width:min(100%,680px);max-height:68vh;object-fit:contain;box-shadow:0 12px 40px #0008}", "#gxArcade:fullscreen{overflow:auto;background:#080711}#gxArcade:fullscreen .gxa{max-width:none;min-height:100vh;padding:20px clamp(18px,4vw,64px) 50px}#gxArcade:fullscreen .gxagame{min-height:calc(100vh - 140px)}#gxArcade:fullscreen .gxacanvas{max-height:72vh}", ".gxa-actions{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}.gxastats{flex-wrap:wrap;align-items:center}", "@media(max-width:600px){.gxastats{font-size:12px;gap:8px}.gxacells{grid-template-columns:repeat(5,min(16vw,48px))}.gxacell{height:min(16vw,48px)}.gxagame{padding:14px;border-radius:14px}}"
].join("");
const st=document.createElement("style");st.textContent=css;st.textContent+="\n.gx-avatar-doll{position:relative;display:inline-block;width:74px;height:92px;flex:0 0 auto;vertical-align:middle}.gx-avatar-doll.gx-avatar-size-small{width:46px;height:54px;transform:scale(.7);transform-origin:center}.gx-avatar-doll.gx-avatar-size-large{width:110px;height:132px;transform:scale(1.08);transform-origin:center}.gx-avatar-head{position:absolute;left:22%;top:15%;width:56%;height:48%;border-radius:46% 46% 43% 43%;background:var(--face);border:2px solid #1c1524;z-index:2;box-shadow:inset 0 -4px #0001}.gx-avatar-head i{position:absolute;top:45%;width:5px;height:5px;border-radius:50%;background:var(--eyes)}.gx-avatar-head i:first-child{left:25%}.gx-avatar-head i:nth-child(2){right:25%}.gx-avatar-head b{position:absolute;left:42%;bottom:18%;width:16%;height:2px;border-radius:3px;background:#75483c}.gx-avatar-hair{position:absolute;z-index:3;left:20%;top:9%;width:60%;height:28%;background:var(--hair);border-radius:55% 55% 20% 20%;clip-path:polygon(0 100%,4% 25%,25% 0,75% 0,100% 30%,94% 100%,72% 68%,53% 100%,34% 68%,16% 100%)}.gx-hair-long{height:49%;border-radius:45% 45% 18% 18%;clip-path:polygon(0 100%,0 25%,20% 0,80% 0,100% 25%,100% 100%,80% 86%,74% 100%,25% 100%,18% 86%)}.gx-hair-curly{height:34%;border-radius:50%;clip-path:circle(50%)}.gx-hair-swept{width:70%;left:15%;height:25%;transform:rotate(-9deg);clip-path:polygon(0 80%,10% 30%,70% 0,100% 30%,88% 70%,45% 60%)}.gx-hair-shaved{height:8%;top:13%;clip-path:none;border-radius:50%}.gx-avatar-body{position:absolute;left:13%;bottom:0;width:74%;height:43%;border-radius:35% 35% 13% 13%;background:var(--outfit);border:2px solid #171322;box-shadow:inset 0 5px #ffffff28}.gx-avatar-feminine .gx-avatar-body{left:20%;width:60%;border-radius:32% 32% 18% 18%}.gx-avatar-robot .gx-avatar-head{border-radius:18%;background:#b9c7d8}.gx-avatar-robot .gx-avatar-head i{background:#22d3ee;width:8px;height:8px;top:40%}.gx-outfit-sport{clip-path:polygon(10% 0,90% 0,100% 100%,0 100%)}.gx-outfit-armor{border-radius:22% 22% 8% 8%;box-shadow:inset 0 0 0 4px #ffffff35,inset 0 8px #ffffff33}.gx-outfit-hoodie{border-radius:38% 38% 12% 12%}.gx-avatar-hat,.gx-avatar-companion,.gx-avatar-aura{position:absolute;z-index:5;font-size:19px;line-height:1}.gx-avatar-hat{top:0;right:2px}.gx-avatar-companion{right:-8px;bottom:14px}.gx-avatar-aura{left:-9px;top:35px}.gx-character-avatar{width:60px;height:64px;overflow:visible;border:0;background:transparent;box-shadow:none}.gx-character-avatar .gx-avatar-doll{margin-left:4px}.gx-character-preview{align-items:center;min-height:165px}.gx-character-preview>.gx-avatar-doll{margin:0 12px}.gx-look-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:16px 0}.gx-look-field{display:grid;gap:7px;padding:14px;border:1px solid #ffffff1c;border-radius:13px;background:#ffffff08}.gx-look-field b{font-size:13px}.gx-look-field select{width:100%;padding:11px;border-radius:9px;border:1px solid #6b5b7b;background:#211b31;color:white;font:inherit}.gx-character-chip .gx-character-avatar{display:flex;align-items:center;justify-content:center}\n";st.textContent+="\n.gx-avatar-doll{position:relative;display:inline-block;width:74px;height:92px;flex:0 0 auto;vertical-align:middle}.gx-avatar-doll.gx-avatar-size-small{width:46px;height:54px;transform:scale(.7);transform-origin:center}.gx-avatar-doll.gx-avatar-size-large{width:110px;height:132px;transform:scale(1.08);transform-origin:center}.gx-avatar-head{position:absolute;left:22%;top:15%;width:56%;height:48%;border-radius:46% 46% 43% 43%;background:var(--face);border:2px solid #1c1524;z-index:2;box-shadow:inset 0 -4px #0001}.gx-avatar-head i{position:absolute;top:45%;width:5px;height:5px;border-radius:50%;background:var(--eyes)}.gx-avatar-head i:first-child{left:25%}.gx-avatar-head i:nth-child(2){right:25%}.gx-avatar-head b{position:absolute;left:42%;bottom:18%;width:16%;height:2px;border-radius:3px;background:#75483c}.gx-avatar-hair{position:absolute;z-index:3;left:20%;top:9%;width:60%;height:28%;background:var(--hair);border-radius:55% 55% 20% 20%;clip-path:polygon(0 100%,4% 25%,25% 0,75% 0,100% 30%,94% 100%,72% 68%,53% 100%,34% 68%,16% 100%)}.gx-hair-long{height:49%;border-radius:45% 45% 18% 18%;clip-path:polygon(0 100%,0 25%,20% 0,80% 0,100% 25%,100% 100%,80% 86%,74% 100%,25% 100%,18% 86%)}.gx-hair-curly{height:34%;border-radius:50%;clip-path:circle(50%)}.gx-hair-swept{width:70%;left:15%;height:25%;transform:rotate(-9deg);clip-path:polygon(0 80%,10% 30%,70% 0,100% 30%,88% 70%,45% 60%)}.gx-hair-shaved{height:8%;top:13%;clip-path:none;border-radius:50%}.gx-avatar-body{position:absolute;left:13%;bottom:0;width:74%;height:43%;border-radius:35% 35% 13% 13%;background:var(--outfit);border:2px solid #171322;box-shadow:inset 0 5px #ffffff28}.gx-avatar-feminine .gx-avatar-body{left:20%;width:60%;border-radius:32% 32% 18% 18%}.gx-avatar-robot .gx-avatar-head{border-radius:18%;background:#b9c7d8}.gx-avatar-robot .gx-avatar-head i{background:#22d3ee;width:8px;height:8px;top:40%}.gx-outfit-sport{clip-path:polygon(10% 0,90% 0,100% 100%,0 100%)}.gx-outfit-armor{border-radius:22% 22% 8% 8%;box-shadow:inset 0 0 0 4px #ffffff35,inset 0 8px #ffffff33}.gx-outfit-hoodie{border-radius:38% 38% 12% 12%}.gx-avatar-hat,.gx-avatar-companion,.gx-avatar-aura{position:absolute;z-index:5;font-size:19px;line-height:1}.gx-avatar-hat{top:0;right:2px}.gx-avatar-companion{right:-8px;bottom:14px}.gx-avatar-aura{left:-9px;top:35px}.gx-character-avatar{width:60px;height:64px;overflow:visible;border:0;background:transparent;box-shadow:none}.gx-character-avatar .gx-avatar-doll{margin-left:4px}.gx-character-preview{align-items:center;min-height:165px}.gx-character-preview>.gx-avatar-doll{margin:0 12px}.gx-look-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:16px 0}.gx-look-field{display:grid;gap:7px;padding:14px;border:1px solid #ffffff1c;border-radius:13px;background:#ffffff08}.gx-look-field b{font-size:13px}.gx-look-field select{width:100%;padding:11px;border-radius:9px;border:1px solid #6b5b7b;background:#211b31;color:white;font:inherit}.gx-character-chip .gx-character-avatar{display:flex;align-items:center;justify-content:center}\n";st.textContent+="\n#gxArcade.gx-focus-mode{overflow:hidden!important;background:#080711!important}\n#gxArcade.gx-focus-mode .gxa{max-width:none!important;width:100%!important;height:100dvh!important;min-height:100vh!important;padding:0!important;overflow:hidden!important}\n#gxArcade.gx-focus-mode .gxahead,#gxArcade.gx-focus-mode .gxastats,#gxArcade.gx-focus-mode>.gxa>p{display:none!important}\n#gxArcade.gx-focus-mode #gxaGrid[hidden]{display:none!important}\n#gxArcade.gx-focus-mode #gxaGame[hidden]{display:none!important}\n#gxArcade.gx-focus-mode #gxaGame{display:block!important;position:fixed!important;inset:0!important;z-index:20!important;margin:0!important;padding:72px clamp(14px,3vw,48px) 30px!important;border:0!important;border-radius:0!important;min-height:100dvh!important;height:100dvh!important;overflow:auto!important;background:radial-gradient(ellipse at 50% 0%,#30204a,#090812 65%)!important}\n#gxArcade.gx-focus-mode #gxaGame>h2{margin-top:18px}\n#gxArcade.gx-focus-mode .gx-focus-exit{display:block!important;position:fixed;top:12px;right:14px;z-index:40;background:#30223e;border:1px solid #ffffff55;box-shadow:0 8px 28px #0009}\n#gxArcade.gx-focus-mode .gx-character-chip{max-width:1100px;margin:10px auto 18px}\n#gxArcade.gx-focus-mode .gxacanvas{max-height:70vh}\n.gx-focus-exit{display:none}\n.gx-character-live .gx-character-big{isolation:isolate;animation:gxAvatarPulse 2.6s ease-in-out infinite}\n.gx-character-live .gx-character-big:before{content:\"\";position:absolute;inset:-9px;border:2px solid var(--gx-avatar);border-radius:30px;opacity:.55;animation:gxAvatarRing 2.4s ease-out infinite;z-index:-1}\n.gx-character-live .gx-character-big i{position:absolute;left:-12px;bottom:-12px;font-style:normal;font-size:24px}\n.gx-character-live .gx-character-big em{position:absolute;right:-14px;bottom:-12px;font-style:normal;font-size:24px}\n.gx-character-live .gx-character-big span{z-index:2}\n@keyframes gxAvatarPulse{50%{transform:translateY(-4px) rotate(2deg);filter:drop-shadow(0 0 14px var(--gx-avatar))}}\n@keyframes gxAvatarRing{0%{transform:scale(.85);opacity:.7}100%{transform:scale(1.3);opacity:0}}";
st.textContent += `
.gxagrid{grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:18px}
.gxacard{min-height:238px;padding:21px;border-radius:19px;isolation:isolate}
.gxacard:after{content:"";position:absolute;inset:auto -28px -65px auto;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle,#a855f733,transparent 68%);z-index:-1;pointer-events:none}
.gxacard [data-card-icon]{display:grid;place-items:center;width:58px;height:58px;border-radius:17px;background:linear-gradient(145deg,#ffffff18,#ffffff05);border:1px solid #ffffff22;font-size:31px;box-shadow:inset 0 1px #ffffff20,0 8px 24px #0005}
.gxacard b{font-size:17px;letter-spacing:.7px}
.gxacard p{font-size:13px;line-height:1.55;color:#b9b4c8}
.gxacard small{font-size:10px;letter-spacing:1.2px;color:#aaa2bc}
.gxagame{border-radius:22px;background:linear-gradient(145deg,#171426ee,#0c0c16f5);border-color:#ffffff20;box-shadow:0 22px 70px #0008,inset 0 1px #ffffff10}
.gxagame h2{font-size:clamp(24px,4vw,34px);letter-spacing:1px;margin:20px 0 8px}
.gxagame .gxamut{line-height:1.65;color:#bcb7cb;max-width:760px}
.gxascore{font-size:clamp(17px,2.4vw,23px);letter-spacing:.5px;text-shadow:0 0 18px #a855f744}
.gxacanvas{border-radius:17px;border-color:#ffffff20;box-shadow:0 18px 50px #0008,0 0 32px #a855f711}
.gxa-actions{align-items:center}
.gxagame button:disabled{opacity:.42;cursor:not-allowed;filter:grayscale(.35)}
.gxa-rift-grid{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:5px;width:min(100%,510px);margin:20px auto;padding:10px;border-radius:18px;background:#080a14;border:1px solid #ffffff18;box-shadow:inset 0 0 35px #0009}
.gxa-rift-tile{aspect-ratio:1;border-radius:9px;border:1px solid #ffffff0d;background:linear-gradient(145deg,#20263a,#151a2b);color:white;font-size:clamp(15px,3vw,25px);display:grid;place-items:center;padding:0;min-width:0}
.gxa-rift-tile.wall{background:linear-gradient(145deg,#34314c,#211e34);border-color:#8b5cf633;box-shadow:inset 0 2px 8px #0008}
.gxa-rift-tile.player{background:linear-gradient(145deg,#22d3ee,#2563eb);box-shadow:0 0 18px #22d3ee77;border-color:#a5f3fc}
.gxa-rift-tile.exit{background:linear-gradient(145deg,#facc15,#b45309);box-shadow:0 0 16px #facc1566}
.gxa-rift-tile.relic{background:linear-gradient(145deg,#a855f7,#6d28d9);box-shadow:0 0 15px #a855f766}
.gxa-rift-tile.enemy{background:linear-gradient(145deg,#fb7185,#9f1239);box-shadow:0 0 15px #fb718566}
.gxa-rift-tile:focus-visible{outline:2px solid white;outline-offset:2px}
.gxa-hud{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:12px 0}
.gxa-hud span{padding:9px 13px;border:1px solid #ffffff18;border-radius:12px;background:#ffffff08;color:#e9e4f5;font-size:12px;font-weight:800;letter-spacing:.5px}
@media(max-width:600px){.gxa-rift-grid{gap:3px;padding:6px}.gxa-rift-tile{border-radius:6px}.gxacard{min-height:210px}}
.gxa{max-width:1660px;width:100%}
.gxagame{width:100%;min-height:calc(100vh - 115px);padding:clamp(18px,3vw,38px)}
.gxacanvas{width:min(100%,1000px);max-height:78vh}
.gxagame #driftCanvas{width:min(100%,1000px)!important;max-height:78vh}
#gxArcade:fullscreen .gxagame{min-height:calc(100vh - 105px)}
#gxArcade:fullscreen .gxacanvas{max-height:80vh}
@media(min-width:900px){.gxagame{padding:30px 42px}.gxagame #driftCanvas{max-width:1000px}}
.gx-character-chip{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 15px;margin:15px 0 20px;border:1px solid color-mix(in srgb,var(--gx-avatar,#22d3ee) 45%,transparent);border-radius:15px;background:linear-gradient(100deg,color-mix(in srgb,var(--gx-avatar,#22d3ee) 15%,#151321),#171321);box-shadow:0 8px 28px #0005}
.gx-character-avatar{position:relative;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:color-mix(in srgb,var(--gx-avatar,#22d3ee) 28%,#111827);border:2px solid var(--gx-avatar,#22d3ee);font-size:25px;box-shadow:0 0 18px color-mix(in srgb,var(--gx-avatar,#22d3ee) 45%,transparent)}
.gx-character-avatar i{position:absolute;right:-7px;top:-12px;font-size:18px;font-style:normal}
.gx-character-chip>span:nth-child(2){display:grid;gap:3px;flex:1;min-width:150px}
.gx-character-chip small,.gx-character-preview small{display:block;color:#aaa;font-size:11px}
.gx-character-side{font-size:21px}
.gx-character-preview{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:18px;margin:15px 0;border-radius:18px;border:1px solid color-mix(in srgb,var(--gx-avatar) 55%,transparent);background:linear-gradient(110deg,color-mix(in srgb,var(--gx-avatar) 18%,#151321),#11101b)}
.gx-character-big{position:relative;display:grid;place-items:center;width:88px;height:88px;border-radius:25px;background:color-mix(in srgb,var(--gx-avatar) 35%,#111827);border:3px solid var(--gx-avatar);font-size:51px;box-shadow:0 0 32px color-mix(in srgb,var(--gx-avatar) 50%,transparent)}
.gx-character-big span{position:absolute;right:-8px;top:-15px;font-size:28px}
.gx-character-preview>div:nth-child(2){flex:1;min-width:150px;display:grid;gap:7px}
.gx-character-preview>strong{font-size:19px}
.gx-character-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:17px 0}
.gx-character-shop{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}.gx-character-live{min-height:145px}.gx-character-live .gx-character-big{width:104px;height:104px}
.gx-character-item{display:flex;flex-direction:column;align-items:center;gap:8px;padding:15px 10px;text-align:center;border:1px solid #ffffff18;border-radius:15px;background:linear-gradient(145deg,#211b31,#11101c)}
.gx-character-item-icon{display:grid;place-items:center;width:55px;height:55px;border-radius:17px;background:color-mix(in srgb,var(--gx-item-color) 20%,#151321);border:1px solid color-mix(in srgb,var(--gx-item-color) 60%,transparent);font-size:29px;box-shadow:0 0 18px color-mix(in srgb,var(--gx-item-color) 30%,transparent)}
.gx-character-item small{color:#aaa;font-size:11px;min-height:14px}
.gx-character-item button{width:100%;font-size:11px;padding:9px 5px}
.gx-character-home{grid-column:1/-1;min-height:190px!important}.gx-character-chip{position:relative}.gx-emote-bubble{position:absolute;right:155px;top:2px;z-index:20;padding:12px 18px;border:1px solid #ffffff33;border-radius:15px;background:#171321;box-shadow:0 10px 35px #0009;font-size:20px;opacity:0;pointer-events:none;transform:translateY(8px)}.gx-emote-bubble.show{animation:gxEmotePop 1.7s ease forwards}@keyframes gxEmotePop{0%{opacity:0;transform:translateY(8px)}12%,75%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-5px)}}#gxaGame{position:relative}


`;
st.textContent+="\n.gx-avatar-vector{display:block;width:74px;height:88px;flex:0 0 auto;overflow:visible;filter:drop-shadow(0 5px 8px #0008)}.gx-avatar-vector.gx-avatar-size-small{width:46px;height:54px}.gx-avatar-vector.gx-avatar-size-large{width:110px;height:132px}.gx-character-avatar{display:flex;align-items:center;justify-content:center;overflow:visible}\n";
st.textContent += "\n#gxArcade.gx-focus-mode{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;overflow:hidden!important}\n#gxArcade.gx-focus-mode .gxa{width:100%!important;max-width:none!important;height:100dvh!important;min-height:100dvh!important;padding:0 2vw 3vh!important;overflow:auto!important}\n#gxArcade.gx-focus-mode #gxaGrid{min-height:calc(100dvh - 90px);align-content:center}\n#gxArcade.gx-focus-mode #gxaGame{position:relative!important;inset:auto!important;width:100%!important;min-height:calc(100dvh - 80px)!important;height:auto!important;max-height:none!important;margin:0!important;padding:clamp(12px,2vw,30px)!important;overflow:auto!important}\n#gxArcade.gx-focus-mode .gxacanvas{width:min(100%,1100px)!important;max-height:72dvh!important}\n";
document.head.appendChild(st);
let launch=document.getElementById("gxArcadeLaunch");
if(!launch){launch=document.createElement("button");launch.id="gxArcadeLaunch";launch.className="small-button";launch.textContent="🎮 GX ARCADE";const actions=document.querySelector(".search-actions");(actions||document.body).appendChild(launch)}
const root=document.createElement("section");root.id="gxArcade";root.innerHTML='<div class="gxa"><header class="gxahead"><div class="gxatitle">GX <span>ARCADE</span></div><div style="display:flex;gap:8px;align-items:center"><button class="gxabtn" id="gxaMusic">♫ MUSIC ON</button><button class="gxabtn" id="gxaSound">🔊 SFX ON</button><button class="gxabtn" id="gxaFullscreen">⛶ FULLSCREEN</button><button class="gxabtn" id="gxaClose">✕ CLOSE</button></div></header><div class="gxastats">LEVEL <b id="gxaLevel">1</b>　 XP <b id="gxaXP">0</b>　 COINS <b id="gxaCoins">0</b>　<button class="gxabtn" id="gxaLeaderboard">🏆 LEADERBOARD</button></div><p class="gxamut">TEN GAMES. ONE ARCADE. Choose your next challenge.</p><div class="gxagrid" id="gxaGrid"></div><div class="gxagame" id="gxaGame" hidden></div></div>';document.body.appendChild(root);
const $=id=>document.getElementById(id);const gxAudio=(()=>{let ac=null,master=null,music=null,sfx=null,on=true,mus=true,scene="menu",timer=null,step=0,ready=false;const tracks={menu:[92,110,"sine",[0,3,7,10]],rush:[132,146.8,"triangle",[0,3,5,7,10]],snake:[108,130.8,"sine",[0,2,5,7,9]],survival:[124,164.8,"triangle",[0,2,4,7,9]],dungeon:[76,98,"sine",[0,3,5,7,10]],grid:[116,123.5,"triangle",[0,2,5,7,9]],mind:[88,130.8,"sine",[0,2,4,7,11]],arena:[128,146.8,"triangle",[0,2,4,7,9]],drift:[138,110,"sawtooth",[0,2,5,7,9]],beat:[120,130.8,"triangle",[0,2,4,7,9]],forge:[96,123.5,"sine",[0,2,5,7,9]]};function setup(){if(ac)return true;let A=window.AudioContext||window.webkitAudioContext;if(!A)return false;ac=new A();master=ac.createGain();music=ac.createGain();sfx=ac.createGain();master.gain.value=.72;music.gain.value=mus?.2:0;sfx.gain.value=on?.75:0;music.connect(master);sfx.connect(master);master.connect(ac.destination);return true}function unlock(){if(!on&&!mus)return;if(!setup())return;if(ac.state==="suspended")ac.resume();ready=true;if(mus)start()}function tone(f,d=.2,w="sine",v=.06,delay=0,slide=0){if(!ac||!on)return;let t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(25,f*slide),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(sfx);o.start(t);o.stop(t+d+.03)}function noise(d=.15,v=.14,cut=1300){if(!ac||!on)return;let t=ac.currentTime,b=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);let n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=b;f.type="lowpass";f.frequency.value=cut;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(f);f.connect(g);g.connect(sfx);n.start(t);n.stop(t+d)}function fx(k){if(!ac||!on)return;let seq=(a,w="sine")=>a.forEach((n,i)=>tone(n,.23,w,.06,i*.075));switch(k){case"click":tone(520,.055,"sine",.03,0,1.1);break;case"start":seq([196,294,392],"triangle");break;case"jump":tone(230,.2,"triangle",.07,0,2);break;case"collect":seq([660,880,1180]);break;case"move":tone(280,.05,"sine",.025,0,1.3);break;case"hit":noise(.15,.15,1600);tone(110,.22,"sawtooth",.08,0,.5);break;case"crash":noise(.32,.2,700);tone(90,.4,"sawtooth",.1,0,.4);break;case"win":seq([523,659,784,1047]);break;case"lose":seq([392,311,233],"triangle");break;case"beat":tone(180,.1,"sine",.06,0,1.8);break;case"perfect":seq([523,659,784],"triangle");break;case"wrong":tone(175,.2,"square",.05,0,.7);break;case"upgrade":seq([440,554,659]);break;default:tone(420,.07,"sine",.03)}}function start(){if(!ac||!mus||!ready||timer)return;let tick=()=>{let [bpm,root,wave,scale]=tracks[scene]||tracks.menu,beat=60/bpm,t=ac.currentTime+.04,i=step%16,base=root*Math.pow(2,scale[i%4===0?0:i%4===2?2:1]/12),o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type="sine";o.frequency.value=root*.5;f.type="lowpass";f.frequency.value=500;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(scene==="dungeon"?.018:.025,t+.25);g.gain.linearRampToValueAtTime(.0001,t+beat*3.8);o.connect(f);f.connect(g);g.connect(music);o.start(t);o.stop(t+beat*4);if(i%4===0||i%4===2){let q=ac.createOscillator(),z=ac.createGain();q.type=wave;q.frequency.setValueAtTime(base,t);q.frequency.exponentialRampToValueAtTime(base*.5,t+beat*.8);z.gain.setValueAtTime(.0001,t);z.gain.linearRampToValueAtTime(.035,t+.025);z.gain.exponentialRampToValueAtTime(.0001,t+beat);q.connect(z);z.connect(music);q.start(t);q.stop(t+beat)}if(i%4===0){let q=ac.createOscillator(),z=ac.createGain();q.frequency.setValueAtTime(65,t);q.frequency.exponentialRampToValueAtTime(32,t+.16);z.gain.setValueAtTime(.08,t);z.gain.exponentialRampToValueAtTime(.0001,t+.19);q.connect(z);z.connect(music);q.start(t);q.stop(t+.2)}step++};tick();timer=setInterval(tick,60000/(tracks[scene]||tracks.menu)[0]/2)}function setScene(id){scene=id||"menu";step=0;if(timer){clearInterval(timer);timer=null}if(ac&&mus&&ready)start()}function toggleMusic(){mus=!mus;if(music)music.gain.setTargetAtTime(mus?.2:0,ac.currentTime,.08);if(mus){unlock();start()}return mus}function toggleSfx(){on=!on;if(sfx)sfx.gain.setTargetAtTime(on?.75:0,ac.currentTime,.05);if(on)unlock();return on}return{unlock,fx,setScene,toggleMusic,toggleSfx}})();let save={xp:0,coins:0,best:{},customization:{owned:{},equipped:{}}};
launch.addEventListener("click",()=>{try{root.classList.add("open");$("gxaMusic").onclick=()=>{gxAudio.unlock();let v=gxAudio.toggleMusic();$("gxaMusic").textContent=v?"♫ MUSIC ON":"♫ MUSIC OFF"};$("gxaSound").onclick=()=>{gxAudio.unlock();let v=gxAudio.toggleSfx();$("gxaSound").textContent=v?"🔊 SFX ON":"🔇 SFX OFF"};root.addEventListener("pointerdown",()=>gxAudio.unlock(),{once:true});root.addEventListener("pointerdown",e=>{if(e.target.closest("canvas"))gxAudio.fx("shot")});root.addEventListener("click",e=>{let b=e.target.closest("button");if(!b)return;gxAudio.unlock();if(b.id==="gxaMusic"||b.id==="gxaSound")return;let t=(b.textContent||"").toLowerCase();gxAudio.fx(/start|restart|play again|new run|engine|begin/.test(t)?"start":/jump/.test(t)?"jump":/upgrade|buy|equip/.test(t)?"upgrade":/hit the beat/.test(t)?"beat":"click")},true);document.addEventListener("keydown",e=>{if(root.classList.contains("open")&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","w","a","s","d"].includes(e.key)){gxAudio.unlock();gxAudio.fx("move")}},true);home();persist();$("gxaLeaderboard").onclick=leaderboard;loadCloud()}catch(error){console.error("GX Arcade failed to open:",error);root.classList.add("open");const panel=$("gxaGame");if(panel){panel.hidden=false;panel.innerHTML='<h2>GX ARCADE COULD NOT START</h2><p class="gxamut">Open the browser console and check the GX Arcade error.</p>'} }});
let cloudTimer=null;
try{const guestSave=JSON.parse(localStorage.getItem("gxArcadeSave:guest")||"{}");const userSave=JSON.parse(localStorage.getItem("gxArcadeSave:"+(window.gxCurrentUser?.id||"guest"))||"{}");save={...save,...guestSave,...userSave};save.customization=mergeCosmetics(guestSave.customization,userSave.customization)}catch(e){}
function persist(){localStorage.setItem("gxArcadeSave:"+(window.gxCurrentUser?.id||"guest"),JSON.stringify(save));$("gxaXP").textContent=save.xp;$("gxaCoins").textContent=save.coins;$("gxaLevel").textContent=1+Math.floor(save.xp/100);clearTimeout(cloudTimer);cloudTimer=setTimeout(saveCloud,700)}
async function saveCloud(){const sb=window.gxSupabase;if(!sb)return;const {data:{user}}=await sb.auth.getUser();if(!user)return;const {error}=await sb.from("gx_arcade_progress").upsert({user_id:user.id,xp:save.xp,coins:save.coins,best_scores:{...save.best,_gx_cosmetics:save.customization},updated_at:new Date().toISOString()},{onConflict:"user_id"});if(error)console.warn("GX Arcade cloud save:",error.message)}
async function loadCloud(){const sb=window.gxSupabase;if(!sb){home();return}const {data:{user}}=await sb.auth.getUser();if(!user){home();return}const {data,error}=await sb.from("gx_arcade_progress").select("xp,coins,best_scores").eq("user_id",user.id).maybeSingle();if(error){console.warn("GX Arcade cloud load:",error.message);home();return}const localBest=save.best||{};const cloudBest=data?.best_scores||{};const mergedBest={...localBest};for(const [id,value] of Object.entries(cloudBest))if(id!=="_gx_cosmetics")mergedBest[id]=Math.max(Number(mergedBest[id])||0,Number(value)||0);save={...save,xp:Math.max(Number(save.xp)||0,Number(data?.xp)||0),coins:Math.max(Number(save.coins)||0,Number(data?.coins)||0),best:mergedBest,customization:mergeCosmetics(save.customization,cloudBest._gx_cosmetics)};persist();home()}

function award(id,n){save.best[id]=Math.max(save.best[id]||0,n);save.xp+=10;save.coins+=Math.max(1,Math.floor(n/10));persist()}
async function leaderboard(){const sb=window.gxSupabase;if(!sb){alert("Connect to GX first.");return}open(["arena","🏆","GX LEADERBOARD"],'<p class="gxamut">Top 100 GX Arcade players by XP.</p><div id="gxaLeaders" class="gxascore">Loading…</div>');const {data,error}=await sb.from("gx_arcade_leaderboard").select("display_name,xp,coins").order("xp",{ascending:false}).limit(100);if(error){$("gxaLeaders").textContent=error.message;return}$("gxaLeaders").innerHTML=(data||[]).map((p,i)=>'<p>'+(i+1)+'. '+String(p.display_name).replace(/[&<>"]/g,"")+' — '+p.xp+' XP · '+p.coins+' coins</p>').join("")||"No scores yet."}

const cosmeticCatalog = {
 skins:[["default","Starter","🧑",0,"#22d3ee"],["cyber","Cyber Runner","🤖",120,"#22d3ee"],["ember","Ember","🔥",160,"#fb7185"],["toxic","Toxic","☢️",180,"#84cc16"],["royal","Royal","👑",260,"#facc15"],["shadow","Shadow","🥷",300,"#a78bfa"],["glitch","Glitch","👾",380,"#e879f9"],["ice","Arctic","❄️",220,"#7dd3fc"],["candy","Candy Pop","🍬",240,"#f9a8d4"],["solar","Solar Flare","☀️",450,"#fb923c"]],
 hats:[["none","No Hat","—",0],["cap","GX Cap","🧢",90],["crown","Neon Crown","👑",260],["halo","Holo Halo","😇",300],["wizard","Star Wizard","🧙",220],["headphones","Headphones","🎧",160],["horns","Pixel Horns","😈",200],["antenna","Alien Antenna","👽",180]],
 trails:[["none","No Trail","—",0],["spark","Spark Trail","✨",100],["rainbow","Rainbow Trail","🌈",220],["comet","Comet Trail","☄️",280],["fire","Fire Trail","🔥",250],["pixel","Pixel Trail","🟪",160],["stardust","Stardust","🌟",320]],
 emotes:[["wave","Wave","👋",0],["dance","Dance","🕺",120],["laugh","Laugh","😂",100],["cheer","Cheer","🎉",140],["heart","Heart","💖",160],["sleep","Sleepy","😴",100],["wow","Wow","🤯",180],["gg","GG","🏆",220],["sixseven","SIX-SEVEN LEGEND","67",6767]],
 companions:[["none","No Companion","—",0],["drone","Mini Drone","🛸",260],["slime","Glow Slime","🟢",180],["fox","Pixel Fox","🦊",320],["ghost","Tiny Ghost","👻",280],["bot","Buddy Bot","🤖",350]],
 auras:[["none","No Aura","—",0],["neon","Neon Pulse","💫",180],["flame","Flame Aura","🔥",260],["frost","Frost Aura","❄️",260],["void","Void Ring","🌀",380],["prism","Prism Burst","💠",450]],
 frames:[["basic","Basic Frame","▢",0],["neon","Neon Frame","🟦",120],["gold","Gold Frame","🟨",220],["galaxy","Galaxy Frame","🌌",360],["holo","Holographic Frame","💎",420]]
};
const cosmeticLabels={skins:"SKINS",hats:"HATS",trails:"TRAILS",emotes:"EMOTES",companions:"COMPANIONS",auras:"AURAS",frames:"PROFILE FRAMES"};
function mergeCosmetics(local,cloud){const b=local||{owned:{},equipped:{}};if(!cloud)return b;const m={owned:{...(b.owned||{})},equipped:{...(b.equipped||{})},appearance:{...(b.appearance||{}),...(cloud.appearance||{})}};for(const k of Object.keys(cosmeticCatalog)){m.owned[k]=[...new Set([...(m.owned[k]||[]),...(cloud.owned?.[k]||[])])];if(cloud.equipped?.[k])m.equipped[k]=cloud.equipped[k]}return m}
function ensureCosmetics(){if(!save.customization)save.customization={owned:{},equipped:{}};if(!Array.isArray(save.customization.equippedEmotes))save.customization.equippedEmotes=[save.customization.equipped?.emotes||"wave"];if(!save.customization.appearance)save.customization.appearance={style:"masculine",hairColor:"#3b2418",hairStyle:"short",eyes:"#4aa3df",face:"#f1c7a5",outfit:"street",outfitColor:"#22d3ee"};for(const k of Object.keys(cosmeticCatalog)){save.customization.owned[k]=[...new Set([...(save.customization.owned[k]||[]),cosmeticCatalog[k][0][0]])];if(!save.customization.equipped[k]||!save.customization.owned[k].includes(save.customization.equipped[k]))save.customization.equipped[k]=cosmeticCatalog[k][0][0]}}ensureCosmetics();
function cosmeticItem(k,id){return cosmeticCatalog[k].find(x=>x[0]===id)||cosmeticCatalog[k][0]}
function characterPreview(){ensureCosmetics();const c=save.customization.equipped,ids=save.customization.equippedEmotes;return {skin:cosmeticItem("skins",c.skins),hat:cosmeticItem("hats",c.hats),trail:cosmeticItem("trails",c.trails),emote:cosmeticItem("emotes",ids[0]||"wave"),emotes:ids.map(id=>cosmeticItem("emotes",id)),comp:cosmeticItem("companions",c.companions),aura:cosmeticItem("auras",c.auras),frame:cosmeticItem("frames",c.frames),look:save.customization.appearance}}
function avatarHTML(size="normal"){
 const p=characterPreview(),a=p.look,hat=p.hat[0],buddy=p.comp[0],aura=p.aura[0],frame=p.frame[0];
 const hair=a.hairStyle==="shaved"?"":a.hairStyle==="long"?"<path d='M23 43 Q15 13 50 13 Q85 13 77 43 L78 92 Q67 100 64 73 L36 73 Q32 100 22 92Z'/>":a.hairStyle==="curly"?"<path d='M20 43 Q15 14 32 20 Q39 5 51 18 Q69 8 78 31 Q87 42 77 52 L70 38 L60 32 L51 39 L41 31 L29 42Z'/>":a.hairStyle==="spiky"?"<path d='M20 43 L25 21 L39 31 L49 10 L58 30 L76 17 L80 48 L68 38 L58 34 L48 39 L35 33Z'/>":"<path d='M20 46 Q17 14 50 14 Q83 14 80 46 L69 37 L60 31 L51 39 L40 31 L29 39Z'/>";
 const head=a.style==="robot"?"<rect x='27' y='23' width='46' height='48' rx='11' fill='#b9c7d8'/>":"<ellipse cx='50' cy='48' rx='25' ry='29' fill='"+a.face+"'/>";
 const eyes=a.style==="robot"?"<rect x='35' y='43' width='9' height='6' rx='3'/><rect x='56' y='43' width='9' height='6' rx='3'/>":"<ellipse cx='41' cy='46' rx='3' ry='4'/><ellipse cx='59' cy='46' rx='3' ry='4'/>";
 const horns=hat==="horns"?"<path d='M31 30 Q7 2 24 4 Q39 8 40 30 M60 30 Q91 2 76 4 Q61 8 60 30' fill='#f0b4ff' stroke='#7025a5' stroke-width='4' stroke-linejoin='round'/>":"";
 const crown=hat==="crown"?"<path d='M25 29 L30 10 L42 22 L50 5 L59 22 L72 10 L76 29Z' fill='#facc15' stroke='#9a6500' stroke-width='3'/>":hat==="cap"?"<path d='M25 29 Q29 8 52 12 Q69 14 74 29 L86 34 L29 36Z' fill='#22d3ee' stroke='#075985' stroke-width='3'/>":hat==="halo"?"<ellipse cx='50' cy='8' rx='25' ry='7' fill='none' stroke='#fef08a' stroke-width='5'/>":hat==="wizard"?"<path d='M27 28 L50 0 L75 28Z' fill='#7c3aed' stroke='#ddd6fe' stroke-width='3'/>":hat==="antenna"?"<path d='M50 19 L50 1' stroke='#22d3ee' stroke-width='4'/><circle cx='50' cy='1' r='6' fill='#fb7185'/>":"";
 const buddyShape=buddy==="fox"?"<path d='M7 28 L3 5 L19 16 L31 5 L28 29 Q18 41 7 28Z' fill='#f97316'/><ellipse cx='18' cy='29' rx='11' ry='9' fill='#fff7ed'/>":buddy==="slime"?"<path d='M3 35 Q1 6 18 6 Q36 6 33 35Z' fill='#84cc16'/>":buddy==="ghost"?"<path d='M3 36 L3 19 Q3 2 18 2 Q34 2 34 19 L34 36 L25 30 L18 37 L11 30Z' fill='#e9d5ff'/>":buddy==="bot"?"<rect x='3' y='7' width='31' height='29' rx='9' fill='#94a3b8'/><rect x='9' y='15' width='19' height='9' rx='4' fill='#22d3ee'/>":buddy==="drone"?"<path d='M18 8 L30 18 L18 30 L6 18Z' fill='#67e8f9' stroke='#155e75' stroke-width='3'/>":"";
 const frameCss=frame==="galaxy"?"border:4px solid #a78bfa;box-shadow:0 0 14px #a78bfa,0 0 24px #22d3ee;":frame==="gold"?"border:4px double #facc15;box-shadow:0 0 14px #facc1566;":frame==="holo"?"border:4px solid #e879f9;box-shadow:0 0 10px #22d3ee,0 0 20px #e879f9;":frame==="neon"?"border:3px solid #22d3ee;box-shadow:0 0 15px #22d3ee;":"border:2px solid #ffffff22;";
 return '<div class="gx-avatar-doll gx-avatar-size-'+size+' gx-avatar-'+a.style+'" data-hat="'+hat+'" data-aura="'+aura+'" style="--face:'+a.face+';--eyes:'+a.eyes+';--hair:'+a.hairColor+';--outfit:'+a.outfitColor+';'+frameCss+'"><svg viewBox="0 0 100 120" role="img" aria-label="Your custom GX character" style="width:100%;height:100%;overflow:visible"><g class="gx-aura">'+(aura==="none"?"":'<circle cx="50" cy="63" r="53" fill="none" stroke="'+(aura==="flame"?"#fb923c":aura==="frost"?"#7dd3fc":aura==="void"?"#a78bfa":aura==="prism"?"#f0abfc":"#22d3ee")+'" stroke-width="5" stroke-dasharray="'+(aura==="flame"?"5 4":"12 7")+'"/>')+'</g><path d="M35 76 L29 99 L25 113 L40 113 L49 88 L59 113 L75 113 L68 99 L65 76Z" fill="'+a.outfitColor+'" stroke="#171322" stroke-width="2"/>'+head+'<g fill="'+a.hairColor+'">'+hair+'</g><g fill="'+(a.style==="robot"?"#22d3ee":a.eyes)+'">'+eyes+'</g><path d="M44 58 Q50 63 56 58" fill="none" stroke="#75483c" stroke-width="2"/><path d="M29 78 Q50 68 71 78 L78 105 Q50 116 22 105Z" fill="'+a.outfitColor+'" stroke="#171322" stroke-width="2"/>'+horns+crown+'</svg>'+(buddy==="none"?"":'<svg class="gx-buddy" viewBox="0 0 38 42" aria-label="Companion buddy">'+buddyShape+'<circle cx="13" cy="22" r="2" fill="#172033"/><circle cx="23" cy="22" r="2" fill="#172033"/></svg>')+'</div>';
}
function characterChip(){const p=characterPreview();return '<div class="gx-character-chip" style="--gx-avatar:'+p.skin[4]+'"><div class="gx-character-avatar" title="Your custom avatar">'+avatarHTML("small")+'</div><span><b>YOUR GX CHARACTER</b><small>'+p.look.style+' avatar · '+p.look.hairStyle+' hair · '+p.look.outfit+' outfit</small><small>'+p.hat[1]+' · '+p.trail[1]+' · '+p.comp[1]+' · '+p.aura[1]+'</small></span><span class="gx-character-side">'+p.skin[2]+' '+p.frame[2]+'</span><button class="gxabtn" id="gxaEmote">USE EMOTE</button><button class="gxabtn" id="gxaCharacterQuick">CUSTOMIZE</button></div>'}
function drawGXAvatar(ctx,cx,cy,size=1){const p=characterPreview(),a=p.look;ctx.save();ctx.translate(cx,cy);ctx.scale(size,size);ctx.lineCap="round";ctx.lineJoin="round";ctx.fillStyle="#111827";ctx.beginPath();ctx.ellipse(-7,25,5,10,-.12,0,Math.PI*2);ctx.ellipse(7,25,5,10,.12,0,Math.PI*2);ctx.fill();ctx.strokeStyle=a.outfitColor;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-10,2);ctx.lineTo(-17,17);ctx.moveTo(10,2);ctx.lineTo(17,17);ctx.stroke();ctx.fillStyle=a.outfitColor;ctx.beginPath();ctx.roundRect(-12,-2,24,28,8);ctx.fill();ctx.fillStyle=a.face;ctx.beginPath();ctx.roundRect(-10,-28,20,24,a.style==="robot"?5:8);ctx.fill();ctx.fillStyle=a.hairColor;ctx.beginPath();if(a.hairStyle==="long"){ctx.roundRect(-12,-32,24,39,8)}else if(a.hairStyle==="curly"){for(let x=-9;x<=9;x+=9){ctx.moveTo(x+5,-27);ctx.arc(x,-27,6,0,Math.PI*2)}}else{ctx.roundRect(-11,-33,22,10,6)}ctx.fill();if(a.hairStyle==="spiky"){ctx.beginPath();ctx.moveTo(-10,-28);ctx.lineTo(-13,-39);ctx.lineTo(-3,-32);ctx.lineTo(2,-41);ctx.lineTo(5,-31);ctx.lineTo(13,-37);ctx.lineTo(10,-26);ctx.fill()}ctx.fillStyle=a.style==="robot"?"#22d3ee":a.eyes;ctx.beginPath();ctx.arc(-4,-17,1.7,0,Math.PI*2);ctx.arc(4,-17,1.7,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#75483c";ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,-12,3,.15,Math.PI-.15);ctx.stroke();ctx.fillStyle="#f8fafc";ctx.font="10px sans-serif";ctx.textAlign="center";if(p.hat[2]!=="—")ctx.fillText(p.hat[2],0,-38);if(p.comp[2]!=="—")ctx.fillText(p.comp[2],18,8);if(p.aura[2]!=="—"){ctx.globalAlpha=.65;ctx.fillText(p.aura[2],-17,-24)}if(p.skin[0]!=="default"){ctx.globalAlpha=.9;ctx.strokeStyle=p.skin[4];ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-12,19,0,Math.PI*2);ctx.stroke()}if(p.trail[2]!=="—"){ctx.globalAlpha=1;ctx.fillText(p.trail[2],-18,30)}ctx.restore()}function useCharacterEmote(){const em=characterPreview().emote;let b=$("gxEmoteBubble");if(!b){b=document.createElement("div");b.id="gxEmoteBubble";b.className="gx-emote-bubble";const chip=$("gxaEmote")?.parentElement||$("gxaGame");chip.appendChild(b)}b.textContent=em[2]+"  "+em[1]+"!";b.classList.remove("show");void b.offsetWidth;b.classList.add("show");gxAudio.fx("perfect")}
function characterStudio(){ensureCosmetics();let tab="create";open(["custom","✨","GX CHARACTER STUDIO"],'<p class="gxamut">Create one avatar that follows you through every GX game. Change your look whenever you want.</p><div id="gxCharacterPreview"></div><div class="gx-character-tabs" id="gxCharacterTabs"></div><div id="gxCharacterCreator"></div><div class="gx-character-shop" id="gxCharacterShop"></div><div class="gxascore" id="gxCharacterStatus">Your character, your style.</div>');$("gxaBack").onclick=home;
 const choices={style:[["masculine","Masculine 👨"],["feminine","Feminine 👩"],["neutral","Androgynous 🧑"],["robot","Robot 🤖"]],hairColor:[["#3b2418","Brown"],["#171717","Black"],["#d9ad45","Blonde"],["#b84b38","Auburn"],["#eeeeee","White"],["#8b5cf6","Purple"],["#22d3ee","Cyan"],["#fb7185","Pink"]],hairStyle:[["short","Short"],["spiky","Spiky"],["long","Long"],["curly","Curly"],["swept","Swept"],["shaved","Shaved"]],eyes:[["#4aa3df","Blue"],["#4d9b58","Green"],["#795548","Brown"],["#9b83d8","Violet"],["#8b929f","Grey"],["#22d3ee","Cyan"]],face:[["#f1c7a5","Warm light"],["#d99b72","Warm medium"],["#9a6245","Warm deep"],["#e6b995","Golden"]],outfit:[["street","Streetwear"],["sport","Sportswear"],["hoodie","Hoodie"],["armor","Tech armor"]],outfitColor:[["#22d3ee","Cyan"],["#a855f7","Purple"],["#fb7185","Pink"],["#84cc16","Lime"],["#facc15","Gold"],["#f1f5f9","White"],["#252033","Midnight"]]};
 const labels={style:"What avatar style do you want?",hairColor:"What hair color do you like?",hairStyle:"Which hairstyle do you want?",eyes:"What color should the eyes be?",face:"Choose a face tone for your avatar.",outfit:"Which outfit style do you like?",outfitColor:"What color should the outfit be?"};
 function render(){const p=characterPreview(),a=p.look;$("gxCharacterPreview").innerHTML='<div class="gx-character-preview gx-character-live" style="--gx-avatar:'+p.skin[4]+'">'+avatarHTML("large")+'<div><b>YOUR CUSTOM CHARACTER</b><small>'+a.style+' · '+a.hairStyle+' hair · '+a.outfit+'</small><small>Eyes: '+(choices.eyes.find(x=>x[0]===a.eyes)||[])[1]+' · '+(choices.hairColor.find(x=>x[0]===a.hairColor)||[])[1]+' hair</small><small>Hat: '+p.hat[1]+' · Companion: '+p.comp[1]+'</small><small>Emote: '+p.emote[1]+'</small></div><strong>🪙 '+save.coins+'</strong></div>';
 $("gxCharacterTabs").innerHTML='<button class="gxabtn '+(tab==="create"?'gxaprimary':'')+'" data-cos-tab="create">CREATE CHARACTER</button>'+Object.keys(cosmeticCatalog).map(k=>'<button class="gxabtn '+(tab===k?'gxaprimary':'')+'" data-cos-tab="'+k+'">'+cosmeticLabels[k]+'</button>').join("");
 $("gxCharacterTabs").querySelectorAll("[data-cos-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.cosTab;render()});
 if(tab==="create"){$("gxCharacterCreator").innerHTML='<div class="gx-look-grid">'+Object.keys(labels).map(k=>'<label class="gx-look-field"><b>'+labels[k]+'</b><select data-look="'+k+'">'+choices[k].map(o=>'<option value="'+o[0]+'" '+(a[k]===o[0]?'selected':'')+'>'+o[1]+'</option>').join("")+'</select></label>').join("")+'</div><button class="gxabtn gxaprimary" id="gxSaveLook">SAVE MY CHARACTER</button>';$("gxCharacterCreator").querySelectorAll("[data-look]").forEach(el=>el.onchange=()=>{save.customization.appearance[el.dataset.look]=el.value;render()});$("gxSaveLook").onclick=()=>{persist();saveCloud();$("gxCharacterStatus").textContent="Your new character is saved and ready in all 10 games!";render()};$("gxCharacterShop").innerHTML="";return}
 $("gxCharacterCreator").innerHTML="";
 $("gxCharacterShop").innerHTML=cosmeticCatalog[tab].map(it=>{const owned=save.customization.owned[tab].includes(it[0]),equipped=save.customization.equipped[tab]===it[0];return '<article class="gx-character-item"><div class="gx-character-item-icon" style="--gx-item-color:'+(it[4]||p.skin[4])+'">'+it[2]+'</div><b>'+it[1]+'</b><small>'+(owned?"UNLOCKED":it[3]+" COINS")+'</small><button class="gxabtn '+(equipped?'gxaprimary':'')+'" data-cos-item="'+it[0]+'">'+(equipped?'EQUIPPED':owned?'EQUIP':'UNLOCK · '+it[3]+' 🪙')+'</button></article>'}).join("");
 $("gxCharacterShop").querySelectorAll("[data-cos-item]").forEach(b=>b.onclick=()=>{const item=cosmeticItem(tab,b.dataset.cosItem),owned=save.customization.owned[tab].includes(item[0]);if(!owned){if(save.coins<item[3]){$("gxCharacterStatus").textContent="You need "+(item[3]-save.coins)+" more coins.";return}save.coins-=item[3];save.customization.owned[tab].push(item[0]);gxAudio.fx("upgrade")}save.customization.equipped[tab]=item[0];ensureCosmetics();persist();saveCloud();$("gxCharacterStatus").textContent=item[1]+" "+(owned?"equipped!":"unlocked and equipped!");render()});
 }render()}
function home(){setFocusMode(true);gxAudio.setScene("menu");$("gxaGame").hidden=true;$("gxaGrid").hidden=false;$("gxaGrid").innerHTML='<article class="gxacard gx-character-home"><div data-card-icon>✨</div><b>GX CHARACTER STUDIO</b><p>Skins, hats, emotes, trails, companions and more. Build your look for every game.</p><button class="gxabtn gxaprimary" data-character-open>OPEN CHARACTER STUDIO →</button><small class="gxamut">YOUR ARCADE IDENTITY</small></article>'+games.map(g=>'<article class="gxacard" data-card-game="'+g[0]+'"><div data-card-icon>'+g[1]+'</div><b>'+g[2]+'</b><p>'+g[3]+'</p><button class="gxabtn gxaprimary" data-game="'+g[0]+'">PLAY NOW →</button><small class="gxamut">PERSONAL BEST · '+(save.best[g[0]]||0)+'</small></article>').join("")}
function open(g,html){setFocusMode(true);gxAudio.setScene(g[0]);$("gxaGrid").hidden=true;$("gxaGame").hidden=false;$("gxaGame").innerHTML='<button class="gxabtn" id="gxaBack">← ARCADE</button>'+characterChip()+'<h2>'+g[1]+' '+g[2]+'</h2>'+html;$("gxaBack").onclick=home;$("gxaCharacterQuick").onclick=characterStudio;$("gxaEmote").onclick=useCharacterEmote;}
function quiz(g,pattern){open(g,'<p class="gxamut">Answer five quick challenges.</p><div class="gxascore" id="qscore">Score: 0</div><div class="gxascore" id="qprompt"></div><div id="qopts"></div>');let n=0,score=0;function next(){if(n===5){award(g[0],score);$("qprompt").textContent="COMPLETE! Final score: "+score;$("qopts").innerHTML='<button class="gxabtn gxaprimary" id="qagain">PLAY AGAIN</button>';$("qagain").onclick=()=>quiz(g,pattern);return}n++;let a=3+Math.floor(Math.random()*9),b=2+Math.floor(Math.random()*8),ans=pattern? a*2:a+b;$("qprompt").textContent=pattern?"Pattern: "+a+", "+(a*2)+", "+(a*3)+", ?":"Solve: "+a+" + "+b+" = ?";let vals=[ans,ans+1,ans+3,Math.max(1,ans-2)].sort(()=>Math.random()-.5);$("qopts").innerHTML=vals.map(v=>'<button class="gxabtn" data-v="'+v+'">'+v+'</button> ').join("");$("qopts").querySelectorAll("button").forEach(x=>x.onclick=()=>{if(+x.dataset.v===ans){score+=20;gxAudio.fx("perfect")}else gxAudio.fx("wrong");$("qscore").textContent="Score: "+score;next()})}next()}
async function snakeShop(g){
 const sb=window.gxSupabase;
 open(g,'<p class="gxamut">Spend coins earned in GX Arcade to unlock Snake skins and trails. Purchases are checked and charged by Supabase.</p><div class="gxascore" id="shopCoins">Loading balance…</div><div id="shopItems" class="gxagrid"></div><div class="gxascore" id="shopStatus"></div>');
 $("gxaBack").onclick=()=>snake(g);
 if(!sb){$("shopStatus").textContent="Sign in to use the coin shop.";return}
 const {data:{user}}=await sb.auth.getUser();if(!user){$("shopStatus").textContent="Sign in to use the coin shop.";return}
 await sb.from("gx_arcade_inventory").upsert({user_id:user.id},{onConflict:"user_id",ignoreDuplicates:true});
 const [{data:inv},{data:progress}]=await Promise.all([
  sb.from("gx_arcade_inventory").select("unlocked_skins,unlocked_trails,equipped_skin,equipped_trail").eq("user_id",user.id).single(),
  sb.from("gx_arcade_progress").select("coins").eq("user_id",user.id).maybeSingle()
 ]);
 if(!inv){$("shopStatus").textContent="Could not load your inventory.";return}
 save.coins=progress?.coins??save.coins;persist();$("shopCoins").textContent="🪙 "+save.coins+" GX COINS";
 const items=[
  {kind:"skin",id:"violet",name:"Violet",price:0,color:"#a855f7"},
  {kind:"skin",id:"cyan",name:"Cyber Cyan",price:100,color:"#22d3ee"},
  {kind:"skin",id:"lime",name:"Neon Lime",price:100,color:"#84cc16"},
  {kind:"skin",id:"pink",name:"Pulse Pink",price:100,color:"#fb7185"},
  {kind:"skin",id:"gold",name:"Royal Gold",price:250,color:"#facc15"},
  {kind:"trail",id:"glow",name:"Glow Trail",price:0,color:"#a855f7"},
  {kind:"trail",id:"rainbow",name:"Rainbow Trail",price:150,color:"#e879f9"},
  {kind:"trail",id:"spark",name:"Spark Trail",price:200,color:"#facc15"},
  {kind:"trail",id:"none",name:"No Trail",price:0,color:"#94a3b8"}
 ];
 $("shopItems").innerHTML=items.map(it=>{
  const owned=(it.kind==="skin"?inv.unlocked_skins:inv.unlocked_trails).includes(it.id);
  const equipped=(it.kind==="skin"?inv.equipped_skin:inv.equipped_trail)===it.id;
  return '<article class="gxacard"><div style="width:38px;height:38px;border-radius:12px;background:'+it.color+';box-shadow:0 0 20px '+it.color+'66"></div><b>'+it.name+'</b><p>'+it.kind.toUpperCase()+' · '+(owned?"UNLOCKED":it.price+" COINS")+'</p><button class="gxabtn '+(equipped?"gxaprimary":"")+'" data-shop-kind="'+it.kind+'" data-shop-id="'+it.id+'" data-shop-owned="'+owned+'">'+(equipped?"EQUIPPED":owned?"EQUIP":"BUY · "+it.price+" COINS")+'</button></article>';
 }).join("");
 $("shopItems").querySelectorAll("[data-shop-id]").forEach(btn=>btn.onclick=async()=>{
  btn.disabled=true;const kind=btn.dataset.shopKind,item=btn.dataset.shopId,owned=btn.dataset.shopOwned==="true";
  const result=owned?await sb.rpc("gx_arcade_equip_cosmetic",{p_kind:kind,p_item:item}):kind==="skin"||kind==="trail"?await sb.rpc("gx_arcade_buy_cosmetic",{p_item:item}):{error:{message:"Unknown item"}};
  if(result.error){$("shopStatus").textContent=result.error.message;btn.disabled=false;return}
  if(!owned&&result.data?.coins!==undefined)save.coins=result.data.coins;
  if(owned){$("shopStatus").textContent=item+" equipped. Open Snake to see it.";snakeShop(g)}
  else{persist();$("shopStatus").textContent=item+" unlocked!";snakeShop(g)}
 });
}

function snake(g){
 open(g,'<p class="gxamut">A customizable snake arcade: pick your look, trail, mode and apple count. Arrow keys or WASD to steer.</p><div class="gxa-actions" id="snakeSkins"><button class="gxabtn gxaprimary" data-skin="#a855f7">💜 VIOLET</button><button class="gxabtn" data-skin="#22d3ee">💠 CYAN</button><button class="gxabtn" data-skin="#84cc16">🍏 LIME</button><button class="gxabtn" data-skin="#fb7185">🌸 PINK</button><button class="gxabtn" data-skin="#facc15">⭐ GOLD</button></div><div class="gxa-actions"><label>MODE <select id="snakeMode" class="gxabtn"><option value="classic">Classic</option><option value="wrap">Wrap-around</option><option value="rush">Speed Rush</option><option value="zen">Zen (no walls)</option></select></label><label>APPLE COUNT <select id="snakeApples" class="gxabtn"><option value="1">1 apple</option><option value="3">3 apples</option><option value="5">5 apples</option></select></label><label>TRAIL <select id="snakeTrail" class="gxabtn"><option value="glow">Glow</option><option value="rainbow">Rainbow</option><option value="spark">Spark</option><option value="none">None</option></select></label></div><canvas class="gxacanvas" id="sc" width="600" height="600" style="width:min(100%,600px);touch-action:none"></canvas><div class="gxascore" id="ss">Score: 0 · Apples: 0</div><div class="gxa-actions"><button class="gxabtn gxaprimary" id="sstart">START / RESTART</button><button class="gxabtn" id="snakeShop">🛍️ SNAKE COIN SHOP</button><button class="gxabtn" id="onlineRooms">ONLINE MULTIPLAYER</button></div><p class="gxamut">Special apples: 🍎 bonus points · 🍋 speed boost · 💎 extra points. Collect as many as you can.</p>');
 const c=$("sc"),x=c.getContext("2d"),N=30,C=20;const snakeLook=characterPreview();let body=[],dir={x:1,y:0},queued={x:1,y:0},foods=[],score=0,timer=null,dead=true,skin=snakeLook.skin[4],tickMs=115,trail=[],appleCount=1,mode="classic",trailMode=snakeLook.trail[0]==="none"?"none":snakeLook.trail[0]==="rainbow"?"rainbow":"glow",boostUntil=0,turnLock=false;
 function spawnFood(){let p;do{p={x:Math.random()*N|0,y:Math.random()*N|0,type:Math.random()<.12?"gold":Math.random()<.18?"lemon":"normal"}}while(body.some(b=>b.x===p.x&&b.y===p.y)||foods.some(f=>f.x===p.x&&f.y===p.y));foods.push(p)}
 function start(){clearInterval(timer);body=[{x:15,y:15},{x:14,y:15},{x:13,y:15},{x:12,y:15}];dir={x:1,y:0};queued={x:1,y:0};score=0;foods=[];trail=[];appleCount=+$("snakeApples").value;mode=$("snakeMode").value;trailMode=$("snakeTrail").value;tickMs=mode==="rush"?75:mode==="zen"?130:110;boostUntil=0;dead=false;for(let i=0;i<appleCount;i++)spawnFood();draw();clearInterval(timer);timer=setInterval(tick,tickMs)}
 function tick(){if(dead)return;dir=queued;let h={x:body[0].x+dir.x,y:body[0].y+dir.y};if(mode==="wrap"||mode==="zen"){h.x=(h.x+N)%N;h.y=(h.y+N)%N}else if(h.x<0||h.y<0||h.x>=N||h.y>=N){finish();return}
  const eaten=foods.find(f=>f.x===h.x&&f.y===h.y),tail=body[body.length-1];if(body.some((p,i)=>p.x===h.x&&p.y===h.y&&!(i===body.length-1&&!eaten))){finish();return}
  body.unshift(h);trail.unshift({x:h.x,y:h.y,life:7});if(trail.length>18)trail.pop();if(eaten){score+=eaten.type==="gold"?50:eaten.type==="lemon"?20:10;if(eaten.type==="lemon")boostUntil=Date.now()+4500;foods.splice(foods.indexOf(eaten),1);spawnFood()}else body.pop();
  $("ss").textContent="Score: "+score+" · Apples: "+Math.floor(score/10)+" · "+(mode==="rush"?"SPEED RUSH":mode.toUpperCase());draw();
 }
 function finish(){dead=true;clearInterval(timer);award("snake",score);$("ss").textContent="GAME OVER · SCORE "+score+" · Press restart to play again."}
 function draw(){x.fillStyle="#080b16";x.fillRect(0,0,600,600);x.strokeStyle="#ffffff0b";for(let i=0;i<=N;i++){x.beginPath();x.moveTo(i*C,0);x.lineTo(i*C,600);x.moveTo(0,i*C);x.lineTo(600,i*C);x.stroke()}
  if(trailMode!=="none")trail.forEach((p,i)=>{x.globalAlpha=(p.life/9)*.45;x.fillStyle=trailMode==="rainbow"?"hsl("+((i*25+Date.now()/20)%360)+",90%,65%)":skin;x.beginPath();x.arc(p.x*C+10,p.y*C+10,Math.max(2,8-i*.35),0,Math.PI*2);x.fill()});x.globalAlpha=1;
  foods.forEach(f=>{x.font="23px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(f.type==="gold"?"💎":f.type==="lemon"?"🍋":"🍎",f.x*C+10,f.y*C+10)});
  body.forEach((p,i)=>{if(i===0){drawGXAvatar(x,p.x*C+10,p.y*C+10,.42)}else{x.fillStyle=skin;x.shadowColor=skin;x.shadowBlur=7;x.beginPath();x.roundRect(p.x*C+2,p.y*C+2,16,16,4);x.fill();x.shadowBlur=0}});x.shadowBlur=0;
 }
 function key(e){const m={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]},v=m[e.key.toLowerCase()];if(!v||dead)return;e.preventDefault();if(v[0]!==-dir.x||v[1]!==-dir.y)queued={x:v[0],y:v[1]}}
 $("snakeSkins").onclick=e=>{const b=e.target.closest("[data-skin]");if(!b)return;skin=b.dataset.skin;$("snakeSkins").querySelectorAll("button").forEach(q=>q.classList.toggle("gxaprimary",q===b));draw()};
 $("snakeShop").onclick=()=>{clearInterval(timer);window.removeEventListener("keydown",key);snakeShop(g)};window.addEventListener("keydown",key);$("sstart").onclick=start;$("onlineRooms").onclick=()=>{clearInterval(timer);window.removeEventListener("keydown",key);onlineLobby()};$("gxaBack").onclick=()=>{clearInterval(timer);window.removeEventListener("keydown",key);home()};draw();
}
function rush(g){
 open(g,'<p class="gxamut">Sprint across the rooftops, jump over security drones and barriers, and scoop up energy orbs. The city gets faster the longer you survive. Press SPACE / ↑ or tap JUMP.</p><div class="gxa-hud"><span id="rushDistance">DISTANCE 0</span><span id="rushOrbs">ORBS 0</span><span id="rushSpeed">SPEED 1×</span></div><canvas class="gxacanvas" id="rc" width="640" height="300" style="width:min(100%,720px);touch-action:manipulation"></canvas><div class="gxascore" id="rs">READY TO RUN?</div><div class="gxa-actions" style="justify-content:center"><button class="gxabtn gxaprimary" id="rstart">START RUN</button><button class="gxabtn" id="rjump">JUMP ✦</button></div>');
 const c=$("rc"),x=c.getContext("2d"),W=c.width,H=c.height,ground=238;
 let distance=0,orbs=0,y=ground-48,vy=0,obstacles=[],coins=[],particles=[],running=false,last=0,spawn=0,coinClock=0,raf=0,speed=260,score=0;
 const jump=()=>{if(running&&y>=ground-49){vy=-660;gxAudio.fx("jump")}};
 function draw(now){
  const sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#10112c");sky.addColorStop(.7,"#202044");sky.addColorStop(1,"#10101b");x.fillStyle=sky;x.fillRect(0,0,W,H);
  for(let i=0;i<24;i++){const sx=(i*83-(distance*1.3)%W+W)%W,sy=18+(i*47%125);x.fillStyle=i%3?"#ffffff88":"#67e8f966";x.fillRect(sx,sy,2,2)}
  for(let layer=0;layer<2;layer++){const block=layer?82:118,off=(distance*(layer?.24:.12))%block;x.fillStyle=layer?"#25234a":"#171a35";for(let i=-1;i<10;i++){const bx=i*block-off,bh=55+(i*37%90);x.fillRect(bx,ground-bh,block-7,bh);x.fillStyle=layer?"#a855f733":"#22d3ee22";for(let wy=ground-bh+12;wy<ground-8;wy+=17)for(let wx=bx+10;wx<bx+block-15;wx+=18)x.fillRect(wx,wy,5,7);x.fillStyle=layer?"#25234a":"#171a35"}}
  x.fillStyle="#0a0b16";x.fillRect(0,ground,W,H-ground);x.fillStyle="#22d3ee";x.fillRect(0,ground,W,3);x.fillStyle="#ffffff22";for(let i=0;i<14;i++)x.fillRect((i*65-distance*1.1)%W,ground+28,34,3);
  coins.forEach(o=>{x.save();x.translate(o.x,o.y+Math.sin(now/110+o.x)*4);x.shadowColor="#facc15";x.shadowBlur=18;x.fillStyle="#facc15";x.beginPath();x.arc(0,0,9,0,Math.PI*2);x.fill();x.fillStyle="#fff3b0";x.beginPath();x.arc(-2,-2,3,0,Math.PI*2);x.fill();x.restore()});
  obstacles.forEach(o=>{x.save();x.shadowColor=o.type==="drone"?"#fb7185":"#a855f7";x.shadowBlur=18;if(o.type==="drone"){x.fillStyle="#fb315b";x.beginPath();x.roundRect(o.x,o.y,o.w,o.h,9);x.fill();x.fillStyle="#fff";x.fillRect(o.x+8,o.y+8,6,4);x.fillRect(o.x+o.w-14,o.y+8,6,4);x.strokeStyle="#fb7185";x.beginPath();x.moveTo(o.x+4,o.y-4);x.lineTo(o.x-8,o.y-11);x.moveTo(o.x+o.w-4,o.y-4);x.lineTo(o.x+o.w+8,o.y-11);x.stroke()}else{x.fillStyle="#8b5cf6";x.beginPath();x.roundRect(o.x,o.y,o.w,o.h,5);x.fill();x.fillStyle="#d8b4fe";x.fillRect(o.x+7,o.y+6,o.w-14,4)}x.restore()});
  particles.forEach(p=>{x.globalAlpha=Math.max(0,p.life/22);x.fillStyle=p.color;x.beginPath();x.arc(p.x,p.y,p.r,0,Math.PI*2);x.fill()});x.globalAlpha=1;
  x.save();drawGXAvatar(x,95,y+24,.92);x.restore();
  x.fillStyle="#ffffffaa";x.font="bold 11px sans-serif";x.fillText("GX ROOFTOP RUN",18,22);
 }
 function frame(now){if(!running)return;const dt=Math.min(40,now-(last||now))/1000;last=now;distance+=dt*speed/8;score=Math.floor(distance);speed=Math.min(520,260+distance*.55);vy+=1850*dt;y=Math.min(ground-48,y+vy*dt);if(y>=ground-48)vy=0;
  spawn+=dt*1000;coinClock+=dt*1000;if(spawn>Math.max(430,900-distance*.22)){const type=Math.random()<.4?"drone":"barrier";obstacles.push({x:W+20,y:type==="drone"?ground-56:ground-35,w:type==="drone"?46:30+Math.random()*20,h:type==="drone"?36:35,type});spawn=0}
  if(coinClock>1250){coins.push({x:W+20,y:ground-85-Math.random()*75});coinClock=0}
  obstacles.forEach(o=>o.x-=speed*dt);coins.forEach(o=>o.x-=speed*dt);obstacles=obstacles.filter(o=>o.x+o.w>-10);coins=coins.filter(o=>o.x>-20);
  for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(78+30>o.x&&78<o.x+o.w&&y+43>o.y&&y+6<o.y+o.h){running=false;cancelAnimationFrame(raf);award("rush",score+orbs*25);$("rs").textContent="RUN ENDED · "+score+" DISTANCE · "+orbs+" ORBS";$("rstart").textContent="RUN AGAIN";return}}
  for(let i=coins.length-1;i>=0;i--){const o=coins[i];if(Math.hypot(95-o.x,y+22-o.y)<29){coins.splice(i,1);orbs++;gxAudio.fx("collect");for(let j=0;j<8;j++)particles.push({x:o.x,y:o.y,vx:(Math.random()-.5)*100,vy:(Math.random()-.5)*100,life:22,r:2+Math.random()*2,color:"#facc15"})}}
  particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.life--});particles=particles.filter(p=>p.life>0);
  $("rushDistance").textContent="DISTANCE "+score;$("rushOrbs").textContent="ORBS "+orbs;$("rushSpeed").textContent="SPEED "+(speed/260).toFixed(1)+"×";$("rs").textContent="KEEP MOVING · "+score+" M";
  draw(now);raf=requestAnimationFrame(frame)}
 const key=e=>{if((e.code==="Space"||e.key==="ArrowUp")&&!$("gxaGame").hidden){e.preventDefault();jump()}};
 $("rjump").onclick=jump;$("rstart").onclick=()=>{cancelAnimationFrame(raf);distance=0;orbs=0;y=ground-48;vy=0;obstacles=[];coins=[];particles=[];spawn=0;coinClock=0;last=0;speed=260;score=0;running=true;$("rstart").textContent="RUNNING…";frame(performance.now())};
 window.addEventListener("keydown",key);$("gxaBack").onclick=()=>{running=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);home()};draw(0);
}
function dungeon(g){
 open(g,'<p class="gxamut">Explore a living neon ruin. Find all three relics, avoid the Rift Wraiths, then reach the portal. Move with WASD / arrow keys or the buttons.</p><div class="gxa-hud"><span id="riftFloor">FLOOR 1 / 3</span><span id="riftRelics">RELICS 0 / 3</span><span id="riftHearts">♥ ♥ ♥</span><span id="riftMoves">MOVES 0</span></div><canvas id="riftCanvas" class="gxacanvas" width="720" height="480" style="width:min(100%,720px);touch-action:manipulation"></canvas><div class="gxascore" id="riftStatus">FIND THE RELICS · OPEN THE PORTAL</div><div class="gxa-actions" style="justify-content:center"><button class="gxabtn" id="riftUp">↑</button><button class="gxabtn" id="riftLeft">←</button><button class="gxabtn" id="riftDown">↓</button><button class="gxabtn" id="riftRight">→</button><button class="gxabtn gxaprimary" id="riftRestart">NEW RUN</button></div>');
 const cv=$("riftCanvas"),ctx=cv.getContext("2d"),W=12,H=8,T=60;
 let floor=1,hearts=3,moves=0,relics=0,pos={x:1,y:1},walls=new Set(),gems=[],enemies=[],exit={x:10,y:6},done=false,raf=0,last=0,particles=[],flash=0;
 const key=(x,y)=>x+","+y,inside=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1,blocked=(x,y)=>walls.has(key(x,y));
 function build(){
  pos={x:1,y:1};moves=0;relics=0;done=false;particles=[];walls=new Set();
  [[4,1],[4,2],[4,4],[7,2],[7,3],[2,5],[3,5],[9,3],[9,4]].forEach(([x,y])=>walls.add(key(x,y)))
  [[1,1],[2,1],[3,1],[3,2],[3,3],[4,3],[5,3],[6,3],[6,4],[7,4],[8,4],[8,5],[9,5],[10,5],[10,6]].forEach(([x,y])=>walls.delete(key(x,y)));
  gems=[];while(gems.length<3){const p={x:1+Math.random()*10|0,y:1+Math.random()*6|0};if(!blocked(p.x,p.y)&&!(p.x===1&&p.y===1)&&!(p.x===10&&p.y===6)&&!gems.some(q=>q.x===p.x&&q.y===p.y))gems.push(p)}
  enemies=[];while(enemies.length<floor+1){const p={x:5+Math.random()*5|0,y:1+Math.random()*5|0};if(!blocked(p.x,p.y)&&!(p.x===10&&p.y===6)&&!gems.some(q=>q.x===p.x&&q.y===p.y)&&!enemies.some(q=>q.x===p.x&&q.y===p.y))enemies.push(p)}
  status("COLLECT 3 RELICS · THE PORTAL IS EAST");draw();
 }
 function status(msg){$("riftFloor").textContent="FLOOR "+floor+" / 3";$("riftRelics").textContent="RELICS "+relics+" / 3";$("riftHearts").textContent="♥ ".repeat(hearts)||"NO HEARTS";$("riftMoves").textContent="MOVES "+moves;$("riftStatus").textContent=msg}
 function burst(x,y,color){for(let i=0;i<12;i++){const a=Math.random()*Math.PI*2,v=25+Math.random()*90;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.7,max:.7,color})}}
 function draw(now=0){
  ctx.clearRect(0,0,720,480);const bg=ctx.createLinearGradient(0,0,720,480);bg.addColorStop(0,"#10172d");bg.addColorStop(1,"#090b18");ctx.fillStyle=bg;ctx.fillRect(0,0,720,480);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const px=x*T,py=y*T;ctx.fillStyle=(x+y)%2?"#151d32":"#19223a";ctx.fillRect(px+2,py+2,T-4,T-4);ctx.strokeStyle="#7183b018";ctx.strokeRect(px+5,py+5,T-10,T-10);
   if(blocked(x,y)){ctx.fillStyle="#303653";ctx.fillRect(px+5,py+5,50,50);ctx.fillStyle="#465174";ctx.fillRect(px+8,py+8,44,7);ctx.fillStyle="#11182a";ctx.fillRect(px+8,py+17,44,35);ctx.strokeStyle="#8b9acb55";ctx.strokeRect(px+5,py+5,50,50)}
  }
  // Portal
  const pulse=.5+.5*Math.sin(now/230);ctx.save();ctx.translate(exit.x*T+30,exit.y*T+30);ctx.shadowColor="#facc15";ctx.shadowBlur=18+14*pulse;ctx.strokeStyle=relics===3?"#fde68a":"#8a7b4a";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,0,17+3*pulse,24+3*pulse,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle=relics===3?"#facc1533":"#55503b55";ctx.fill();ctx.restore();
  gems.forEach((p,i)=>{const t=now/220+i*2;ctx.save();ctx.translate(p.x*T+30,p.y*T+30+Math.sin(t)*4);ctx.rotate(t*.35);ctx.shadowColor="#c084fc";ctx.shadowBlur=22;ctx.fillStyle="#d8b4fe";ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(11,0);ctx.lineTo(0,15);ctx.lineTo(-11,0);ctx.closePath();ctx.fill();ctx.fillStyle="#fff";ctx.fillRect(-2,-9,4,18);ctx.restore()});
  enemies.forEach((e,i)=>{const t=now/190+i;const x=e.x*T+30,y=e.y*T+30+Math.sin(t)*4;ctx.save();ctx.translate(x,y);ctx.shadowColor="#fb416f";ctx.shadowBlur=20;ctx.fillStyle="#be315f";ctx.beginPath();ctx.arc(0,0,17,0,Math.PI*2);ctx.fill();ctx.fillStyle="#ffb4ce";ctx.beginPath();ctx.arc(-6,-3,3,0,Math.PI*2);ctx.arc(6,-3,3,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#5a123c";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,7);ctx.lineTo(6,7);ctx.stroke();ctx.restore()});
  // Player with animated glow and direction marker
  ctx.save();drawGXAvatar(ctx,pos.x*T+30,pos.y*T+30+Math.sin(now/120)*2,.95);ctx.restore();
  particles.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1});
 }
 function move(dx,dy){if(done)return;const nx=pos.x+dx,ny=pos.y+dy;if(!inside(nx,ny)||blocked(nx,ny))return;const enemy=enemies.find(e=>e.x===nx&&e.y===ny);if(enemy){hearts--;gxAudio.fx("hit");burst(nx*T+30,ny*T+30,"#fb7185");status("A WRAITH STRUCK YOU · HEART LOST");if(hearts<=0){done=true;award("dungeon",Math.max(0,(floor-1)*100+moves*4));status("RIFT COLLAPSED · RUN OVER")}return}
  pos={x:nx,y:ny};moves++;const gi=gems.findIndex(p=>p.x===nx&&p.y===ny);if(gi>=0){gems.splice(gi,1);relics++;gxAudio.fx("collect");burst(nx*T+30,ny*T+30,"#c084fc");status("RELIC FOUND · "+relics+" / 3")}
  if(nx===exit.x&&ny===exit.y){if(relics<3){status("PORTAL SEALED · "+(3-relics)+" RELICS LEFT");return}if(floor===3){done=true;gxAudio.fx("win");award("dungeon",300+hearts*60+Math.max(0,180-moves));status("YOU ESCAPED THE RIFT · SCORE SAVED")}else{floor++;build();status("FLOOR "+floor+" · KEEP GOING");return}}
  enemies.forEach(e=>{const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>({x:e.x+x,y:e.y+y})).filter(p=>inside(p.x,p.y)&&!blocked(p.x,p.y)&&!enemies.some(q=>q!==e&&q.x===p.x&&q.y===p.y));opts.sort((a,b)=>(Math.abs(a.x-pos.x)+Math.abs(a.y-pos.y))-(Math.abs(b.x-pos.x)+Math.abs(b.y-pos.y)));if(opts.length&&Math.random()<.82){e.x=opts[0].x;e.y=opts[0].y}if(e.x===pos.x&&e.y===pos.y){hearts--;e.x=10;e.y=1;burst(pos.x*T+30,pos.y*T+30,"#fb7185");status("WRAITH CAUGHT YOU · HEART LOST")}});
  if(hearts<=0){done=true;award("dungeon",Math.max(0,(floor-1)*100+moves));status("RUN OVER · THE RIFT WON")}else if(gems.length===0)status("PORTAL UNLOCKED · REACH THE GOLD RING");draw(performance.now());
 }
 const dirs={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
 const keydown=e=>{if(dirs[e.key]&&!$("gxaGame").hidden){e.preventDefault();move(...dirs[e.key])}};
 function animate(now){if(!$("riftCanvas"))return;const dt=Math.min(.04,(now-last)/1000||0);last=now;particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt});particles=particles.filter(p=>p.life>0);draw(now);raf=requestAnimationFrame(animate)}
 window.addEventListener("keydown",keydown);$("riftUp").onclick=()=>move(0,-1);$("riftDown").onclick=()=>move(0,1);$("riftLeft").onclick=()=>move(-1,0);$("riftRight").onclick=()=>move(1,0);$("riftRestart").onclick=()=>{floor=1;hearts=3;build()};$("gxaBack").onclick=()=>{cancelAnimationFrame(raf);window.removeEventListener("keydown",keydown);home()};build();last=performance.now();raf=requestAnimationFrame(animate);
}function grid(g){
 open(g,'<p class="gxamut">Build a defense along the road. Enemies march in visible waves. Select a tower, place it off the road, then select it to upgrade.</p><div class="gxa-actions" id="gtowers"><button class="gxabtn gxaprimary" data-type="bolt">🔹 BOLT · $45</button><button class="gxabtn" data-type="rapid">⚡ RAPID · $65</button><button class="gxabtn" data-type="splash">💥 SPLASH · $85</button><button class="gxabtn" data-type="frost">❄️ FROST · $75</button></div><div class="gxa-actions"><button class="gxabtn gxaprimary" id="gwave">START WAVE 1</button><button class="gxabtn" id="gupgrade" disabled>UPGRADE SELECTED</button><button class="gxabtn" id="gsell" disabled>SELL TOWER</button></div><canvas id="gridCanvas" class="gxacanvas" width="864" height="576" style="width:min(100%,864px);touch-action:manipulation"></canvas><div class="gxascore" id="gs">Credits: 180 · Wave: 0 · Lives: 15 · Enemies: 0</div><p class="gxamut" id="ghelp">Choose a tower, then click an empty square. Upgrade costs and stats are shown when selected.</p>');
 const cv=$("gridCanvas"),ctx=cv.getContext("2d"),W=18,H=12,S=48;
 const path=[];for(let x=0;x<W;x++)path.push({x,y:2});for(let y=3;y<=4;y++)path.push({x:W-1,y});for(let x=W-1;x>=0;x--)path.push({x,y:5});for(let y=6;y<=7;y++)path.push({x:0,y});for(let x=0;x<W;x++)path.push({x,y:8});for(let y=9;y<=10;y++)path.push({x:W-1,y});
 const road=new Set(path.map(p=>p.x+","+p.y)),towers=[],enemies=[],shots=[];
 const specs={bolt:{name:"Bolt",cost:45,range:145,damage:22,rate:620,color:"#6ee7ff",speed:8},rapid:{name:"Rapid",cost:65,range:112,damage:8,rate:190,color:"#facc15",speed:10},splash:{name:"Splash",cost:85,range:128,damage:32,rate:950,color:"#fb7185",speed:6,splash:58},frost:{name:"Frost",cost:75,range:118,damage:7,rate:650,color:"#93c5fd",speed:7,slow:.55}};
 let cash=180,lives=15,wave=0,selectedType="bolt",selected=null,running=false,spawnLeft=0,spawnClock=0,last=0,raf=0,kills=0,ended=false;
 const cellCenter=(p)=>({x:p.x*S+S/2,y:p.y*S+S/2});
 function status(){ $("gs").textContent="Credits: "+cash+" · Wave: "+wave+" · Lives: "+lives+" · Enemies: "+enemies.length; $("gupgrade").disabled=!selected;$("gsell").disabled=!selected}
 function spawn(){const p=cellCenter(path[0]);enemies.push({x:p.x,y:p.y,segment:0,progress:0,hp:42+wave*13,max:42+wave*13,speed:42+wave*3,slowUntil:0,slow:1,r:10})}
 function place(px,py){const x=Math.floor(px/S),y=Math.floor(py/S),key=x+","+y;if(x<0||y<0||x>=W||y>=H||road.has(key))return;
  const old=towers.find(t=>t.x===x&&t.y===y);if(old){selected=old;showSelected();status();return}
  if(cash<specs[selectedType].cost){$("ghelp").textContent="Not enough credits for that tower.";return}
  cash-=specs[selectedType].cost;towers.push({x,y,type:selectedType,level:1,last:0});selected=towers[towers.length-1];showSelected();status();
 }
 function showSelected(){if(!selected){$("ghelp").textContent="Choose a tower and place it beside the road.";return}const q=specs[selected.type];$("ghelp").textContent=q.name+" Tower · Level "+selected.level+" · Range "+Math.round(q.range*(1+(selected.level-1)*.13))+" · Damage "+Math.round(q.damage*(1+(selected.level-1)*.55))+" · Upgrade cost "+(55*selected.level)+" credits."}
 function draw(){
  ctx.fillStyle="#101522";ctx.fillRect(0,0,cv.width,cv.height);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ctx.fillStyle=(x+y)%2?"#172334":"#1b2938";ctx.fillRect(x*S,y*S,S-1,S-1)}
  path.forEach(p=>{ctx.fillStyle="#66513f";ctx.fillRect(p.x*S+2,p.y*S+2,S-4,S-4);ctx.strokeStyle="#92795b";ctx.strokeRect(p.x*S+5,p.y*S+5,S-10,S-10)});
  ctx.fillStyle="#cbd5e1";ctx.font="bold 14px sans-serif";ctx.fillText("ENTRY",5,22);ctx.fillText("EXIT",W*S-42,H*S-12);
  drawGXAvatar(ctx, W*S-38, H*S-36, .9);towers.forEach(t=>{const q=specs[t.type],cx=t.x*S+24,cy=t.y*S+24;if(t===selected){ctx.beginPath();ctx.arc(cx,cy,q.range*(1+(t.level-1)*.13),0,Math.PI*2);ctx.fillStyle="#93c5fd12";ctx.fill();ctx.strokeStyle="#93c5fd88";ctx.stroke()}ctx.fillStyle=q.color;ctx.beginPath();ctx.arc(cx,cy,13+t.level*1.4,0,Math.PI*2);ctx.fill();ctx.fillStyle="#111827";ctx.font="bold 13px sans-serif";ctx.textAlign="center";ctx.fillText(t.type==="bolt"?"B":t.type==="rapid"?"R":t.type==="splash"?"S":"F",cx,cy+5);ctx.textAlign="left";ctx.fillStyle="#fff";ctx.font="10px sans-serif";ctx.fillText("L"+t.level,cx+13,cy-12)});
  enemies.forEach(e=>{ctx.fillStyle=e.slow<1?"#93c5fd":"#fb7185";ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#111827";ctx.fillRect(e.x-12,e.y-17,24,4);ctx.fillStyle="#86efac";ctx.fillRect(e.x-12,e.y-17,24*Math.max(0,e.hp/e.max),4)});
  shots.forEach(s=>{ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(s.x,s.y,5,0,Math.PI*2);ctx.fill()});
 }
 function frame(now){if(!document.getElementById("gridCanvas"))return;const dt=Math.min(40,now-(last||now));last=now;
  if(running&&!ended){spawnClock+=dt;if(spawnLeft>0&&spawnClock>Math.max(260,720-wave*24)){spawn();spawnLeft--;spawnClock=0}
   enemies.forEach(e=>{const target=cellCenter(path[Math.min(e.segment+1,path.length-1)]);const dx=target.x-e.x,dy=target.y-e.y,d=Math.hypot(dx,dy)||1,step=e.speed*e.slow*dt/1000;if(d<=step){e.x=target.x;e.y=target.y;e.segment++;if(e.segment>=path.length-1){e.hp=0;lives--}}else{e.x+=dx/d*step;e.y+=dy/d*step}});
   towers.forEach(t=>{const q=specs[t.type],range=q.range*(1+(t.level-1)*.13);if(now-t.last<q.rate/(1+(t.level-1)*.16))return;const target=enemies.filter(e=>e.hp>0&&Math.hypot(e.x-(t.x*S+24),e.y-(t.y*S+24))<range).sort((a,b)=>b.segment-a.segment)[0];if(target){t.last=now;gxAudio.fx("shot");shots.push({x:t.x*S+24,y:t.y*S+24,target,color:q.color,damage:q.damage*(1+(t.level-1)*.55),splash:q.splash,slow:q.slow})}});
   for(let i=shots.length-1;i>=0;i--){const s=shots[i];if(s.target.hp<=0){shots.splice(i,1);continue}const dx=s.target.x-s.x,dy=s.target.y-s.y,d=Math.hypot(dx,dy)||1,step=8*dt/16;if(d<step){s.target.hp-=s.damage;if(s.splash)enemies.forEach(e=>{if(Math.hypot(e.x-s.target.x,e.y-s.target.y)<s.splash)e.hp-=s.damage*.45});if(s.slow)enemies.forEach(e=>{if(Math.hypot(e.x-s.target.x,e.y-s.target.y)<60){e.slow=s.slow;setTimeout(()=>e.slow=1,1400)}});shots.splice(i,1)}else{s.x+=dx/d*step;s.y+=dy/d*step}}
   for(let i=enemies.length-1;i>=0;i--)if(enemies[i].hp<=0){gxAudio.fx("hit");if(enemies[i].segment<path.length-1){cash+=12;kills++}enemies.splice(i,1)}
   if(lives<=0){ended=true;running=false;$("ghelp").textContent="The base was overrun. Start a new game to try again."}
   if(spawnLeft===0&&enemies.length===0&&wave>0){running=false;cash+=35+wave*5;$("gwave").disabled=false;$("gwave").textContent="START WAVE "+(wave+1);$("ghelp").textContent="Wave cleared! Bonus credits awarded. Prepare your defenses."}
   status();
  }
  draw();raf=requestAnimationFrame(frame);
 }
 $("gtowers").onclick=e=>{const b=e.target.closest("[data-type]");if(!b)return;selectedType=b.dataset.type;$("gtowers").querySelectorAll("button").forEach(x=>x.classList.toggle("gxaprimary",x===b));selected=null;showSelected();status()};
 cv.onclick=e=>{const r=cv.getBoundingClientRect();place((e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height)};
 $("gupgrade").onclick=()=>{if(!selected)return;const cost=55*selected.level;if(cash<cost){$("ghelp").textContent="Need "+cost+" credits to upgrade.";return}cash-=cost;selected.level++;showSelected();status()};
 $("gsell").onclick=()=>{if(!selected)return;cash+=Math.floor(specs[selected.type].cost*.55);towers.splice(towers.indexOf(selected),1);selected=null;showSelected();status()};
 $("gwave").onclick=()=>{if(running||ended)return;wave++;spawnLeft=7+wave*3;spawnClock=1000;running=true;$("gwave").disabled=true;$("gwave").textContent="WAVE "+wave+" IN PROGRESS";$("ghelp").textContent="Wave "+wave+" incoming! Watch the road and upgrade towers between waves."};
 $("gxaBack").onclick=()=>{cancelAnimationFrame(raf);home()};status();showSelected();raf=requestAnimationFrame(frame);
}
function survival(g){
 open(g,'<p class="gxamut">A pulse appears, then vanishes. Hit it before the timer runs out. Build a streak, earn bonus points, and survive all eight rounds.</p><div class="gxa-hud"><span id="pulseRound">ROUND 0 / 8</span><span id="pulseStreak">STREAK 0×</span><span id="pulseLives">MISSES 0 / 3</span></div><div class="gxascore" id="vs">SCORE 0</div><div id="vt" style="min-height:210px;display:grid;place-items:center;position:relative"></div><div class="gxa-actions" style="justify-content:center"><button class="gxabtn gxaprimary" id="vstart">START PULSE RUN</button></div><p class="gxamut" id="pulseHelp">Wait for the pulse to appear. Do not click early!</p>');
 let hits=0,w=0,streak=0,misses=0,score=0,active=false,timer=null,spawn=null;
 const target=$("vt"),start=$("vstart");
 function stop(){active=false;clearTimeout(timer);clearTimeout(spawn)}
 function end(){stop();award("survival",score);target.innerHTML='<div style="text-align:center;font-size:24px">⚡ RUN COMPLETE ⚡<p style="font-size:15px">Score: '+score+'</p></div>';$("pulseHelp").textContent="Final streak: "+streak+" · Hit "+hits+" pulses." ;start.disabled=false;start.textContent="PLAY AGAIN"}
 function next(){if(!active)return;if(w>=8){end();return}w++;$("pulseRound").textContent="ROUND "+w+" / 8";target.innerHTML='<div style="font-size:13px;color:#a9a2bb;letter-spacing:2px">FOCUS…</div>';const delay=650+Math.random()*850;spawn=setTimeout(()=>{if(!active)return;let done=false;target.innerHTML='<button id="pulseTarget" class="gxabtn gxaprimary" style="width:118px;height:118px;border-radius:50%;font-size:38px;background:radial-gradient(circle at 35% 30%,#fff,#22d3ee 20%,#2563eb 62%,#172554);box-shadow:0 0 25px #22d3ee,0 0 75px #2563eb66;border:3px solid #a5f3fc;animation:pulsePop .22s ease-out">✦</button>';const b=$("pulseTarget");b.onclick=()=>{if(done||!active)return;done=true;clearTimeout(timer);hits++;streak++;score+=100+Math.min(150,streak*15);$("pulseStreak").textContent="STREAK "+streak+"×";$("vs").textContent="SCORE "+score;$("pulseHelp").textContent=streak>=4?"ON FIRE! "+streak+" IN A ROW!":"NICE HIT · +"+(100+Math.min(150,streak*15));target.innerHTML='<div style="font-size:24px;color:#67e8f9">✦ PERFECT HIT ✦</div>';setTimeout(next,430)};timer=setTimeout(()=>{if(done||!active)return;done=true;misses++;streak=0;$("pulseStreak").textContent="STREAK 0×";$("pulseLives").textContent="MISSES "+misses+" / 3";$("pulseHelp").textContent="Too slow! Watch for the next pulse.";target.innerHTML='<div style="color:#fb7185;font-size:22px">PULSE LOST</div>';if(misses>=3){stop();award("survival",score);$("pulseHelp").textContent="Three pulses escaped. Final score: "+score;start.disabled=false;start.textContent="TRY AGAIN"}else setTimeout(next,500)},Math.max(700,1450-w*85));},delay)}
 start.onclick=()=>{stop();hits=0;w=0;streak=0;misses=0;score=0;active=true;start.disabled=true;start.textContent="RUNNING…";$("pulseStreak").textContent="STREAK 0×";$("pulseLives").textContent="MISSES 0 / 3";$("vs").textContent="SCORE 0";next()};
 $("gxaBack").onclick=()=>{stop();home()};
}
function arena(g){
 open(g,'<p class="gxamut">Three rounds. One score. Finish the reaction test, target hunt, and memory sequence to earn your GX Arena result.</p><div class="gxascore" id="arenaStage">ROUND 1 / 3 · REACTION</div><div class="gxascore" id="arenaScore">Score: 0</div><div id="arenaBoard" style="min-height:230px;display:grid;place-items:center"></div><button class="gxabtn gxaprimary" id="arenaStart">START GAUNTLET</button><p class="gxamut" id="arenaHelp">No pressure—this is just a skill challenge.</p>');
 let score=0,stage=0,started=false,waitTimer=null,sequence=[],seqIndex=0,targets=0;
 const board=$("arenaBoard"),stageLabel=$("arenaStage"),scoreLabel=$("arenaScore"),help=$("arenaHelp"),start=$("arenaStart");
 const update=()=>scoreLabel.textContent="Score: "+score;$("gxaBack").onclick=()=>{started=false;clearTimeout(waitTimer);home()};
 const finish=()=>{started=false;clearTimeout(waitTimer);award("arena",score);stageLabel.textContent="GAUNTLET COMPLETE";board.innerHTML='<div style="font-size:32px;text-align:center">🏆<br>FINAL SCORE<br>'+score+'</div>';start.textContent="PLAY AGAIN";start.disabled=false;help.textContent="Best score: "+(save.best.arena||score)};
 function round1(){
  stage=1;stageLabel.textContent="ROUND 1 / 3 · REACTION";help.textContent="Wait for the screen to say GO, then click immediately.";
  board.innerHTML='<button class="gxabtn" id="arenaGo" disabled style="font-size:26px;padding:28px 44px">WAIT…</button>';
  const b=$("arenaGo"),delay=900+Math.random()*2200;
  waitTimer=setTimeout(()=>{if(!started)return;b.disabled=false;b.textContent="GO!";b.classList.add("gxaprimary");const stamp=performance.now();b.onclick=()=>{if(!started)return;const ms=Math.round(performance.now()-stamp);const pts=Math.max(0,500-Math.floor(ms/2));score+=pts;update();help.textContent="Reaction: "+ms+" ms · +"+pts+" points";round2()}},delay);
 }
 function round2(){
  stage=2;stageLabel.textContent="ROUND 2 / 3 · TARGET HUNT";targets=0;help.textContent="Find and tap the glowing target five times.";
  const draw=()=>{const goal=Math.floor(Math.random()*9);board.innerHTML='<div style="display:grid;grid-template-columns:repeat(3, minmax(62px,88px));gap:10px">'+Array.from({length:9},(_,i)=>'<button class="gxabtn" data-target="'+i+'" style="height:72px;font-size:22px;'+(i===goal?'background:linear-gradient(135deg,#ff315b,#a855f7);box-shadow:0 0 22px #a855f7':'')+'">'+(i===goal?'✦':'·')+'</button>').join("")+'</div>';
   board.querySelectorAll("[data-target]").forEach(b=>b.onclick=()=>{if(!started)return;if(+b.dataset.target===goal){gxAudio.fx("collect");targets++;score+=80;update();if(targets>=5)round3();else draw()}else{score=Math.max(0,score-20);update();help.textContent="Miss! 20 points off. Keep going.";}})};
  draw();
 }
 function round3(){
  stage=3;stageLabel.textContent="ROUND 3 / 3 · MEMORY";help.textContent="Watch the color sequence, then repeat it.";
  const colors=[["🟣","#a855f7"],["🔵","#22d3ee"],["🟢","#84cc16"],["🟠","#fb923c"]];
  sequence=Array.from({length:5},()=>Math.floor(Math.random()*4));seqIndex=0;
  board.innerHTML='<div id="arenaFlash" style="font-size:28px;text-align:center;padding:25px">WATCH…</div>';
  let i=0;const flash=()=>{if(!started)return;if(i>=sequence.length){board.innerHTML='<div style="display:grid;grid-template-columns:repeat(2,90px);gap:10px">'+colors.map((x,j)=>'<button class="gxabtn" data-color="'+j+'" style="height:75px;font-size:25px;background:'+x[1]+'">'+x[0]+'</button>').join("")+'</div>';board.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>{if(+b.dataset.color===sequence[seqIndex]){gxAudio.fx("perfect");score+=100;seqIndex++;update();if(seqIndex===sequence.length)finish()}else{score=Math.max(0,score-50);update();seqIndex=0;help.textContent="Not quite—sequence reset. Try again.";}});return}
   $("arenaFlash").textContent=colors[sequence[i]][0];i++;waitTimer=setTimeout(flash,650)};
  flash();
 }
 start.onclick=()=>{clearTimeout(waitTimer);score=0;started=true;start.disabled=true;start.textContent="GAUNTLET RUNNING";update();round1()};
}

function renderOnlineSnake(room,players,sb,user,refresh){
 const host=$("roomLobby");if(!host)return;
 host.innerHTML='<h3>🐍 LIVE SNAKE MATCH</h3><p class="gxamut">Move with WASD or arrow keys. Other players update live.</p><canvas id="onlineSnakeCanvas" class="gxacanvas" width="600" height="600" style="max-width:100%"></canvas><div id="onlineSnakeScores" class="gxascore"></div><button class="gxabtn" id="onlineSnakeExit">BACK TO LOBBY</button>';
 const canvas=$("onlineSnakeCanvas"),ctx=canvas.getContext("2d");let direction="right",lastDirection="right",timer=null,closed=false,rewarded=false;
 const colors=["#a855f7","#22d3ee","#f97316","#84cc16","#ec4899","#facc15","#60a5fa","#fb7185","#34d399","#c084fc","#fda4af","#38bdf8"];
 function key(e){const m={ArrowUp:"up",w:"up",ArrowDown:"down",s:"down",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"};const d=m[e.key];if(!d)return;e.preventDefault();if((lastDirection==="up"&&d==="down")||(lastDirection==="down"&&d==="up")||(lastDirection==="left"&&d==="right")||(lastDirection==="right"&&d==="left"))return;direction=d}
 function draw(){
  if(closed)return;ctx.fillStyle="#090912";ctx.fillRect(0,0,600,600);ctx.strokeStyle="#17172a";for(let n=0;n<=20;n++){ctx.beginPath();ctx.moveTo(n*30,0);ctx.lineTo(n*30,600);ctx.moveTo(0,n*30);ctx.lineTo(600,n*30);ctx.stroke()}
  const food=room.snake_food||{x:10,y:10};ctx.fillStyle="#fb315b";ctx.fillRect(food.x*30+5,food.y*30+5,20,20);
  players.forEach((p,i)=>{const body=p.snake_body||[];ctx.fillStyle=colors[i%colors.length];body.forEach((part,j)=>ctx.fillRect(part.x*30+(j?3:1),part.y*30+(j?3:1),30-(j?6:2),30-(j?6:2)))});
  $("onlineSnakeScores").innerHTML=players.map((p,i)=>'<p>'+String(p.display_name).replace(/[&<>"]/g,"")+' — '+p.score+' points'+(p.team?" · TEAM "+p.team:"")+(p.alive?"":" · OUT")+(p.user_id===user.id?" (YOU)":"")+'</p>').join("");
 }
 async function step(){if(closed||room.status!=="playing")return;const {data,error}=await sb.rpc("gx_arcade_snake_move",{p_room_id:room.id,p_direction:direction});if(error){$("onlineSnakeScores").textContent=error.message;return}if(data?.reason==="too_fast")return;lastDirection=direction;if(data?.alive===false){clearInterval(timer);if(!rewarded){rewarded=true;award("snake",data.score||0)}$("onlineSnakeScores").textContent="You're out! Final score: "+(data.score||0)+" · Waiting for the match to finish.";}}
 window.addEventListener("keydown",key);$("onlineSnakeExit").onclick=()=>{closed=true;clearInterval(timer);window.removeEventListener("keydown",key);refresh()};
 draw();timer=setInterval(step,130);const stop=()=>{closed=true;clearInterval(timer);window.removeEventListener("keydown",key)};stop.update=(nextRoom,nextPlayers)=>{room=nextRoom;players=nextPlayers;draw()};return stop;
}
async function onlineLobby(){
 const sb=window.gxSupabase;if(!sb){alert("GX account connection is still loading.");return}
 const {data:{user}}=await sb.auth.getUser();if(!user){alert("Sign in to GX before using online rooms.");return}
 open(["snake","🐍","SNAKE EVOLUTION"],'<h3>ONLINE MULTIPLAYER</h3><p class="gxamut">Public matchmaking or private six-character room codes. Up to 12 players.</p><label for="roomMode">PRIVATE ROOM GAME MODE</label><select id="roomMode" class="gxabtn"><option value="classic_battle">Classic Battle · last snake standing</option><option value="coin_rush">Coin Rush · 25 points per apple</option><option value="team_survival">Team Survival · teammates share safety</option></select><div class="gxa-actions"><button class="gxabtn gxaprimary" id="roomPublic">QUICK JOIN PUBLIC</button><button class="gxabtn" id="roomPrivate">CREATE PRIVATE ROOM</button></div><div class="gxa-actions"><input id="roomCodeInput" maxlength="6" placeholder="ROOM CODE" style="padding:10px;width:150px;text-transform:uppercase"><button class="gxabtn" id="roomJoin">JOIN CODE</button></div><div id="roomStatus" class="gxascore"></div><div id="roomLobby"></div>');
 let room=null,channel=null,stopOnlineGame=null;
 const status=t=>$("roomStatus").textContent=t;
 async function refresh(){
  if(!room)return;
  const {data:r,error:re}=await sb.from("gx_arcade_rooms").select("id,code,is_public,mode,status,host_id,max_players,snake_food").eq("id",room.id).single();
  if(re){status(re.message);return}
  const {data:p,error:pe}=await sb.from("gx_arcade_room_players").select("user_id,display_name,ready,team,score,alive,snake_body,snake_direction").eq("room_id",room.id).order("joined_at");
  if(pe){status(pe.message);return}
  if(r.status==="playing"){
   status("MATCH LIVE · "+r.mode.toUpperCase().replaceAll("_"," ")+" — loading Snake…");
   if(stopOnlineGame) stopOnlineGame.update(r,p);
   else stopOnlineGame=renderOnlineSnake(r,p,sb,user,refresh);
   return;
  }
  if(r.status==="finished"){
   if(stopOnlineGame){stopOnlineGame();stopOnlineGame=null;}
   clearInterval(poll);
   if(channel)sb.removeChannel(channel);
   status("MATCH FINISHED · "+r.mode.toUpperCase().replaceAll("_"," "));
   const ranking=[...p].sort((a,b)=>b.score-a.score);
   $("roomLobby").innerHTML='<h3>🏁 MATCH COMPLETE</h3>'+ranking.map((x,i)=>'<p>'+(i+1)+'. '+String(x.display_name).replace(/[&<>"]/g,"")+' — '+x.score+' points'+(x.team?' · TEAM '+x.team:'')+'</p>').join('')+'<button class="gxabtn gxaprimary" id="roomBack">BACK TO ARCADE</button>';
   $("roomBack").onclick=async()=>{await sb.rpc("gx_arcade_leave_room",{p_room_id:room.id});room=null;home()};
   return;
  }
  if(stopOnlineGame){stopOnlineGame();stopOnlineGame=null;}
  $("roomLobby").innerHTML='<p>Room <b>'+r.code+'</b> · '+(r.is_public?"PUBLIC":"PRIVATE")+' · '+r.mode+' · '+p.length+'/'+r.max_players+' players</p>'+p.map(x=>'<p>'+x.display_name.replace(/[&<>"]/g,"")+' — '+(x.ready?"READY":"NOT READY")+(x.user_id===user.id?" (YOU)":"")+'</p>').join("")+'<div class="gxa-actions"><button class="gxabtn" id="roomReady">TOGGLE READY</button><button class="gxabtn gxaprimary" id="roomStart">HOST: START MATCH</button><button class="gxabtn" id="roomLeave">LEAVE ROOM</button></div>'
  $("roomReady").onclick=async()=>{const me=p.find(x=>x.user_id===user.id);const {error}=await sb.rpc("gx_arcade_set_ready",{p_room_id:room.id,p_ready:!me?.ready});status(error?.message||"Ready status updated.");refresh()};
  $("roomStart").onclick=async()=>{const b=$("roomStart");b.disabled=true;status("Starting match…");const {error}=await sb.rpc("gx_arcade_snake_start",{p_room_id:room.id});if(error){status("Could not start: "+error.message);b.disabled=false;return}await refresh();status("Match started — opening Snake…")};
  $("roomLeave").onclick=async()=>{await sb.rpc("gx_arcade_leave_room",{p_room_id:room.id});room=null;clearInterval(poll);if(stopOnlineGame){stopOnlineGame();stopOnlineGame=null}if(channel)sb.removeChannel(channel);$("roomLobby").innerHTML="";status("You left the room.")};
  
 }
 const poll=setInterval(()=>{if(room)refresh()},1600);
 async function joinRpc(name,args){status("Connecting…");const {data,error}=await sb.rpc(name,args);if(error){status(error.message);return}const joined=data?.[0];room=joined?{...joined,id:joined.room_id,code:joined.room_code}:null;if(!room){status("No room was returned.");return}if(channel)sb.removeChannel(channel);channel=sb.channel("gx-arcade-room-"+room.id).on("postgres_changes",{event:"*",schema:"public",table:"gx_arcade_room_players",filter:"room_id=eq."+room.id},refresh).on("postgres_changes",{event:"*",schema:"public",table:"gx_arcade_rooms",filter:"id=eq."+room.id},refresh).subscribe();status("Room connected.");refresh()}
 $("roomPublic").onclick=()=>joinRpc("gx_arcade_join_public_room",{});
 $("roomPrivate").onclick=()=>joinRpc("gx_arcade_create_room",{p_is_public:false,p_mode:$("roomMode").value});
 $("roomJoin").onclick=()=>joinRpc("gx_arcade_join_room",{p_code:$("roomCodeInput").value.trim().toUpperCase()});
}


function drift(g){
 open(g,'<p class="gxamut">Top-down neon highway racing. Switch between three lanes with ← / → or A / D. Watch the traffic gaps and survive as long as you can.</p><canvas id="driftCanvas" class="gxacanvas" width="840" height="600" style="width:min(100%,1000px);touch-action:manipulation"></canvas><div class="gxascore" id="driftScore">SPEED 0 · DISTANCE 0 · ♥ ♥ ♥</div><div class="gxa-actions" style="justify-content:center"><button class="gxabtn" id="driftLeft">← LEFT</button><button class="gxabtn" id="driftRight">RIGHT →</button><button class="gxabtn gxaprimary" id="driftStart">START ENGINE</button></div>');
 const cv=$("driftCanvas"),ctx=cv.getContext("2d"),W=840,H=600;
 let lane=1,targetLane=1,obstacles=[],score=0,lives=3,running=false,last=0,raf=0,spawn=0,roadOffset=0,shake=0,flash=0,particles=[],invulnerable=0,lastTrafficLane=-1,waveNo=0;
 const laneX=[270,420,570],colors=["#fb315b","#a855f7","#22d3ee","#facc15"];
 const move=d=>{targetLane=Math.max(0,Math.min(2,targetLane+d))};
 function car(x,y,color,player){
  ctx.save();ctx.translate(x,y);
  ctx.shadowColor=color;ctx.shadowBlur=player?25:13;
  ctx.fillStyle="#050914";ctx.beginPath();ctx.roundRect(-35,-51,70,102,17);ctx.fill();
  ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(-29,-46,58,92,14);ctx.fill();
  ctx.fillStyle="#101b32";ctx.beginPath();ctx.roundRect(-23,-28,46,27,8);ctx.fill();
  ctx.beginPath();ctx.roundRect(-23,9,46,24,7);ctx.fill();
  ctx.fillStyle="#e0f2fe";ctx.fillRect(-24,-43,13,5);ctx.fillRect(11,-43,13,5);
  ctx.fillStyle="#fb315b";ctx.fillRect(-24,37,13,5);ctx.fillRect(11,37,13,5);
  ctx.fillStyle="#050914";ctx.fillRect(-39,-29,8,23);ctx.fillRect(31,-29,8,23);ctx.fillRect(-39,18,8,23);ctx.fillRect(31,18,8,23);
  if(player){ctx.fillStyle="#ffffff";ctx.globalAlpha=.82;ctx.fillRect(-10,-22,20,9);ctx.globalAlpha=1;ctx.fillStyle="#0b1020";ctx.font="bold 9px sans-serif";ctx.textAlign="center";ctx.fillText("GX",0,3)}
  ctx.restore();
 }
 function draw(now){
  ctx.save();if(shake>0)ctx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#0b1020");bg.addColorStop(1,"#090812");ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  // City blocks and neon signs on both sides of the road.
  for(let i=0;i<13;i++){const y=((i*76+roadOffset*.45)%(H+90))-70;for(const side of [-1,1]){const x=side<0?25:690;ctx.fillStyle=i%2?"#171b31":"#211735";ctx.fillRect(x,y,side<0?105:125,48);ctx.fillStyle=i%2?"#22d3ee66":"#c084fc66";ctx.fillRect(x+12,y+12,side<0?45:58,4);ctx.fillRect(x+12,y+25,side<0?26:38,4)}}
  // Flat, clearly readable three-lane road.
  ctx.fillStyle="#111827";ctx.fillRect(180,0,480,H);
  ctx.fillStyle="#ffffff08";ctx.fillRect(188,0,464,H);
  ctx.fillStyle="#22d3ee";ctx.shadowColor="#22d3ee";ctx.shadowBlur=13;ctx.fillRect(176,0,4,H);ctx.fillRect(660,0,4,H);ctx.shadowBlur=0;
  for(let k=1;k<=2;k++){for(let y=-80+(roadOffset%100);y<H;y+=100){ctx.fillStyle="#d8d5f488";ctx.fillRect(180+k*160-2,y,4,52)}}
  // Roadside arrows create a sense of speed without perspective distortion.
  for(let i=0;i<9;i++){const y=(i*82+roadOffset*1.15)%(H+30)-20;ctx.fillStyle=i%2?"#fb7185":"#a78bfa";ctx.fillRect(145,y,13,28);ctx.fillRect(682,y,13,28)}
  obstacles.forEach(o=>car(laneX[o.lane],o.y,o.color,false));
  const px=laneX[0]+(laneX[1]-laneX[0])*lane;
  if(invulnerable<=0||Math.floor(now/90)%2===0)car(px,485,characterPreview().look.outfitColor,true);
  particles.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life/.5);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1});
  ctx.fillStyle="#080b16dd";ctx.fillRect(18,18,190,62);ctx.fillStyle="#67e8f9";ctx.font="900 13px sans-serif";ctx.fillText("GX MOTORSPORT",31,42);ctx.fillStyle="#fff";ctx.font="bold 21px sans-serif";ctx.fillText(Math.floor(150+score*.45)+" KM/H",31,67);
  if(flash>0){ctx.fillStyle="#fb315b";ctx.globalAlpha=flash;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}ctx.restore();
 }
 function frame(now){
  if(!running)return;
  const dt=Math.min(40,now-(last||now));last=now;
  const speed=Math.min(.30,.105+score/9000);
  score+=dt/38;roadOffset+=dt*(.22+speed*.55);lane+=(targetLane-lane)*Math.min(1,dt/72);
  spawn+=dt;shake=Math.max(0,shake-dt*.06);flash=Math.max(0,flash-dt*.0018);invulnerable=Math.max(0,invulnerable-dt);
  // Build changing traffic waves: varied lane choices, occasional staggered pairs,
  // and never a three-lane wall. The safest lane is not always the left lane.
  const spawnEvery=Math.max(820,1500-score*.18);
  if(spawn>spawnEvery){
   const available=[0,1,2].filter(l=>obstacles.filter(o=>o.lane===l).every(o=>Math.abs(o.y+115)>245));
   if(available.length){
    const shuffled=available.sort(()=>Math.random()-.5);
    let chosen=[shuffled[0]];
    if(shuffled.length>1&&Math.random()<Math.min(.62,.18+score/500)){
     const preferred=shuffled.filter(l=>l!==lastTrafficLane);
     chosen=[(preferred.length?preferred:shuffled)[0]];
    }
    const pairChance=score>90?.34:score>35?.18:0;
    if(available.length>=2&&Math.random()<pairChance){
     const second=shuffled.find(l=>l!==chosen[0]);
     if(second!==undefined)chosen.push(second);
    }
    chosen.slice(0,2).forEach((l,i)=>obstacles.push({lane:l,y:-115-i*185,color:colors[Math.floor(Math.random()*colors.length)],variant:Math.floor(Math.random()*3),speed:0.88+Math.random()*.24}));
    lastTrafficLane=chosen[0];waveNo++;
    spawn=0;
   }else spawn=spawnEvery*.55;
  }
  obstacles.forEach(o=>o.y+=dt*speed*(o.speed||1));
  for(let i=obstacles.length-1;i>=0;i--){
   const o=obstacles[i];
   if(invulnerable<=0&&Math.abs(o.y-485)<78&&Math.abs(o.lane-lane)<.43){
    lives--;invulnerable=1250;gxAudio.fx("crash");shake=12;flash=.18;
    for(let j=0;j<18;j++)particles.push({x:laneX[o.lane],y:475,vx:(Math.random()-.5)*170,vy:(Math.random()-.5)*170,life:.5,color:"#fb7185"});
    obstacles.splice(i,1);
    if(lives<=0){running=false;gxAudio.fx("crash");award("drift",Math.floor(score));$("driftScore").textContent="RUN OVER · DISTANCE "+Math.floor(score);$("driftStart").disabled=false;$("driftStart").textContent="RESTART ENGINE";draw(now);return}
   }else if(o.y>H+80)obstacles.splice(i,1);
  }
  particles.forEach(p=>{p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;p.life-=dt/1000});particles=particles.filter(p=>p.life>0);
  $("driftScore").textContent="SPEED "+Math.floor(150+score*.45)+" KM/H · DISTANCE "+Math.floor(score)+" · "+"♥ ".repeat(lives);
  draw(now);raf=requestAnimationFrame(frame);
 }
 const key=e=>{const d={ArrowLeft:-1,a:-1,ArrowRight:1,d:1}[e.key];if(d!==undefined){e.preventDefault();move(d)}};
 $("driftLeft").onclick=()=>move(-1);$("driftRight").onclick=()=>move(1);
 $("driftStart").onclick=()=>{cancelAnimationFrame(raf);lane=1;targetLane=1;obstacles=[];particles=[];score=0;lives=3;spawn=0;last=0;roadOffset=0;shake=0;flash=0;invulnerable=0;lastTrafficLane=-1;waveNo=0;running=true;$("driftStart").disabled=true;$("driftStart").textContent="DRIVING…";frame(performance.now())};
 window.addEventListener("keydown",key);
 $("gxaBack").onclick=()=>{running=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);home()};
 draw(0);
}
function beat(g){
 open(g,'<p class="gxamut">Click HIT when the moving pulse reaches the bright target zone. Eight beats; closer timing earns more points.</p><canvas id="beatCanvas" class="gxacanvas" width="640" height="180"></canvas><div class="gxascore" id="beatScore">SCORE 0 · BEAT 1 / 8</div><button class="gxabtn gxaprimary" id="beatHit" disabled>HIT THE BEAT</button> <button class="gxabtn" id="beatStart">START BEAT BLITZ</button>');
 const cv=$("beatCanvas"),ctx=cv.getContext("2d");let round=0,score=0,started=false,roundAt=0,raf=0,hit=false;
 function draw(now){ctx.fillStyle="#080b16";ctx.fillRect(0,0,640,180);drawGXAvatar(ctx,42,90,.72);ctx.fillStyle="#202035";ctx.fillRect(35,70,570,38);ctx.fillStyle="#a855f7";ctx.fillRect(290,62,60,54);ctx.fillStyle="#ffffff";ctx.font="13px sans-serif";ctx.fillText("TARGET ZONE",282,45);if(started){const p=Math.min(1,(now-roundAt)/1100),x=35+p*570;ctx.fillStyle="#22d3ee";ctx.shadowColor="#22d3ee";ctx.shadowBlur=15;ctx.fillRect(x-6,56,12,66);ctx.shadowBlur=0}}
 function frame(now){if(!started)return;draw(now);if(now-roundAt>=1100&&!hit){hit=true;$("beatHit").disabled=true;$("beatScore").textContent="MISS · SCORE "+score+" · BEAT "+(round+1)+" / 8";setTimeout(next,350)}raf=requestAnimationFrame(frame)}
 function next(){if(!started)return;if(round>=8){started=false;award("beat",score);$("beatScore").textContent="COMPLETE · "+score+" POINTS";$("beatHit").disabled=true;return}round++;hit=false;roundAt=performance.now();$("beatHit").disabled=false;$("beatScore").textContent="SCORE "+score+" · BEAT "+round+" / 8";cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
 function hitBeat(){if(!started||hit)return;hit=true;const phase=Math.min(1,(performance.now()-roundAt)/1100),diff=Math.abs(phase-.5526),pts=Math.max(0,Math.round(100-diff*260));score+=pts;$("beatScore").textContent=(pts>=80?"PERFECT":pts>=50?"NICE":"CLOSE")+" · +"+pts+" · SCORE "+score;$("beatHit").disabled=true;setTimeout(next,350)}
 $("beatHit").onclick=hitBeat;$("beatStart").onclick=()=>{started=true;round=0;score=0;next()};$("gxaBack").onclick=()=>{started=false;cancelAnimationFrame(raf);home()};draw(0);
}
function forge(g){
 open(g,'<p class="gxamut">Watch the glowing tiles, then repeat the sequence. Each round adds another tile. Complete five rounds.</p><div class="gxascore" id="forgeStatus">READY?</div><div id="forgeGrid" style="display:grid;grid-template-columns:repeat(4,minmax(55px,78px));gap:9px;justify-content:center;margin:20px auto"></div><button class="gxabtn gxaprimary" id="forgeStart">START MEMORY</button>');
 const grid=$("forgeGrid"),status=$("forgeStatus");let sequence=[],input=[],round=0,lock=true,timers=[];
 const colors=["#a855f7","#22d3ee","#fb7185","#84cc16"];
 grid.innerHTML=Array.from({length:16},(_,i)=>'<button class="gxabtn" data-cell="'+i+'" style="height:64px;background:#211d30;border-radius:12px"></button>').join("");
 const flash=(i,on)=>{const b=grid.querySelector('[data-cell="'+i+'"]');if(b)b.style.background=on?colors[i%4]:"#211d30"};
 const show=()=>{lock=true;let i=0;status.textContent="WATCH ROUND "+round;const step=()=>{if(i>=sequence.length){lock=false;input=[];status.textContent="YOUR TURN · "+sequence.length+" TILES";return}flash(sequence[i],true);timers.push(setTimeout(()=>{flash(sequence[i],false);i++;timers.push(setTimeout(step,180))},380))};step()};
 const start=()=>{timers.forEach(clearTimeout);timers=[];round=1;sequence=[];nextRound()};
 const nextRound=()=>{if(round>5){lock=true;award("forge",round*100);status.textContent="PATTERN MASTER!";return}sequence.push(Math.floor(Math.random()*16));show()};
 grid.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(lock)return;const n=+b.dataset.cell;input.push(n);flash(n,true);timers.push(setTimeout(()=>flash(n,false),180));if(n!==sequence[input.length-1]){gxAudio.fx("wrong");lock=true;award("forge",Math.max(0,round*100-100));status.textContent="PATTERN BROKEN · SCORE "+Math.max(0,round*100-100);return}if(input.length===sequence.length){gxAudio.fx("collect");round++;if(round>5){lock=true;award("forge",500);status.textContent="ALL FIVE ROUNDS COMPLETE · 500";}else{status.textContent="ROUND CLEAR!";timers.push(setTimeout(nextRound,550))}}});
 $("forgeStart").onclick=start;$("gxaBack").onclick=()=>{timers.forEach(clearTimeout);home()};
}

function play(id){let g=games.find(x=>x[0]===id);if(id==="snake")snake(g);else if(id==="rush")rush(g);else if(id==="survival")survival(g);else if(id==="dungeon")dungeon(g);else if(id==="grid")grid(g);else if(id==="mind")quiz(g,false);else if(id==="arena")arena(g);else if(id==="drift")drift(g);else if(id==="beat")beat(g);else if(id==="forge")forge(g)}
function openGXWindow(target){root.classList.add("open");if(target==="shop")characterStudio();else play(target);setFocusMode(true)}
$("gxaGrid").addEventListener("click",e=>{if(e.target.closest("[data-character-open]")){openGXWindow("shop");return}let b=e.target.closest("[data-game]")||e.target.closest("[data-card-game]");if(b)openGXWindow(b.dataset.game||b.dataset.cardGame)});function setFocusMode(on){root.classList.toggle("gx-focus-mode",!!on);$("gxaFullscreen").style.display=on?"none":"";const exit=$("gxFocusExit");if(exit)exit.remove()}$("gxaClose").onclick=()=>{setFocusMode(false);root.classList.remove("open")};$("gxaFullscreen").onclick=()=>setFocusMode(true);document.addEventListener("keydown",e=>{if(e.key==="Escape"&&root.classList.contains("gx-focus-mode"))setFocusMode(false);else if(e.key==="Escape"&&!root.classList.contains("gx-focus-mode"))root.classList.remove("open")});home();persist();setFocusMode(false)
})();