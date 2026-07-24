import classNames from "classnames";
import React from "react";
import { IButton } from "./types";
export * from "./types";

/**
 * Button
 * @example
 * <Button>
      Conteúdo dentro
  </Button>
 * @returns retorna um JSX.Element.
 */

export function Button({
  dataComponent = "Button",
  className,
  ...props
}: IButton) {
  const inpectClassName = classNames(className);
  return (
    <button
      {...props}
      data-component={dataComponent}
      className={inpectClassName}
    />
  );
}
