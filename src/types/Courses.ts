export interface Course {
  id: number;
  title: string;
  instructor: string;
  language: string;
  description: string;
  price: string;
  overPrice?: string;
  status: "Live" | "Upcoming";
  startDate: string;
  batch?: string;
  trainingHours: string;
  image: string;
  route: string;
  highlights?: string[];
  objectives?: string[];
  stack?: string[];
}
