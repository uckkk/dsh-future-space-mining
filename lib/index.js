import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "太空采矿";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_space-mining",
    description: "列出 太空采矿 条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"asteroid-mining","name":"小行星采矿","en":"Asteroid mining"},{"id":"rare-earth","name":"稀土","en":"Rare earth elements"},{"id":"helium-3","name":"氦-3","en":"Helium-3"},{"id":"moon-base","name":"月球基地","en":"Lunar base"},{"id":"in-situ-resource","name":"原位资源利用","en":"ISRU"},{"id":"orbital-refueling","name":"轨道加油","en":"Orbital refueling"},{"id":"space-economy","name":"太空经济","en":"Space economy"},{"id":"regolith","name":"月壤","en":"Regolith"},{"id":"low-gravity","name":"低重力制造","en":"Low-gravity manufacturing"},{"id":"nuclear-propulsion","name":"核推进","en":"Nuclear propulsion"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_space-mining",
    description: "按 id 或名称查询 太空采矿 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "asteroid-mining", name: "小行星采矿", en: "Asteroid mining", desc: "从小行星提取金属与水资源。" },
    { id: "rare-earth", name: "稀土", en: "Rare earth elements", desc: "高科技产业关键原料。" },
    { id: "helium-3", name: "氦-3", en: "Helium-3", desc: "月球上丰富的聚变燃料。" },
    { id: "moon-base", name: "月球基地", en: "Lunar base", desc: "月球上的长期居住设施。" },
    { id: "in-situ-resource", name: "原位资源利用", en: "ISRU", desc: "就地利用太空资源（水冰等）。" },
    { id: "orbital-refueling", name: "轨道加油", en: "Orbital refueling", desc: "在轨为航天器补充推进剂。" },
    { id: "space-economy", name: "太空经济", en: "Space economy", desc: "太空相关的产业与市场。" },
    { id: "regolith", name: "月壤", en: "Regolith", desc: "月球表面的松散土壤。" },
    { id: "low-gravity", name: "低重力制造", en: "Low-gravity manufacturing", desc: "在微重力下制造特殊材料。" },
    { id: "nuclear-propulsion", name: "核推进", en: "Nuclear propulsion", desc: "用核能驱动航天器。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
