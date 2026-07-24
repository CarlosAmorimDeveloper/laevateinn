import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { BoxAnimated } from "../../../src/components/primitives/BoxAnimated";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IProgressBar } from "./types";
export * from "./types";

/**
 * ProgressBar
 * @example
 *   <ProgressBar
      hasPercentage={true}
      loading={false}
      value={80}
      barColor="#238662"
     />

     <ProgressBar
      hasStep={true}
      value={10}
      currentStep= "10"
      finishStep= "100"
      loading={false}
      barColor="#238662"
     />
 * @param value atributo do tipo string ou number.
 * @param hasPercentage atributo do tipo boolean. ( Porcentagem )
 * @param hasStep atributo do tipo boolean. ( Passo a passo )
 * @param currentStep atributo do tipo string. ( Atual do passo a passo )
 * @param finishStep atributo do tipo string. ( Final do passo a passo )
 * @param barColor atributo do tipo string. ( Cor da barra )
 * @param theme atributo do tipo select. Valor default: 'light'.
 * @param loading atributo do tipo boolean.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ProgressBar({
  className,
  dataComponent = "ProgressBar",
  loading,
  theme = "light",
  barColor = "#238662",
  value,
  hasPercentage,
  hasStep,
  finishStep,
  currentStep,
  dataTestId,
}: IProgressBar) {
  const inpectClassName = classNames(
    "ProgressBar-Picpay",
    className,
    {
      loading,
    },
    theme
  );

  const checkValue =
    typeof value === "number" ? Math.round(value) : Math.round(Number(value));

  const valueProgress = checkValue > 100 ? 100 : checkValue;

  const renderContent = useCallback(
    (
      valueProgress: number,
      hasPercentage?: boolean,
      hasStep?: boolean,
      loading?: boolean
    ) => {
      if (loading) {
        return (
          <Box
            className={inpectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          className={inpectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Box className="ds-container">
            <BoxAnimated
              style={{ backgroundColor: barColor }}
              key="progress-bar"
              className="ds-progressLine"
              initial={{ width: 0 }}
              animate={{
                width: `${valueProgress.toString()}%`,
              }}
              transition={{ ease: "easeInOut" }}
            />
          </Box>
          {hasPercentage && (
            <Text className="ds-percentage">
              {String(Boolean(valueProgress) ? valueProgress : "0")}%
            </Text>
          )}
          {hasStep && (
            <Text className="ds-percentage">
              {String(Boolean(valueProgress) ? currentStep : "0")}/{finishStep}
            </Text>
          )}
        </Box>
      );
    },
    [
      barColor,
      currentStep,
      dataComponent,
      finishStep,
      inpectClassName,
      dataTestId,
    ]
  );

  return renderContent(valueProgress, hasPercentage, hasStep, loading);
}
