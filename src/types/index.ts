export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface CCIPhase {
  id: string;
  label: string;
  status: "upcoming" | "active" | "completed";
}

export const CCI_PHASES: CCIPhase[] = [
  { id: "entry", label: "Welcome", status: "upcoming" },
  { id: "role-models", label: "Role Models", status: "upcoming" },
  { id: "interests", label: "Interests", status: "upcoming" },
  { id: "story", label: "Favorite Story", status: "upcoming" },
  { id: "saying", label: "Favorite Saying", status: "upcoming" },
  { id: "memories", label: "Early Memories", status: "upcoming" },
  { id: "portrait", label: "Life Portrait", status: "upcoming" },
];
