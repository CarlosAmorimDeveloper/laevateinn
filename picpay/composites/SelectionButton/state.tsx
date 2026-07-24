import { useState } from "react";
import { SelectionButton } from "./SelectionButton";

export function SelectionButtonState({ loading, error }: any) {
  const [value, setValue] = useState(false);
  return (
    <SelectionButton
      title="Pessoa solteira"
      valueCheck={value}
      onChangeCheck={(item) => setValue(item)}
      loading={loading}
      error={error}
    />
  );
}
