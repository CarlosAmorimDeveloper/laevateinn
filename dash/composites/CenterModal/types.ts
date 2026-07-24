import ReactModal from "react-modal";

export interface ICenterModal extends ReactModal.Props {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
}
