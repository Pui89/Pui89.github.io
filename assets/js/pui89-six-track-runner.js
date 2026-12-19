// PUI89 six-track deterministic scenario runner.
// These are transparent mathematical proxies for pipeline smoke tests,
// not calibrated physical simulators, CAD-derived models or product validation.
const N=101,DT=0.1;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const round=x=>Number(x.toFixed(5));
function sample(track,t,seed){
 const phase=(seed%997)/997*Math.PI*2, w=2*Math.PI*t/10;
 switch(track){
 case "coconut-harvest-ai":{
  const l1=1.1,l2=.9,q1=.25+.18*Math.sin(w+phase),q2=.45+.22*Math.cos(w+phase);
  const x=l1*Math.cos(q1)+l2*Math.cos(q1+q2),y=l1*Math.sin(q1)+l2*Math.sin(q1+q2);
  return {time_s:round(t),joint1_rad:round(q1),joint2_rad:round(q2),tool_x_m:round(x),tool_y_m:round(y),reach_m:round(Math.hypot(x,y)),geometry_label:"SYNTHETIC_REACH_ENVELOPE"};
 }
 case "sentinel":{
  const slope=.12+.08*Math.sin(w+phase),bodyPitch=.035*Math.sin(2*w+phase),support=clamp(.16-.07*Math.abs(Math.sin(w+phase)),0,1);
  return {time_s:round(t),terrain_slope_rad:round(slope),body_pitch_rad:round(bodyPitch),support_margin_proxy:round(support),contact_pattern:"SIMULATED_ALTERNATING_CONTACT",stability_label:support>.1?"PROXY_MARGIN_POSITIVE":"PROXY_MARGIN_LOW"};
 }
 case "ai-home":{
  const occupied=t>=3&&t<7,humidity=55+(t>=5&&t<6?18:0)+1.5*Math.sin(w+phase);
  return {time_s:round(t),occupancy_state:occupied?"OCCUPIED":"UNOCCUPIED",camera_mode:occupied?"PAUSED_PRIVACY":"MONITORING_MODE",humidity_pct:round(humidity),anomaly_label:humidity>65?"HUMIDITY_EVENT":"NORMAL"};
 }
 case "ai-nomad":{
  const event=t<2?"IDLE":t<4?"LIFT":t<7?"CARRY":t<8.5?"SET_DOWN":"IDLE",load=event==="LIFT"||event==="CARRY"?1:0;
  const temp=25+4*(1-Math.exp(-t/4))+2*load;
  return {time_s:round(t),handling_event:event,accel_proxy_m_s2:round(load*(1.2+.3*Math.sin(w+phase))),temperature_proxy_c:round(temp),fan_command:temp>29?"ON":"OFF",event_label:event};
 }
 case "global-suv":{
  const accel=t<3?.8:t<6?-.65:0,velocity=t<3?2+.8*t:t<6?4.4-.65*(t-3):Math.max(0,2.45),friction=.65+.15*Math.sin(w+phase);
  return {time_s:round(t),acceleration_proxy_m_s2:round(accel),speed_proxy_m_s:round(velocity),friction_coefficient_assumption:round(friction),traction_label:friction<.55?"LOW_FRICTION":"NOMINAL_ASSUMPTION"};
 }
 case "step-through-scooter":{
  const brake=t>=6?.7:0,steer=.08*Math.sin(w+phase),speed=Math.max(0,7-.95*Math.max(0,t-6));
  return {time_s:round(t),steering_angle_proxy_rad:round(steer),speed_proxy_m_s:round(speed),brake_command:round(brake),road_condition:t>=4?"WET_ASSUMPTION":"DRY_ASSUMPTION",scenario_label:t>=6?"BRAKING":"CRUISING"};
 }
 default: throw new Error("Unknown product track: "+track);
 }
}
export function runScenario(track,scenario,seed=89){
 if(!Number.isInteger(seed)||seed<0)throw new Error("Seed must be a non-negative integer.");
 const rows=Array.from({length:N},(_,i)=>sample(track,i*DT,seed));
 return {schema_version:"pui89-synthetic-run-1.0",run_status:"SYNTHETIC_PROXY_EXECUTED_NOT_PHYSICAL",product_id:track,scenario,seed,dt_s:DT,duration_s:10,record_count:rows.length,assumption_notice:"Illustrative deterministic equations; not calibrated CAD, physics, sensor data or physical evidence.",ground_truth_source:"DETERMINISTIC_SCENARIO_RULES_AND_GENERATED_STATE",human_annotation:false,pseudo_labels:false,rows};
}

const TRACKS=["coconut-harvest-ai","sentinel","ai-home","ai-nomad","global-suv","step-through-scooter"];
export function runSelfTests(){
 const checks=[];
 const check=(name,fn)=>{try{fn();checks.push({name,status:"PASS"});}catch(e){checks.push({name,status:"FAIL",detail:e.message});}};
 check("all six product tracks generate 101 records",()=>{
  for(const track of TRACKS){const r=runScenario(track,"SELF_TEST",89);if(r.rows.length!==101||r.record_count!==101)throw Error(track+" record count mismatch");}
 });
 check("fixed-step time starts at 0 and ends at 10 seconds",()=>{
  const r=runScenario(TRACKS[0],"SELF_TEST",89);if(r.rows[0].time_s!==0||r.rows[100].time_s!==10)throw Error("time boundary mismatch");
 });
 check("same seed produces identical output",()=>{
  const a=JSON.stringify(runScenario("sentinel","SELF_TEST",89));const b=JSON.stringify(runScenario("sentinel","SELF_TEST",89));if(a!==b)throw Error("non-deterministic output");
 });
 check("different seeds alter generated motion",()=>{
  const a=runScenario("sentinel","SELF_TEST",89).rows[0].terrain_slope_rad;const b=runScenario("sentinel","SELF_TEST",90).rows[0].terrain_slope_rad;if(a===b)throw Error("seed has no effect");
 });
 check("all numeric output fields are finite",()=>{
  for(const track of TRACKS){for(const row of runScenario(track,"SELF_TEST",89).rows){for(const [k,v] of Object.entries(row)){if(typeof v==="number"&&!Number.isFinite(v))throw Error(track+"."+k+" is not finite");}}}
 });
 check("invalid seeds and unknown tracks are rejected",()=>{
  let a=false,b=false;try{runScenario("sentinel","SELF_TEST",-1)}catch{a=true}try{runScenario("unknown","SELF_TEST",89)}catch{b=true}if(!a||!b)throw Error("invalid input was accepted");
 });
 return {status:checks.every(x=>x.status==="PASS")?"PASS":"FAIL",check_count:checks.length,passed:checks.filter(x=>x.status==="PASS").length,failed:checks.filter(x=>x.status==="FAIL").length,checks};
}
