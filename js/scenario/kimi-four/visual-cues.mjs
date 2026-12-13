// Authored, dimensionless teaching cues, not physical time or computed effects.
// Everything (including the retreating tail) is an absolute function of progress.
function ramp(a,b,p) {
  const t=Math.max(0,Math.min(1,(p-a)/(b-a)));
  return t*t*(3-2*t);
}
export function jetCues(p) {
  const feed=ramp(.12,.20,p)*(1-ramp(.86,.985,p));
  const ignition=ramp(.28,.335,p);
  const length=(.35*ramp(.12,.26,p)+.65*ramp(.31,.60,p))*(1-ramp(.86,1,p));
  return {feed, ignition, length, life:ignition*(1-ramp(.86,1,p)),
    rootArrival:ramp(.285,.345,p)};
}
export function cloudCues(p,vce) {
  const cloud=ramp(.12,vce?.37:.34,p);
  const sweep=vce?ramp(.408,.632,p):ramp(.395,.72,p);
  const flash=ramp(.412,.446,p)*(1-ramp(.665,.79,p));
  // The short bright event, the dim wake and the dust are distinct tracks.
  const peak=vce?ramp(.51,.571,p)*(1-ramp(.577,.657,p)):0;
  const ember=vce?ramp(.542,.63,p)*(1-ramp(.676,.918,p)):0;
  const dust=vce?ramp(.586,.647,p)*(1-ramp(.69,.857,p)):0;
  return {cloud, sweep, flash, peak, ember, dust,
    front:vce?7.62*sweep:7.82*sweep,
    pressure:vce?ramp(.59,.796,p):null};
}
export function cabinetCues(p) {
  const opening=ramp(.44,.575,p);
  const interior=ramp(.16,.205,p)*(1-ramp(.71,.959,p));
  const roll=ramp(.241,.392,p)*(1-ramp(.587,.908,p));
  const vent=ramp(.555,.618,p)*ramp(.77,.98,opening)*(1-ramp(.742,.982,p));
  const reach=ramp(.555,.69,p)*(1-ramp(.764,.981,p));
  return {cloud:ramp(0,.155,p),interior,roll,opening,vent,reach,
    bridge:vent*(1-ramp(.704,.885,p)),front:2.85*ramp(.168,.512,p)};
}
