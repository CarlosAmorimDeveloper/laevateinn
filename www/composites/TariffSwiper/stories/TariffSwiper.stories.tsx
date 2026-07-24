import { ITariffSwiper, TariffSwiper } from "../TariffSwiper";

import { Exchange } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/Institucional/TariffSwiper",
  component: TariffSwiper,
  args: {
    loading: false,
    isSmaller: false,
    id: "0",
    title: "Custodia ativos Brazuca",
    value: "25.000,00",
    icon: <Exchange.Web fill="#000" height={32} width={32} />,
    region: "br",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
    icon: { control: { type: null } },
    region: { control: { type: "radio" } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TariffSwiper</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ITariffSwiper>;

const Template: ComponentStory<typeof TariffSwiper> = (args) => (
  <TariffSwiper {...args} />
);

export const Default = Template.bind({});
