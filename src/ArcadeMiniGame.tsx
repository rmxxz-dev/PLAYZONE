import { useEffect, useState } from 'react'

type GameInfo = { title: string; emoji: string; description: string }
const lanes = [0, 1, 2]

export default function ArcadeMiniGame({ game }: { game: GameInfo }) {
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(30)
  const [started, setStarted] = useState(false)
  const [over, setOver] = useState(false)
  const [message, setMessage] = useState('Tekan Mulai untuk bermain.')
  const [target, setTarget] = useState(4)
  const [lane, setLane] = useState(1)
  const [hazard, setHazard] = useState(0)
  const [position, setPosition] = useState(2)
  const [tiles, setTiles] = useState<number[]>([])
  const [hits, setHits] = useState(0)

  const title = game.title
  const runner = ['Dodge Drop', 'Meteor Escape', 'Light Runner'].includes(title)
  const whack = title === 'Whack-a-Mole'
  const bubble = title === 'Bubble Pop'
  const fruit = title === 'Fruit Slice'
  const music = title === 'Music Tiles'
  const flappy = title === 'Flappy Rocket'
  const brick = title === 'Brick Breaker'

  const start = () => {
    setScore(0); setTime(30); setStarted(true); setOver(false); setHits(0)
    setLane(1); setHazard(Math.floor(Math.random() * 3)); setPosition(2)
    setTarget(Math.floor(Math.random() * 9)); setTiles([])
    setMessage('Game dimulai! Semangat!')
  }
  const finish = (text: string) => { setStarted(false); setOver(true); setMessage(text) }
  const move = (next: number) => {
    if (!started || over) return
    if (runner) {
      if (next === hazard) { finish('Kena rintangan! Sesi selesai.'); return }
      setLane(next); setScore(s => s + 5); setMessage('Berhasil menghindar! +5')
    } else if (brick) {
      setPosition(p => Math.max(0, Math.min(4, p + (next === 0 ? -1 : 1))))
    } else if (flappy) {
      setPosition(p => Math.max(0, p - 1)); setScore(s => s + 1); setMessage('Rocket naik!')
    } else if (music) {
      if (next === target % 4) { setScore(s => s + 10); setHits(h => h + 1); setMessage('Perfect! +10') }
      else setMessage('Miss! Coba ikuti ubin aktif.')
      setTarget(Math.floor(Math.random() * 16))
    }
  }

  useEffect(() => {
    if (!started || over) return
    const timer = window.setInterval(() => {
      setTime(t => {
        if (t <= 1) { finish('Waktu habis! Sesi selesai.'); return 0 }
        return t - 1
      })
      if (runner) {
        setHazard(Math.floor(Math.random() * 3))
        setScore(s => s + 1)
      } else if (whack) {
        setTarget(Math.floor(Math.random() * 9))
      } else if (bubble || fruit) {
        setTarget(Math.floor(Math.random() * 9))
      } else if (brick) {
        setPosition(p => {
          const next = p + (Math.random() > .5 ? 1 : -1)
          if (next < 0 || next > 4) { finish('Bola keluar arena!'); return p }
          return next
        })
        setScore(s => s + 2)
      } else if (flappy) {
        setPosition(p => {
          const next = p + 1
          if (next > 5) { finish('Rocket kehilangan ketinggian!'); return p }
          return next
        })
        setScore(s => s + 2)
      } else if (music) {
        setTarget(Math.floor(Math.random() * 16))
      }
    }, runner || brick || flappy ? 900 : 1200)
    return () => window.clearInterval(timer)
  }, [started, over, runner, whack, bubble, fruit, music, brick, flappy])

  const tapTarget = (index: number) => {
    if (!started || over) return
    if (whack || bubble || fruit) {
      if (index !== target) { setMessage('Belum kena target!'); return }
      if (fruit && Math.random() < .2) { finish('Ups, terkena bom!'); return }
      setScore(s => s + (whack ? 10 : fruit ? 15 : 5))
      setHits(h => h + 1)
      setMessage(whack ? 'Kena! +10 poin' : fruit ? 'Buah terpotong! +15' : 'Bubble pecah! +5')
      setTarget(Math.floor(Math.random() * 9))
    }
  }

  return <div className="arcade-game">
    <div className="arcade-hud"><b>⭐ {score} PTS</b><span>{started ? 'WAKTU ' + time + 's' : over ? 'SELESAI' : 'SIAP'}</span></div>
    <p className="game-instructions">{message}</p>
    {!started && <button className="primary" onClick={start}>{over ? 'Main lagi' : 'Mulai bermain'}</button>}
    {started && (whack || bubble || fruit) && <div className="choice-row" style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',maxWidth:360,margin:'16px auto'}}>
      {Array.from({length:9},(_,i)=><button key={i} className="choice-button" onClick={()=>tapTarget(i)} style={{minHeight:72,fontSize:26}}>{i===target ? (whack?'🐹':fruit?'🍉':'🫧') : '·'}</button>)}
    </div>}
    {started && runner && <><div className="choice-row" style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',maxWidth:360,margin:'20px auto',gap:8}}>
      {lanes.map(n=><div key={n} className="choice-button" style={{minHeight:110,background:n===lane?'#25456d':'#111d32',border:n===hazard?'1px solid #fb7185':undefined}}>{n===hazard?'🚧':n===lane?'🏃':'　'}</div>)}
    </div><div className="choice-row">{lanes.map(n=><button key={n} className="choice-button" onClick={()=>move(n)}>Jalur {n+1}</button>)}</div></>}
    {started && brick && <><div className="target-number" style={{fontSize:46}}>🧱 🧱 🧱<br/>⚪<br/>━━━━━━<br/>🏓</div><div className="choice-row"><button className="choice-button" onClick={()=>move(0)}>← Kiri</button><button className="choice-button" onClick={()=>move(1)}>Kanan →</button></div><p className="game-score">Posisi paddle: {position+1}/5</p></>}
    {started && flappy && <><div className="target-number" style={{fontSize:56,transform:'translateY('+(position*8)+'px)'}}>🚀</div><button className="primary" onClick={()=>move(1)}>TAP / TERBANG ↑</button><p className="game-score">Ketinggian: {Math.max(0,5-position)}</p></>}
    {started && music && <><div className="target-number" style={{fontSize:42}}>🎹</div><div className="choice-row">{[0,1,2,3].map(n=><button key={n} className="choice-button" onClick={()=>move(n)} style={{minHeight:100,background:target%4===n?'#315a8c':undefined}}> {['🎵','🎶','🎼','🎹'][n]} </button>)}</div><p className="game-score">Hit: {hits}</p></>}
    {started && <button className="filter" onClick={()=>finish('Permainan dihentikan. Skor akhir: '+score)}>Akhiri permainan</button>}
    {over && <p className="game-score">Skor akhir: {score} · Target tercapai: {hits}</p>}
  </div>
}
