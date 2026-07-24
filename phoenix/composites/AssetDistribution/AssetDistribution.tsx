import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ProgressBar } from "../ProgressBar";
import "./styles.less";
import { IAssetDistribution } from "./types";
export * from "./types";

/**
 * AssetDistribution
 * @example
 *   <AssetDistribution
      loading={false}
      title="Ações"
      value="35"
     />
 * @param loading atributo do tipo boolean.
 * @param title atributo do tipo string.
 * @param value atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function AssetDistribution({
  className,
  dataComponent = "AssetDistribution",
  loading = false,
  title,
  value,
  dataTestId,
}: IAssetDistribution) {
  const inspectClassName = classNames(
    "AssetDistribution-Phoenix",
    { loading },
    className
  );
  const sensitiveInfoLabel = "--,--";
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Box className="ds-skeleton-box">
              <Skeleton className="ds-skeleton-title" />
              <Skeleton className="ds-skeleton-value" />
            </Box>
            <Skeleton className="ds-skeleton-progress-bar" />
          </Box>
        );
      }
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-title-asset">
            {Boolean(title) && <Text className="ds-title">{title}</Text>}
            {Boolean(value) ? (
              <Text className="ds-value">{value}</Text>
            ) : (
              <Text className="ds-value">{sensitiveInfoLabel}</Text>
            )}
          </Box>
          <Box className="ds-progress-bar">
            <ProgressBar value={value} barColor="#00cb00" />
          </Box>
        </Box>
      );
    },
    [dataComponent, dataTestId, inspectClassName, title, value]
  );

  return renderContent(loading);
}
