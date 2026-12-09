import { useMemo, useState } from 'react'

type Cell = { mine: boolean; open: boolean; flag: boolean; near: number }
const blank2048 = () => {
  const board = Array(16).fill(0)
  for (let n = 0; n < 2; n++) {
    const empty = board.map((v, i) => v === 0 ? i : -1).filter(i => i >= 0)
    board[empty[Math.floor(Math.random() * empty.length)]] = 2
  }
  return board
}
const slideLine = (line: number[]) => {
  const values = line.filter(Boolean)
  const out: number[] = []
  for (let i = 0; i < values.length; i++) {
    if (values[i] === values[i + 1]) { out.push(values[i] * 2); i++ }
    else out.push(values[i])
  }
  while (out.length < 4) out.push(0)
  return out
}
const move2048 = (board: number[], dir: string) => {
  const next = [...board]
  for (let r = 0; r < 4; r++) {
    const ids = dir === 'left' ? [0,1,2,3].map(c=>r*4+c) : dir === 'right' ? [3,2,1,0].map(c=>r*4+c) : dir === 'up' ? [0,1,2,3].map(c=>c*4+r) : [3,2,1,0].map(c=>c*4+r)
    const line = slideLine(ids.map(i=>board[i]))
    ids.forEach((id,i)=>next[id]=line[i])
  }
  if (next.every((v,i)=>v===board[i])) return board
  const empty = next.map((v,i)=>v===0?i:-1).filter(i=>i>=0)
  if (empty.length) next[empty[Math.floor(Math.random()*empty.length)]] = Math.random()<.1?4:2
  return next
}
const makeMines = (): Cell[] => {
  const mines = new Set<number>()
  while (mines.size < 6) mines.add(Math.floor(Math.random()*36))
  return Array.from({length:36},(_,i)=>({mine:mines.has(i),open:false,flag:false,near:Array.from({length:36},(_,j)=>j).filter(j=>Math.abs(Math.floor(j/6)-Math.floor(i/6))<=1&&Math.abs(j%6-i%6)<=1&&mines.has(j)).length}))
}
const shufflePuzzle = () => {
  const a = [1,2,3,4,5,6,7,8,0]
  for (let n=0;n<80;n++) {
    const z=a.indexOf(0), moves=[z-3,z+3,...(z%3?[z-1]:[]),...(z%3<2?[z+1]:[])].filter(i=>i>=0&&i<9)
    const pick=moves[Math.floor(Math.random()*moves.length)]
    ;[a[z],a[pick]]=[a[pick],a[z]]
  }
  return a
}

export default function PuzzleMiniGame({ game }: { game: { title: string; emoji: string; description: string } }) {
  const title=game.title
  const [board2048,setBoard2048]=useState(blank2048)
  const [slide,setSlide]=useState(shufflePuzzle)
  const [mines,setMines]=useState(makeMines)
  const [lost,setLost]=useState(false)
  const [won,setWon]=useState(false)
  const [score,setScore]=useState(0)
  const [target,setTarget]=useState('BIRU')
  const [color,setColor]=useState('')
  const [round,setRound]=useState(1)
  const colors=['MERAH','BIRU','HIJAU','KUNING']
  const colorsEmoji=['🟥','🟦','🟩','🟨']
  const targetIndex=colors.indexOf(target)
  const mineCount=mines.filter(c=>c.flag).length
  const opened=mines.filter(c=>c.open&&!c.mine).length
  const reset=()=>{setScore(0);setRound(1);setWon(false);setLost(false);setBoard2048(blank2048());setSlide(shufflePuzzle());setMines(makeMines());setTarget(colors[Math.floor(Math.random()*4)]);setColor('')}
  const openMine=(i:number)=>{if(lost||won||mines[i].open)return;const next=mines.map(c=>({...c}));if(next[i].flag)return;next[i].open=true;if(next[i].mine){setLost(true);next.forEach(c=>{if(c.mine)c.open=true});setMines(next);return}setScore(s=>s+10);if(next.filter(c=>!c.mine&&c.open).length===30)setWon(true);setMines(next)}
  const flagMine=(i:number)=>{if(lost||won||mines[i].open)return;setMines(old=>old.map((c,n)=>n===i?{...c,flag:!c.flag}:c))}
  const moveSlide=(i:number)=>{const z=slide.indexOf(0);if(Math.abs(Math.floor(z/3)-Math.floor(i/3))+Math.abs(z%3-i%3)!==1||won)return;const next=[...slide];[next[z],next[i]]=[next[i],next[z]];setSlide(next);if(next.every((v,n)=>v===(n===8?0:n+1))){setWon(true);setScore(s=>s+100)}}
  const matchColor=(i:number)=>{if(won)return;if(colors[i]===target){setScore(s=>s+10);setRound(r=>r+1);setTarget(colors[Math.floor(Math.random()*4)])}else setScore(s=>Math.max(0,s-2))}
  const swipe2048=(dir:string)=>{if(won)return;const next=move2048(board2048,dir);setBoard2048(next);setScore(next.reduce((a,b)=>a+b,0));if(next.includes(2048))setWon(true)}
  const cells=useMemo(()=>board2048,[board2048])
  return <div className="arcade-game">
    <div className="arcade-hud"><b>⭐ {score} PTS</b><span>{won?'SELESAI':lost?'GAME OVER':'ROUND '+round}</span></div>
    <p className="game-instructions">{game.description}</p>
    {title==='2048'&&<>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:6,maxWidth:340,margin:'12px auto',padding:8,background:'#111d32',borderRadius:12}}>
        {cells.map((v,i)=><div key={i} style={{minHeight:62,display:'grid',placeItems:'center',borderRadius:8,background:v?'#315a8c':'#1b2940',fontSize:22,fontWeight:800}}>{v||''}</div>)}
      </div>
      <div className="choice-row">{['up','left','down','right'].map(d=><button className="choice-button" key={d} onClick={()=>swipe2048(d)}>{({up:'⬆️',left:'⬅️',down:'⬇️',right:'➡️'} as Record<string,string>)[d]}</button>)}</div>
      <p className="game-score">Gabungkan ubin bernilai sama sampai mencapai 2048.</p>
    </>}
    {title==='Slide Number'&&<>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:6,maxWidth:300,margin:'14px auto'}}>
        {slide.map((v,i)=><button key={i} className="choice-button" onClick={()=>moveSlide(i)} disabled={!v||won} style={{minHeight:78,fontSize:24,background:v?'#243d60':'#101827'}}>{v||' '}</button>)}
      </div><p className="game-score">Geser ubin ke ruang kosong untuk mengurutkan angka 1–8.</p>
    </>}
    {title==='Minesweeper'&&<>
      <p className="game-score">Ranjau ditandai: {mineCount}/6 · Kotak aman terbuka: {opened}/30</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:4,maxWidth:330,margin:'12px auto'}}>
        {mines.map((c,i)=><button key={i} onClick={()=>openMine(i)} onContextMenu={e=>{e.preventDefault();flagMine(i)}} onDoubleClick={()=>flagMine(i)} className="choice-button" style={{minHeight:46,padding:2,background:c.open?'#26374d':'#15243a'}}>{c.open?(c.mine?'💣':c.near||''):(c.flag?'🚩':'')}</button>)}
      </div><p className="game-score">Pilih kotak untuk membuka. Tahan/klik dua kali kotak untuk memasang atau melepas bendera.</p>
    </>}
    {title==='Color Match'&&<>
      <div className="target-number" style={{fontSize:26}}>CARI WARNA: {target}</div>
      <div className="choice-row">{colors.map((c,i)=><button key={c} className="choice-button" onClick={()=>matchColor(i)} style={{minHeight:100,fontSize:32}}>{colorsEmoji[i]}<small>{c}</small></button>)}</div><p className="game-score">Cocokkan warna target untuk mendapat 10 poin.</p>
    </>}
    {title!=='2048'&&title!=='Slide Number'&&title!=='Minesweeper'&&title!=='Color Match'&&<p className="game-score">Mode puzzle ini sedang disiapkan.</p>}
    {(won||lost)&&<p className="game-score">{won?'Berhasil!':'Permainan selesai.'} Skor: {score}</p>}
    <button className="filter active" onClick={reset}>↻ Main lagi</button>
  </div>
}
