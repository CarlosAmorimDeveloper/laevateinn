export interface IProgressBar {
  barColor?: string;
  className?: string;
  currentStep?: string;
  dataComponent?: string;
  dataTestId?: string;
  finishStep?: string;
  hasPercentage?: boolean;
  hasStep?: boolean;
  loading?: boolean;
  theme?: "light" | "dark";
  value?: string | number;
}
