export type Element = 'fire' | 'ice' | 'dark' | 'holy' | 'neutral';

export class ElementChart {
  static multiplier(attacker: Element, defender: Element): number {
    if (attacker === 'fire' && defender === 'ice') return 1.5;
    if (attacker === 'holy' && defender === 'dark') return 1.5;
    if (attacker === 'dark' && defender === 'holy') return 1.5;
    if (attacker === 'ice' && defender === 'fire') return 0.75;
    return 1.0;
  }
}
