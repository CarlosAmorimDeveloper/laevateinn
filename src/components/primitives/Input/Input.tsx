import classNames from "classnames";
import React, { forwardRef } from "react";
import { IInput } from "./types";
export * from "./types";

/**
 * Input
 * @example
 * <Input />
 * @returns retorna um JSX.Element.
 */

export const Input = forwardRef(
  (
    { dataComponent = "Input", className, dataTestId, ...props }: IInput,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const inspectClassName = classNames(className);
    return (
      <input
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        ref={ref}
        {...props}
      />
    );
  }
);
