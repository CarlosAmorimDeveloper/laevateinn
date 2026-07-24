import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ITextDayVariation } from "./types";

import { FilledPointer } from "@laevateinn/temple/picpay";
import { useCallback } from "react";
import { Image } from "../../../src/components/primitives/Image";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
export * from "./types";

/**
 * TextDayVariation
 * @example
 *   <TextDayVariation
 *    loading={false}
      percentage={"-0,05"}
      value={"R$ 1,00"}
 *   />
 * @returns retorna um JSX.Element.
 */
export function TextDayVariation({
  value,
  percentage,
  sensitiveInfo,
  loading,
  className,
  dataTestId,
}: ITextDayVariation) {
  const isNegative = percentage.includes("-");

  const inspectClassName = classNames(
    "TextDayVariation-Picpay",
    { isNegative: isNegative },
    className
  );

  const renderValue = useCallback(() => {
    if (sensitiveInfo) {
      return (
        <Box className="ds-sensitive-info-box">
          <SensitiveInfo maxWidth={70} />
        </Box>
      );
    }
    return <Text className="ds-price">{value}</Text>;
  }, [sensitiveInfo, value]);

  const renderArrow = useCallback(
    (isNegative: boolean) => {
      if (sensitiveInfo || loading) {
        return null;
      }

      if (isNegative) {
        return <Image src={FilledPointer.Down} height={16} width={16} />;
      }

      return <Image src={FilledPointer.Up} height={16} width={16} />;
    },
    [loading, sensitiveInfo]
  );

  const renderPercentage = useCallback(() => {
    if (sensitiveInfo) {
      return (
        <Box className="ds-sensitive-info-box">
          <SensitiveInfo
            className="ds-sensitive-info"
            maxWidth={90}
            backgroundColor={isNegative ? "#e62320" : "#238662"}
          />
        </Box>
      );
    }
    return <Text className="ds-percentage">{percentage}%</Text>;
  }, [isNegative, percentage, sensitiveInfo]);

  return (
    <Box className={inspectClassName} data-testid={dataTestId}>
      {loading ? (
        <Skeleton
          width={70}
          height={18}
          borderRadius={4}
          data-testid={dataTestId}
        />
      ) : (
        <>{renderValue()}</>
      )}
      <Box className="ds-percentage-container">
        {renderArrow(isNegative)}

        {loading ? (
          <Skeleton className="ds-loading-percentage" />
        ) : (
          <>{renderPercentage()}</>
        )}
      </Box>
    </Box>
  );
}
