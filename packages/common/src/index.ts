export interface Color {
  id: number;
  name: string;
}

export interface UserColorPayload {
  id: number;
  selectedColors: string; // comma seperated string of color IDs
}
