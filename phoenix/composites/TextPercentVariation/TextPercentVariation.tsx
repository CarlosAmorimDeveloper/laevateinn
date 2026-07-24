import { ArrowDownMonotalic, ArrowUpMonotalic } from "@laevateinn/temple/liga";
import { ArrowUp, FilledPointer } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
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
    "TextPercentVariation-Phoenix",
    { hasLeftIcon, hasRightIcon, loading },
    className
  );

  const isNegative =
    percentageDayVariation && percentageDayVariation[0] === "-";

  const inspectPercentageClassName = classNames(
    "ds-percentage-value",
    {
      value: isNegative,
      us: region === "us",
    },
    className
  );

  const renderContent = useCallback(() => {
    const iconPositiveTypeCheck =
      iconType === "arrow" ? (
        <ArrowUpMonotalic.Web
          fill="#007800"
          height={12}
          width={12}
          style={{ alignSelf: "center" }}
        />
      ) : (
        <Box className="ds-percent-positive-wrapper">
          <ArrowUp.Web fill="#007800" height={8} width={8} />
        </Box>
      );

    const iconNegativeTypeCheck =
      iconType === "arrow" ? (
        <ArrowDownMonotalic.Web
          fill="#8a1b08"
          height={12}
          width={12}
          style={{ alignSelf: "center" }}
        />
      ) : (
        <Image
          className="ds-percent-negative-wrapper"
          src={FilledPointer.Down}
          height={17}
          width={17}
        />
      );

    const renderIcon = () => {
      if (isNegative) {
        return iconNegativeTypeCheck;
      }
      return iconPositiveTypeCheck;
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
    loading,
    percentageDayVariation,
  ]);
  return renderContent();
}
