import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ITextDayVariation, TextDayVariation } from "..";

export default {
  title: "Layout/HomeBroker/TextDayVariation",
  component: TextDayVariation,
  args: {
    hasCurrencyIcon: false,
    currency: "br",
    loading: false,
    sensitiveInfo: false,
    hasIndicator: false,
    percentage: "-0,05",
    variation: "+0,35",
    value: "R$ 1,00",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextDayVariation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextDayVariation>;

const Template: ComponentStory<typeof TextDayVariation> = (args) => (
  <TextDayVariation {...args} />
);

export const Default = Template.bind({});
