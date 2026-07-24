import { ReactNode } from "react";

export interface BannerPageProps {
  alt?: string;
  children?: ReactNode;
  className?: string;
  contentPosition?: "LEFT" | "RIGHT";
  dataComponent?: string;
  dataTestId?: string;
  floatImageUrl?: string;
  imageUrl: string;
  imgLoading?: "eager" | "lazy";
}
