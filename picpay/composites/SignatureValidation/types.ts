export interface ISignatureValidation {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  loading?: boolean;
  status?: "approved" | "rejected" | "default";
  title: string | undefined | null;
}
