import { useState } from "react";
import { Dropdown, IDropdown } from ".";
import { CardShadow } from "../CardShadow";
import { StatusData } from "./mock";

export function DropdownState({ filled, disabled }: IDropdown) {
  const [select, setSelect] = useState("Selecione");

  return (
    <CardShadow>
      <Dropdown
        filled={filled}
        disabled={disabled}
        options={StatusData}
        placeholder={select}
        label={"Status"}
        onSelect={(eventKey, event) => setSelect(eventKey)}
      />
    </CardShadow>
  );
}
