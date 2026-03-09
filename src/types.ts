export interface Socials {
  telegram?: string;
  instagram?: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  quote: string;
  imageUrl: string;
  hobbies: string[];
  socials: Socials;
}

export interface ClassRoom {
  id: string;
  name: string;
  description: string;
  students: Student[];
  createdBy: string;
}

export interface User {
  username: string;
  name: string;
  classId?: string;
}
