import { Item } from './items';

export class Inventory<T extends Item> {
  private items: Map<string, T> = new Map();
  add(item: T) { this.items.set(item.id, item); }
  remove(id: string) { this.items.delete(id); }
  list(): T[] { return [...this.items.values()]; }
}
