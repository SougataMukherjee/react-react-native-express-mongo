import { type JSX } from "react";
export interface ResourceCard {
  id: number;
  name: string;
  icon: JSX.Element | string;
  route: string;
}
