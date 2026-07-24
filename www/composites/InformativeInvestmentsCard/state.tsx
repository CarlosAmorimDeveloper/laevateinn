import { Box } from "../../../src/components/primitives/Box";
import {
  InvestmentsBDR,
  InvestmentsETF,
  InvestmentsFuture,
  InvestmentsOptions,
  InvestmentsRealEstate,
  InvestmentsStock,
} from "../../Icons";
import { InformativeInvestmentsCard } from "./InformativeInvestmentsCard";

const data = [
  {
    id: "1",
    title: "Ações",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsStock,
  },
  {
    id: "2",
    title: "BDR",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsBDR,
  },
  {
    id: "3",
    title: "Fundos Imobiliários",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsRealEstate,
  },
  {
    id: "4",
    title: "ETF",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsETF,
  },
  {
    id: "5",
    title: "Futuros",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsFuture,
  },
  {
    id: "6",
    title: "Opções",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsOptions,
  },
];

export function StateInformativeInvestmentsCard() {
  return (
    <Box
      style={{
        gap: 10,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr)",
      }}
    >
      {data.map((item) => (
        <Box style={{ gap: 10 }}>
          <InformativeInvestmentsCard
            description={item.description}
            icon={item.icon}
            title={item.title}
          />
        </Box>
      ))}
    </Box>
  );
}
