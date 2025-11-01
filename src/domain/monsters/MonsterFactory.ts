import { Monster } from './Monster';
import { Dragon } from './Dragon';
import { Undead } from './Undead';

export type MonsterType = 'basic' | 'dragon' | 'undead' | 'beast' | 'giant';

export class MonsterFactory {
  static create(type: MonsterType, opts: any): Monster {
    switch (type) {
      case 'dragon':
        return new Dragon(opts.name, opts.element, opts.maxHP, opts.base);
      case 'undead':
        return new Undead(opts.name, opts.element, opts.maxHP, opts.base);
      case 'beast':
        return new Monster(opts.name, opts.element, opts.maxHP, opts.base * 1.1); // เพิ่มดาเมจเล็กน้อย
      case 'giant':
        return new Monster(opts.name, opts.element, opts.maxHP * 2, opts.base * 0.8); // HP เยอะกว่า
      default:
        return new Monster(opts.name, opts.element, opts.maxHP, opts.base);
    }
  }
}
