import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { FixedIncomeItem } from "../";
import { FixedIncomeItemProps } from "../../../../types/FixedIncomeItem";

export default {
  title: "Layout/Picpay/FixedIncomeItem",
  component: FixedIncomeItem,
  args: {
    loading: false,
    error: "",
    tabButtons: ["Prefixado jun/2032", "FGC", "Fitch - AAA"],
    title: "CDB Banco Original",
    description: "Pagamento semestral",
    subDescription: "Em aberto",
    subDescriptionColor: "#486DE8",
    subDescriptionSize: 12,
    minimumValueTitle: "Valor mínimo",
    minimumValue: "R$ 2.655,31",
    profitabilityTitle: "Rentabilidade ao ano",
    profitabilityPercentage: "IPCA + 50,95%",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    onClickCard: { control: { type: null } },
    onClickInfo: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FixedIncomeItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<FixedIncomeItemProps>;

const Template: ComponentStory<typeof FixedIncomeItem> = (args) => (
  <FixedIncomeItem {...args} />
);

export const Default = Template.bind({});
