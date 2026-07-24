import { IBox } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *   <Box />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */
export function Box({ dataComponent = "Box", dataTestId, ...props }: IBox) {
  return (
    <div data-component={dataComponent} data-testid={dataTestId} {...props} />
  );
}
