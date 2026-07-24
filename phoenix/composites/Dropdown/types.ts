import { DropdownProps } from "rsuite";

export interface IDropdown extends DropdownProps {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  filled?: boolean;
  label?: string;
  options?: IOptionsData[];
  placeholder?: string;
}

export interface IOptionsData {
  value: any;
  label: string;
}
