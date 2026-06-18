export default function Navbar() {
  const links = ['About','Skills','Projects','Research','Achievements','Contact']
  return (
    <nav style={{ position:'fixed', top:'1.5rem', left:'50%', transform:'translateX(-50%)', zIndex:900, background:'rgba(248,244,255,0.15)', backdropFilter:'blur(16px)', border:'1px solid rgba(255,183,197,0.25)', borderRadius:'100px', padding:'0.75rem 2rem', display:'flex', gap:'2rem', alignItems:'center' }}>
      {links.map(link => (
        <a key={link} href={`#${link.toLowerCase()}`} style={{ fontFamily:'var(--font-body)', fontSize:'0.875rem', fontWeight:500, color:'var(--color-text-muted)', textDecoration:'none', transition:'color 0.3s' }}
          onMouseEnter={e=>e.target.style.color='var(--sakura-pink)'}
          onMouseLeave={e=>e.target.style.color='var(--color-text-muted)'}
        >{link}</a>
      ))}
    </nav>
  )
}
