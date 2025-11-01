import { Monster } from './Monster';
import { HighCritDamage } from '../strategy';
import type { Element } from '../elements';
import { Weapon } from '../items';


export class Dragon extends Monster {
  constructor(
    name: string,
    element: Element,
    maxHP: number,
    base: number,
    weapon?: Weapon
  ) {
    super(name, element, maxHP, base, weapon, new HighCritDamage());
  }
}
