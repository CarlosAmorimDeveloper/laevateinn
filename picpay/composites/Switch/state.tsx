import { useState } from "react";

import { Switch } from ".";
import { Box } from "../../../src/components/primitives/Box";

export const SwitchState = () => {
  const [state, setState] = useState(false);

  return (
    <Box>
      <Switch
        checked={state}
        onChange={(event) => {
          setState(event.target.checked);
        }}
      />
    </Box>
  );
};
