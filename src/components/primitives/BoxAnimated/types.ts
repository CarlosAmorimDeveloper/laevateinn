import { HTMLMotionProps } from "framer-motion";

export interface IBoxAnimated extends HTMLMotionProps<"div"> {
  dataComponent?: string;
  dataTestId?: string;
}
