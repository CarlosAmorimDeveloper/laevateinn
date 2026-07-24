import { HTMLMotionProps } from "framer-motion";

export interface IImageAnimated extends HTMLMotionProps<"img"> {
  dataComponent?: string;
}
