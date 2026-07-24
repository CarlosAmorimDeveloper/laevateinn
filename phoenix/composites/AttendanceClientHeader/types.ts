export interface IAttendanceClientHeader {
  attendanceTitle?: string;
  className?: string;
  dataComponent?: string;
  error?: string;
  hourTitle?: string;
  iconPointer?: JSX.Element | string | null;
  loading?: boolean;
  onClickPointer?: () => void;
  openingTitle?: string;
  problemTitle?: string;
  solutionTitle?: string;
  statusTitle?: string;
  typeTitle?: string;
  whatTitle?: string;
  dataTestId?: string;
}
