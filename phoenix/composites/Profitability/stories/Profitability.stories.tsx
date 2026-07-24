import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IProfitability, Profitability } from "..";

export default {
  title: "Layout/HomeBroker/Profitability",
  component: Profitability,
  args: {
    loading: false,
    sensitiveInfoVisible: false,
    onBlur: false,
    value: "70",
    percentage: "0.03%",
    period: "Hoje",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Profitability</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IProfitability>;

const Template: ComponentStory<typeof Profitability> = (args) => (
  <Profitability {...args} />
);

export const Default = Template.bind({});
