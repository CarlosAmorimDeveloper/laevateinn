import { IImage } from "../../../src/components/primitives/Image";

export interface IImageTicker extends IImage {
  borderBottomLeftRadiusFallback?: number;
  borderBottomRightRadiusFallback?: number;
  borderRadiusFallback?: number;
  borderTopLeftRadiusFallback?: number;
  borderTopRightRadiusFallback?: number;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  heightFallback?: number;
  src?: string;
  tickerFallback?: string | null;
  widthFallback?: number;
}
