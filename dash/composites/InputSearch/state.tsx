import { useState } from "react";
import { InputSearch } from "./InputSearch";

export function InputSearchState({ loading }: any) {
  const [text, setText] = useState("");
  return (
    <InputSearch
      value={text}
      onChange={(e) => setText(e.target.value)}
      hideClearButton={text.length > 0}
      onClearText={() => setText("")}
      loading={loading}
    />
  );
}
