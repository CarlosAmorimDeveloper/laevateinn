import {
  FlagSquareBr,
  FlagSquareUs,
  OpenFinance,
} from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IOverviewSelectItem } from "./types";
export * from "./types";

/**
 * OverviewSelectItem
 * @example
 *   <OverviewSelectItem
       loading={false}
       selected={false}
       title='Brazuca'
       type="br"
       onClick={() => {}}
    />
 * @param loading atributo do tipo boolean.
 * @param title atributo do tipo string.
 * @param selected atributo do tipo boolean.
 * @param type atributo do tipo select. Valores: 'br' | 'us' | 'all'. Default: 'br'.
 * @param onClick atributo do tipo MouseEventHandler.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function OverviewSelectItem({
  loading = false,
  title,
  dataComponent = "OverViewSelectItem",
  className,
  selected,
  onClick,
  type = "br",
  dataTestId,
}: IOverviewSelectItem) {
  const inspectClassName = classNames(
    "OverviewSelectItem-Picpay",
    { loading, selected },
    {
      br: type === "br",
      us: type === "us",
      all: type === "all",
    },
    className
  );

  const renderAll = React.useCallback((selected?: boolean) => {
    if (selected) {
      return <OpenFinance.Web fill="#238662" width={22} height={16} />;
    }
    return <OpenFinance.Web fill="#333333" width={22} height={16} />;
  }, []);

  const renderUs = React.useCallback((selected?: boolean) => {
    if (selected) {
      return <FlagSquareUs.Web fill="#486DE8" width={22} height={16} />;
    }
    return <FlagSquareUs.Web fill="#333333" width={22} height={16} />;
  }, []);

  const renderBr = React.useCallback((selected?: boolean) => {
    if (selected) {
      return <FlagSquareBr.Web fill="#238662" width={22} height={16} />;
    }
    return <FlagSquareBr.Web fill="#2E2E2E" width={22} height={16} />;
  }, []);

  const renderIcon = React.useCallback(
    (type?: "br" | "us" | "all", selected?: boolean) => {
      if (type === "all") return renderAll(selected);
      if (type === "us") return renderUs(selected);
      if (type === "br") return renderBr(selected);
    },
    [renderAll, renderBr, renderUs]
  );

  const renderContent = React.useCallback(
    (loading: boolean, selected?: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-overview-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          onClick={onClick}
          data-testid={dataTestId}
        >
          <Box className="ds-overview-wrapper">
            <Box className="ds-overview-content">
              <>{renderIcon(type, selected)}</>
              <Text className="ds-overview-title">
                {Boolean(title) && title}
              </Text>
            </Box>
          </Box>
          <Box className="ds-overview-selected-line" />
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      onClick,
      renderIcon,
      title,
      type,
    ]
  );

  return renderContent(loading, selected);
}
