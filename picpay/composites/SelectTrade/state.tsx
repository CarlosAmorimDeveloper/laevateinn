import { useState } from "react";
import { SelectTrade } from "./";

export function SelectTradeState({ loading, error, title, description }: any) {
  const [value, setValue] = useState(false);
  return (
    <SelectTrade
      valueCheck={value}
      onChangeCheck={(item) => setValue(item)}
      loading={loading}
      title="Limitada"
      description={description}
    />
  );
}
