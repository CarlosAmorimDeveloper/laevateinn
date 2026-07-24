import ReactModal from "react-modal";

export interface IDrawerModal extends ReactModal.Props {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  drawerDirection?: "right" | "left";
}
