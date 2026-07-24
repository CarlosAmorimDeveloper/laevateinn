import classNames from "classnames";
import { useCallback, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ISwitch } from "./types";
export * from "./types";

/**
 * Switch
 * @example
 *   <Switch
      checked={state}
      onChange={setState}
    />
 * @param checked atributo do tipo boolean.
 * @param dataComponent atributo do tipo string.
 * @param onChange atributo do tipo function.
 * @param loading atributo do tipo boolean.
 * @param error atributo do tipo error.
 * @returns retorna um JSX.Element.
 */

export function Switch({
  className,
  dataComponent = "Switch",
  error,
  loading = false,
  onChange,
  dataTestId,
  ...props
}: ISwitch) {
  const [checked, setChecked] = useState(false);
  const inspectClassName = classNames("Switch-Phoenix", { checked }, className);
  const renderContent = useCallback(
    (error?: string | null, loading?: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <div data-component={dataComponent} className={inspectClassName}>
          <label className="switch">
            <input
              type="checkbox"
              data-testid={dataTestId}
              onChange={(event) => {
                setChecked(event.target.checked);
                if (onChange) {
                  onChange(event);
                }
              }}
              {...props}
            />
            <span className="slider round"></span>
          </label>
        </div>
      );
    },
    [dataComponent, dataTestId, inspectClassName, onChange, props]
  );

  return renderContent(error, loading);
}
