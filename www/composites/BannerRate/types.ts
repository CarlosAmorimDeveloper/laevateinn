import { ITariffSwiper } from "../TariffSwiper/TariffSwiper";

export interface IBannerRate {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  tariffCardData?: ITariffSwiper[];
  tariffIconMobile?: string;
  tariffIconWeb?: string;
}
