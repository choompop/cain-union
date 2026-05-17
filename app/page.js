const profitCenters = [
  'Events / Catering',
  'Food truck / trailer operations',
  'Brick & mortar',
  'Merch / packaged / other'
]

const fields = [
  'gross sales',
  'labor',
  'COGS',
  'equipment',
  'payment fees',
  'overhead allocation',
  'net profit',
  'profit-share pool',
  'approval thresholds'
]

export default function Home() {
  return (
    <main style={{minHeight:'100vh',background:'#0a0a0f',color:'#e8e8f0',fontFamily:'system-ui,sans-serif',padding:'56px 24px'}}>
      <section style={{maxWidth:920,margin:'0 auto'}}>
        <p style={{letterSpacing:'.18em',textTransform:'uppercase',fontSize:12,opacity:0.58,marginBottom:12}}>Cain Union · Finance/control module</p>
        <h1 style={{fontSize:48,lineHeight:1.05,fontWeight:760,margin:'0 0 16px'}}>Juke&apos;s profit-center finance model v1</h1>
        <p style={{fontSize:19,lineHeight:1.6,opacity:0.78,maxWidth:760,margin:'0 0 32px'}}>
          Barebones operating model for Juke&apos;s Diner as the first Bel Air Intel client module. Manual/read-only first, with simple status feeds and owner approval boundaries before any financial action.
        </p>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14,marginBottom:32}}>
          {profitCenters.map((name) => (
            <div key={name} style={{border:'1px solid rgba(255,255,255,.12)',borderRadius:16,padding:18,background:'rgba(255,255,255,.04)'}}>
              <h2 style={{fontSize:18,margin:'0 0 8px'}}>{name}</h2>
              <p style={{fontSize:14,lineHeight:1.5,opacity:.68,margin:0}}>Tracked with shared revenue, cost, margin, and approval fields.</p>
            </div>
          ))}
        </div>

        <div style={{border:'1px solid rgba(255,255,255,.12)',borderRadius:18,padding:22,background:'rgba(255,255,255,.035)',marginBottom:24}}>
          <h2 style={{fontSize:22,margin:'0 0 12px'}}>V1 tracked fields</h2>
          <p style={{fontSize:15,lineHeight:1.6,opacity:.7,margin:'0 0 16px'}}>{fields.join(' · ')}</p>
          <a href="/status/jukes-finance-status.example.json" style={{color:'#9bdcff'}}>View example static status feed</a>
        </div>

        <div style={{border:'1px solid rgba(255,180,120,.24)',borderRadius:18,padding:22,background:'rgba(255,140,80,.07)'}}>
          <h2 style={{fontSize:22,margin:'0 0 12px'}}>Guardrails</h2>
          <ul style={{fontSize:15,lineHeight:1.8,opacity:.82,margin:'0 0 0 20px',padding:0}}>
            <li>Read-only/manual first; links and static/shared feeds before live integrations.</li>
            <li>No accounting, tax, or investment claims.</li>
            <li>No money movement: no charges, refunds, payouts, transfers, payroll, or profit-share distributions.</li>
            <li>Owner approval required before external commitments or profit-share communication.</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
