import { Monster } from './monsters/Monster';

export function simulateTurn(a: Monster, b: Monster): string[] {
  const logs: string[] = [];
  if (a.isDead() || b.isDead()) {
    logs.push('Someone is already defeated.');
    return logs;
  }
  const d1 = a.attack(b);
  logs.push(`${a.getName()} hits ${b.getName()} for ${d1} → ${b.getHP()} HP left`);
  if (!b.isDead()) {
    const d2 = b.attack(a);
    logs.push(`${b.getName()} hits ${a.getName()} for ${d2} → ${a.getHP()} HP left`);
  } else {
    logs.push(`${b.getName()} is defeated!`);
  }
  return logs;
}
