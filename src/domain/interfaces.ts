export interface IAttackable {
  getName(): string;
  getHP(): number;
  takeDamage(amount: number): void;
}

export interface ISkill {
  name: string;
  use(user: IAttackable, target: IAttackable): string;
}
