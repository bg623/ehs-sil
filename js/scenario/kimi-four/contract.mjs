import {SCENARIOS} from './vendor/scenarios/definitions.js';
export const FOUR_IDS=['jet-fire','flash-fire','vce','confined-deflagration'];
export const definitionFor=id=>SCENARIOS.find(d=>d.id===id);
export const toENU=([x,y,z])=>({x,y:-z,z:y});
// Fixed art geometry, never stretched with inventory or arbitrary equipment inputs.
export function usesFour(spec){const cabinet=spec?.sceneId==='confined-deflagration',g=spec?.equipment?.geometry;return FOUR_IDS.includes(spec?.sceneId)&&spec.support?.canPlayDetailedStoryboard&&spec.material?.id==='propane'&&spec.material?.state==='gas'&&spec.material?.composition==='pure'&&g?.diameterM===(cabinet?2.4:.15)&&g?.heightM===(cabinet?3:1.6)&&spec.process?.geometryKind===(cabinet?'cabinet':'pipe-rack');}
export function phaseAt(definition,p){return Math.max(0,definition.phases.findIndex(s=>p>=s.at&&p<s.end));}
export function phaseTarget(spec,index){const phases=definitionFor(spec.sceneId)?.phases;return spec.visualAdapter==='kimi-four'&&phases?phases[index].at+(Math.min(1,phases[index].end)-phases[index].at)*.2:(index+.2)/spec.stages.length;}
