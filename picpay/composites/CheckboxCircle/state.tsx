import { useState } from "react";

import { Box } from "../../../src/components/primitives/Box";
import { CheckboxCircle } from "./CheckboxCircle";

export const CheckboxCircleState = () => {
  const [state, setState] = useState(false);

  return (
    <Box>
      <CheckboxCircle
        checked={state}
        onChange={(event) => {
          setState(event.target.checked);
        }}
      />
    </Box>
  );
};
