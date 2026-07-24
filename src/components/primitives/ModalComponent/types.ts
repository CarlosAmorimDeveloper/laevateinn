import ReactModal from "react-modal";

export interface IModalComponent extends ReactModal.Props {
  dataComponent?: string;
  className?: string;
  dataTestId?: string;
}
