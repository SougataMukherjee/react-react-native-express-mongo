export type ResourceData = {
  title: string;
  color?: string;
};
export interface Course {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  __v?: number;
}
