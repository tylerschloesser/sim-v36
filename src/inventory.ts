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
