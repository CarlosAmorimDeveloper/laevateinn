import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";

import "./styles.less";
import { IProgressBarCircle } from "./types";
export * from "./types";

/**
 * ProgressBarCircle
 * @example
 *   <ProgressBarCircle
      loading=false
      percentage=10
      size=80
      strokeSize=10
      textSize="1.05rem"
      error=""
    />
 * @param error atributo do tipo string. Valor padrão: ''.
 * @param loading atributo do tipo boolean
 * @param percentage atributo do tipo string ou number.
 * @param size atributo do tipo number.
 * @param strokeSize atributo do tipo number.
 * @param textSize atributo do tipo string ou number.
 * @returns retorna um JSX.Element.
 */

export function ProgressBarCircle({
  className,
  dataComponent = "ProgressBarCircle",
  error = "",
  loading = false,
  percentage = 0,
  size = 80,
  strokeSize = 10,
  textSize,
  dataTestId,
}: IProgressBarCircle) {
  const inspectClassName = classNames(
    "ProgressBarCircle-Dash",
    { loading },
    className
  );

  const checkValue =
    typeof percentage === "number"
      ? Math.round(percentage)
      : Math.round(Number(percentage));

  const valueProgress =
    checkValue > 100 ? 100 : checkValue && checkValue < 0 ? 0 : checkValue;

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      const CircularProgressBar = () => {
        const sqSize = size;
        const strokeWidth = strokeSize;
        const radius = (sqSize - strokeWidth) / 2;
        const viewBox = `0 0 ${sqSize} ${sqSize}`;
        const dashArray = radius * Math.PI * 2;
        const dashOffset = dashArray - (dashArray * valueProgress) / 100;

        return (
          <svg
            width={sqSize}
            height={sqSize}
            viewBox={viewBox}
            data-component={dataComponent}
            className={inspectClassName}
          >
            <circle
              className="ds-circle-background"
              cx={sqSize / 2}
              cy={sqSize / 2}
              r={radius}
              strokeWidth={strokeWidth}
            />
            <circle
              className="ds-circle-progress"
              cx={sqSize / 2}
              cy={sqSize / 2}
              r={radius}
              strokeWidth={strokeWidth}
              transform={`rotate(-90 ${sqSize / 2} ${sqSize / 2})`}
              style={{
                strokeDasharray: dashArray,
                strokeDashoffset: dashOffset,
              }}
            />
            <text
              className="ds-circle-text"
              x="50%"
              y="50%"
              dy=".3em"
              textAnchor="middle"
              style={{ fontSize: textSize }}
            >
              {String(Boolean(valueProgress) ? valueProgress : "0")}%
            </text>
          </svg>
        );
      };

      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-progress-circle-skeleton" />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return <CircularProgressBar data-testid={dataTestId} />;
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      size,
      strokeSize,
      textSize,
      valueProgress,
    ]
  );

  return renderContent(error, loading);
}
