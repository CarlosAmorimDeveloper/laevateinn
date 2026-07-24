import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { TextPercentVariation } from "../TextPercentVariation/TextPercentVariation";
import "./styles.less";
import { IAssetInformation } from "./types";
export * from "./types";
/**
 * AssetInformation
 * @example
 *   <AssetInformation
    loading={false}
    hasGain={false}
    hasTopBorder={false}
    hasBottomBorder={false}
    label="Mínima"
    value="R$ 36,04"
    />
 * @param hasBottomBorder atributo do tipo boolean.
 * @param hasGain atributo do tipo boolean.
 * @param hasTopBorder atributo do tipo boolean.
 * @param label atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param value atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function AssetInformation({
  className,
  dataComponent = "AssetInformation",
  hasBottomBorder,
  hasGain,
  hasTopBorder,
  label,
  loading = false,
  value,
  dataTestId,
}: IAssetInformation) {
  const inspectClassName = classNames(
    "AssetInformation-Picpay",
    { loading, hasTopBorder, hasBottomBorder },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton-label" />
            <Skeleton className="ds-skeleton-value" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Text className="ds-label">{Boolean(label) && label}</Text>
          {hasGain ? (
            <Box className="ds-percentage-wrapper">
              <TextPercentVariation
                percentageDayVariation={value}
                hasLeftIcon={false}
                loading={loading}
                className="ds-percentage"
              />
            </Box>
          ) : (
            <Text className="ds-value">{Boolean(value) && value}</Text>
          )}
        </Box>
      );
    },
    [dataComponent, dataTestId, hasGain, inspectClassName, label, value]
  );

  return renderContent(loading);
}
