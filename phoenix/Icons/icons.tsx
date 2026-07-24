import classNames from "classnames";
import React, { useState } from "react";
import { IconsData } from "./data";
import "./styles.less";

export function Icon() {
  const [visible, setVisible] = useState<string | null>(null);
  const inspectClassName = classNames("Icon");

  function handleClick(value: string) {
    if (value === visible) {
      setVisible(null);
    } else {
      setVisible(value);
    }
  }

  return (
    <>
      {IconsData.map((item, index) => (
        <div className={inspectClassName}>
          <button
            className="ds-icon-title"
            onClick={() => handleClick(item.id)}
          >
            <h1>{item.title}</h1>
          </button>
          <div>
            {item.id === visible ? (
              <div className="ds-icon-item-container">
                {item.path.map((icon, index) => (
                  <div className="ds-icon-item">
                    <img alt={"teste"} src={icon} height={40} width={40} />
                    <h4 className="iconName">{item.iconName[index]}</h4>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </>
  );
}
