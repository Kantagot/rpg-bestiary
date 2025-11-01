import { ElementChart } from './elements';
import type { Element } from './elements';

export interface DamageContext {
  base: number;
  atk: number;
  attackerElement: Element;
  defenderElement: Element;
}

export interface DamageStrategy {
  calc(ctx: DamageContext): number;
}

export class NormalDamage implements DamageStrategy {
  calc(ctx: DamageContext): number {
    const mult = ElementChart.multiplier(ctx.attackerElement, ctx.defenderElement);
    return Math.max(1, Math.round((ctx.base + ctx.atk) * mult));
  }
}

export class HighCritDamage implements DamageStrategy {
  calc(ctx: DamageContext): number {
    const mult = ElementChart.multiplier(ctx.attackerElement, ctx.defenderElement);
    const crit = Math.random() < 0.3 ? 1.8 : 1.0;
    return Math.max(1, Math.round((ctx.base + ctx.atk) * mult * crit));
  }
}
