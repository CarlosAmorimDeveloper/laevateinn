import classNames from "classnames";
import { useCallback, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { ITooltipRed } from "./types";
export * from "./types";

/**
 * TooltipRed
 * @example
 *   <TooltipRed
      content={<Text>O número de identificação está incompleto.</Text>}
      direction="right"
      loading={false}
      children={<InfoCircle.Web width={16} height={16} fill="#ff4429" />}
     />
 * @param loading atributo do tipo boolean
 * @param children atributo do tipo ReactNode.
 * @param content atributo do tipo ReactNode.
 * @param direction atributo do tipo select.
 * @returns retorna um JSX.Element.
 */

export function TooltipRed({
  loading = false,
  className,
  dataComponent = "TooltipRed",
  children,
  content,
  direction,
  dataTestId,
}: ITooltipRed) {
  const inspectClassName = classNames(
    "TooltipRed-Dash",
    { loading },
    className
  );
  const [active, setActive] = useState(false);

  const renderContent = useCallback(
    (loading: boolean) => {
      const showTip = () => {
        setActive(true);
      };

      const hideTip = () => {
        setActive(false);
      };
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton width={172} height={64} borderRadius={16} />
          </Box>
        );
      }

      return (
        <Box
          className={inspectClassName}
          onMouseEnter={showTip}
          onMouseLeave={hideTip}
          data-testid={dataTestId}
        >
          <Box dataTestId={dataTestId} className="ds-tooltip-wrapper">
            {children}
            {active && (
              <Box className={`ds-tooltip-tip ${direction || "top"}`}>
                {content}
              </Box>
            )}
          </Box>
        </Box>
      );
    },
    [
      active,
      children,
      content,
      dataComponent,
      dataTestId,
      direction,
      inspectClassName,
    ]
  );

  return renderContent(loading);
}
