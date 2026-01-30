import { isInteger } from 'lodash-es'
import invariant from 'tiny-invariant'
import type { Inventory, Item } from './state'

export function inventoryAdd(
  inventory: Inventory,
  item: Item,
  count: number = 1,
): void {
  invariant(isInteger(count))
  invariant(count > 0)

  inventory[item] = (inventory[item] ?? 0) + count
}

export function inventorySub(
  inventory: Inventory,
  item: Item,
  count: number = 1,
): void {
  invariant(isInteger(count))
  invariant(count > 0)
  invariant((inventory[item] ?? 0) >= count)

  inventory[item]! -= count
  if (inventory[item]! <= 0) {
    delete inventory[item]
  }
}

export function inventoryCount(
  inventory: Inventory,
  item: Item,
): number {
  return inventory[item] ?? 0
}
