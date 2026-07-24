import { Box } from "../../../src/components/primitives/Box";
import { TimeStepData } from "./data";
import { TimeStep } from "./TimeStep";

export function TimeStepState() {
  return (
    <Box>
      {TimeStepData.map((item, index) => (
        <TimeStep key={index} {...item} />
      ))}
    </Box>
  );
}
