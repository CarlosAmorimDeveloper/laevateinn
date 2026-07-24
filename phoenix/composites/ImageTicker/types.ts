import { IImage } from "../../../src/components/primitives/Image";

export interface IImageTicker extends IImage {
  dataComponent?: string;
  borderBottomLeftRadiusFallback?: number;
  borderBottomRightRadiusFallback?: number;
  borderRadiusFallback?: number;
  borderTopLeftRadiusFallback?: number;
  borderTopRightRadiusFallback?: number;
  heightFallback?: number;
  src?: string;
  tickerFallback?: string | null;
  widthFallback?: number;
  className?: string;
  height?: string | number;
  width?: string | number;
}
