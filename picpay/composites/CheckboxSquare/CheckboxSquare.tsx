import classNames from "classnames";
import React, { useState } from "react";
import "./styles.less";
import { ICheckboxSquare } from "./types";
export * from "./types";

/**
 * CheckboxSquare
 * @example
 *   <CheckboxSquare
      checked={state}
      onChange={setState}
    />
 * @param checked atributo do tipo boolean.
 * @param dataComponent atributo do tipo string.
 * @param onChange atributo do tipo function.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function CheckboxSquare({
  className,
  dataComponent = "CheckboxSquare",
  onChange,
  dataTestId,
  ...props
}: ICheckboxSquare) {
  const [checked, setChecked] = useState(false);
  const inspectClassName = classNames(
    "CheckboxSquare-Picpay",
    { checked },
    className
  );
  return (
    <div data-component={dataComponent} className={inspectClassName}>
      <div className="ds-container">
        <div className="ds-square">
          <input
            id="checkboxSquare"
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
          <label htmlFor="checkboxSquare" />
        </div>
      </div>
    </div>
  );
}
