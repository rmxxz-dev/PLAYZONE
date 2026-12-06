import { useMemo, useState } from 'react'

type GameInfo = { title: string; category: string; emoji: string }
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
const winLines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
export default function GamePlay({game}:{game:GameInfo}){
 const mode=game.category
 const [score,setScore]=useState(0)
 const [round,setRound]=useState(1)
 const [note,setNote]=useState('Tekan mulai dan mainkan!')
 const [running,setRunning]=useState(false)
 const [target,setTarget]=useState(randomTarget())
 const [deck,setDeck]=useState(makeDeck)
 const [flipped,setFlipped]=useState<number[]>([])
 const [matched,setMatched]=useState<number[]>([])
 const [question,setQuestion]=useState(0)
 const [board,setBoard]=useState<number[]>(Array(42).fill(0))
 const [turn,setTurn]=useState(1)
 const [lane,setLane]=useState(1)
 const [obstacle,setObstacle]=useState(Math.floor(Math.random()*3))
 const [distance,setDistance]=useState(0)
 const [reaction,setReaction]=useState(false)
 const [startedAt,setStartedAt]=useState(0)
 const [lastMs,setLastMs]=useState<number|null>(null)
 const [taps,setTaps]=useState(0)
 const [secret,setSecret]=useState(()=>Math.floor(Math.random()*50)+1)
 const [guess,setGuess]=useState('')
 const [goal,setGoal]=useState(()=>Math.floor(Math.random()*5)+1)
 const [selected,setSelected]=useState<number|null>(null)
 const [sequence,setSequence]=useState<number[]>([])
 const [inputSequence,setInputSequence]=useState<number[]>([])
 const currentQuestion=questions[question%questions.length]
 const reset=()=>{setScore(0);setRound(1);setNote('Game baru dimulai!');setRunning(false);setTarget(randomTarget());setDeck(makeDeck());setFlipped([]);setMatched([]);setQuestion(0);setBoard(Array(42).fill(0));setTurn(1);setLane(1);setObstacle(Math.floor(Math.random()*3));setDistance(0);setReaction(false);setLastMs(null);setTaps(0);setSecret(Math.floor(Math.random()*50)+1);setGuess('');setGoal(randomTarget());setSelected(null);setSequence([]);setInputSequence([])}
 const chooseAnswer=(i:number)=>{if(i===currentQuestion.correct){setScore(s=>s+20);setNote('Benar! +20 poin')}else setNote('Belum tepat. Coba soal berikutnya.');setQuestion(q=>q+1);setRound(r=>r+1)}
 const flip=(i:number)=>{if(matched.includes(i)||flipped.includes(i)||flipped.length>=2)return;const next=[...flipped,i];setFlipped(next);if(next.length===2){if(deck[next[0]]===deck[next[1]]){setMatched(m=>[...m,...next]);setScore(s=>s+15);setNote('Pasangan ditemukan! +15 poin');setFlipped([])}else{setNote('Belum cocok, coba pasangan lain.');window.setTimeout(()=>setFlipped([]),650)}}}
 const dropPiece=(col:number)=>{if(!running&&board.some(Boolean)===false)setRunning(true);const next=[...board];let slot=-1;for(let row=5;row>=0;row--){const idx=row*7+col;if(!next[idx]){slot=idx;break}}if(slot<0)return;next[slot]=turn;setBoard(next);const won=winLines.some(line=>line.every(i=>next[i]===turn));if(won){setNote(turn===1?'Kamu menang! +50 poin':'Komputer menang. Coba lagi.');if(turn===1)setScore(s=>s+50);setRunning(false);return}setTurn(turn===1?2:1);if(turn===1){const available=Array.from({length:7},(_,c)=>c).filter(c=>next[c]===0);if(available.length){const cpu=available[Math.floor(Math.random()*available.length)];let pos=-1;for(let row=5;row>=0;row--){const idx=row*7+cpu;if(!next[idx]){pos=idx;break}}if(pos>=0){next[pos]=2;setBoard(next);setTurn(1)}}}setRound(r=>r+1)}
 const tapTarget=(n:number)=>{if(n===target){setScore(s=>s+10);setTarget(randomTarget());setRound(r=>r+1);setNote('Tepat sasaran! +10 poin')}else{setNote('Oops, targetnya '+target+'. Coba lagi!')}}
 const advanceRace=(nextLane:number)=>{if(nextLane===obstacle){setNote('Menabrak rintangan! Balapan diulang.');setDistance(0);setScore(0);setObstacle(Math.floor(Math.random()*3));return}setLane(nextLane);setDistance(d=>d+1);setScore(s=>s+5);setObstacle(Math.floor(Math.random()*3));setNote('Aman! Jarak '+(distance+1)+' · +5 poin')}
 const startReaction=()=>{setReaction(true);setStartedAt(Date.now());setNote('SEKARANG! Tekan tombol secepatnya!')}
 const stopReaction=()=>{if(!reaction)return;const ms=Date.now()-startedAt;setReaction(false);setLastMs(ms);setScore(s=>s+Math.max(1,100-Math.floor(ms/10)));setNote(ms<350?'Refleks luar biasa!': 'Bagus! Coba pecahkan rekor waktumu.')}
 const checkGuess=()=>{const n=Number(guess);if(!n||n<1||n>50){setNote('Masukkan angka 1 sampai 50.');return}if(n===secret){setScore(s=>s+40);setNote('Tepat! Kamu menemukan angka rahasia.');setSecret(Math.floor(Math.random()*50)+1)}else setNote(n<secret?'Terlalu kecil!':'Terlalu besar!')}
 const startSequence=()=>{const seq=Array.from({length:4},()=>Math.floor(Math.random()*4));setSequence(seq);setInputSequence([]);setNote('Hafalkan urutan: '+seq.map(n=>n+1).join(' · '))}
 const addSequence=(n:number)=>{const next=[...inputSequence,n];setInputSequence(next);if(next.length===sequence.length){if(next.every((v,i)=>v===sequence[i])){setScore(s=>s+30);setNote('Urutan benar! +30 poin')}else setNote('Urutan belum tepat. Coba lagi.');setSequence([]);setInputSequence([])}}
 const cardGrid=useMemo(()=>deck.map((v,i)=>({v,i})),[deck])
 let content
 if(game.title==='Neon Snake'){
  content=<div className="universal-panel"><p>Versi ular: kumpulkan poin dengan menyelesaikan tantangan arah.</p><div className="choice-row">{['⬆️','⬅️','⬇️','➡️'].map((v,i)=><button className="choice-button" key={v} onClick={()=>{setScore(s=>s+5);setNote('Gerakan '+v+' berhasil · +5')}}>{v}</button>)}</div></div>
 }else if(game.title==='Memory Flip'||mode==='Puzzle'){
  content=<><p className="game-instructions">{note} · Pasangan: {matched.length/2}/8</p><div className="memory-board">{cardGrid.map(({v,i})=><button key={i} className={'memory-card '+(matched.includes(i)?'matched':'')} onClick={()=>flip(i)}>{matched.includes(i)||flipped.includes(i)?v:'?'}</button>)}</div><button className="filter" onClick={()=>{setDeck(makeDeck());setFlipped([]);setMatched([]);setNote('Papan baru siap!')}}>Acak papan</button></>
 }else if(mode==='Brain'){
  content=<><p className="game-instructions">{currentQuestion.q}</p><div className="quiz-options">{currentQuestion.a.map((a,i)=><button key={a} className="quiz-option" onClick={()=>chooseAnswer(i)}>{String.fromCharCode(65+i)}. {a}</button>)}</div><p className="game-score">{note}</p></>
 }else if(mode==='Racing'){
  content=<><p className="game-instructions">Pilih jalur untuk menghindari rintangan. Jalur rintangan saat ini: {obstacle+1}</p><div className="race-track"><div className="race-car">🏎️</div><div className="race-obstacle" style={{left:(obstacle*33.33)+'%'}}>🚧</div></div><div className="choice-row">{[0,1,2].map(n=><button key={n} className={'choice-button '+(lane===n?'selected-lane':'')} onClick={()=>advanceRace(n)}>Jalur {n+1}</button>)}</div><p className="game-score">Jarak: {distance} · Skor: {score}</p></>
 }else if(mode==='Strategy'||game.title==='Tic Tac Toe'){
  content=<><p className="game-instructions">Pilih kolom untuk menjatuhkan keping. Kamu 🔴, komputer 🟡.</p><div className="connect-board">{Array.from({length:42},(_,i)=><button key={i} onClick={()=>dropPiece(i%7)} className={'connect-cell '+(board[i]===1?'red':board[i]===2?'yellow':'')}>{board[i]===1?'●':board[i]===2?'●':''}</button>)}</div><p className="game-score">{note}</p></>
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
  content=<><p className="game-instructions">{note}</p><div className="target-number">{game.emoji}</div><button className="primary" onClick={()=>{setTaps(t=>t+1);setScore(s=>s+1);setNote('Tap berhasil! Total tap: '+(taps+1))}}>TAP TO PLAY</button><p className="game-score">Tap: {taps}</p></>
 }
 return <section className="play-shell"><div className="play-top"><span className="game-category">{game.category} · {game.title}</span><button className="filter" onClick={reset}>↻ Reset</button></div><div className="play-status"><span>⭐ {score} PTS</span><span>ROUND {round}</span></div>{content}<p className="game-score">{note}</p></section>
}
