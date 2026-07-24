import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Text } from "../../../../src/components/primitives/Text";
import { ThreeCoins } from "../../../Icons";
import { ITariffCard, TariffCard } from "../TariffCard";

export default {
  title: "Layout/Institucional/TariffCard",
  component: TariffCard,
  args: {
    icon: ThreeCoins,
    titleChildren: (
      <>
        <Text>
          • Corretagem nas negociações na Bolsa Brazuca realizadas pelo app
        </Text>
        <Text>• Abertura de conta Liga</Text>
        <Text>• Custódia dos ativos Brazuca</Text>
        <Text>• Saque conta Liga </Text>
      </>
    ),
    taxChildren: (
      <Text>
        É <br />
        ZERO
      </Text>
    ),
  },
  argTypes: {
    taxChildren: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    titleChildren: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TariffCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITariffCard>;

const Template: ComponentStory<typeof TariffCard> = (args) => (
  <TariffCard {...args} />
);

export const Default = Template.bind({});
