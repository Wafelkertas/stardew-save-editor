import type { Player } from "$types/save";

export type CoreEquipmentSlot = keyof Pick<
	Player,
	| "shirtItem"
	| "pantsItem"
	| "hat"
	| "leftRing"
	| "rightRing"
	| "boots"
	| "trinketItem"
>;

export type DynamicRingSlot = `${string}Ring` | `ring${number}`;

export type ParentIndex =
	| number
	| CoreEquipmentSlot
	| DynamicRingSlot;
