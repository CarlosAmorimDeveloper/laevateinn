import classNames from "classnames";
import { useCallback, useEffect, useState } from "react";
import Modal from "react-modal";
import "./styles.less";
import { IDrawerModal } from "./types";

export * from "./types";

/**
 * DrawerModal
 * @example
 *   <DrawerModal>
 *    <Box>DrawerModal</Box>
 *   </DrawerModal>
 * @returns retorna um JSX.Element.
 */

export function DrawerModal({
  dataComponent = "DrawerModal",
  className,
  dataTestId,
  drawerDirection = "right",
  ...props
}: IDrawerModal) {
  const [animation, setAnimation] = useState("");
  const [showModal, setShowModal] = useState(false);
  const inspectClassName = classNames(
    "DrawerModal-Picpay",
    { left: drawerDirection === "left" },
    animation,
    className
  );
  const overlayClassName = classNames("Overlay", animation);

  useEffect(() => {
    if (props.isOpen === false) {
      setAnimation("close");
    } else {
      setAnimation("");
    }
  }, [props.isOpen]);

  setTimeout(() => {
    if (props.isOpen === true) {
      setShowModal(true);
    }
  }, 300);

  const renderModal = useCallback(
    () => (
      <>
        {showModal && (
          <Modal
            data-component={dataComponent}
            className={inspectClassName}
            overlayClassName={overlayClassName}
            closeTimeoutMS={500}
            onAfterClose={() => {
              setAnimation("");
              setShowModal(false);
            }}
            style={{
              content: {
                overflowY: "auto",
              },
            }}
            data-testid={dataTestId}
            {...props}
          />
        )}
      </>
    ),
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      overlayClassName,
      props,
      showModal,
    ]
  );

  return renderModal();
}
