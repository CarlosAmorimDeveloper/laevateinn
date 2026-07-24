import { useState } from "react";

import { Box } from "../../../src/components/primitives/Box";
import { CheckboxSquare } from "./CheckboxSquare";

export const CheckboxSquareState = () => {
  const [state, setState] = useState(false);

  return (
    <Box>
      <CheckboxSquare
        checked={state}
        onChange={(event) => {
          setState(event.target.checked);
        }}
      />
    </Box>
  );
};
