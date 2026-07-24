import { Close, SearchBottom } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { forwardRef, useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Input } from "../../../src/components/primitives/Input";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { ISearchBar } from "./types";
export * from "./types";

/**
 * SearchBar
 * @example
 *   <SearchBar
      value={text}
      onChange={(e) => setText(e.target.value)}
      hideClearButton={text.length > 0}
      onClearText={() => setText("")}
    />
 * @param loading atributo do tipo boolean.
 * @param onClearText atributo do tipo function.
 * @param hideClearButton atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export const SearchBar = forwardRef(
  (
    {
      loading = false,
      className,
      hideClearButton,
      onClearText,
      dataComponent = "SearchBar",
      dataTestId,
      ...props
    }: ISearchBar,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const inspectClassName = classNames(
      "SearchBar-Picpay",
      { loading },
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
            <SearchBottom.Web
              height={13}
              width={13}
              fill="#238662"
              className="ds-search-icon"
            />
            <Input className="ds-input" ref={ref} {...props} />
            {hideClearButton && (
              <Close.Web
                height={12}
                width={12}
                fill="#333333"
                className="ds-search-icon"
                onClick={onClearText}
              />
            )}
          </Box>
        );
      }
    }, [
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
