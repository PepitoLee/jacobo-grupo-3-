export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

// Motion Context Type
export type MotionType = 'fluid' | 'sharp' | 'heavy';