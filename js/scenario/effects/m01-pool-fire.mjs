// Adapted from the user-supplied Kimi M01 effects.js (2026-11-24).
// The field is sampled by EHS-SIL's existing opaque-depth-terminated ray marcher.
// No private renderer, clock, engineering source term or approval state is added.
export const m01PoolFireField = `
Field m01PoolFire(vec3 p){
 Field f=emptyField();
 float t=uM01Progress,T=t*18.;
 if(t<=.46||t>=1.)return f;
 float decay=1.-smoothstep(.875,1.,t);
 float height=(.15*smoothstep(.46,.50,t)+.81*smoothstep(.49,.72,t))*(.14+.86*decay);
 vec3 local=(p-uRoot)/uRadius;
 float h=local.y*.25;
 if(h<0.||h>=height||dot(local.xz,local.xz)>1.5)return f;

 // Retain a wet margin. The flame starts at the actual scene ignition
 // anchor; height lags the surface front, rather than raising a whole disc.
 float front=.015+1.62*smoothstep(.46,.61,t);
 vec2 source=(uIgnition-uRoot).xz/uRadius;
 vec2 sway=vec2(sin(8.*h-T*1.4),cos(11.*h-T*1.2))*(.15*h);
 vec2 q=local.xz-sway;
 float dist=length(q-source);
 float contact=1.-smoothstep(front-.10,front+.11,dist+h*.19);
 if(contact<=0.)return f;

 // Fixed-seed volume texture shared with the host: vertically elongated
 // tongues, then a second, finer shear. No advancing noise on paused frames.
 vec3 flow=vec3(q*.91,h*1.84-T*.205);
 float fold=noise3(flow+8.15);
 float small=noise3(flow*2.23+fold*.34-4.1);
 float swirl=(fold-.5)*.28+(small-.5)*.13;
 float width=mix(.86,.06,pow(h,.86));
 float radial=length(q)+swirl*(.34+1.3*h);
 float body=1.-smoothstep(width*.64,width+.055,radial);
 float wetMargin=1.-smoothstep(.78,.884,length(local.xz));
 body*=mix(wetMargin,1.,smoothstep(.02,.18,h));
 float contour=smoothstep(.22+h*.26,.66,fold*.68+small*.32);
 float tip=1.-smoothstep(height*.71,height,h);
 float skirt=(1.-smoothstep(.015,.10,h))*(.34+.66*small);
 float life=smoothstep(.46,.495,t)*decay;
 f.fire=body*contact*life*tip*(mix(.08,1.06,contour)+.37*skirt);
 f.heat=clamp(1.-h+.19*swirl,0.,1.);
 return f;
}`;
