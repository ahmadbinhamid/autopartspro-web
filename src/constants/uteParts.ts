// src/constants/uteParts.ts
// Sample parts on the hero ute; prices and shelves are illustrative.
import type { UtePart } from "@/types/marketing";

const FITS = "Toyota Hilux, 2015 to 2020";

export const UTE_PARTS: UtePart[] = [
  { id: "tray", name: "Ute tub", fits: FITS, price: "$1,450", shelf: "Yard, row C", offset: [-64, 34] },
  { id: "tailLight", name: "Tail light, left", fits: FITS, price: "$120", shelf: "Aisle 2, bin 14", offset: [-70, 128] },
  { id: "rearDoor", name: "Rear door, right", fits: FITS, price: "$380", shelf: "Door rack 4", offset: [-18, 128] },
  { id: "frontDoor", name: "Front door, right", fits: FITS, price: "$420", shelf: "Door rack 4", offset: [18, 128] },
  { id: "engine", name: "2.8L diesel engine", fits: FITS, price: "$5,900", shelf: "Engine bay 1", offset: [-6, -122] },
  { id: "bonnet", name: "Bonnet", fits: FITS, price: "$350", shelf: "Panel rack 2", offset: [20, -196] },
  { id: "guard", name: "Front guard, right", fits: FITS, price: "$180", shelf: "Panel rack 1", offset: [48, 6] },
  { id: "headlight", name: "Headlight, right", fits: FITS, price: "$260", shelf: "Aisle 2, bin 11", offset: [96, -84] },
  { id: "bumper", name: "Front bumper", fits: FITS, price: "$290", shelf: "Panel rack 3", offset: [98, 40] },
  { id: "rearWheel", name: "Alloy wheel, 17 inch", fits: FITS, price: "$150", shelf: "Wheel stack 6", offset: [-52, 92] },
  { id: "frontWheel", name: "Alloy wheel, 17 inch", fits: FITS, price: "$150", shelf: "Wheel stack 6", offset: [34, 92] },
];

export const DEFAULT_UTE_PART = "engine";
