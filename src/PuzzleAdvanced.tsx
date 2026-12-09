import { useState } from 'react'

const solved=[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1]
const shuffle=(a:number[])=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
export default function PuzzleAdvanced({game}:{game:{title:string;emoji:string;description:string}}){
 const [sudoku,setSudoku]=useState(()=>solved.map((v,i)=>i%3===0?0:v))
 const [jigsaw,setJigsaw]=useState(()=>shuffle([1,2,3,4,5,6,7,8,0]))
 const [moves,setMoves]=useState(0)
 const [pipe,setPipe]=useState([0,1,0,1,0,1,0,1,0])
 const [pipeDone,setPipeDone]=useState(false)
 const [unblock,setUnblock]=useState(false)
 const [selected,setSelected]=useState(0)
 const [message,setMessage]=useState('Mulai permainan!')
 const reset=()=>{setSudoku(solved.map((v,i)=>i%3===0?0:v));setJigsaw(shuffle([1,2,3,4,5,6,7,8,0]));setMoves(0);setPipe([0,1,0,1,0,1,0,1,0]);setPipeDone(false);setUnblock(false);setSelected(0);setMessage('Papan baru siap!')}
 const solvedJigsaw=jigsaw.every((v,i)=>v===(i===8?0:i+1))
 const clickSudoku=(i:number)=>{if(sudoku[i])return;const next=[...sudoku];const row=Math.floor(i/4),col=i%4;const used=new Set([...next.slice(row*4,row*4+4),...next.filter((_,n)=>n%4===col),...next.filter((_,n)=>Math.floor(n/4)===Math.floor(row/2)&&Math.floor((n%4)/2)===Math.floor(col/2))]);const value=[1,2,3,4].find(v=>!used.has(v));if(!value){setMessage('Tidak ada angka yang cocok di kotak ini.');return}next[i]=value;setSudoku(next);if(next.every(Boolean)){setMessage('Sudoku selesai!');}}
 const slide=(i:number)=>{const z=jigsaw.indexOf(0);if(Math.abs(Math.floor(z/3)-Math.floor(i/3))+Math.abs(z%3-i%3)!==1)return;const next=[...jigsaw];[next[z],next[i]]=[next[i],next[z]];setJigsaw(next);setMoves(m=>m+1);if(next.every((v,n)=>v===(n===8?0:n+1)))setMessage('Jigsaw selesai!');}
 const rotatePipe=(i:number)=>{const next=[...pipe];next[i]=(next[i]+1)%4;setPipe(next);setMoves(m=>m+1);if(next.every((v,n)=>v===((n%3===1)?1:0))){setPipeDone(true);setMessage('Aliran pipa tersambung!')}}
 return <div className="arcade-game"><div className="arcade-hud"><b>🔧 {moves} LANGKAH</b><span>{message}</span></div><p className="game-instructions">{game.description}</p>
 {game.title==='Sudoku'&&<><div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',maxWidth:300,margin:'12px auto',gap:3}}>{sudoku.map((v,i)=><button key={i} className="choice-button" onClick={()=>clickSudoku(i)} style={{minHeight:65,fontSize:22,border:'1px solid #6b8bab'}}>{v||'·'}</button>)}</div><p className="game-score">Isi sel kosong dengan angka 1–4. Setiap baris, kolom, dan blok 2×2 harus unik.</p></>}
 {game.title==='Jigsaw Mini'&&<><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',maxWidth:300,margin:'12px auto',gap:5}}>{jigsaw.map((v,i)=><button key={i} className="choice-button" onClick={()=>slide(i)} style={{minHeight:82,fontSize:24}}>{v||' '}</button>)}</div><p className="game-score">Geser ubin ke ruang kosong sampai urut 1–8. Langkah: {moves}</p></>}
 {game.title==='Unblock Me'&&<><div style={{maxWidth:300,margin:'12px auto',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:5}}>{Array.from({length:16},(_,i)=><button key={i} className="choice-button" onClick={()=>{setSelected(i);setUnblock(i===7);setMessage(i===7?'Jalur keluar terbuka!':'Pilih blok merah di jalur keluar.')}} style={{minHeight:58,background:i===7?'#2b9b78':i===5||i===6?'#d97736':'#263c58'}}>{i===7?'🚪':i===5||i===6?'🟥':''}</button>)}</div><p className="game-score">Puzzle mini: pilih blok merah untuk membuka pintu. (Tata letak latihan sederhana.)</p></>}
 {game.title==='Pipe Connect'&&<><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',maxWidth:270,margin:'12px auto',gap:5}}>{pipe.map((v,i)=><button key={i} className="choice-button" onClick={()=>rotatePipe(i)} style={{minHeight:78,fontSize:30}}>{['│','└','─','┌'][v]}</button>)}</div><p className="game-score">{pipeDone?'Pipa tersambung!':'Putar tiap bagian pipa untuk menyusun jalur.'}</p></>}
 <button className="filter active" onClick={reset}>↻ Main lagi</button></div>
}
