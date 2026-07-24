import { useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Button } from "../Button";
import { CenterModal } from "./CenterModal";

export function CenterModalState({ loading, error, title }: any) {
  const [value, setValue] = useState(false);

  const handleOpenModal = () => setValue(true);
  const handleCloseModal = () => setValue(false);

  return (
    <Box>
      <Button mode="primary" onClick={handleOpenModal}>
        Trigger CenterModal
      </Button>
      <CenterModal
        onRequestClose={handleCloseModal}
        isOpen={value}
        contentLabel="Minimal Modal Example"
      >
        <Button mode="primary" onClick={handleCloseModal}>
          Close CenterModal
        </Button>
      </CenterModal>
    </Box>
  );
}
