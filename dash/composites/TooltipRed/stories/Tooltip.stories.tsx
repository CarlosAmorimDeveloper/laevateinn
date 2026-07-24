import { InfoCircle } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Text } from "../../../../src/components/primitives/Text";
import { ITooltipRed, TooltipRed } from "../TooltipRed";

export default {
  title: "Layout/Dash/TooltipRed",
  component: TooltipRed,
  args: {
    loading: false,
    direction: "right",
    content: <Text>O número de identificação está incompleto.</Text>,
    children: <InfoCircle.Web width={16} height={16} fill="#ff4429" />,
  },
  argTypes: {
    direction: {
      control: { type: "radio" },
      options: ["top", "right", "bottom", "left"],
    },
    children: {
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
          <Title>TooltipRed</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ITooltipRed>;

const Template: ComponentStory<typeof TooltipRed> = (args) => (
  <TooltipRed {...args} />
);

export const Default = Template.bind({});
