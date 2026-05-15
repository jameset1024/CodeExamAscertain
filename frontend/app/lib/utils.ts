import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function client_age( birthdate: string): number {
  const today = new Date();
  const birthDate = new Date(birthdate);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
  }
  return age;
}

export const client_last_visit = (visit_date: string): string => new Date(visit_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);