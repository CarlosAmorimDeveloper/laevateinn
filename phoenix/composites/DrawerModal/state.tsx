import { useState } from "react";
import { Button } from "../../../dash/composites/Button";
import { Box } from "../../../src/components/primitives/Box";
import { DrawerModal } from "./DrawerModal";

export function DrawerModalState({ loading, error, title }: any) {
  const [value, setValue] = useState(false);

  const handleOpenModal = () => setValue(true);
  const handleCloseModal = () => setValue(false);

  return (
    <Box>
      <Button mode="primary" onClick={handleOpenModal}>
        Trigger DrawerModal
      </Button>
      <DrawerModal
        onRequestClose={handleCloseModal}
        isOpen={value}
        contentLabel="Minimal Modal Example"
      >
        <Button mode="primary" onClick={handleCloseModal}>
          Close DrawerModal
        </Button>
      </DrawerModal>
    </Box>
  );
}
