import classNames from "classnames";
import React, { forwardRef, useCallback, useState } from "react";
import { Input } from "../../../src/components/primitives/Input";
import "./styles.less";
import { IInputText } from "./types";
export * from "./types";

/**
 * InputText
 * @example
 * <InputText />
 * Legado do projeto picpay.ligainvest.com.br
 * @returns retorna um JSX.Element.
 */

export const InputText = forwardRef(
  (
    {
      className,
      placeholder,
      value,
      type = "text",
      dataComponent = "InputText",
      dataTestId,
      ...props
    }: IInputText,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [withText, setWithText] = useState(Boolean(value));
    const inspectClassName = classNames(
      "InputText-Picpay",
      { isFocused, withText, withPlaceholder: placeholder },
      className
    );

    const renderContent = useCallback(() => {
      return (
        <div className={inspectClassName}>
          {placeholder && <span className="placeholder">{placeholder}</span>}
          <Input
            ref={ref}
            type={type}
            value={value}
            data-component={dataComponent}
            data-testid={dataTestId}
            {...props}
            onChange={(event) => {
              setWithText(Boolean(event.target.value));
              if (props?.onChange) {
                props.onChange(event);
              }
            }}
            onFocus={(event) => {
              setWithText(Boolean(event.target.value));
              setIsFocused(true);
              if (props?.onFocus) {
                props.onFocus(event);
              }
            }}
            onBlur={(event) => {
              setWithText(Boolean(event.target.value));
              setIsFocused(false);
              if (props?.onFocus) {
                props.onFocus(event);
              }
            }}
          />
        </div>
      );
    }, [
      dataComponent,
      dataTestId,
      inspectClassName,
      placeholder,
      props,
      ref,
      type,
      value,
    ]);

    return renderContent();
  }
);
