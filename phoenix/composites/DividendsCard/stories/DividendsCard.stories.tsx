import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { DividendsCard, IDividendsCard } from "../DividendsCard";

export default {
  title: "Layout/HomeBroker/DividendsCard",
  component: DividendsCard,
  args: {
    loading: false,
    iconInfo: true,
    iconCurrency: "br",
    error: "",
    title: "Próximos pagamentos",
    label: "Até agora você já recebeu:",
    value: "1.549,16",
    titleTicker: "Datas previstas",
    tickerDatePrimary: "22/02/22",
    tickerNamePrimary: "R$ 36,04",
    tickerDateSecundary: "15/06/22",
    tickerNameSecundary: "R$ 28,98",
    tickerDateTertiary: "09/08/22",
    tickerNameTertiary: "R$ 14,53",
    seeMoreLabel: "Ver mais",
    onClickInformation: () => alert("Click icon information"),
    onClickSeeMore: () => alert("Click ver mais"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>DividendsCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IDividendsCard>;

const Template: ComponentStory<typeof DividendsCard> = (args) => (
  <DividendsCard {...args} />
);

export const Default = Template.bind({});
