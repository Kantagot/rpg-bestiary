import { Monster } from './Monster';

// override แสดงผลต่างจาก base class
export class Undead extends Monster {
  takeDamage(amount: number) {
    const reduced = Math.max(1, Math.round(amount * 0.9));
    super.takeDamage(reduced);
  }
}
