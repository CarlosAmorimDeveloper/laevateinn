import { useState } from "react";
import { DrawerModal } from ".";
import { Box } from "../../../src/components/primitives/Box";
import { ButtonPrimary } from "../../composites/ButtonPrimary";

export function DrawerModalState({ loading, error, title }: any) {
  const [value, setValue] = useState(false);

  const handleOpenModal = () => setValue(true);
  const handleCloseModal = () => setValue(false);

  return (
    <Box>
      <ButtonPrimary onClick={handleOpenModal}>
        Trigger DrawerModal
      </ButtonPrimary>
      <DrawerModal
        onRequestClose={handleCloseModal}
        isOpen={value}
        contentLabel="Minimal Modal Example"
      >
        <ButtonPrimary onClick={handleCloseModal}>
          Close DrawerModal
        </ButtonPrimary>
      </DrawerModal>
    </Box>
  );
}
