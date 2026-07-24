import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { IAssetDistributionCard } from "./types";
export * from "./types";

/**
 * AssetDistributionCard
 * @example
 * <AssetDistributionCard
 * title = 'Ações'
 * value = {'35'}
 * progress = {35}
 * />
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function AssetDistributionCard({
  className,
  dataComponent = "AssetDistributionCard",
  loading = false,
  loadingProps,
  sensitiveInfo,
  title,
  value,
  progress,
  dataTestId,
}: IAssetDistributionCard): JSX.Element {
  const inspectClassName = classNames(
    "AssetDistributionCard-Picpay",
    className
  );

  const renderLoading = useCallback(() => {
    return (
      <Box className="ds-container" data-testid={dataTestId}>
        <Box className="ds-header">
          <Skeleton className="ds-loading-header" {...loadingProps} />
          <Skeleton className="ds-loading-header" {...loadingProps} />
        </Box>
        <Skeleton className="ds-loading-value" {...loadingProps} />
      </Box>
    );
  }, [dataTestId, loadingProps]);

  const renderHeaderContent = useCallback(
    (
      title?: string,
      value?: string,
      progress?: string | number,
      sensitiveInfo?: boolean
    ) => (
      <Box className="ds-container" data-testid={dataTestId}>
        <Box className="ds-header">
          <Text className="ds-title">{title}</Text>
          {sensitiveInfo ? (
            <SensitiveInfo
              maxWidth={40}
              className="ds-sensitive-info"
              data-testid="asset-distribution-card-sensitiveInfo"
            />
          ) : (
            <Text className="ds-value">{`${value}%`}</Text>
          )}
        </Box>
        <Box className="ds-index-container">
          <Box
            className="ds-index"
            style={{
              width: `${progress?.toString()}%`.replace("%%", "%"),
              maxWidth: "100%",
            }}
          />
        </Box>
      </Box>
    ),
    [dataTestId]
  );

  return (
    <Box data-component={dataComponent} className={inspectClassName}>
      {loading ? (
        renderLoading()
      ) : (
        <>{renderHeaderContent(title, value, progress, sensitiveInfo)}</>
      )}
    </Box>
  );
}
