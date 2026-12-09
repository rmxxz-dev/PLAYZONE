import { useEffect, useRef, useState } from 'react'

type GameInfo = { title: string; emoji: string; description: string }
type Brick = { x: number; y: number }

const LANES = [0, 1, 2]
const randomLane = () => Math.floor(Math.random() * 3)
const randomTarget = () => Math.floor(Math.random() * 9)

export default function ArcadeMiniGame({ game }: { game: GameInfo }) {
  const title = game.title
  const runner = ['Dodge Drop', 'Meteor Escape', 'Light Runner'].includes(title)
  const whack = title === 'Whack-a-Mole'
  const bubble = title === 'Bubble Pop'
  const fruit = title === 'Fruit Slice'
  const music = title === 'Music Tiles'
  const flappy = title === 'Flappy Rocket'
  const brick = title === 'Brick Breaker'

  const [score, setScore] = useState(0)
  const [time, setTime] = useState(45)
  const [started, setStarted] = useState(false)
  const [over, setOver] = useState(false)
  const [paused, setPaused] = useState(false)
  const [message, setMessage] = useState('Siap bermain?')
  const [target, setTarget] = useState(randomTarget())
  const [lane, setLane] = useState(1)
  const [hazards, setHazards] = useState<number[]>([randomLane()])
  const [altitude, setAltitude] = useState(3)
  const [gap, setGap] = useState(2)
  const [ball, setBall] = useState({ x: 2, y: 5, dx: 1, dy: -1 })
  const [paddle, setPaddle] = useState(2)
  const [bricks, setBricks] = useState<Brick[]>([])
  const [hits, setHits] = useState(0)
  const scoreRef = useRef(0)

  const addScore = (n: number) => {
    scoreRef.current += n
    setScore(scoreRef.current)
  }

  const finish = (text: string) => {
    setStarted(false)
    setPaused(false)
    setOver(true)
    setMessage(text)
  }

  const start = () => {
    scoreRef.current = 0
    setScore(0)
    setTime(45)
    setStarted(true)
    setPaused(false)
    setOver(false)
    setHits(0)
    setLane(1)
    setHazards([randomLane()])
    setAltitude(3)
    setGap(2)
    setBall({ x: 2, y: 5, dx: 1, dy: -1 })
    setPaddle(2)
    setBricks(Array.from({ length: 15 }, (_, i) => ({ x: i % 5, y: Math.floor(i / 5) })))
    setTarget(randomTarget())
    setMessage('Permainan dimulai!')
  }

  useEffect(() => {
    if (!started || paused) return
    const timer = window.setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          finish('Waktu habis! Sesi selesai.')
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [started, paused])

  useEffect(() => {
    if (!started || paused || !runner) return
    const timer = window.setInterval(() => {
      setHazards(old => {
        const moved = old.map(n => n + 1).filter(n => n < 3)
        if (moved.includes(lane)) {
          finish('Kamu terkena rintangan!')
          return moved
        }
        if (Math.random() < 0.62) moved.push(randomLane())
        return moved
      })
      addScore(1)
    }, 950)
    return () => window.clearInterval(timer)
  }, [started, paused, runner, lane])

  useEffect(() => {
    if (!started || paused || !flappy) return
    const timer = window.setInterval(() => {
      setAltitude(y => {
        const next = Math.min(5, y + 1)
        if (next === 5) finish('Rocket kehilangan ketinggian!')
        return next
      })
      setGap(g => {
        const next = Math.random() < 0.5 ? Math.max(0, g - 1) : Math.min(4, g + 1)
        if (altitude === next || altitude === next + 1) addScore(2)
        else if (altitude >= 1 && altitude <= 4) finish('Rocket menabrak penghalang!')
        return next
      })
    }, 850)
    return () => window.clearInterval(timer)
  }, [started, paused, flappy, altitude])

  useEffect(() => {
    if (!started || paused || !brick) return
    const timer = window.setInterval(() => {
      setBall(current => {
        let { x, y, dx, dy } = current
        let nx = x + dx
        let ny = y + dy
        if (nx < 0 || nx > 4) dx *= -1
        if (ny < 0) dy = 1
        nx = x + dx
        ny = y + dy
        if (ny >= 6 && nx === paddle) dy = -1
        if (ny > 6) {
          finish('Bola jatuh! Coba lagi.')
          return current
        }
        const hitIndex = bricks.findIndex(b => b.x === nx && b.y === ny)
        if (hitIndex >= 0) {
          setBricks(old => old.filter((_, i) => i !== hitIndex))
          dy *= -1
          addScore(10)
          setHits(h => h + 1)
        }
        return { x: Math.max(0, Math.min(4, x + dx)), y: Math.max(0, Math.min(6, y + dy)), dx, dy }
      })
    }, 230)
    return () => window.clearInterval(timer)
  }, [started, paused, brick, paddle, bricks])

  const moveLane = (next: number) => {
    if (!started || paused || over) return
    setLane(next)
    setMessage('Bergerak ke jalur ' + (next + 1))
  }

  const hitTarget = (index: number) => {
    if (!started || paused || over) return
    if (index !== target) {
      setMessage('Belum tepat sasaran. Coba lagi!')
      return
    }
    const points = whack ? 10 : fruit ? 15 : 5
    addScore(points)
    setHits(h => h + 1)
    setMessage((whack ? 'Kena! ' : fruit ? 'Buah terpotong! ' : 'Bubble pecah! ') + '+' + points)
    setTarget(randomTarget())
  }

  const jump = () => {
    if (!started || paused || over) return
    setAltitude(y => Math.max(0, y - 2))
    setMessage('Rocket naik!')
    addScore(1)
  }

  const hitMusicTile = (index: number) => {
    if (!started || paused || over) return
    if (index === target % 4) {
      addScore(10)
      setHits(h => h + 1)
      setMessage('Tepat irama! +10 poin')
    } else {
      setMessage('Meleset dari irama!')
    }
    setTarget(Math.floor(Math.random() * 16))
  }

  return <div className="arcade-game">
    <div className="arcade-hud"><b>⭐ {score} PTS</b><span>{started ? 'WAKTU ' + time + 's' : over ? 'SELESAI' : 'SIAP'}</span></div>
    <p className="game-instructions" aria-live="polite">{message}</p>
    {!started && <button className="primary" onClick={start}>{over ? 'Main lagi' : 'Mulai bermain'}</button>}

    {started && runner && <>
      <div className="choice-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', maxWidth: 360, margin: '18px auto', gap: 8 }}>
        {LANES.map(n => <div key={n} className="choice-button" style={{ minHeight: 115, background: n === lane ? '#25456d' : '#111d32', border: hazards.includes(n) ? '2px solid #fb7185' : undefined }}>{hazards.includes(n) ? (title === 'Meteor Escape' ? '☄️' : '🚧') : n === lane ? '🏃' : '　'}</div>)}
      </div>
      <div className="choice-row">{LANES.map(n => <button key={n} className="choice-button" onClick={() => moveLane(n)}>Jalur {n + 1}</button>)}</div>
    </>}

    {started && flappy && <>
      <div className="target-number" style={{ fontSize: 46 }}>🚀</div>
      <div className="choice-row" style={{ justifyContent: 'center', gap: 8 }}>{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ padding: 12, borderRadius: 10, background: i === altitude ? '#315a8c' : '#18243a' }}>{i === altitude ? '🚀' : '　'}</span>)}</div>
      <p className="game-score">Ketinggian: {5 - altitude}/5 · Celah aman: {gap + 1}</p>
      <button className="primary" onClick={jump}>Terbang lebih tinggi</button>
    </>}

    {started && brick && <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 5, maxWidth: 340, margin: '18px auto', padding: 10, background: '#101b30', borderRadius: 12 }}>
        {Array.from({ length: 35 }, (_, i) => {
          const x = i % 5, y = Math.floor(i / 5)
          const hasBrick = bricks.some(b => b.x === x && b.y === y)
          return <div key={i} style={{ minHeight: 25, borderRadius: 5, background: hasBrick ? '#e879f9' : ball.x === x && ball.y === y ? '#fff' : y === 6 && paddle === x ? '#60a5fa' : 'transparent' }}>{ball.x === x && ball.y === y ? '●' : ''}</div>
        })}
      </div>
      <div className="choice-row"><button className="choice-button" onClick={() => setPaddle(p => Math.max(0, p - 1))}>← Kiri</button><button className="choice-button" onClick={() => setPaddle(p => Math.min(4, p + 1))}>Kanan →</button></div>
      <p className="game-score">Bata tersisa: {bricks.length}</p>
      {bricks.length === 0 && <button className="primary" onClick={() => finish('Semua bata berhasil dihancurkan!')}>Selesaikan ronde</button>}
    </>}

    {started && (whack || bubble || fruit) && <>
      <div className="choice-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', maxWidth: 360, margin: '16px auto' }}>
        {Array.from({ length: 9 }, (_, i) => <button key={i} className="choice-button" onClick={() => hitTarget(i)} style={{ minHeight: 72, fontSize: 26 }}>{i === target ? (whack ? '🐹' : fruit ? '🍉' : '🫧') : '·'}</button>)}
      </div>
      <p className="game-score">Target berhasil: {hits}</p>
    </>}

    {started && music && <>
      <div className="target-number" style={{ fontSize: 42 }}>🎹</div>
      <div className="choice-row">{[0, 1, 2, 3].map(n => <button key={n} className="choice-button" onClick={() => hitMusicTile(n)} style={{ minHeight: 110, background: target % 4 === n ? '#315a8c' : undefined }}>{['🎵', '🎶', '🎼', '🎹'][n]}</button>)}</div>
      <p className="game-score">Nada tepat: {hits}</p>
    </>}

    {started && <div className="choice-row" style={{ marginTop: 16 }}>
      <button className="filter" onClick={() => setPaused(p => !p)}>{paused ? 'Lanjutkan' : 'Jeda'}</button>
      <button className="filter" onClick={() => finish('Permainan dihentikan. Skor akhir: ' + score)}>Akhiri permainan</button>
    </div>}
    {over && <p className="game-score">Skor akhir: {score} · Target tercapai: {hits}</p>}
  </div>
}
