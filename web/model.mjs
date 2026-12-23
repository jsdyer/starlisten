export const day=mjd=>new Date((+mjd-40587)*86400000).toISOString().slice(0,10)
export const norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'')
export const roundTrip=pc=>pc==null?null:pc*6.52312
export function degrees(s){
 const [a,b,c]=s.replace('-','').split(':').map(Number)
 return (s.startsWith('-')?-1:1)*(a+b/60+c/3600)
}
export function observations(r,band){return r.obs.filter(o=>!band||String(o[0])===band)}
export function events(r,band){return Object.keys(r.groups).filter(b=>!band||band===b).flatMap(b=>r.groups[b])}
