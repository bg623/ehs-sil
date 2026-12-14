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
      equipment = createRackEquipment(materials, { jet: true, definition });
      effects = createJetFireEffects(equipment);
      break;
    case 'flash-fire':
      equipment = createRackEquipment(materials, { definition });
      effects = createFlashFireEffects(definition);
      break;
    case 'vce':
      equipment = createRackEquipment(materials, { congested: true, definition });
      effects = createVceEffects(definition);
      break;
    case 'confined-deflagration':
      equipment = createCabinetEquipment(materials, definition);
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
