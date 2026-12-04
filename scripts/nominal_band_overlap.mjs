// Nominal wavelength intersection for cross-instrument validation planning.
// AI-assisted, review required. Run node scripts/nominal_band_overlap.mjs.
// Input Git blob 818849f3b4692a5ff765d89789022c8e94bfaeda; base 833092b39e88dfb87b559bfa75fc0e3856ecf6ed.
// Literature checked 2026-12-04: "chromatic radial velocity HARPS NIRPS"
// and "Burt Dumusque Halverson precise radial velocities".
// https://doi.org/10.1051/0004-6361/202555013 demonstrates simultaneous
// optical/NIR activity diagnostics; https://doi.org/10.1051/0004-6361/202553728
// illustrates that chromatic contrast is not guaranteed; review
// https://doi.org/10.1146/annurev-astro-120425-105551.
// The local question is whether the committed *nominal intervals* intersect,
// not a new claim of activity mitigation, throughput, actual shared lines or
// current availability. Keep only rows recorded operational/with caveat;
// status dates remain historical. Log wavelength overlap approximates
// a common velocity-coordinate span; no gaps, orders, tellurics, resolution,
// target visibility, access, schedule or contemporaneous data are modelled.
// Same hemisphere is descriptive only; same facility does not imply simultaneity.
// No precision ranking, new observations or discovery claim.
import {readFileSync} from 'node:fs';
function parseCSV(text){const rows=[];let row=[],field="",quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++}else quoted=false}else field+=c}else if(c==='"'&&field===""){quoted=true}else if(c===","){row.push(field);field=""}else if(c==="\n"){row.push(field.replace(/\r$/,""));rows.push(row);row=[];field=""}else field+=c}if(quoted)throw Error("unterminated quote");if(field||row.length){row.push(field.replace(/\r$/,""));rows.push(row)}const h=rows.shift();return rows.filter(r=>r.some(Boolean)).map(r=>{if(r.length!==h.length)throw Error("bad row width");return Object.fromEntries(h.map((k,i)=>[k,r[i]]))})}
function pair(a,b){const lo=Math.max(a.lo,b.lo),hi=Math.min(a.hi,b.hi);const overlap=hi>lo?Math.log(hi/lo):0;const union=Math.log(a.hi/a.lo)+Math.log(b.hi/b.lo)-overlap;return {instrument_a:a.name,instrument_b:b.name,status_a:a.status,status_b:b.status,status_date_a:a.date,status_date_b:b.date,hemisphere_match:a.hemisphere===b.hemisphere,facility_match:a.facility===b.facility,shared_nm:overlap? [lo,hi]:null,overlap_fraction_log:overlap/union,fraction_a_log:overlap/Math.log(a.hi/a.lo),fraction_b_log:overlap/Math.log(b.hi/b.lo),gap_nm:Math.max(0,lo-hi),source_a:a.source,source_b:b.source}}
function audit(rows){const ids=new Set();const usable=rows.map(r=>{const lo=Number(r.wave_min_nm),hi=Number(r.wave_max_nm);if(!r.instrument||ids.has(r.instrument)||!(lo>0&&hi>lo&&Number.isFinite(hi)))throw Error("bad nominal specification");ids.add(r.instrument);return {name:r.instrument,lo,hi,status:r.status,date:r.status_as_of,facility:r.facility,hemisphere:r.hemisphere,source:r.primary_reference}}).filter(r=>["operational","operational_with_caveat"].includes(r.status));const pairs=[];for(let i=0;i<usable.length;i++)for(let j=i+1;j<usable.length;j++)pairs.push(pair(usable[i],usable[j]));return {n_instruments:usable.length,n_pairs:pairs.length,n_overlap:pairs.filter(x=>x.shared_nm).length,n_disjoint_or_touching:pairs.filter(x=>!x.shared_nm).length,n_same_facility:pairs.filter(x=>x.facility_match).length,n_same_hemisphere:pairs.filter(x=>x.hemisphere_match).length,pairs}}
function test(){const mk=(name,lo,hi)=>({name,lo,hi,status:"operational",date:"2026-09-02",facility:"F",hemisphere:"north",source:"test"});const a=mk("a",400,800),b=mk("b",600,900);const x=pair(a,b),y=pair(b,a);if(Math.abs(x.overlap_fraction_log-y.overlap_fraction_log)>1e-15||x.shared_nm.join()!=="600,800"||pair(a,a).overlap_fraction_log!==1||pair(a,mk("c",900,1000)).gap_nm!==100||pair(a,mk("d",800,900)).shared_nm!==null)throw Error("geometry fixture");if(parseCSV('a,b\n"x,y","z""q"\n')[0].b!=='z"q')throw Error("CSV fixture")}
test();
const result=audit(parseCSV(readFileSync(new URL('../data/instruments.csv',import.meta.url),'utf8')));
console.log(JSON.stringify(result,null,2));
// Identical analytic tests and full retained-table calculation executed in JS.
// Summary: {"n_instruments":16,"n_pairs":120,"n_overlap":74,"n_disjoint_or_touching":46,"n_same_facility":1,"n_same_hemisphere":72}
