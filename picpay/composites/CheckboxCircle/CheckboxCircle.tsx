import classNames from "classnames";
import React, { useState } from "react";
import "./styles.less";
import { ICheckboxCircle } from "./types";
export * from "./types";

/**
 * CheckboxCircle
 * @example
 *   <CheckboxCircle
      checked={state}
      onChange={setState}
    />
 * @param checked atributo do tipo boolean.
 * @param dataComponent atributo do tipo string.
 * @param onChange atributo do tipo function.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function CheckboxCircle({
  className,
  dataComponent = "CheckboxCircle",
  onChange,
  dataTestId,
  ...props
}: ICheckboxCircle) {
  const [checked, setChecked] = useState(false);
  const inspectClassName = classNames(
    "CheckboxCircle-Picpay",
    { checked },
    className
  );
  return (
    <div data-component={dataComponent} className={inspectClassName}>
      <div className="ds-container">
        <div className="ds-round">
          <input
            id="checkbox"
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
          <label htmlFor="checkbox" />
        </div>
      </div>
    </div>
  );
}
