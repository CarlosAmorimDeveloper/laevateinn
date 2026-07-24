import React from "react";
import { IText } from "./types";
export * from "./types";

/**
 * Text
 * @example
 *   <Text>Text</Text>
 * @returns retorna um JSX.Element.
 */

export function Text({ dataComponent = "Text", dataTestId, ...props }: IText) {
  return (
    <p data-component={dataComponent} data-testid={dataTestId} {...props} />
  );
}
