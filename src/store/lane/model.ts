export interface AssignLaneRequest {
  raceId: number;
  chickenId: string;
  signature?: string;
  deadline?: number;
  grecaptcha?: string
}
