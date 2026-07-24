import { useState } from "react";
import { DualSelector } from "./DualSelector";

export function DualSelectorState() {
  const [selected, setIsSelected] = useState(false);
  return (
    <DualSelector
      loading={false}
      isOn={selected}
      leftText="U$"
      rightText="Qtd."
      onClick={() => setIsSelected(!selected)}
    />
  );
}
