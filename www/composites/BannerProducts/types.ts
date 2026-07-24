import { ReactNode } from "react";
export interface IBannerProducts {
  aheadIconMobile?: string;
  aheadIconWeb?: string;
  alt?: string;
  behindIconMobile?: string;
  behindIconWeb?: string;
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  imgLoading?: "eager" | "lazy";
  loading?: boolean;
}
