export type RoleName = "Author" | "Editor" | "Subscriber" | "Administrator";

export interface User {
  id: number;
  name: string;
  email: string;
  roles: RoleName[];
}
