import { useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Region } from "../../../types/region";
import { FilterButtonListItemData } from "./data";
import { FilterButtonListItem } from "./FilterButtonListItem";

interface IFilterButtonListState {
  loading?: boolean;
  region?: Region;
  type?: "thematic" | "default";
}

export function FilterButtonListState({
  loading,
  region,
  type,
}: IFilterButtonListState) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <Box style={{ display: "flex" }}>
      {FilterButtonListItemData.map((item, index) => (
        <Box style={{ marginRight: 10 }}>
          <FilterButtonListItem
            {...item}
            selected={index === currentIndex}
            title={item.title}
            onClick={() => setCurrentIndex(index)}
            loading={loading}
            region={region}
            type={type}
          />
        </Box>
      ))}
    </Box>
  );
}
