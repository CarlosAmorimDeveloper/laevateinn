import classNames from "classnames";
import React, { useState } from "react";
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
 * @returns retorna um JSX.Element.
 */

export function Switch({
  className,
  dataComponent = "Switch",
  onChange,
  dataTestId,
  ...props
}: ISwitch) {
  const [checked, setChecked] = useState(false);
  const inspectClassName = classNames("Switch-Picpay", { checked }, className);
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
}
