import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IInformCard, InformCard } from "..";

export default {
  title: "Layout/HomeBroker/InformCard",
  component: InformCard,
  args: {
    loading: false,
    iconInfo: true,
    title: "Atividades",
    activeDescription: "Ativos brazucas",
    activePress: () => alert("Click activePress"),
    activeValue: "12",
    orderDescription: "Ordens em aberto",
    orderPress: () => alert("Click orderPress"),
    orderValue: "3",
    saleOffDescription: "Lançamentos futuros",
    saleOffPress: () => alert("Click saleOffPress"),
    saleOffValue: "R$ 0,00",
    titleRight: "ver",
    activeInfo: () => alert("Click activeInfo"),
    error: "",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InformCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IInformCard>;

const Template: ComponentStory<typeof InformCard> = (args) => (
  <InformCard {...args} />
);

export const Default = Template.bind({});
