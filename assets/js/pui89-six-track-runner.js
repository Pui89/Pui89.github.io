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
  const accel=t<3?.8:t<6?-.65:0,velocity=Math.max(0,Math.min(8,2+accel*t)),friction=.65+.15*Math.sin(w+phase);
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
