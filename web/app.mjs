import {explorer,el,link,$} from './ui.mjs'
import {day,norm,roundTrip,degrees,observations,events} from './model.mjs'
const [data,aliases]=await Promise.all(['targets','aliases'].map(f=>fetch('./data/'+f+'.json').then(r=>r.json())))
const labels=['All receivers','Green Bank · L','Green Bank · S','Parkes · 10 cm']
const url='https://seti.berkeley.edu/listen2019/'
const files=['','lband','sband','pks10cm']
const band=()=>$('filter').value
for(const r of data){
 r.id=r.name;r.label=aliases[r.name]||r.name
 r.key=norm(r.name+' '+r.label)
 r.x=24+(24-degrees(r.obs[0][2]))*35.5
 r.y=17+(90-degrees(r.obs[0][3]))*1.83
}
function map(r){
 const c=$('sky').getContext('2d')
 c.clearRect(0,0,900,390)
 c.fillStyle='#25395c'
 for(let i=0;i<5;i++)c.fillRect(24,17+82.35*i,852,1)
 for(let i=0;i<9;i++)c.fillRect(24+106.5*i,17,1,330)
 c.fillStyle='#a3c4ea';c.font='21px monospace';c.textAlign='center'
 for(let i=0;i<5;i++)c.fillText(24-i*6+'h',33+208*i,378)
 for(const a of data){c.fillStyle='#ceeaffac';c.fillRect(a.x,a.y,3,3)}
 c.strokeStyle='#ffda94';c.lineWidth=3;c.beginPath();c.arc(r.x,r.y,14,0,2*Math.PI);c.stroke()
 $('skylabel').textContent='◯ '+r.name+' · Right ascension 24h → 0h · North up'
}
function render(box,r){
 map(r)
 const obs=observations(r,band()), groups=events(r,band()),pc=obs.find(o=>o[4])?.[4]
 box.append(el('div',r.name+' / '+labels[+band()],'eyebrow'),el('h2',r.label))
 const stats=el('div',null,'stats')
 for(const [a,b] of [[obs.length,'table rows'],[groups.length,'groups'],[pc?pc+' pc':'Unlisted','distance']]){
  const d=el('div');d.append(el('b',a),el('small',b)); stats.append(d)
 }
 box.append(stats,el('p',day(obs[0][1])+' UTC · First listed pointing in this selection · RA '+obs[0][2]+' / Dec '+obs[0][3]))
 if(pc){
  const d=el('div',null,'journey'),l=el('label','Send a hypothetical radio message'),input=el('input'),p=el('p')
  input.type='range';input.min=1950;input.max=2100;input.value=2026
  const refresh=()=>{p.textContent='Sent at the start of '+input.value+' → earliest reply around '+Math.floor(+input.value+roundTrip(pc))+' · '+roundTrip(pc).toFixed(1)+' years round trip.'}
  l.append(input);input.oninput=refresh;refresh()
  d.append(l,p,el('small','Assumes an immediate reply at light speed. Distance in parsecs × 3.26156 × 2. No transmission is implied.'))
  box.append(d)
 }
 box.append(el('h3',groups.length+' groups in the event files'),el('p',groups.length?'The study found zero surviving candidates after screening for interference. See each group’s middle frequency below.':'No matching group in these files. A telescope can observe a target without recording a group.'))
 for(let b of [...new Set(obs.map(o=>o[0]))]){
  const section=el('details'),g=r.groups[b]||[]
  section.append(el('summary',labels[b]+' · '+g.length+' groups'))
  const log=el('div',null,'log')
  for(const [i,mhz,n] of g)log.append(el('div','#'+i+' · '+mhz.toFixed(4)+' MHz · '+n+' event'+(n===1?'':'s')))
  section.append(log,link('Original group CSV',url+files[b]+'2019_events.csv'))
  box.append(section)
 }
 box.append(el('h3','Pointing log · UTC'))
 const log=el('div',null,'log')
 for(const [b,mjd,ra,dec,dist,page] of obs){
  const line=el('div',day(mjd)+' · '+labels[b]+' · ')
  line.append(link('Table '+b+', p. '+page,url+'listen2019_tables.pdf#page='+page),el('small','MJD '+mjd+' · '+ra+' / '+dec+' · '+(dist?dist+' pc':'distance blank')))
  log.append(line)
 }
 box.append(log)
}
explorer({data,defaultId:'ProxCen',filters:labels.map((s,i)=>[i||'',s]),extra:[['','All labels'],['yes','Has groups'],['no','No groups']],
 match:(r,q,b,g)=>r.key.includes(norm(q))&&observations(r,b).length&&(!g||Boolean(events(r,b).length)===(g==='yes')),
 describe:r=>[r.label,r.name+' · '+observations(r,band()).length+' rows · '+events(r,band()).length+' groups'],
 summary:rows=>rows.length.toLocaleString('en-CA')+' target labels',render,
 columns:['target','name','selected_receiver','observation_rows','event_groups'],file:'star-listen',
 values:r=>[r.id,r.label,labels[+band()],observations(r,band()).length,events(r,band()).length]})
