export abstract class Item {
  public readonly id: string;
  public name: string;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }
}

export class Weapon extends Item {
  private _atk: number;

  constructor(id: string, name: string, atk: number) {
    super(id, name);
    if (atk < 0) throw new Error('atk must be >= 0');
    this._atk = atk;
  }

  get atk() { return this._atk; }

  set atk(v: number) {
    if (v < 0) throw new Error('atk must be >= 0');
    this._atk = v;
  }
}

export class Potion extends Item {
  public heal: number;

  constructor(id: string, name: string, heal: number) {
    super(id, name);
    this.heal = heal;
  }
}
