import { useMemo, useState } from 'react'
import { NavLink, Route, Routes, useParams } from 'react-router-dom'

type Game = { title: string; category: string; emoji: string; color: string; description: string; tag?: string }
const games: Game[] = [
  {title:'Neon Snake',category:'Arcade',emoji:'🐍',color:'green',description:'Makan, tumbuh, dan hindari rintangan.',tag:'Popular'},
  {title:'Space Shooter',category:'Arcade',emoji:'🚀',color:'purple',description:'Lindungi galaksi dari serangan musuh.'},
  {title:'Brick Breaker',category:'Arcade',emoji:'🧱',color:'orange',description:'Hancurkan semua balok dengan bola.'},
  {title:'Whack-a-Mole',category:'Arcade',emoji:'🔨',color:'orange',description:'Pukul target secepat mungkin.'},
  {title:'Dodge Drop',category:'Arcade',emoji:'☄️',color:'blue',description:'Hindari benda yang berjatuhan.'},
  {title:'Flappy Rocket',category:'Arcade',emoji:'🛸',color:'purple',description:'Terbang melewati celah rintangan.'},
  {title:'Bubble Pop',category:'Arcade',emoji:'🫧',color:'blue',description:'Pecahkan gelembung warna-warni.'},
  {title:'Meteor Escape',category:'Arcade',emoji:'🌠',color:'pink',description:'Bertahan dari hujan meteor.'},
  {title:'Fruit Slice',category:'Arcade',emoji:'🍉',color:'green',description:'Potong buah dan hindari bom.'},
  {title:'Light Runner',category:'Arcade',emoji:'🏃',color:'blue',description:'Berlari sejauh mungkin di dunia neon.'},
  {title:'Tic Tac Toe',category:'Puzzle',emoji:'⭕',color:'purple',description:'Adu strategi dalam permainan klasik.',tag:'Popular'},
  {title:'Memory Flip',category:'Puzzle',emoji:'🧠',color:'blue',description:'Temukan semua pasangan kartu.'},
  {title:'2048',category:'Puzzle',emoji:'🔢',color:'orange',description:'Gabungkan angka hingga mencapai 2048.'},
  {title:'Sudoku',category:'Puzzle',emoji:'🧩',color:'purple',description:'Isi kotak dengan angka yang tepat.'},
  {title:'Jigsaw Mini',category:'Puzzle',emoji:'🧩',color:'pink',description:'Susun potongan gambar.'},
  {title:'Unblock Me',category:'Puzzle',emoji:'🚪',color:'green',description:'Geser balok untuk membuka jalan.'},
  {title:'Minesweeper',category:'Puzzle',emoji:'💣',color:'orange',description:'Temukan kotak aman tanpa terkena ranjau.'},
  {title:'Color Match',category:'Puzzle',emoji:'🎨',color:'pink',description:'Cocokkan warna dan raih skor tinggi.'},
  {title:'Pipe Connect',category:'Puzzle',emoji:'🔧',color:'blue',description:'Hubungkan pipa hingga tersambung.'},
  {title:'Slide Number',category:'Puzzle',emoji:'🔲',color:'purple',description:'Urutkan angka dengan menggeser ubin.'},
  {title:'Daily Quiz',category:'Brain',emoji:'💡',color:'pink',description:'Uji pengetahuanmu dengan kuis.'},
  {title:'Word Scramble',category:'Brain',emoji:'🔤',color:'green',description:'Susun huruf menjadi kata.'},
  {title:'Math Rush',category:'Brain',emoji:'➗',color:'blue',description:'Selesaikan hitungan sebelum waktu habis.'},
  {title:'Number Memory',category:'Brain',emoji:'🔢',color:'purple',description:'Ingat urutan angka yang muncul.'},
  {title:'Pattern Recall',category:'Brain',emoji:'🔮',color:'pink',description:'Ingat dan ulangi pola.'},
  {title:'Logic Gates',category:'Brain',emoji:'🧠',color:'blue',description:'Pecahkan tantangan logika.'},
  {title:'Odd One Out',category:'Brain',emoji:'👀',color:'orange',description:'Temukan gambar yang berbeda.'},
  {title:'Quick Crossword',category:'Brain',emoji:'📝',color:'green',description:'Isi teka-teki silang mini.'},
  {title:'Trivia Arena',category:'Brain',emoji:'🏆',color:'purple',description:'Jawab pertanyaan dari berbagai topik.'},
  {title:'Word Search',category:'Brain',emoji:'🔎',color:'blue',description:'Cari kata tersembunyi di papan huruf.'},
  {title:'Rock Paper Scissors',category:'Casual',emoji:'✊',color:'pink',description:'Batu, gunting, kertas!'},
  {title:'Number Guess',category:'Casual',emoji:'🎯',color:'blue',description:'Tebak angka rahasia.'},
  {title:'Reaction Test',category:'Casual',emoji:'⚡',color:'orange',description:'Uji kecepatan reaksimu.'},
  {title:'Coin Flip',category:'Casual',emoji:'🪙',color:'orange',description:'Tebak sisi koin yang muncul.'},
  {title:'Dice Duel',category:'Casual',emoji:'🎲',color:'purple',description:'Lempar dadu dan kalahkan lawan.'},
  {title:'Tap Challenge',category:'Casual',emoji:'👆',color:'blue',description:'Kumpulkan tap sebanyak mungkin.'},
  {title:'Mini Golf',category:'Sports',emoji:'⛳',color:'green',description:'Masukkan bola ke lubang dengan pukulan tepat.'},
  {title:'Penalty Kick',category:'Sports',emoji:'⚽',color:'green',description:'Arahkan tendangan melewati penjaga gawang.'},
  {title:'Basket Shot',category:'Sports',emoji:'🏀',color:'orange',description:'Bidik ring dan cetak angka.'},
  {title:'Table Tennis',category:'Sports',emoji:'🏓',color:'pink',description:'Rally cepat di meja pingpong.'},
  {title:'Bowling Star',category:'Sports',emoji:'🎳',color:'blue',description:'Jatuhkan semua pin bowling.'},
  {title:'Skate Dash',category:'Sports',emoji:'🛹',color:'purple',description:'Meluncur dan hindari halangan.'},
  {title:'Drift Racer',category:'Racing',emoji:'🏎️',color:'blue',description:'Kuasai tikungan dan raih waktu terbaik.',tag:'Racing'},
  {title:'Neon Bike',category:'Racing',emoji:'🏍️',color:'purple',description:'Balapan motor di lintasan neon.'},
  {title:'Kart Rush',category:'Racing',emoji:'🏁',color:'orange',description:'Balapan kart penuh kejutan.'},
  {title:'Traffic Escape',category:'Racing',emoji:'🚦',color:'green',description:'Hindari lalu lintas dan melaju sejauh mungkin.'},
  {title:'Pixel Rally',category:'Racing',emoji:'🚗',color:'pink',description:'Tantang waktu di trek pixel.'},
  {title:'Parking Master',category:'Racing',emoji:'🅿️',color:'blue',description:'Parkir kendaraan di tempat yang tepat.'},
  {title:'Tower Builder',category:'Strategy',emoji:'🏗️',color:'orange',description:'Bangun menara setinggi mungkin.'},
  {title:'Chess Mini',category:'Strategy',emoji:'♟️',color:'purple',description:'Rencanakan langkah untuk mengalahkan lawan.'},
  {title:'Checkers',category:'Strategy',emoji:'🔴',color:'pink',description:'Lompati bidak lawan dan kuasai papan.'},
  {title:'Tiny Kingdom',category:'Strategy',emoji:'🏰',color:'blue',description:'Kelola kerajaan mini dan sumber dayanya.'},
  {title:'Tower Defense',category:'Strategy',emoji:'🛡️',color:'green',description:'Bangun pertahanan dari gelombang musuh.'},
  {title:'Connect Four',category:'Strategy',emoji:'🔵',color:'blue',description:'Susun empat keping dalam satu garis.'},
  {title:'Battleship',category:'Strategy',emoji:'🚢',color:'purple',description:'Temukan kapal tersembunyi lawan.'},
  {title:'Farm Puzzle',category:'Casual',emoji:'🌱',color:'green',description:'Kelola kebun kecil sambil menyelesaikan tantangan.'},
  {title:'Fishing Time',category:'Casual',emoji:'🎣',color:'blue',description:'Tangkap ikan sebanyak mungkin.'},
  {title:'Pet Care',category:'Casual',emoji:'🐾',color:'pink',description:'Rawat dan ajak bermain hewan virtual.'},
  {title:'Music Tiles',category:'Arcade',emoji:'🎹',color:'purple',description:'Tekan ubin mengikuti irama.'}
]
const categories = ['All','Arcade','Puzzle','Brain','Casual','Sports','Racing','Strategy']
function Header(){return <header className="topbar"><NavLink to="/" className="brand"><span className="brand-icon">🎮</span><span>PLAY<span>ZONE</span></span></NavLink><nav className="desktop-nav"><NavLink to="/">Home</NavLink><NavLink to="/games">Games</NavLink><NavLink to="/leaderboard">Ranking</NavLink><NavLink to="/profile">Profile</NavLink></nav><div className="header-actions"><NavLink to="/login" className="login-link">Log in</NavLink><NavLink to="/register" className="primary small">Join now ↗</NavLink></div></header>}
function BottomNav(){return <nav className="bottom-nav">{[{to:'/',label:'Home',icon:'⌂'},{to:'/games',label:'Games',icon:'▦'},{to:'/leaderboard',label:'Ranking',icon:'♜'},{to:'/profile',label:'Profile',icon:'◉'}].map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'}><span>{n.icon}</span>{n.label}</NavLink>)}</nav>}
function Footer(){return <footer className="footer"><div className="brand" style={{justifyContent:'center'}}><span className="brand-icon">🎮</span><span>PLAY<span>ZONE</span></span></div><p>PLAY MORE. HAVE FUN. LEVEL UP.</p><small>© 2026 PLAYZONE. Made for players.</small></footer>}
function GameCard({game}:{game:Game}){return <article className="game-card"><div className={'game-art '+game.color}><span>{game.emoji}</span>{game.tag&&<b>{game.tag}</b>}<i>▶</i></div><div className="game-info"><div className="game-category">{game.category}</div><h3>{game.title}</h3><p>{game.description}</p><NavLink className="play-button" to={'/games/'+game.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}>Open game <span>→</span></NavLink></div></article>}
function Home(){return <><main className="page"><section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> YOUR NEXT LEVEL STARTS HERE</div><h1>Ready to <span>Play?</span></h1><p>Temukan 57 mini-game dan berbagai tantangan seru. Mainkan langsung dari browser, kapan saja!</p><div className="hero-actions"><NavLink className="primary" to="/games">Explore 57 games →</NavLink><a className="secondary" href="#popular">Discover more</a></div><div className="hero-stats"><div><strong>57</strong><small>Mini games</small></div><div><strong>8</strong><small>Categories</small></div><div><strong>100%</strong><small>Browser based</small></div></div></div><div className="hero-visual"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-controller">🎮</div><div className="float-chip chip-one">⚡ LEVEL UP</div><div className="float-chip chip-two">🏆 PLAY & WIN</div><div className="visual-caption">PRESS START <span>●</span></div></div></section><section className="section" id="popular"><div className="section-heading"><div><div className="eyebrow">PICK YOUR PLAY</div><h2>Popular games <span className="blue-dot">.</span></h2><p>Mulai petualanganmu dari sini.</p></div><NavLink to="/games" className="text-link">See all 57 ↗</NavLink></div><div className="game-grid">{games.slice(0,4).map(g=><GameCard key={g.title} game={g}/>)}</div></section><section className="feature-strip"><div className="feature-icon">🏆</div><div><h3>Play. Earn XP. Level up.</h3><p>Setiap permainan akan menjadi kesempatan untuk naik level.</p></div><NavLink to="/missions" className="text-link">Explore missions ↗</NavLink></section><section className="section categories"><div className="section-heading"><div><div className="eyebrow">FIND YOUR STYLE</div><h2>Explore categories</h2></div></div><div className="category-grid">{categories.slice(1,5).map((c,i)=><NavLink key={c} to="/games" className={'category-tile '+['purple','blue','pink','orange'][i]}><span>{['🕹️','🧩','🧠','🎯'][i]}</span><b>{c}</b><small>Explore games</small></NavLink>)}</div></section></main><Footer/></>}
function Games(){const [category,setCategory]=useState('All');const [query,setQuery]=useState('');const filtered=useMemo(()=>games.filter(g=>(category==='All'||g.category===category)&&g.title.toLowerCase().includes(query.toLowerCase())),[category,query]);return <main className="page inner-page"><div className="page-title"><div className="eyebrow">GAME LIBRARY · 57 TITLES</div><h1>Find your <span>next game.</span></h1><p>Jelajahi 57 mini-game dalam 8 kategori.</p></div><input className="search-input" placeholder="⌕  Cari game..." value={query} onChange={e=>setQuery(e.target.value)}/><div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'filter active':'filter'}>{c}</button>)}</div><div className="game-grid">{filtered.map(g=><GameCard key={g.title} game={g}/>)}</div>{filtered.length===0&&<p className="empty">Game tidak ditemukan. Coba kata kunci lain.</p>}</main>}
function GamePlay({game}:{game:Game}){
 const [board,setBoard]=useState<(string|null)[]>(Array(9).fill(null));
 const [turn,setTurn]=useState('X');
 const [pairs,setPairs]=useState<number[]>([]);
 const [matched,setMatched]=useState<number[]>([]);
 const [guess,setGuess]=useState('');
 const [secret,setSecret]=useState(()=>Math.floor(Math.random()*20)+1);
 const [message,setMessage]=useState('Pilih langkah pertamamu!');
 const [points,setPoints]=useState(0);
 const [choice,setChoice]=useState('');
 const [snake,setSnake]=useState([42,41,40]);
 const [food,setFood]=useState(55);
 const [snakeOver,setSnakeOver]=useState(false);
 const [moves,setMoves]=useState(0);
 const cards=['🍒','🍋','🍇','🍉','🍓','🥝','🍍','🥑','🍒','🍋','🍇','🍉','🍓','🥝','🍍','🥑'];
 const shuffled=useMemo(()=>[...cards].sort((a,b)=>((a.charCodeAt(0)*31+b.charCodeAt(0))%7)-3),[]);
 const slug=game.title.toLowerCase();
 const win=(cells:(string|null)[])=>[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(line=>line.every(i=>cells[i]==='X')||line.every(i=>cells[i]==='O'));
 const reset=()=>{setBoard(Array(9).fill(null));setTurn('X');setMessage('Game baru dimulai!');setPoints(0);setPairs([]);setMatched([]);setGuess('');setSecret(Math.floor(Math.random()*20)+1);setChoice('');setSnake([42,41,40]);setFood(55);setSnakeOver(false);setMoves(0)};
 const playCell=(i:number)=>{if(board[i]||win(board)||board.every(Boolean))return;const next=[...board];next[i]=turn;setBoard(next);setTurn(turn==='X'?'O':'X');setPoints(p=>p+10);if(win(next))setMessage(turn+' menang! +10 poin');else if(next.every(Boolean))setMessage('Seri! Coba lagi.');else setMessage('Giliran '+(turn==='X'?'O':'X'))};
 const flip=(i:number)=>{if(matched.includes(i)||pairs.includes(i)||pairs.length===2)return;const next=[...pairs,i];setPairs(next);if(next.length===2){if(shuffled[next[0]]===shuffled[next[1]]){setMatched(m=>[...m,...next]);setPoints(p=>p+20);setMessage('Pasangan cocok! +20 poin');setPairs([])}else{setTimeout(()=>setPairs([]),700)}}};
 const checkGuess=()=>{const n=Number(guess);if(!n||n<1||n>20){setMessage('Masukkan angka 1 sampai 20.');return}setPoints(p=>p+5);setMessage(n===secret?'Tepat sekali! Kamu menang! 🎉':n<secret?'Terlalu kecil, coba lagi!':'Terlalu besar, coba lagi!')};
 const rps=(v:string)=>{const opts=['Batu','Gunting','Kertas'];const cpu=opts[Math.floor(Math.random()*3)];setChoice('Kamu: '+v+' · PLAYZONE: '+cpu);if(v===cpu)setMessage('Seri!');else if((v==='Batu'&&cpu==='Gunting')||(v==='Gunting'&&cpu==='Kertas')||(v==='Kertas'&&cpu==='Batu')){setMessage('Kamu menang! +10 poin');setPoints(p=>p+10)}else setMessage('Belum beruntung, coba lagi!')};
 const moveSnake=(dir:string)=>{if(snakeOver)return;const head=snake[0],row=Math.floor(head/10),col=head%10;let n=dir==='up'?head-10:dir==='down'?head+10:dir==='left'?(col===0?head-1:head-1):head+1;if((dir==='left'&&col===0)||(dir==='right'&&col===9)||n<0||n>99||snake.includes(n)){setSnakeOver(true);setMessage('Game over! Skor: '+points);return}const ate=n===food;setSnake([n,...snake.slice(0,ate?snake.length:snake.length-1)]);if(ate){setPoints(p=>p+10);setFood(Math.floor(Math.random()*100))}setMoves(m=>m+1)};
 let content;
 if(slug.includes('tic tac toe'))content=<><p className="game-instructions">{message}</p><div className="tic-board">{board.map((v,i)=><button key={i} onClick={()=>playCell(i)} className="tic-cell">{v||'·'}</button>)}</div><p className="game-score">Skor sesi: {points}</p></>;
 else if(slug.includes('memory'))content=<><p className="game-instructions">{message} Pasangan ditemukan: {matched.length/2}/8</p><div className="memory-board">{shuffled.map((v,i)=><button key={i} className={'memory-card '+(matched.includes(i)?'matched':'')} onClick={()=>flip(i)}>{matched.includes(i)||pairs.includes(i)?v:'?'}</button>)}</div><p className="game-score">Skor: {points}</p></>;
 else if(slug.includes('number guess'))content=<><p className="game-instructions">{message}</p><div className="guess-row"><input type="number" min="1" max="20" value={guess} onChange={e=>setGuess(e.target.value)} placeholder="1–20"/><button className="primary" onClick={checkGuess}>Tebak</button></div><p className="game-score">Poin percobaan: {points}</p></>;
 else if(slug.includes('rock paper'))content=<><p className="game-instructions">{message}</p><div className="choice-row">{['Batu','Gunting','Kertas'].map(v=><button key={v} className="choice-button" onClick={()=>rps(v)}>{v==='Batu'?'✊':v==='Gunting'?'✌️':'✋'}<small>{v}</small></button>)}</div><p className="game-score">{choice||'Pilih gerakanmu'} · Skor: {points}</p></>;
 else if(slug.includes('snake'))content=<><p className="game-instructions">{snakeOver?'Game over! Tekan Mulai ulang.':'Gunakan tombol arah untuk menggerakkan ular dan makan titik.'}</p><div className="snake-board">{Array.from({length:100},(_,i)=><span key={i} className={snake.includes(i)?'snake-part':i===food?'snake-food':''}>{i===food?'●':''}</span>)}</div><div className="direction-pad"><button onClick={()=>moveSnake('up')}>↑</button><div><button onClick={()=>moveSnake('left')}>←</button><button onClick={()=>moveSnake('down')}>↓</button><button onClick={()=>moveSnake('right')}>→</button></div></div><p className="game-score">Skor: {points} · Gerakan: {moves}</p></>;
 else content=<div className="game-placeholder"><span>{game.emoji}</span><h3>Game ini masuk antrean gameplay</h3><p>Game sudah tercatat di katalog 57 judul. Kita akan menambahkan mekanisme main khusus untuk judul ini dalam batch berikutnya.</p></div>;
 return <div className="play-shell"><div className="play-top"><span className="game-category">{game.category}</span><button className="filter" onClick={reset}>↻ Mulai ulang</button></div>{content}</div>
}
function GameDetail(){const {slug}=useParams();const game=games.find(g=>g.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')===slug);if(!game)return <main className="page inner-page"><h1>Game tidak ditemukan</h1><NavLink to="/games">Kembali ke katalog</NavLink></main>;return <main className="page inner-page"><div className="page-title"><div className="eyebrow">PLAYZONE GAME ROOM</div><h1>{game.emoji} <span>{game.title}</span></h1><p>{game.description}</p></div><GamePlay game={game}/><p style={{textAlign:'center',marginTop:22}}><NavLink className="text-link" to="/games">← Kembali ke semua game</NavLink></p></main>}
function SimplePage({title,subtitle,icon}:{title:string;subtitle:string;icon:string}){return <main className="page inner-page"><div className="page-title"><div className="eyebrow">PLAYZONE</div><h1>{title}</h1><p>{subtitle}</p></div><div className="coming-card"><span>{icon}</span><h2>Coming soon</h2><p>Fitur ini sedang disiapkan untuk PLAYZONE.</p><NavLink to="/games" className="primary">Explore 57 games →</NavLink></div></main>}
export default function App(){return <div className="app-shell"><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/games" element={<Games/>}/><Route path="/games/:slug" element={<GameDetail/>}/><Route path="/leaderboard" element={<SimplePage title="Leaderboard" subtitle="Lihat pemain terbaik PLAYZONE." icon="🏆"/>}/><Route path="/profile" element={<SimplePage title="Your profile" subtitle="Semua perjalanan bermainmu." icon="👤"/>}/><Route path="/missions" element={<SimplePage title="Missions" subtitle="Selesaikan tantangan dan kumpulkan hadiah." icon="🎯"/>}/><Route path="/login" element={<SimplePage title="Welcome back" subtitle="Login akan dibangun pada Stage 2." icon="👋"/>}/><Route path="/register" element={<SimplePage title="Join PLAYZONE" subtitle="Registrasi akan dibangun pada Stage 2." icon="🚀"/>}/><Route path="*" element={<SimplePage title="Page not found" subtitle="Halaman tidak ditemukan." icon="🔎"/>}/></Routes><Footer/><BottomNav/></div>}
