const nodes = [
  [260,198,'ML'], [145,100,'LLMs'], [375,100,'UI'], [145,296,'API'], [375,296,'DATA'],
] as const

export function StackDiagram({active,onSelect}:{active:number,onSelect:(index:number)=>void}) {
  return (
    <svg viewBox="0 0 520 422" aria-hidden>
      <path d="M260 32 481 198 260 364 39 198Z M145 100H375V296H145Z" stroke="#c3c3c3" strokeDasharray="4 6" fill="none" />
      {nodes.slice(1).map(([x,y,label],i)=>
        <path key={label} d={'M260 214 L'+x+' '+(y+16)} strokeWidth="2" stroke={active===0||i+1===active?'var(--orange)':'#aaa'} className="flow" />
      )}
      {nodes.map(([x,y,label],i)=>
        <g key={label} className="node" onClick={()=>onSelect(i)} transform={'translate('+x+' '+y+')'}>
          <path d="M-83 20 0 64 83 20 0 -24Z" stroke="var(--orange)" fill="#ff550012"/>
          <g className={'slab '+(active===i?'raised':'')}>
            <path d="M-82 0 0 44 82 0V13L0 57 -82 13Z" fill="#d3d3d3" stroke="#aaa"/>
            <path d="M-82 0 0 44 82 0" fill="none" stroke="var(--orange)" strokeWidth="5"/>
            <path d="M-82 -16 0 28 82 -16V-2L0 42 -82 -2Z" fill="#fff" stroke="#bdbdbd"/>
            <path d="M0 28 82 -16V-2L0 42Z" fill="#ddd"/>
            <path d="M-82 -16 0 28 82 -16 0 -60Z" fill={i===active?'var(--orange)':'#f6f6f6'} stroke="#bdbdbd"/>
            <text textAnchor="middle" transform="matrix(1 .52 -.8 .48 0 -13)" fontSize="19" fontWeight="800">{label}</text>
          </g>
        </g>
      )}
    </svg>
  )
}

export function ProcessDiagram({step}:{step:number}) {
  return <svg viewBox="0 0 220 136" aria-hidden>
    {Array.from({length:9},(_,i)=>{
      const row = Math.floor(i/3)
      const x = 49+(i%3)*49
      const y = 23+row*37
      const hot = [4,2,7,4][step]===i
      return <g key={i} transform={'translate('+x+' '+y+')'}>
        {step===0 && <path stroke="#999" d="M-8 0H33M-8 6H33M-8 12H33M-8 18H33" />}
        {step===1 && <path stroke="#999" fill="none" d="M-8 9H33V29" />}
        {step===2 && <path stroke="#999" fill="none" d={'M12 9L'+(110-x)+' '+(68-y)} />}
        <rect x={step===0?(i*7)%18:4} y="0" width={step===1?27:18} height="18" stroke={hot?'var(--orange)':'#aaa'} fill={hot?'var(--orange)':step===3?'#eee':'#303030'} className={hot?'signal':''} />
      </g>
    })}
  </svg>
}
