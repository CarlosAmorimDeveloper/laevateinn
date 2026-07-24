import classNames from "classnames";
import { IButtonReact } from "./types";
export * from "./types";

/**
 * ButtonReact
 * @example
 * <ButtonReact>
      Conteúdo dentro
  </ButtonReact>
 * @returns retorna um JSX.Element.
 */

export function ButtonReact({
  dataComponent = "ButtonReact",
  className,
  dataTestId,
  ...props
}: IButtonReact) {
  const inpectClassName = classNames(className);
  return (
    <button
      {...props}
      data-component={dataComponent}
      className={inpectClassName}
      data-testid={dataTestId}
    />
  );
}
