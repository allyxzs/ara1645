
import { test } from "node:test"; import assert from "node:assert";
import { analyze, DEMO_INPUT, graficoSvg } from "../src/core.ts";
test("demo means and t",()=>{const r=analyze(DEMO_INPUT);
  assert.equal(r.metrics[0].value,"12.067"); assert.equal(r.metrics[1].value,"12.967");
  assert.ok(parseFloat(r.metrics[2].value)>4); assert.ok(parseFloat(r.metrics[3].value)>2);});
test("identical groups give t=0",()=>{const r=analyze({groupA:[1,2,3],groupB:[1,2,3]});
  assert.equal(r.metrics[2].value,"0.000"); assert.equal(r.score,0);});
test("too few points rejected",()=>assert.throws(()=>analyze({groupA:[1],groupB:[1,2]})));
test("non-numeric rejected",()=>assert.throws(()=>analyze({groupA:[1,"x"],groupB:[1,2]})));
test("grafico deterministic svg",()=>{assert.equal(graficoSvg(),graficoSvg()); assert.ok(graficoSvg().startsWith("<svg"));});
