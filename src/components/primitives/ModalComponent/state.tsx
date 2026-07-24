import { useState } from "react";
import { Button } from "../../../../dash/composites/Button";
import { Box } from "../../primitives/Box";
import { ModalComponent } from "./ModalComponent";

export function ModalComponentState({ loading, error, title }: any) {
  const [value, setValue] = useState(false);

  const handleOpenModal = () => setValue(true);
  const handleCloseModal = () => setValue(false);

  return (
    <Box>
      <Button mode="primary" onClick={handleOpenModal}>
        Trigger Modal
      </Button>
      <ModalComponent
        onRequestClose={handleCloseModal}
        isOpen={value}
        contentLabel="Minimal Modal Example"
      >
        <Box
          style={{
            flexDirection: "column",
            display: "flex",
          }}
        >
          <Button mode="primary" onClick={handleCloseModal}>
            Close Modal
          </Button>
          <Box style={{ height: 80 }} />
        </Box>
      </ModalComponent>
    </Box>
  );
}
