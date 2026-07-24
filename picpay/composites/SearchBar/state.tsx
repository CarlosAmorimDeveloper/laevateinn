import React, { useState } from "react";
import { SearchBar } from "./SearchBar";

export function SearchBarState({ loading }: any) {
  const [text, setText] = useState("");
  return (
    <SearchBar
      value={text}
      onChange={(e) => setText(e.target.value)}
      hideClearButton={text.length > 0}
      onClearText={() => setText("")}
      loading={loading}
    />
  );
}
