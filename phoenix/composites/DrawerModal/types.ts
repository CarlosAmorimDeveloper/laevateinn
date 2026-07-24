import ReactModal from "react-modal";

export interface IDrawerModal extends ReactModal.Props {
  dataComponent?: string;
  className?: string;
  dataTestId?: string;
}
