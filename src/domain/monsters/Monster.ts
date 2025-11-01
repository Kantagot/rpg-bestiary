import type { IAttackable } from '../interfaces';
import type { Element } from '../elements';
import type { DamageStrategy } from '../strategy';
import { Weapon } from '../items';
import { NormalDamage } from '../strategy';

export type MonsterProps = {
  name: string;
  element: Element;
  maxHP: number;
  base: number;
  weapon?: Weapon;
  strategy?: DamageStrategy;
};

export class Monster implements IAttackable {
  // ประกาศฟิลด์ให้ชัด
  protected name: string;
  protected element: Element;
  protected maxHP: number;
  protected base: number;

  protected hp: number;
  protected weapon?: Weapon;
  protected strategy: DamageStrategy;

  constructor(
    name: string,
    element: Element,
    maxHP: number,
    base: number,
    weapon?: Weapon,
    strategy?: DamageStrategy
  ) {
    if (maxHP <= 0) throw new Error('maxHP must be > 0');

    this.name = name;
    this.element = element;
    this.maxHP = maxHP;
    this.base = base;

    this.hp = maxHP;
    this.weapon = weapon;
    this.strategy = strategy ?? new NormalDamage();
  }

  // getters สำหรับ UI
  getName() { return this.name; }
  getHP() { return this.hp; }
  getElement() { return this.element; }
  getMaxHP() { return this.maxHP; }
  getBase() { return this.base; }

  reset() { this.hp = this.maxHP; }

  equip(weapon: Weapon) { this.weapon = weapon; }

  attack(target: Monster): number {
    const atk = this.weapon?.atk ?? 0;
    const dmg = this.strategy.calc({
      base: this.base,
      atk,
      attackerElement: this.element,
      defenderElement: target.element
    });
    target.takeDamage(dmg);
    return dmg;
  }

  takeDamage(amount: number) {
    this.hp = Math.max(0, this.hp - amount);
  }

  isDead() { return this.hp <= 0; }
}
