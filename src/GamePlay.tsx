import { useEffect, useMemo, useRef, useState } from 'react'
import ArcadeMiniGame from './ArcadeMiniGame'
import PuzzleMiniGame from './PuzzleMiniGame'
import PuzzleAdvanced from './PuzzleAdvanced'

type GameInfo = { title: string; category: string; emoji: string; description: string }
const questions = [
  {q:'Planet terbesar di tata surya?',a:['Mars','Jupiter','Venus','Merkurius'],correct:1},
  {q:'Hasil 12 × 8 adalah?',a:['86','92','96','108'],correct:2},
  {q:'Berapa sisi pada segi enam?',a:['5','6','7','8'],correct:1},
  {q:'Hewan tercepat di darat?',a:['Singa','Kuda','Cheetah','Rusa'],correct:2},
  {q:'Warna hasil campuran biru dan kuning?',a:['Ungu','Hijau','Oranye','Merah'],correct:1},
  {q:'Berapa menit dalam 2 jam?',a:['60','90','120','180'],correct:2},
  {q:'Samudra terbesar di dunia?',a:['Atlantik','Hindia','Arktik','Pasifik'],correct:3},
  {q:'Berapakah 15 + 27?',a:['32','42','52','43'],correct:1},
]
const icons=['🍒','🍋','🍇','🍉','🍓','🥝','🍍','🥑']
const makeDeck=()=>[...icons,...icons].sort(()=>Math.random()-.5)
const randomTarget=()=>Math.floor(Math.random()*5)+1
const ticTacToeLines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
const hasTicTacToeWin=(cells:number[],player:number)=>ticTacToeLines.some(line=>line.every(i=>cells[i]===player))
const getBestTicTacToeMove=(cells:number[])=>{
 const minimax=(board:number[],cpuTurn:boolean,depth:number):number=>{
  if(hasTicTacToeWin(board,2))return 10-depth
  if(hasTicTacToeWin(board,1))return depth-10
  if(board.every(Boolean))return 0
  let best=cpuTurn?-Infinity:Infinity
  for(const i of [4,0,2,6,8,1,3,5,7]){
   if(board[i]!==0)continue
   board[i]=cpuTurn?2:1
   const value=minimax(board,!cpuTurn,depth+1)
   board[i]=0
   best=cpuTurn?Math.max(best,value):Math.min(best,value)
  }
  return best
 }
 let bestMove=-1
 let bestScore=-Infinity
 for(const i of [4,0,2,6,8,1,3,5,7]){
  if(cells[i]!==0)continue
  cells[i]=2
  const score=minimax(cells,false,1)
  cells[i]=0
  if(score>bestScore){bestScore=score;bestMove=i}
 }
 return bestMove
}
const hasConnectFourWin=(cells:number[],player:number)=>{
 for(let row=0;row<6;row++)for(let col=0;col<7;col++){
  if(cells[row*7+col]!==player)continue
  for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){
   let count=1
   for(let step=1;step<4;step++){
    const r=row+dr*step,c=col+dc*step
    if(r<0||r>=6||c<0||c>=7||cells[r*7+c]!==player)break
    count++
   }
   if(count===4)return true
  }
 }
 return false
}

type Point = { x: number; y: number }

function SnakeGame() {
 const initial:Point[]=[{x:7,y:8},{x:6,y:8},{x:5,y:8}]
 const [snake,setSnake]=useState<Point[]>(initial)
 const [food,setFood]=useState<Point>({x:11,y:8})
 const [direction,setDirection]=useState<Point>({x:1,y:0})
 const [score,setScore]=useState(0)
 const [running,setRunning]=useState(false)
 const [over,setOver]=useState(false)
 const snakeRef=useRef(snake),foodRef=useRef(food),directionRef=useRef(direction)
 snakeRef.current=snake;foodRef.current=food;directionRef.current=direction
 const turn=(dx:number,dy:number)=>{if(dx===-directionRef.current.x&&dy===-directionRef.current.y)return;directionRef.current={x:dx,y:dy};setDirection({x:dx,y:dy});setRunning(true)}
 const restart=()=>{setSnake(initial);snakeRef.current=initial;setFood({x:11,y:8});foodRef.current={x:11,y:8};setDirection({x:1,y:0});directionRef.current={x:1,y:0};setScore(0);setOver(false);setRunning(false)}
 useEffect(()=>{const key=(e:KeyboardEvent)=>{const map:Record<string,Point>={ArrowUp:{x:0,y:-1},w:{x:0,y:-1},ArrowDown:{x:0,y:1},s:{x:0,y:1},ArrowLeft:{x:-1,y:0},a:{x:-1,y:0},ArrowRight:{x:1,y:0},d:{x:1,y:0}};const next=map[e.key];if(next){e.preventDefault();turn(next.x,next.y)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
 useEffect(()=>{if(!running||over)return;const timer=window.setInterval(()=>{const body=snakeRef.current,dir=directionRef.current,head=body[0],next={x:head.x+dir.x,y:head.y+dir.y},eating=next.x===foodRef.current.x&&next.y===foodRef.current.y,occupied=eating?body:body.slice(0,-1);if(next.x<0||next.x>=16||next.y<0||next.y>=16||occupied.some(p=>p.x===next.x&&p.y===next.y)){setOver(true);setRunning(false);return}const updated=[next,...body.slice(0,eating?body.length:body.length-1)];snakeRef.current=updated;setSnake(updated);if(eating){setScore(s=>s+10);let nextFood:Point;do{nextFood={x:Math.floor(Math.random()*16),y:Math.floor(Math.random()*16)}}while(updated.some(p=>p.x===nextFood.x&&p.y===nextFood.y));foodRef.current=nextFood;setFood(nextFood)}},145);return()=>window.clearInterval(timer)},[running,over])
 return <div className="arcade-game"><div className="arcade-hud"><b>⭐ {score} PTS</b><span>{over?'GAME OVER':running?'BERMAIN':'SIAP'}</span></div><div className="snake-board-real" role="img" aria-label="Papan Neon Snake">{Array.from({length:256},(_,i)=>{const x=i%16,y=Math.floor(i/16),isHead=snake[0]?.x===x&&snake[0]?.y===y,isBody=snake.some((p,n)=>n>0&&p.x===x&&p.y===y),isFood=food.x===x&&food.y===y;return <span key={i} className={isHead?'snake-head':isBody?'snake-body':isFood?'snake-food':''}>{isFood?'●':''}</span>})}</div><p className="game-instructions">{over?'Ular menabrak! Tekan main lagi.':running?'Gunakan tombol arah atau keyboard.':'Tekan arah untuk mulai. Makan buah dan jangan menabrak!'}</p><div className="snake-controls"><button onClick={()=>turn(0,-1)}>⬆️</button><div><button onClick={()=>turn(-1,0)}>⬅️</button><button onClick={()=>turn(0,1)}>⬇️</button><button onClick={()=>turn(1,0)}>➡️</button></div></div><button className="filter active" onClick={restart}>↻ Main lagi</button></div>
}

function SpaceShooterGame() {
 const [player,setPlayer]=useState(4),[enemies,setEnemies]=useState<Point[]>([{x:2,y:1},{x:7,y:2}]),[bullets,setBullets]=useState<Point[]>([])
 const [score,setScore]=useState(0),[running,setRunning]=useState(false),[over,setOver]=useState(false)
 const playerRef=useRef(player),enemiesRef=useRef(enemies),bulletsRef=useRef(bullets)
 playerRef.current=player;enemiesRef.current=enemies;bulletsRef.current=bullets
 const restart=()=>{setPlayer(4);playerRef.current=4;setEnemies([{x:2,y:1},{x:7,y:2}]);enemiesRef.current=[{x:2,y:1},{x:7,y:2}];setBullets([]);bulletsRef.current=[];setScore(0);setOver(false);setRunning(false)}
 const move=(dx:number)=>{setRunning(true);setPlayer(p=>{const n=Math.max(0,Math.min(9,p+dx));playerRef.current=n;return n})}
 const shoot=()=>{if(over)return;setRunning(true);const next=[...bulletsRef.current,{x:playerRef.current,y:9}];bulletsRef.current=next;setBullets(next)}
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='ArrowLeft'||e.key==='a'){e.preventDefault();move(-1)}else if(e.key==='ArrowRight'||e.key==='d'){e.preventDefault();move(1)}else if(e.key===' '){e.preventDefault();shoot()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[over])
 useEffect(()=>{if(!running||over)return;const timer=window.setInterval(()=>{let nextEnemies=enemiesRef.current.map(p=>({...p,y:p.y+1}));let nextBullets=bulletsRef.current.map(p=>({...p,y:p.y-1})).filter(p=>p.y>=0);let hits=0;nextBullets=nextBullets.filter(b=>{const idx=nextEnemies.findIndex(e=>e.x===b.x&&e.y===b.y);if(idx<0)return true;nextEnemies.splice(idx,1);hits++;return false});if(nextEnemies.some(e=>e.y>=9)){setOver(true);setRunning(false);return}if(Math.random()<.38)nextEnemies.push({x:Math.floor(Math.random()*10),y:0});if(!nextEnemies.length)nextEnemies.push({x:Math.floor(Math.random()*10),y:0});enemiesRef.current=nextEnemies;bulletsRef.current=nextBullets;setEnemies(nextEnemies);setBullets(nextBullets);if(hits)setScore(s=>s+hits*10)},520);return()=>window.clearInterval(timer)},[running,over])
 const cells=Array.from({length:120},(_,i)=>{const x=i%10,y=Math.floor(i/10);return {x,y,player:y===10&&x===player,enemy:enemies.some(p=>p.x===x&&p.y===y),bullet:bullets.some(p=>p.x===x&&p.y===y)}})
 return <div className="arcade-game"><div className="arcade-hud"><b>⭐ {score} PTS</b><span>{over?'GAME OVER':running?'BERTAHAN':'SIAP'}</span></div><div className="shooter-board" role="img" aria-label="Arena Space Shooter">{cells.map((c,i)=><span key={i} className={c.player?'shooter-player':c.enemy?'shooter-enemy':c.bullet?'shooter-bullet':''}>{c.player?'🚀':c.enemy?'👾':c.bullet?'•':''}</span>)}</div><p className="game-instructions">{over?'Musuh berhasil menembus pertahanan. Coba lagi!':'Gerakkan pesawat, tembak musuh, dan jangan biarkan mereka mencapai bawah.'}</p><div className="shooter-controls"><button onClick={()=>move(-1)}>⬅️</button><button className="primary" onClick={shoot}>FIRE 🚀</button><button onClick={()=>move(1)}>➡️</button></div><button className="filter active" onClick={restart}>↻ Main lagi</button></div>
}

export default function GamePlay({game}:{game:GameInfo}){
 const mode=game.category
 const [score,setScore]=useState(0)
 const [round,setRound]=useState(1)
 const [note,setNote]=useState('Tekan mulai dan mainkan!')
 const [deck,setDeck]=useState(makeDeck)
 const [flipped,setFlipped]=useState<number[]>([])
 const [matched,setMatched]=useState<number[]>([])
 const [question,setQuestion]=useState(0)
 const [board,setBoard]=useState<number[]>(Array(42).fill(0))
 const [connectDone,setConnectDone]=useState(false)
 const [ticBoard,setTicBoard]=useState<number[]>(Array(9).fill(0))
 const [ticDone,setTicDone]=useState(false)
 const [ticNote,setTicNote]=useState('Kamu mulai dulu.')
 const [isCpuThinking,setIsCpuThinking]=useState(false)
 const cpuTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const [lane,setLane]=useState(1)
 const [obstacle,setObstacle]=useState(Math.floor(Math.random()*3))
 const [distance,setDistance]=useState(0)
 const [secret,setSecret]=useState(()=>Math.floor(Math.random()*50)+1)
 const [guess,setGuess]=useState('')
 const [goal,setGoal]=useState(()=>Math.floor(Math.random()*5)+1)
 const [sequence,setSequence]=useState<number[]>([])
 const [inputSequence,setInputSequence]=useState<number[]>([])
 const currentQuestion=questions[question%questions.length]
 const reset=()=>{if(cpuTimer.current!==null){window.clearTimeout(cpuTimer.current);cpuTimer.current=null}setIsCpuThinking(false);setScore(0);setRound(1);setNote('Game baru dimulai!');setDeck(makeDeck());setFlipped([]);setMatched([]);setQuestion(0);setBoard(Array(42).fill(0));setConnectDone(false);setTicBoard(Array(9).fill(0));setTicDone(false);setTicNote('Kamu mulai dulu.');setLane(1);setObstacle(Math.floor(Math.random()*3));setDistance(0);setSecret(Math.floor(Math.random()*50)+1);setGuess('');setGoal(randomTarget());setSequence([]);setInputSequence([])}
 const checkGuess=()=>{const n=Number(guess);if(!n||n<1||n>50){setNote('Masukkan angka 1 sampai 50.');return}if(n===secret){setScore(v=>v+40);setNote('Tepat! Kamu menemukan angka rahasia.');setSecret(Math.floor(Math.random()*50)+1);setGuess('')}else setNote(n<secret?'Terlalu kecil!':'Terlalu besar!')}
 const chooseAnswer=(i:number)=>{if(i===currentQuestion.correct){setScore(s=>s+20);setNote('Benar! +20 poin')}else setNote('Belum tepat. Coba soal berikutnya.');setQuestion(q=>q+1);setRound(r=>r+1)}
 const flip=(i:number)=>{if(matched.includes(i)||flipped.includes(i)||flipped.length>=2)return;const next=[...flipped,i];setFlipped(next);if(next.length===2){if(deck[next[0]]===deck[next[1]]){setMatched(m=>[...m,...next]);setScore(s=>s+15);setNote('Pasangan ditemukan! +15 poin');setFlipped([])}else{setNote('Belum cocok, coba pasangan lain.');window.setTimeout(()=>setFlipped([]),650)}}}
 const playTicTacToe=(cell:number)=>{
  if(ticDone||isCpuThinking||ticBoard[cell])return
  const playerMove=[...ticBoard]
  playerMove[cell]=1
  setTicBoard(playerMove)
  if(hasTicTacToeWin(playerMove,1)){setTicDone(true);setScore(v=>v+50);setTicNote('Kamu menang! +50 poin');return}
  if(playerMove.every(Boolean)){setTicDone(true);setTicNote('Seri! Papan penuh.');return}
  setIsCpuThinking(true)
  setTicNote('Komputer sedang berpikir...')
  cpuTimer.current=window.setTimeout(()=>{
   const cpuCell=getBestTicTacToeMove(playerMove)
   if(cpuCell<0){setIsCpuThinking(false);setTicDone(true);setTicNote('Seri! Papan penuh.');return}
   const next=[...playerMove]
   next[cpuCell]=2
   setTicBoard(next)
   setIsCpuThinking(false)
   cpuTimer.current=null
   if(hasTicTacToeWin(next,2)){setTicDone(true);setTicNote('Komputer menang. Coba lagi!');return}
   if(next.every(Boolean)){setTicDone(true);setTicNote('Seri! Papan penuh.');return}
   setRound(r=>r+1)
   setTicNote('Giliran kamu.')
  },450)
 }
 const dropConnectPiece=(col:number)=>{
  if(connectDone)return
  const next=[...board]
  let slot=-1
  for(let row=5;row>=0;row--){const idx=row*7+col;if(next[idx]===0){slot=idx;break}}
  if(slot<0)return
  next[slot]=1
  if(hasConnectFourWin(next,1)){setBoard(next);setConnectDone(true);setScore(v=>v+50);setNote('Empat berurutan! Kamu menang +50 poin.');return}
  const available=Array.from({length:7},(_,c)=>c).filter(c=>next[c]===0)
  if(!available.length){setBoard(next);setConnectDone(true);setNote('Seri! Papan penuh.');return}
  const cpuCol=available[Math.floor(Math.random()*available.length)]
  let cpuSlot=-1
  for(let row=5;row>=0;row--){const idx=row*7+cpuCol;if(next[idx]===0){cpuSlot=idx;break}}
  if(cpuSlot>=0)next[cpuSlot]=2
  setBoard(next)
  if(hasConnectFourWin(next,2)){setConnectDone(true);setNote('Komputer mendapat empat berurutan. Coba lagi!');return}
  if(next.every(Boolean)){setConnectDone(true);setNote('Seri! Papan penuh.');return}
  setRound(r=>r+1)
  setNote('Giliran kamu.')
 }
 const advanceRace=(nextLane:number)=>{if(nextLane===obstacle){setNote('Menabrak rintangan! Balapan diulang.');setDistance(0);setScore(0);setObstacle(Math.floor(Math.random()*3));return}setLane(nextLane);setDistance(d=>d+1);setScore(s=>s+5);setObstacle(Math.floor(Math.random()*3));setNote('Aman! +5 poin')}
 const startSequence=()=>{const seq=Array.from({length:4},()=>Math.floor(Math.random()*4));setSequence(seq);setInputSequence([]);setNote('Hafalkan urutan: '+seq.map(n=>n+1).join(' · '))}
 const addSequence=(n:number)=>{const next=[...inputSequence,n];setInputSequence(next);if(next.length===sequence.length){if(next.every((v,i)=>v===sequence[i])){setScore(s=>s+30);setNote('Urutan benar! +30 poin')}else setNote('Urutan belum tepat. Coba lagi.');setSequence([]);setInputSequence([])}}
 const cardGrid=useMemo(()=>deck.map((v,i)=>({v,i})),[deck])
 let content
 if(game.title==='Neon Snake'){
  content=<SnakeGame/>
 }else if(game.title==='Space Shooter'){
  content=<SpaceShooterGame/>
 }else if(['Brick Breaker','Whack-a-Mole','Dodge Drop','Flappy Rocket','Bubble Pop','Meteor Escape','Fruit Slice','Light Runner','Music Tiles'].includes(game.title)){
  content=<ArcadeMiniGame game={game}/>
 }else if(['Sudoku','Jigsaw Mini','Unblock Me','Pipe Connect'].includes(game.title)){
  content=<PuzzleAdvanced game={game}/>
 }else if(['2048','Slide Number','Minesweeper','Color Match'].includes(game.title)){
  content=<PuzzleMiniGame game={game}/>
 }else if(game.title==='Tic Tac Toe'){
  content=<><p className="game-instructions" aria-live="polite">{isCpuThinking?'Komputer sedang berpikir...':ticNote}</p><div className="tic-board" aria-label="Papan Tic Tac Toe">{ticBoard.map((v,i)=><button key={i} className="tic-cell" aria-label={v===1?'Kotak '+(i+1)+', X':v===2?'Kotak '+(i+1)+', O':'Kotak kosong '+(i+1)} disabled={!!v||ticDone||isCpuThinking} onClick={()=>playTicTacToe(i)}>{v===1?<span className="tic-mark tic-x" aria-hidden="true"/>:v===2?<span className="tic-mark tic-o" aria-hidden="true"/>:null}</button>)}</div>{ticDone&&<button className="filter active" onClick={reset}>Main lagi</button>}</>
 }else if(game.title==='Connect Four'){
  content=<><p className="game-instructions">Pilih kolom. Susun empat keping secara horizontal, vertikal, atau diagonal. Kamu 🔴, komputer 🟡.</p><div className="connect-board">{board.map((v,i)=><button key={i} disabled={connectDone||!!v} onClick={()=>dropConnectPiece(i%7)} className={'connect-cell '+(v===1?'red':v===2?'yellow':'')}>{v===1?'●':v===2?'●':''}</button>)}</div>{connectDone&&<button className="filter active" onClick={reset}>Main lagi</button>}</>
 }else if(game.title==='Memory Flip'){
  content=<><p className="game-instructions">{note} · Pasangan: {matched.length/2}/8</p><div className="memory-board">{cardGrid.map(({v,i})=><button key={i} className={'memory-card '+(matched.includes(i)?'matched':'')} onClick={()=>flip(i)}>{matched.includes(i)||flipped.includes(i)?v:'?'}</button>)}</div><button className="filter" onClick={()=>{setDeck(makeDeck());setFlipped([]);setMatched([]);setNote('Papan baru siap!')}}>Acak papan</button></>
 }else if(mode==='Puzzle'){
  content=<><p className="game-instructions">{game.description}</p><div className="target-number">{game.emoji}</div><div className="choice-row">{['Mulai','Coba lagi','Bonus'].map((choice,i)=><button className="choice-button" key={choice} onClick={()=>{setScore(v=>v+5*(i+1));setRound(r=>r+1);setNote(choice+' · +'+(5*(i+1))+' poin')}}>{['▶️','🔁','⭐'][i]}<small>{choice}</small></button>)}</div><p className="game-score">Pratinjau interaksi · mekanik lengkap disiapkan pada tahap gameplay.</p></>
 }else if(mode==='Brain'){
  content=<><p className="game-instructions">{currentQuestion.q}</p><div className="quiz-options">{currentQuestion.a.map((a,i)=><button key={a} className="quiz-option" onClick={()=>chooseAnswer(i)}>{String.fromCharCode(65+i)}. {a}</button>)}</div><p className="game-score">{note}</p></>
 }else if(mode==='Racing'){
  content=<><p className="game-instructions">Pilih jalur untuk menghindari rintangan. Jalur rintangan saat ini: {obstacle+1}</p><div className="race-track"><div className="race-car">🏎️</div><div className="race-obstacle" style={{left:(obstacle*33.33)+'%'}}>🚧</div></div><div className="choice-row">{[0,1,2].map(n=><button key={n} className={'choice-button '+(lane===n?'selected-lane':'')} onClick={()=>advanceRace(n)}>Jalur {n+1}</button>)}</div><p className="game-score">Jarak: {distance} · Skor: {score}</p></>
 }else if(mode==='Strategy'){
  content=<><p className="game-instructions">{game.description}</p><div className="target-number">{game.emoji}</div><div className="choice-row">{['Plan A','Plan B','Plan C'].map((choice,i)=><button className="choice-button" key={choice} onClick={()=>{setScore(v=>v+5*(i+1));setRound(r=>r+1);setNote(choice+' dipilih. +'+(5*(i+1))+' poin')}}>{choice}<small>{['Aman','Cepat','Bonus'][i]}</small></button>)}</div></>
 }else if(mode==='Sports'){
  content=<><p className="game-instructions">Bidik angka target yang muncul, lalu pilih tombol yang tepat.</p><div className="target-number">{goal}</div><div className="choice-row">{[1,2,3,4,5].map(n=><button key={n} className="choice-button" onClick={()=>{if(n===goal){setScore(s=>s+20);setNote('Tepat! +20 poin')}else setNote('Meleset! Target: '+goal);setGoal(randomTarget())}}>{n}</button>)}</div><p className="game-score">{note}</p></>
 }else if(game.title==='Number Guess'){
  content=<><p className="game-instructions">Tebak angka rahasia dari 1 sampai 50.</p><div className="guess-row"><input type="number" value={guess} onChange={e=>setGuess(e.target.value)} placeholder="Masukkan angka"/><button className="primary" onClick={checkGuess}>Tebak</button></div><p className="game-score">{note}</p></>
 }else if(game.title==='Rock Paper Scissors'){
  content=<><p className="game-instructions">{note}</p><div className="choice-row">{['✊','✌️','✋'].map((v,i)=><button className="choice-button" key={v} onClick={()=>{const cpu=Math.floor(Math.random()*3);if(cpu===i)setNote('Seri! Komputer memilih '+['Batu','Gunting','Kertas'][cpu]);else if((i===0&&cpu===1)||(i===1&&cpu===2)||(i===2&&cpu===0)){setScore(s=>s+10);setNote('Kamu menang! Komputer: '+['Batu','Gunting','Kertas'][cpu]+' · +10')}else setNote('Komputer menang! Pilih lagi.')}}>{v}<small>{['Batu','Gunting','Kertas'][i]}</small></button>)}</div></>
 }else if(game.title==='Number Memory'||game.title==='Pattern Recall'){
  content=<><p className="game-instructions">{note}</p><button className="primary" onClick={startSequence}>Tampilkan urutan</button>{sequence.length>0&&<div className="choice-row">{[0,1,2,3].map(n=><button className="choice-button" key={n} onClick={()=>addSequence(n)}>{n+1}</button>)}</div>}<p className="game-score">Input: {inputSequence.length}/{sequence.length}</p></>
 }else if(game.title==='Reaction Test'||game.title==='Tap Challenge'||game.title==='Music Tiles'||game.title==='Whack-a-Mole'||game.title==='Coin Flip'||game.title==='Dice Duel'||game.title==='Daily Quiz'||game.title==='Trivia Arena'||game.title==='Math Rush'||game.title==='Word Scramble'||game.title==='Word Search'||game.title==='Quick Crossword'||game.title==='2048'||game.title==='Sudoku'||game.title==='Minesweeper'||game.title==='Mini Golf'||game.title==='Penalty Kick'||game.title==='Basket Shot'||game.title==='Table Tennis'||game.title==='Bowling Star'||game.title==='Drift Racer'||game.title==='Tower Builder'||game.title==='Chess Mini'||game.title==='Checkers'||game.title==='Connect Four'){
  content=<><p className="game-instructions">{note}</p><div className="target-number">{game.emoji}</div><div className="choice-row">{[1,2,3].map(n=><button className="choice-button" key={n} onClick={()=>{setScore(s=>s+10*n);setRound(r=>r+1);setNote('Aksi berhasil! +'+(10*n)+' poin')}}>{['▶️','⚡','🏆'][n-1]}<small>{['Main','Cepat','Bonus'][n-1]}</small></button>)}</div></>
 }else{
  content=<><p className="game-instructions">{game.description}</p><div className="target-number">{game.emoji}</div><p className="game-score">Mode permainan ini sedang disiapkan untuk mekanik yang sesuai.</p></>
 }
 return <section className="play-shell"><div className="play-top"><span className="game-category">{game.category} · {game.title}</span><button className="filter" onClick={reset}>↻ Reset</button></div><div className="play-status"><span>⭐ {score} PTS</span><span>ROUND {round}</span></div>{content}<p className="game-score">{note}</p></section>
}
