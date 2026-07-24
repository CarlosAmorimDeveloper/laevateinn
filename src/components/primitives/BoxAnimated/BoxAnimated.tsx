import { motion } from "framer-motion";
import { IBoxAnimated } from "./types";
export * from "./types";

/**
 * BoxAnimated
 * @example
 *   <BoxAnimated/>
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function BoxAnimated({
  dataComponent = "BoxAnimated",
  dataTestId,
  ...props
}: IBoxAnimated) {
  return (
    <motion.div
      data-component={dataComponent}
      data-testid={dataTestId}
      {...props}
    />
  );
}
