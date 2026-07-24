import { useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { FilterButtonListItemData } from "./data";
import { FilterButtonListItem } from "./FilterButtonListItem";

interface IFilterButtonListState {
  loading?: boolean;
  pointerColor?: string;
}

export function FilterButtonListState({
  loading,
  pointerColor,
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
            pointerColor={pointerColor}
          />
        </Box>
      ))}
    </Box>
  );
}
