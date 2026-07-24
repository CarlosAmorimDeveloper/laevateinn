import { CalendarOutline } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IInformsMarketItem, InformsMarketItem } from "..";

export default {
  title: "Layout/HomeBroker/InformsMarketItem",
  component: InformsMarketItem,
  args: {
    loading: false,
    day: "18",
    month: "abr",
    title: "",
    description: "Realização da Assembleia Geral Ordinária",
    descripitionFontWeight: 700,
    descripitionMarginBottom: 24,
    calendarIcon: <CalendarOutline.Web width={16} height={16} />,
    period: "",
    periodUndefined: "Horário indefinido",
    onShareClick: () => alert("Compartilhar em..."),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InformsMarketItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IInformsMarketItem>;

const Template: ComponentStory<typeof InformsMarketItem> = (args) => (
  <InformsMarketItem {...args} />
);

export const Default = Template.bind({});
