// Shared by live labels and PNG snapshots: no scene clock or mutable state.
export function labelActive(label,frame){
 if(label.min!==undefined&&frame.progress<label.min)return false;
 if(label.max!==undefined&&frame.progress>label.max)return false;
 return !label.show||(label.show==='leak'&&frame.leakVisible)||(label.show==='pool'&&frame.poolVisible)||(label.show==='cloud'&&frame.cloudGrowth>0)||(label.show==='fire'&&frame.fireIntensity>0)||(label.show==='vent'&&frame.ventIntensity>0);
}
