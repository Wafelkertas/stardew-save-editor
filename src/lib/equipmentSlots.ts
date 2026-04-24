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
	"trinketItem",
];

export const isRingSlot = (slot: ParentIndex): slot is DynamicRingSlot =>
	typeof slot === "string" &&
	(slot.endsWith("Ring") || /^ring\d+$/i.test(slot));

export function compareRingSlots(a: DynamicRingSlot, b: DynamicRingSlot): number {
	return a.localeCompare(b, undefined, { numeric: true });
}
