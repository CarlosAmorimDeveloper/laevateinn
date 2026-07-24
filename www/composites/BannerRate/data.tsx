import { Exchange, FlagArrowBr, IncomeTaxLion } from "@laevateinn/temple/liga";
import { ITariffSwiper } from "../TariffSwiper/TariffSwiper";

export const BannerRateData: ITariffSwiper[] = [
  {
    id: "0",
    icon: <Exchange.Web height={40} width={40} fill="#000" />,
    title: "Abertura de conta Liga",
    value: "25.000,00",
    isSmaller: false,
    region: "br",
  },
  {
    id: "1",
    icon: <IncomeTaxLion.Web fill="#000" height={40} width={40} />,
    title: "Custodia ativos Brazuca",
    value: "0,00",
    isSmaller: false,
    region: "us",
  },
  {
    id: "2",
    icon: <FlagArrowBr.Web fill="#000" height={32} width={32} />,
    title: "Saque conta Liga",
    value: "0,00",
    isSmaller: false,
    region: "br",
  },
];
