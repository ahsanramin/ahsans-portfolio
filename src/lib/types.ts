export type Role = "admin" | "editor" | "member";
export interface Item { id: string; [key: string]: string | number | boolean | string[] | undefined; }
export interface Settings {
  name: string; headline: string; tagline: string; about: string; location: string; photo: string;
  email: string; phone: string; facebook: string; linkedin: string; instagram: string; github: string;
  availability: string; availabilityEnabled: string;
}
export interface Message { id: string; name: string; email: string; subject: string; body: string; read: boolean; createdAt: string; }
export interface DashboardUser { id: string; name: string; email: string; role: Role; image?: string | null; }
