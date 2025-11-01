import type { ISkill, IAttackable } from './interfaces';


export class PowerStrike implements ISkill {
  name = 'Power Strike';
  use(user: IAttackable, target: IAttackable) {
    target.takeDamage(15);
    return `${user.getName()} uses Power Strike → -15 HP`;
  }
}

export class LifeDrain implements ISkill {
  name = 'Life Drain';
  use(user: IAttackable, target: IAttackable) {
    target.takeDamage(10);
    return `${user.getName()} drains life → -10 HP`;
  }
}
