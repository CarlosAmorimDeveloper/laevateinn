import { Score } from "../../../types/score";

export interface IScoreText {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  loading?: boolean;
  score?: Score;
  title?: string | null;
}
