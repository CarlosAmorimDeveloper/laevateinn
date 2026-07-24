import { ISkeleton } from "../../../src/components/primitives/Skeleton";

export interface IAssetDistributionCard {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  loading?: boolean;
  loadingProps?: ISkeleton;
  progress?: string | number;
  sensitiveInfo?: boolean;
  title?: string;
  value?: string;
}
