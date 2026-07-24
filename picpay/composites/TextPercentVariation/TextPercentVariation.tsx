import { ArrowDown, ArrowUp, FilledPointer } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";

import React from "react";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ITextPercentVariation } from "./types";
export * from "./types";

/**
 * TextPercentVariation
 * @example
 *   <TextPercentVariation
      loading={false}
      hasLeftIcon={true}
      hasRightIcon={false}
      percentageDayVariation="+0,41%"
      iconType="arrow"
    />
 * @param loading atributo do tipo boolean.
 * @param percentageDayVariation atributo do tipo string.
 * @param hasLeftIcon atributo do tipo boolean.
 * @param hasRightIcon atributo do tipo boolean.
 * @param iconType atributo do tipo select. Valor default: 'arrow'.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function TextPercentVariation({
  dataComponent = "TextPercentVariation",
  loading = false,
  percentageDayVariation,
  hasLeftIcon,
  hasRightIcon,
  className,
  iconType = "arrow",
  region,
  dataTestId,
}: ITextPercentVariation) {
  const inspectClassName = classNames(
    "TextPercentVariation-Picpay",
    { hasLeftIcon, hasRightIcon, loading },
    className
  );

  const isNegative =
    percentageDayVariation && percentageDayVariation[0] === "-";

  const isUs = region === "us";

  const inspectPercentageClassName = classNames(
    "ds-percentage",
    {
      value: isNegative,
      us: region === "us",
    },
    className
  );

  const renderContent = useCallback(() => {
    const renderIconPositiveCheck =
      iconType === "arrow" ? (
        <Box className="ds-percent-variation-arrow-wrapper">
          <ArrowUp.Web
            fill={isUs ? "#486de8" : "#11C76F"}
            width={10}
            height={8}
          />
        </Box>
      ) : (
        <Box className="ds-percent-variation-pointer-wrapper">
          <Image src={FilledPointer.Up} height={16} width={16} />
        </Box>
      );

    const renderIconNegativeCheck =
      iconType === "arrow" ? (
        <Box className="ds-percent-variation-arrow-wrapper">
          <ArrowDown.Web fill="#941817" width={10} height={8} />
        </Box>
      ) : (
        <Box className="ds-percent-variation-pointer-wrapper">
          <Image src={FilledPointer.Down} height={16} width={16} />
        </Box>
      );

    const renderIcon = () => {
      if (isNegative) {
        return renderIconNegativeCheck;
      }
      return renderIconPositiveCheck;
    };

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
    }

    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
      >
        <Box className="ds-percentage-container">
          {hasLeftIcon && renderIcon()}
          <Text className={inspectPercentageClassName}>
            {Boolean(percentageDayVariation) && percentageDayVariation}
          </Text>
          {hasRightIcon && renderIcon()}
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    hasLeftIcon,
    hasRightIcon,
    iconType,
    inspectClassName,
    inspectPercentageClassName,
    isNegative,
    isUs,
    loading,
    percentageDayVariation,
  ]);
  return renderContent();
}
