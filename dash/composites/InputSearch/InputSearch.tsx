import { Search } from "@laevateinn/temple/liga";
import classNames from "classnames";
import React, { forwardRef, useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Input } from "../../../src/components/primitives/Input";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { IInputSearch } from "./types";
export * from "./types";

/**
 * InputSearch
 * @example
 *   <InputSearch
      value={text}
      onChange={(e) => setText(e.target.value)}
      hideClearButton={text.length > 0}
      onClearText={() => setText("")}
      color= "black"
    />
 * @param color atributo do tipo selected. ( "white" | "black" )
 * @param onClearText atributo do tipo function.
 * @param hideClearButton atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export const InputSearch = forwardRef(
  (
    {
      loading = false,
      className,
      hideClearButton,
      onClearText,
      dataComponent = "InputSearch",
      color = "black",
      dataTestId,
      ...props
    }: IInputSearch,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const inspectClassName = classNames(
      "InputSearch-Dash",
      { loading, inputWhite: color === "white" },
      className
    );

    const renderContent = useCallback(() => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      } else {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Search.Web
              fill={color}
              height={16}
              width={16}
              className="ds-search-icon"
            />
            <Input className="ds-input" ref={ref} {...props} />
            {hideClearButton && (
              <Search.Web
                fill={color}
                height={16}
                width={16}
                className="ds-search-icon"
                onClick={onClearText}
              />
            )}
          </Box>
        );
      }
    }, [
      color,
      dataComponent,
      dataTestId,
      hideClearButton,
      inspectClassName,
      loading,
      onClearText,
      props,
      ref,
    ]);

    return renderContent();
  }
);
