import React from "react";
import { motion } from "framer-motion";
import { IImageAnimated } from "./types";
export * from "./types";

/**
 * ImageAnimated
 * @example
 *   <ImageAnimated src=''/>
 * @returns retorna um JSX.Element.
 */

export function ImageAnimated({
  dataComponent = "ImageAnimated",
  ...props
}: IImageAnimated) {
  return <motion.img data-component={dataComponent} {...props} />;
}
