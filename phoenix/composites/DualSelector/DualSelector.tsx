import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { ButtonReact } from "../../../src/components/primitives/ButtonReact/ButtonReact";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { IDualSelector } from "./types";
export * from "./types";

/**
 * DualSelector
 * @example
 *    <DualSelector loading={false}
        isOn={selected}
        leftText="U$"
        rightText="Qtd."
        onClick={() => setIsSelected(!selected)}
      />
 * @param isOn atributo do tipo boolean.
 * @param leftText atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @param onClick atributo do tipo function.
 * @param rightText atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function DualSelector({
  loading = false,
  className,
  dataComponent,
  onClick,
  isOn,
  leftText,
  rightText,
}: IDualSelector) {
  const inspectClassName = classNames(
    "DualSelector-Phoenix",
    { loading, isOn: isOn },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box data-component={dataComponent} className={inspectClassName}>
          <Skeleton className="ds-selector-skeleton" />
        </Box>
      );
    }

    return (
      <Box data-component={dataComponent} className={inspectClassName}>
        {Boolean(leftText) && (
          <ButtonReact
            className="ds-selector-left"
            onClick={() => onClick(true)}
          >
            {leftText}
          </ButtonReact>
        )}
        {Boolean(rightText) && (
          <ButtonReact
            className="ds-selector-right"
            onClick={() => onClick(false)}
          >
            {rightText}
          </ButtonReact>
        )}
      </Box>
    );
  }, [dataComponent, inspectClassName, leftText, loading, onClick, rightText]);

  return renderContent();
}
