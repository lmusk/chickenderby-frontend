export interface IRoadMap {
  id: string;
  order: number;
  link?: string;
  timeline: string;
  title: string;
  headline: string;
  summary?: string;
  isLocked: boolean;
  isDisabled?: boolean;
  imageUrl?: string;
  isNewTab: boolean;
  createdAt: Date;
  updatedAt: Date;
}
