import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Tariff, TariffBlack } from "../../../Icons";
import { ITariffText, TariffText } from "../TariffText";

export default {
  title: "Layout/Institucional/TariffText",
  component: TariffText,
  args: {
    loading: false,
    tariffIconMobile: Tariff,
    tariffIconWeb: TariffBlack,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TariffText</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ITariffText>;

const Template: ComponentStory<typeof TariffText> = (args) => (
  <TariffText {...args} />
);

export const Default = Template.bind({});
