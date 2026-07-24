import { InvestmentsStock } from "../../../Icons";
import {
  IInformativeInvestmentsCard,
  InformativeInvestmentsCard,
} from "../InformativeInvestmentsCard";
import { StateInformativeInvestmentsCard } from "../state";

import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/Institucional/InformativeInvestmentsCard",
  component: InformativeInvestmentsCard,
  args: {
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec sollicitudin tellus.",
    icon: InvestmentsStock,
    title: "Ações",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InformativeInvestmentsCard</Title>
          <Description>Exemplo InformativeInvestmentsCard</Description>
          <StateInformativeInvestmentsCard />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IInformativeInvestmentsCard>;

const Template: ComponentStory<typeof InformativeInvestmentsCard> = (args) => (
  <InformativeInvestmentsCard {...args} />
);

export const Default = Template.bind({});
