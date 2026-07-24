import classNames from "classnames";
import { useCallback, useEffect, useState } from "react";
import Modal from "react-modal";
import "./styles.less";
import { ICenterModal } from "./types";

export * from "./types";

/**
 * CenterModal
 * @example
 *   <CenterModal>
 *    <Box>CenterModal</Box>
 *   </CenterModal>
 * @returns retorna um JSX.Element.
 */

export function CenterModal({
  dataComponent = "CenterModal",
  className,
  dataTestId,
  ...props
}: ICenterModal) {
  const [animation, setAnimation] = useState("");
  const [showModal, setShowModal] = useState(false);
  const inspectClassName = classNames("CenterModal-Dash", animation, className);
  const overlayClassName = classNames("OverlayCenterModal-Dash", animation);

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
