import type {
	CoreEquipmentSlot,
	DynamicRingSlot,
	ParentIndex,
} from "$lib/ItemParentIndex";

export const CORE_EQUIPMENT_SLOTS: CoreEquipmentSlot[] = [
	"hat",
	"shirtItem",
	"pantsItem",
	"boots",
	"leftRing",
	"rightRing",
	"trinketItem",
];

export const isRingSlot = (slot: ParentIndex): slot is DynamicRingSlot =>
	typeof slot === "string" &&
	(slot.endsWith("Ring") || /^ring\d+$/i.test(slot));

export function compareRingSlots(a: DynamicRingSlot, b: DynamicRingSlot): number {
	if (a === "leftRing") return -1;
	if (b === "leftRing") return 1;
	if (a === "rightRing") return -1;
	if (b === "rightRing") return 1;
	return a.localeCompare(b, undefined, { numeric: true });
}
