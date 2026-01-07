import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"


// used to safely merge or create conditional tailwind classes
// twMerge -> tailwind merge
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
