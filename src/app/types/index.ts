
export type Topic = {
  id: number;
  name: string;
};

export interface User {
  id: string;
  role: "teacher" | "ai";
  name: string;
}
export type Model = {
  name: string;
  desc: string;
};

export type ChatMessage = {
  id: string;
  content: string;
  timestamp: Date;
  role: string;
};

export type Reference = {
  id: number;
  title: string;
  authors: string;
  journal?: string;
  year?: number;
  doi?: string;
  link?: string; // PDF ya da web link
};

export interface Module {
  id: string;
  name: string;
  objectives: string[];
  durationHours: number;
  references: Reference[];
}

export interface Curriculum {
  id: number;
  title: string;
  department: string;
  createdAt: Date;
  updatedAt: Date;
  modules: Module[];
}

export interface CurriculumChat {
  id: number;
  title: string;
  topic: Topic;
  createdAt: Date;
  updatedAt: Date;
  messages: ChatMessage[];
}