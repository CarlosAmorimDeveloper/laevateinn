import React, { useState } from "react";

import { Box } from "../../../src/components/primitives/Box";
import { TrandingBookData } from "./data";
import { TradingBook } from "./TradingBook";

export const TradingBookState = () => {
  const [tradings] = useState<any>(TrandingBookData);
  const [selected, setSelected] = useState<any>({
    bookForce: {
      buyPercentage: 0.42717187080611974,
      sellPercentage: 0.5728281291938803,
    },
  });

  React.useEffect(() => {
    setTimeout(() => setSelected(tradings[1]), 1000);
    setTimeout(() => setSelected(tradings[2]), 2000);
    setTimeout(() => setSelected(tradings[0]), 3000);
    setTimeout(() => setSelected(tradings[1]), 4000);
    setTimeout(() => setSelected(tradings[2]), 5000);
    setTimeout(() => setSelected(tradings[0]), 6000);
    setTimeout(() => setSelected(tradings[2]), 7000);
    setTimeout(() => setSelected(tradings[1]), 8000);
    setTimeout(() => setSelected(tradings[0]), 9000);
    setTimeout(() => setSelected(tradings[2]), 10000);
  }, [tradings]);

  return (
    <Box>
      <TradingBook
        loading={false}
        bookForce={{ ...selected.bookForce }}
        leftLabel="Venda"
        rightLabel="Compra"
      />
    </Box>
  );
};
