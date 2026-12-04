import { createEquipment } from '../equipment.js';
import { createEffects } from '../effects.js';
import { createRackEquipment } from './rack-equipment.js';
import { createJetFireEffects, createFlashFireEffects, createVceEffects } from './rack-effects.js';
import { createCabinetEquipment } from './cabinet-equipment.js';
import { createCabinetEffects } from './cabinet-effects.js';

export function createScenarioRuntime(definition, materials) {
  let equipment;
  let effects;
  switch (definition.id) {
    case 'methanol-pool-fire':
      equipment = createEquipment(materials);
      effects = createEffects();
      break;
    case 'jet-fire':
      equipment = createRackEquipment(materials, { congested: false, ignition: definition.anchors.Anchor_Ignition });
      effects = createJetFireEffects();
      break;
    case 'flash-fire':
      equipment = createRackEquipment(materials, { congested: false, ignition: definition.anchors.Anchor_Ignition });
      effects = createFlashFireEffects();
      break;
    case 'vce':
      equipment = createRackEquipment(materials, { congested: true, ignition: definition.anchors.Anchor_Ignition });
      effects = createVceEffects();
      break;
    case 'confined-deflagration':
      equipment = createCabinetEquipment(materials);
      effects = createCabinetEffects(equipment);
      break;
    default:
      throw new Error(`Unknown scenario: ${definition.id}`);
  }
  equipment.name = 'Equipment';
  equipment.userData.scenarioId = definition.id;
  return { equipment, effects };
}

export function disposeEquipment(equipment) {
  equipment.traverse((object) => {
    object.geometry?.dispose();
    if (object.name === 'CabinetIdentification') {
      object.material.map?.dispose();
      object.material.dispose();
    } else if (object.isLineSegments || object.material?.name === 'VentPanelCutawayMaterial') {
      object.material.dispose();
    }
  });
  equipment.removeFromParent();
}
