import { useMemo, useState } from "react";
import { ArrowLeft, ClipboardCheck, Leaf, Search, RotateCcw, ShieldCheck, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

type Activity = { id: string; name: string; group: string; hint: string; all?: boolean };
type Result = { category: "A" | "B" | "B1" | "NONE" | "CHECK"; title: string; reason: string; threshold: string; conditions: string[] };

const activities: Activity[] = [
  { id:"1(a)", group:"1. Mining, extraction of natural resources and power generation", name:"Mining of minerals", hint:"ha (mining lease area). Example: 50 ha" },
  { id:"1(b)", group:"1. Mining, extraction of natural resources and power generation", name:"Offshore and onshore oil and gas exploration, development & production", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"1(c)", group:"1. Mining, extraction of natural resources and power generation", name:"River Valley projects", hint:"MW (hydroelectric power) or ha (culturable command area)" },
  { id:"1(d)", group:"1. Mining, extraction of natural resources and power generation", name:"Thermal Power Plants", hint:"MW. Add fuel after value where relevant, e.g. 500 MW coal or 50 MW pet coke" },
  { id:"1(e)", group:"1. Mining, extraction of natural resources and power generation", name:"Nuclear power projects and processing of nuclear fuel", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"2(a)", group:"2. Primary Processing", name:"Coal washeries", hint:"tonnes/annum or million tonnes/annum" },
  { id:"2(b)", group:"2. Primary Processing", name:"Mineral beneficiation", hint:"tonnes/annum or million tonnes/annum" },
  { id:"3(a)", group:"3. Materials Production", name:"Metallurgical industries (ferrous & non ferrous)", hint:"Add process where applicable: 200 TPD sponge iron; 20000 tonnes/year toxic; 6000 tonnes/year non-toxic secondary" },
  { id:"3(b)", group:"3. Materials Production", name:"Cement plants", hint:"tonnes/annum or million tonnes/annum. Add 'grinding' for stand-alone grinding units" },
  { id:"4(a)", group:"4. Materials Processing", name:"Petroleum refining industry", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"4(b)", group:"4. Materials Processing", name:"Coke oven plants", hint:"tonnes/annum or tonnes/year" },
  { id:"4(c)", group:"4. Materials Processing", name:"Asbestos milling and asbestos based products", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"4(d)", group:"4. Materials Processing", name:"Chlor-alkali industry", hint:"TPD. Add 'inside' or 'outside' notified industrial area, e.g. 250 TPD inside" },
  { id:"4(e)", group:"4. Materials Processing", name:"Soda ash Industry", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"4(f)", group:"4. Materials Processing", name:"Leather/skin/hide processing industry", hint:"Capacity is not the deciding criterion. Add 'inside' or 'outside' industrial area and 'new' or 'expansion'" },
  { id:"5(a)", group:"5. Manufacturing/Fabrication", name:"Chemical fertilizers", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"5(b)", group:"5. Manufacturing/Fabrication", name:"Pesticides industry and pesticide specific intermediates (excluding formulations)", hint:"All technical-grade pesticide production units are covered", all:true },
  { id:"5(c)", group:"5. Manufacturing/Fabrication", name:"Petro-chemical complexes", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"5(d)", group:"5. Manufacturing/Fabrication", name:"Manmade fibres manufacturing", hint:"Enter 'rayon' or 'other' (e.g. rayon)" },
  { id:"5(e)", group:"5. Manufacturing/Fabrication", name:"Petrochemical based processing (processes other than cracking & reformation and not covered under the complexes)", hint:"Add 'inside' or 'outside' notified industrial area" },
  { id:"5(f)", group:"5. Manufacturing/Fabrication", name:"Synthetic organic chemicals industry (dyes & dye intermediates; bulk drugs and intermediates excluding drug formulations; synthetic rubbers; basic organic chemicals, other synthetic organic chemicals and chemical intermediates)", hint:"Add 'inside' or 'outside' notified industrial area" },
  { id:"5(g)", group:"5. Manufacturing/Fabrication", name:"Distilleries", hint:"KLD. Add 'molasses' or 'non-molasses', e.g. 30 KLD non-molasses" },
  { id:"5(h)", group:"5. Manufacturing/Fabrication", name:"Integrated paint industry", hint:"All projects are Category B; capacity can be left blank", all:true },
  { id:"5(i)", group:"5. Manufacturing/Fabrication", name:"Pulp & paper industry excluding manufacturing of paper from waste paper and manufacture of paper from ready pulp without bleaching", hint:"Add 'pulp', 'pulp and paper', or 'paper only'" },
  { id:"5(j)", group:"5. Manufacturing/Fabrication", name:"Sugar Industry", hint:"tcd (tonnes of cane crushed per day)" },
  { id:"5(k)", group:"5. Manufacturing/Fabrication", name:"Induction/arc furnaces/cupola furnaces 5 TPH or more", hint:"TPH (tonnes per hour)" },
  { id:"6(a)", group:"6. Service Sectors", name:"Oil & gas transportation pipeline (crude and refinery/petrochemical products), passing through national parks/sanctuaries/coral reefs/ecologically sensitive areas including LNG Terminal", hint:"All projects described by this activity are covered", all:true },
  { id:"6(b)", group:"6. Service Sectors", name:"Isolated storage & handling of hazardous chemicals (as per threshold planning quantity in column 3 of schedule 2 & 3 of MSIHC Rules 1989 amended 2000)", hint:"All projects meeting MSIHC threshold are Category B; verify threshold under MSIHC Rules", all:true },
  { id:"7(a)", group:"7. Physical Infrastructure including Environmental Services", name:"Air ports", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"7(b)", group:"7. Physical Infrastructure including Environmental Services", name:"All ship breaking yards including ship breaking units", hint:"All projects are covered; capacity can be left blank", all:true },
  { id:"7(c)", group:"7. Physical Infrastructure including Environmental Services", name:"Industrial estates/parks/complexes/areas, export processing Zones (EPZs), Special Economic Zones (SEZs), Biotech Parks, Leather Complexes", hint:"ha (estate area). Add whether estate houses Category A/B industry, e.g. 600 ha with B industry" },
  { id:"7(d)", group:"7. Physical Infrastructure including Environmental Services", name:"Common hazardous waste treatment, storage and disposal facilities (TSDFs)", hint:"Add 'incineration', 'integrated', or 'landfill only'" },
  { id:"7(e)", group:"7. Physical Infrastructure including Environmental Services", name:"Ports, Harbours", hint:"million tonnes/year cargo (MTPA) or TPA fish handling; add 'fishing' if fishing harbour" },
  { id:"7(f)", group:"7. Physical Infrastructure including Environmental Services", name:"Highways", hint:"Capacity alone is insufficient. Enter length in km and add details such as 'new national' or 'new state' / 'expansion ROW 25m land acquisition interstate'" },
  { id:"7(g)", group:"7. Physical Infrastructure including Environmental Services", name:"Aerial ropeways", hint:"All projects are Category B; capacity can be left blank", all:true },
  { id:"7(h)", group:"7. Physical Infrastructure including Environmental Services", name:"Common Effluent Treatment Plants (CETPs)", hint:"All projects are Category B; capacity can be left blank", all:true },
  { id:"7(i)", group:"7. Physical Infrastructure including Environmental Services", name:"Common Municipal Solid Waste Management Facility (CMSWMF)", hint:"All projects are Category B; capacity can be left blank", all:true },
  { id:"8(a)", group:"8. Building/Construction projects/Area Development projects and Townships", name:"Building and Construction projects", hint:"sq.m or sqm (built-up area / activity area)" },
  { id:"8(b)", group:"8. Building/Construction projects/Area Development projects and Townships", name:"Townships and Area Development projects", hint:"ha (area) or sq.m (built-up area)" },
];

const groups = [...new Set(activities.map(a => a.group))];
const GC = "General Condition applies: a Category B project is treated as Category A if located wholly or partly within 10 km of a Protected Area, Critically Polluted Area, notified Eco-sensitive Area, or inter-State/international boundary.";
const SC = "Specific Condition applies. Check the applicable notification and project-specific notes before relying on this result.";

function parseCapacity(raw: string): { value:number; unit:string; text:string } | null {
  const match = raw.trim().replace(/,/g, "").match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
  if (!match) return raw.trim() ? { value:0, unit:"", text:raw.trim().toLowerCase() } : null;
  const value = Number(match[1]);
  const rest = match[2].trim().toLowerCase();
  const unitPatterns: Array<[RegExp,string]> = [
    [/^million\s+tonnes?\s*\/\s*(annum|year)/,"milliontonnes/annum"],
    [/^tonnes?\s*\/\s*(annum|year)/,"tonnes/annum"],
    [/^t\s*\/\s*(annum|year)/,"t/annum"],
    [/^sq\.?\s*m(?:trs?)?\b/,"sqm"],
    [/^m2\b/,"sqm"], [/^ha\b|^hectares?\b/,"ha"],
    [/^mw\b/,"mw"], [/^tpd\b/,"tpd"], [/^tph\b/,"tph"],
    [/^kld\b/,"kld"], [/^tcd\b/,"tcd"], [/^km\b/,"km"],
    [/^mtpa\b/,"mtpa"], [/^tpa\b/,"tpa"], [/^tonnes?\b/,"tonnes"]
  ];
  for (const [pattern, unit] of unitPatterns) {
    const found = rest.match(pattern);
    if (found) return { value, unit, text: rest.slice(found[0].length).trim() };
  }
  return { value, unit:"", text:rest };
}
function amount(p:{value:number;unit:string}, unit:string): number | null {
  const u=p.unit;
  if (unit==="ha" && ["ha","hectare","hectares"].includes(u)) return p.value;
  if (unit==="mw" && ["mw"].includes(u)) return p.value;
  if (unit==="tpd" && ["tpd"].includes(u)) return p.value;
  if (unit==="tph" && ["tph"].includes(u)) return p.value;
  if (unit==="kld" && ["kld"].includes(u)) return p.value;
  if (unit==="tcd" && ["tcd"].includes(u)) return p.value;
  if (unit==="km" && ["km"].includes(u)) return p.value;
  if (unit==="sqm" && ["sqm","sq.m","m2"].includes(u)) return p.value;
  if (unit==="mtpa" && ["mtpa","milliontonnes/year","milliontonnes/annum"].includes(u)) return p.value;
  if (unit==="tonnes" && ["t/a","tpa","tonnes/year","tonnes/annum","tonne/year","tonne/annum","tonnes","ton","t/annum"].includes(u)) return p.value;
  if (unit==="tonnes" && ["mtpa"].includes(u)) return p.value*1_000_000;
  if (unit==="tonnes" && ["milliontonnes/year","milliontonnes/annum"].includes(u)) return p.value*1_000_000;
  if (unit==="tonnes" && ["milliontonnes"].includes(u)) return p.value*1_000_000;
  if (unit==="tonnes" && ["t/year","t/annum"].includes(u)) return p.value;
  if (unit==="sqm" && ["sq.m","sqm"].includes(u)) return p.value;
  return null;
}
function none(reason:string, threshold:string, conditions:string[]=[]):Result { return {category:"NONE",title:"EIA / Prior Environmental Clearance NOT indicated under this schedule",reason,threshold,conditions}; }
function make(category:"A"|"B"|"B1", reason:string, threshold:string, conditions:string[]=[]):Result { return {category,title:`EIA / Prior Environmental Clearance REQUIRED — Category ${category}`,reason,threshold,conditions}; }

function evaluate(id:string, raw:string):Result {
  const a=activities.find(x=>x.id===id)!;
  const p=parseCapacity(raw);
  const t=p?.text || "";
  const has=(...words:string[])=>words.some(w=>t.includes(w));
  if (a.all) {
    const cat = id==="5(h)"||id==="6(b)"||["7(g)","7(h)","7(i)"].includes(id) ? "B" : "A";
    return make(cat, "The supplied schedule lists this activity as covering all projects (or all projects meeting the stated activity definition).", "All projects; no numerical capacity threshold in the supplied schedule.", id==="6(b)"?["The MSIHC threshold planning quantity must be independently confirmed."]:[]);
  }
  if (!p) return none("Enter capacity as a number followed by its unit, for example 50 ha or 500 MW.", "A valid capacity and unit are required.");
  switch(id) {
    case "1(a)": { if(has("asbestos"))return make("A","Asbestos mining is Category A irrespective of mining lease area.","A: Asbestos mining irrespective of area."); const v=amount(p,"ha"); if(v===null)return none("Mining lease area must be entered in ha.", "A: ≥50 ha; B: ≥5 ha and <50 ha."); if(v>=50)return make("A","Mining lease area meets or exceeds 50 ha.","A: ≥50 ha."); if(v>=5)return make("B","Mining lease area is at least 5 ha but below 50 ha.","B: ≥5 ha and <50 ha.",[GC,"Asbestos mining is Category A irrespective of area; select/identify asbestos mining separately."]); return none("Mining lease area is below 5 ha.","Below 5 ha: below the thresholds supplied.",[ "Mineral prospecting without drilling may be exempt where the concession area has prior clearance for physical survey."]); }
    case "1(c)": { const mw=amount(p,"mw"),ha=amount(p,"ha"); if(mw!==null){if(mw>=50)return make("A","Hydroelectric generation capacity is at least 50 MW.","A: ≥50 MW hydroelectric.");if(mw>=25)return make("B","Hydroelectric generation capacity is at least 25 MW and below 50 MW.","B: ≥25 MW and <50 MW hydroelectric.",[GC]);return none("Hydroelectric capacity is below 25 MW.","Below 25 MW hydroelectric.");} if(ha!==null){if(ha>=10000)return make("A","Culturable command area is at least 10,000 ha.","A: ≥10,000 ha.");return make("B","Culturable command area is below 10,000 ha.","B: <10,000 ha.",[GC]);} return none("Use MW for hydroelectric capacity or ha for culturable command area.","A: ≥50 MW or ≥10,000 ha; B: 25–<50 MW or <10,000 ha.");}
    case "1(d)": {const v=amount(p,"mw"); if(v===null)return none("Thermal power capacity must be entered in MW. Include fuel in the text if it is pet coke, diesel or another fuel.","A: ≥500 MW (coal/lignite/naphtha/gas) or ≥50 MW (pet coke/diesel/other); B: below A threshold, with minimum 5 MW for other fuels."); const other=has("pet coke","petcoke","diesel","other fuel","biomass"); const cut=other?50:500, min=other?5:0; if(v>=cut)return make("A",`Capacity ${v} MW meets the ${cut} MW threshold for ${other?"pet coke/diesel/other fuels":"coal/lignite/naphtha/gas"}.`,`A: ≥${cut} MW.`); if(v>=min)return make("B",`Capacity ${v} MW is below the Category A threshold and within Category B range.`,`B: <${cut} MW${other?" and ≥5 MW":""}.`,[GC]); return none(`Capacity is below ${min} MW.`,`B minimum: ${min} MW.`);}
    case "2(a)": case "2(b)": {const v=amount(p,"tonnes"); if(v===null)return none("Enter throughput in tonnes/annum (or million tonnes/annum).","2(a): A ≥1,000,000 t/a; 2(b): A ≥100,000 t/a."); const cut=id==="2(a)"?1_000_000:100_000; if(v>=cut)return make("A",`Annual throughput ${v.toLocaleString()} tonnes meets the Category A threshold.`,`A: ≥${cut.toLocaleString()} tonnes/annum.`); return make("B",`Annual throughput is below ${cut.toLocaleString()} tonnes/annum.`,`B: <${cut.toLocaleString()} tonnes/annum.`,[GC,id==="2(a)"?"If located within a mining area, appraise with the mining proposal.":"Mining proposal with mineral beneficiation is appraised together."]);}
    case "3(a)": {const v=amount(p,"tpd")??amount(p,"tonnes"); if(v===null)return none("Enter TPD for sponge iron, or tonnes/annum for secondary toxic/heavy-metal or other non-toxic secondary processing. Include 'sponge', 'toxic', or 'non-toxic' in the same box.","Primary metallurgical: A all; sponge iron A ≥200 TPD; toxic/heavy metal secondary A ≥20,000 t/a; other non-toxic secondary B >5,000 t/a."); if(has("primary"))return make("A","Primary metallurgical industry: all projects are Category A.","A: All primary metallurgical projects."); if(has("sponge")){const n=amount(p,"tpd");if(n===null)return none("Sponge iron capacity must use TPD.","A ≥200 TPD; B <200 TPD.");return n>=200?make("A","Sponge iron capacity is ≥200 TPD.","A: ≥200 TPD.",[GC]):make("B","Sponge iron capacity is below 200 TPD.","B: <200 TPD.",[GC]);} const n=amount(p,"tonnes");if(n===null)return none("Secondary metallurgical capacity must use tonnes/annum.","Toxic/heavy metal A ≥20,000 t/a; B <20,000 t/a. Other non-toxic secondary B >5,000 t/a.");if(has("toxic","heavy"))return n>=20000?make("A","Toxic/heavy-metal producing secondary unit is ≥20,000 t/a.","A: ≥20,000 t/a."):make("B","Toxic/heavy-metal producing secondary unit is below 20,000 t/a.","B: <20,000 t/a.");if(has("non-toxic","nontoxic","secondary"))return n>5000?make("B","Other non-toxic secondary metallurgical processing exceeds 5,000 t/a.","B: >5,000 t/a."):none("Other non-toxic secondary processing does not exceed 5,000 t/a.","B threshold supplied: >5,000 t/a.");return none("For this activity, specify the process in the capacity box: 'primary', 'sponge iron', 'toxic secondary', or 'non-toxic secondary'.","The threshold depends on metallurgical process and material.");}
    case "3(b)": {const v=amount(p,"tonnes"); if(has("grinding"))return make("B","All stand-alone grinding units are listed under Category B.","B: All stand-alone grinding units.",[GC]); if(v===null)return none("Enter cement production capacity in tonnes/annum (or million tonnes/annum). Add 'grinding' for stand-alone grinding units.","A ≥1,000,000 t/a; B <1,000,000 t/a."); return v>=1e6?make("A","Production capacity is at least 1 million tonnes/annum.","A: ≥1,000,000 t/a."):make("B","Production capacity is below 1 million tonnes/annum.","B: <1,000,000 t/a.",[GC]);}
    case "4(b)": {const v=amount(p,"tonnes");if(v===null)return none("Enter coke oven capacity in tonnes/annum.","A ≥250,000 t/a; B ≥25,000 and <250,000 t/a.");return v>=250000?make("A","Capacity is at least 250,000 tonnes/annum.","A: ≥250,000 t/a."):v>=25000?make("B","Capacity is at least 25,000 and below 250,000 tonnes/annum.","B: ≥25,000 and <250,000 t/a."):none("Capacity is below 25,000 tonnes/annum.","Below 25,000 t/a.");}
    case "4(d)": {const v=amount(p,"tpd");if(v===null)return none("Enter production capacity in TPD and add 'inside' or 'outside' notified industrial area.","A: ≥300 TPD or unit outside notified industrial area; B: <300 TPD and inside notified industrial area.");if(v>=300||has("outside"))return make("A","The unit meets the ≥300 TPD threshold or is stated to be outside a notified industrial area.","A: ≥300 TPD OR located outside notified industrial area.");if(v<300&&has("inside"))return make("B","Capacity is below 300 TPD and the unit is stated to be within a notified industrial area.","B: <300 TPD AND within notified industrial area.",[SC,"No new mercury-cell plants are permitted. Existing units converting to membrane-cell technology are exempt."]);return none("Location is required: add 'inside' or 'outside' notified industrial area to the capacity entry.","Specific condition: location determines Category A/B.",[SC]);}
    case "4(f)": {if(has("outside"))return make("A","New project/expansion is stated to be outside an industrial area.","A: New projects outside an industrial area or expansion of existing units outside an industrial area.",[SC]);if(has("inside"))return make("B","Project is stated to be within a notified industrial area/estate.","B: All new or expansion projects within a notified industrial area/estate.",[SC]);return none("Location is essential. Add 'inside' or 'outside' industrial area; the schedule distinguishes new projects/expansions.","A: outside; B: inside.",[SC]);}
    case "5(d)": return has("rayon")?make("A","Rayon manufacturing is Category A.","A: Rayon."):has("other")?make("B","Other manmade fibre manufacturing is Category B.","B: Others.",[GC]):none("Specify 'rayon' or 'other' in the capacity box.","A: Rayon; B: Others.",[GC]);
    case "5(e)": case "5(f)": {if(has("outside"))return make("A","The activity is located outside a notified industrial area/estate.","A: Outside notified industrial area/estate.",[SC]);if(has("inside"))return make("B","The activity is located within a notified industrial area/estate.","B: Inside notified industrial area/estate.",[SC]);return none("Add 'inside' or 'outside' notified industrial area/estate. Location determines the category.","A: outside; B: inside.",[SC]);}
    case "5(g)": {const v=amount(p,"kld");if(v===null)return none("Enter distillery capacity in KLD and specify 'molasses' or 'non-molasses'.","A: all molasses-based; non-molasses ≥30 KLD. B: non-molasses <30 KLD.");if(has("molasses")&&!has("non-molasses","nonmolasses"))return make("A","All molasses-based distilleries are Category A.","A: All molasses-based distilleries.",[GC]);if(!has("non-molasses","nonmolasses"))return none("Specify whether the distillery is molasses-based or non-molasses-based.","A: molasses all; non-molasses ≥30 KLD.",[GC]);return v>=30?make("A","Non-molasses distillery capacity is at least 30 KLD.","A: ≥30 KLD.",[GC]):make("B","Non-molasses distillery capacity is below 30 KLD.","B: <30 KLD.",[GC]);}
    case "5(i)": return has("pulp")?make("A","Pulp manufacturing (including pulp and paper manufacturing) is Category A.","A: Pulp manufacturing and pulp & paper manufacturing.",[GC]):has("paper")?make("B","Paper manufacturing without pulp manufacturing is Category B.","B: Paper manufacturing without pulp manufacturing.",[GC]):none("Specify 'pulp', 'pulp and paper', or 'paper only'.","A: pulp manufacturing; B: paper manufacturing without pulp.",[GC]);
    case "5(j)": {const v=amount(p,"tcd");if(v===null)return none("Enter cane crushing capacity in tcd.","B: ≥5,000 tcd.");return v>=5000?make("B","Cane crushing capacity is at least 5,000 tcd.","B: ≥5,000 tcd.",[GC]):none("Capacity is below 5,000 tcd.","Below the listed Category B threshold.");}
    case "5(k)": {const v=amount(p,"tph");if(v===null)return none("Enter furnace capacity in TPH.","B: all projects in the listed ≥5 TPH activity.");return v>=5?make("B","Furnace capacity is within the listed activity threshold of 5 TPH or more.","B: all projects ≥5 TPH.",[GC]):none("Furnace capacity is below 5 TPH.","The listed activity covers furnaces of 5 TPH or more.");}
    case "7(c)": {const v=amount(p,"ha");if(v===null)return none("Enter estate area in ha and add 'A industry', 'B industry', or 'no A/B industry'.","Category depends on estate area and industries housed.");if(has("a industry","category a"))return make("A","At least one Category A industry is housed in the proposed estate.","A: Any estate with at least one Category A industry, irrespective of area.",[SC]);if(has("b industry","category b"))return v>500?make("A","Estate area is greater than 500 ha and houses at least one Category B industry.","A: >500 ha with at least one Category B industry.",[SC]):make("B","Estate houses at least one Category B industry and area is below 500 ha.","B: <500 ha with at least one Category B industry.",[SC]);if(has("no a/b","no industry","none"))return v>500?make("B","Estate area is greater than 500 ha and houses no Category A or B industry.","B: >500 ha and no Category A/B industry.",[SC]):none("Estate below 500 ha and no Category A/B industry: no clearance required.","Below 500 ha with no Category A/B industry.",[SC]);return none("Specify whether the estate houses a Category A industry, Category B industry, or neither. Add that phrase after the area.","The schedule requires both area and the category of industries housed.",[SC]);}
    case "7(d)": return has("incineration","integrated")?make("A","Facility includes incineration (integrated facility or incineration alone).","A: Integrated incineration & landfill, or incineration alone.",[GC]):has("landfill")?make("B","Facility is landfill only.","B: Landfill only.",[GC]):none("Specify 'incineration', 'integrated', or 'landfill only'.","A: incineration/integrated; B: landfill only.",[GC]);
    case "7(e)": {const v=amount(p,"mtpa")??amount(p,"tonnes");if(v===null)return none("Enter cargo handling in MTPA (e.g. 5 MTPA) or fish handling in TPA (e.g. 10000 TPA fishing).","A: cargo ≥5 MTPA; B: cargo <5 MTPA and/or fishing harbour fish handling ≥10,000 TPA.");if(has("fishing"))return v>=10000?make("B","Fishing harbour fish handling capacity is at least 10,000 TPA.","B: Fishing harbour ≥10,000 TPA fish handling.",[GC]):none("Fishing harbour fish handling is below 10,000 TPA.","B threshold: ≥10,000 TPA fish handling.",[GC]);const cargo=amount(p,"mtpa");if(cargo!==null)return cargo>=5?make("A","Cargo handling capacity is at least 5 MTPA.","A: ≥5 MTPA cargo handling.",[GC]):make("B","Cargo handling capacity is below 5 MTPA.","B: <5 MTPA cargo handling.",[GC]);return none("For cargo, use MTPA. For fishing harbour, use TPA and include the word 'fishing'.","A: ≥5 MTPA cargo; B: <5 MTPA cargo or fishing harbour ≥10,000 TPA.",[GC]);}
    case "7(f)": {const v=amount(p,"km");if(v===null)return none("Enter highway length in km and describe it, e.g. 'new national', 'new state', or 'expansion ROW 25m land acquisition interstate'.","Highway category depends on type, length, right-of-way, land acquisition and States crossed.",[GC]);if(has("new national"))return make("A","New National Highway is Category A.","A: New National Highways.",[GC]);if(has("new state"))return make("B","New State Highway is Category B.","B: New State Highways.",[GC]);if(has("expansion")&&v>30&&has("row")&&has("land acquisition")&&(has("interstate")||has("more than one state"))&&has("national"))return make("A","National Highway expansion exceeds 30 km, has additional ROW >20 m, involves land acquisition and passes through more than one State.","A: NH expansion >30 km + additional ROW >20 m + land acquisition + >1 State.",[GC]);if(has("expansion")&&v>30&&has("row")&&has("land acquisition"))return make("B","Highway expansion exceeds 30 km, with additional ROW >20 m and land acquisition.","B: NH/SH expansion >30 km + additional ROW >20 m + land acquisition.",[GC]);return none("The highway description does not establish the full listed threshold. Include highway type, expansion, ROW width, land acquisition and whether it crosses more than one State.","See A/B highway criteria in the supplied schedule.",[GC]);}
    case "8(a)": {const v=amount(p,"sqm");if(v===null)return none("Enter built-up area/activity area in sq.m (e.g. 25000 sq.m).","B: ≥20,000 sq.m and <150,000 sq.m.");return v>=20000&&v<150000?make("B","Built-up/activity area is at least 20,000 sq.m and below 150,000 sq.m.","B: ≥20,000 and <150,000 sq.m."):none(v<20000?"Area is below 20,000 sq.m.":"Area is 150,000 sq.m or more and does not fall within the supplied 8(a) threshold.","B: ≥20,000 and <150,000 sq.m.");}
    case "8(b)": {const ha=amount(p,"ha"),sqm=amount(p,"sqm");if(ha!==null&&ha>=50)return make("B1","Township/area development covers at least 50 ha.","B1: area ≥50 ha.",["All projects under Item 8(b) are appraised as Category B1."]);if(sqm!==null&&sqm>=150000)return make("B1","Built-up area is at least 150,000 sq.m.","B1: built-up area ≥150,000 sq.m.",["All projects under Item 8(b) are appraised as Category B1."]);return none("Neither the 50 ha area threshold nor the 150,000 sq.m built-up area threshold is met.","B1: area ≥50 ha and/or built-up area ≥150,000 sq.m.");}
    default: return none("The rule for this activity needs additional project-specific information.","Refer to the applicable schedule row.");
  }
}

export default function Screening() {
  const [selectedProject,setSelectedProject]=useState("");
  const [capacity,setCapacity]=useState("");
  const [nearSensitive,setNearSensitive]=useState(false);
  const [result,setResult]=useState<Result|null>(null);
  const selected=activities.find(a=>a.id===selectedProject);
  const grouped=useMemo(()=>groups.map(group=>({group,items:activities.filter(a=>a.group===group)})),[]);
  const handleSubmit=(e:React.FormEvent)=>{e.preventDefault();if(!selectedProject)return;const r=evaluate(selectedProject,capacity);if(nearSensitive&&r.category==="B"){r.category="A";r.title="EIA / Prior Environmental Clearance REQUIRED — Category A";r.reason+=" The General Condition applies because the 10 km location checkbox is selected.";r.conditions=[...r.conditions,GC];}setResult(r);};
  const reset=()=>{setSelectedProject("");setCapacity("");setNearSensitive(false);setResult(null);};
  const resultClass=result?.category==="NONE"?"result-none":result?.category==="CHECK"?"result-check":"";
  return <div className="page-wrapper">
    <header className="screening-header"><Link to="/" className="back-link"><ArrowLeft size={19}/>Back to Home</Link><div className="screening-logo"><Leaf size={24}/><span>EIA PORTAL</span></div></header>
    <main className="screening-main">
      <div className="screening-heading"><div className="screening-icon"><ClipboardCheck size={32}/></div><span className="section-label">PROJECT ASSESSMENT</span><h1>Screening of Project</h1><p>Select the project activity and enter its capacity with the applicable unit. The checker compares it with the supplied EIA Schedule thresholds.</p></div>
      <div className="screening-card">
        <div className="form-card-heading"><div><h2>Project Details</h2><p>Enter the project activity and proposed capacity.</p></div><span className="step-indicator">STEP 01</span></div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label htmlFor="project">01. Project Activity <span className="required">*</span></label>
            <select id="project" value={selectedProject} onChange={e=>{setSelectedProject(e.target.value);setResult(null);setCapacity("");}} required>
              <option value="">Select project or activity</option>
              {grouped.map(g=><optgroup key={g.group} label={g.group}>{g.items.map(a=><option key={a.id} value={a.id}>{a.id} {a.name}</option>)}</optgroup>)}
            </select><small>Select the exact activity number and name from the Schedule. There are {activities.length} listed activities.</small>
          </div>
          <div className="form-group"><label htmlFor="capacity">02. Project Capacity <span className="required">{selected?.all?"":"*"}</span></label>
            <input id="capacity" type="text" inputMode="decimal" placeholder={selected?.all?"Not required for this activity (optional)":"Example: 50 ha, 500 MW, 250000 tonnes/annum"} value={capacity} onChange={e=>{setCapacity(e.target.value);setResult(null);}} required={!selected?.all}/>
            <small>{selected?`Expected input: ${selected.hint}`:"Enter the numeric value followed by its unit. The unit must match the selected activity."}</small>
          </div>
          <div className="gc-check"><label><input type="checkbox" checked={nearSensitive} onChange={e=>{setNearSensitive(e.target.checked);setResult(null);}}/><span>Located wholly/partly within 10 km of a Protected Area, Critically Polluted Area, Notified Eco-sensitive Area, or inter-State/international boundary?</span></label><small>General Condition: if selected, a Category B result is upgraded to Category A.</small></div>
          <button type="submit" className="submit-button"><Search size={20}/>Check EIA Applicability</button>
        </form>
        {result&&<div className={`result-box ${resultClass}`}>
          <div className="result-icon">{result.category==="NONE"?<AlertTriangle size={27}/>:<ClipboardCheck size={27}/>}</div>
          <div className="result-content"><h3>{result.title}</h3><p><strong>Selected activity:</strong> {selected?.id} — {selected?.name}</p><p><strong>Entered capacity:</strong> {capacity.trim()||"Not applicable (all projects)"}</p><p><strong>Reason:</strong> {result.reason}</p><p><strong>Matching threshold / schedule row:</strong> {result.threshold}</p>{result.conditions.length>0&&<div className="condition-list"><strong>Conditions and notes</strong><ul>{result.conditions.map((c,i)=><li key={i}>{c}</li>)}</ul></div>}</div>
        </div>}
        <button type="button" className="reset-button" onClick={reset}><RotateCcw size={16}/>Reset Form</button>
      </div>
      <div className="screening-note"><ShieldCheck size={19}/><p><strong>Important:</strong> This is an indicative screening tool based on the schedule and thresholds supplied by you. Some activities also depend on fuel type, industrial-area location, process type, project configuration or other facts that cannot be determined from capacity alone. For those activities, add the requested qualifier in the same capacity box as shown in the hint. Verify every result against the current official notification, amendments and competent authority requirements before making a compliance decision.</p></div>
    </main>
    <footer className="footer screening-footer"><div><h3>EIA PORTAL</h3><p>Environmental Assessment & Project Screening</p></div><span>© 2026 EIA Portal. All rights reserved.</span></footer>
  </div>;
}
