export default function Art({ type }) {
  const p = { viewBox:'0 0 200 200', fill:'none', stroke:'currentColor', strokeWidth:2, 'aria-hidden':true, className:'art' }
  if (type==='tables') return <svg {...p}>{[[10,20],[120,70],[35,130]].map(([x,y])=><g key={x}><rect x={x} y={y} width="70" height="50"/><path d={`M${x} ${y+14}h70M${x} ${y+32}h70M${x+24} ${y+14}v36`}/></g>)}<path d="M80 45h75v25M155 120v35h-50"/></svg>
  if (type==='orbit') return <svg {...p}>{[25,55,85].map(r=><circle key={r} cx="100" cy="100" r={r} strokeDasharray={r===55?'6 8':''}/>)}<path d="M100 100L160 40"/><circle cx="160" cy="40" r="9" fill="currentColor"/></svg>
  if (type==='bars') return <svg {...p}>{[60,95,75,130,110,165].map((h,i)=><rect key={i} x={12+i*30} y={185-h} width="20" height={h} fill={i%2?'currentColor':'none'}/>)}<path d="M15 100l45-20 40 10 85-70"/></svg>
  if (type==='house') return <svg {...p}><path d="M28 91L100 32l72 59M45 79v91h110V79M83 170v-48h34v48M61 103h20v20H61zM124 103h20v20h-20z"/><path d="M20 181h160M32 159l37-21 25 8 28-35 22 5 25-32"/><circle cx="169" cy="84" r="5" fill="currentColor"/></svg>
  return <svg {...p}>{[30,55,80,105,130].map((y,i)=><path key={y} d={`M20 ${y}h${[160,120,145,90,130][i]}`} strokeWidth="9"/>)}<path d="M150 118v50M138 118h24M138 168h24"/></svg>
}
