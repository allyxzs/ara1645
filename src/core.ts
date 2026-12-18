
export interface Metric { key: string; value: string }
export interface Result { agent: string; score: number; verdictKey: string; metrics: Metric[]; details: string[] }
const mean=(x:number[])=>x.reduce((a,b)=>a+b,0)/x.length;
const sd=(x:number[])=>{const m=mean(x);return Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1));};
const f=(v:number)=>v.toFixed(3);
export function analyze(input: any): Result {
  const A:number[]=input?.groupA??[], B:number[]=input?.groupB??[];
  if (A.length<2||B.length<2||![...A,...B].every(v=>typeof v==="number"&&isFinite(v)))
    throw new Error("groupA and groupB need at least 2 finite numbers each");
  const mA=mean(A),mB=mean(B),sA=sd(A),sB=sd(B);
  const se=Math.sqrt(sA*sA/A.length+sB*sB/B.length);
  const t=se===0?0:(mB-mA)/se;
  const num=(sA*sA/A.length+sB*sB/B.length)**2;
  const df=num/((sA*sA/A.length)**2/(A.length-1)+(sB*sB/B.length)**2/(B.length-1));
  const pooled=Math.sqrt(((A.length-1)*sA*sA+(B.length-1)*sB*sB)/(A.length+B.length-2));
  const d=pooled===0?0:(mB-mA)/pooled;
  const score=Math.max(0,Math.min(100,Math.round(Math.abs(t)*22+Math.min(30,Math.abs(d)*10))));
  const details=[
    `${input.labelA??"A"}: n=${A.length} mean=${f(mA)} sd=${f(sA)} sem=${f(sA/Math.sqrt(A.length))}`,
    `${input.labelB??"B"}: n=${B.length} mean=${f(mB)} sd=${f(sB)} sem=${f(sB/Math.sqrt(B.length))}`,
    `Difference (B-A): ${f(mB-mA)}`,
    `Welch t=${f(t)} df=${f(df)} (approx; compare with a t table for a p-value)`,
    `Cohen d=${f(d)} (${Math.abs(d)<0.2?"small":Math.abs(d)<0.5?"small-to-medium":Math.abs(d)<0.8?"medium":"large"} effect)`,
    Math.abs(t)>2?"|t|>2: difference is large relative to its standard error.":"|t|<=2: difference is within roughly two standard errors — collect more data.",
  ];
  return {agent:"ara1645",score,verdictKey:score>=70?"strong":score>=40?"ok":"weak",
    metrics:[{key:"meanA",value:f(mA)},{key:"meanB",value:f(mB)},{key:"tStat",value:f(t)},{key:"cohenD",value:f(d)}],details};
}
export const DEMO_INPUT = {
  "groupA": [
    12.1,
    11.8,
    12.4,
    12.0,
    11.9,
    12.2
  ],
  "groupB": [
    13.0,
    12.7,
    13.3,
    12.9,
    13.1,
    12.8
  ],
  "labelA": "control",
  "labelB": "treatment"
};
export function graficoSvg(): string { return chart(analyze(DEMO_INPUT), "Statistics for Experiments", "#facc15"); }
export function chart(r: Result, title: string, accent: string): string {
  const vals = r.metrics.map(m => Math.abs(parseFloat(m.value)) || 0);
  const max = Math.max(...vals, 1);
  const bars = r.metrics.map((m,i)=>{ const w=(vals[i]/max*420).toFixed(2); const y=70+i*56;
    return `<text x="24" y="${y+18}" fill="#cbd5e1" font-size="14">${m.key}</text><rect x="210" y="${y}" width="${w}" height="26" rx="8" fill="${accent}"/><text x="${(222+Number(w)).toFixed(2)}" y="${y+18}" fill="#eef4ff" font-size="14">${m.value}</text>`;}).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${110+r.metrics.length*56}" viewBox="0 0 760 ${110+r.metrics.length*56}"><rect width="100%" height="100%" fill="#070b12"/><text x="24" y="40" fill="#eef4ff" font-size="22" font-weight="bold">${title} — score ${r.score}</text>\n${bars}\n</svg>\n`;
}
