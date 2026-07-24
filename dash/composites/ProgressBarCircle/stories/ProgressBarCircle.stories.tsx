import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Box } from "../../../../src/components/primitives/Box";
import { IProgressBarCircle, ProgressBarCircle } from "../ProgressBarCircle";

export default {
  title: "Layout/Dash/ProgressBarCircle",
  component: ProgressBarCircle,
  args: {
    loading: false,
    percentage: 10,
    size: 80,
    strokeSize: 10,
    textSize: "1.05rem",
    error: "",
  },
  argTypes: {
    percentage: {
      control: {
        type: "radio",
        options: [0, 10, 50, 80, 100],
      },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ProgressBarCircle</Title>
          <Box />
          <ProgressBarCircle />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IProgressBarCircle>;

const Template: ComponentStory<typeof ProgressBarCircle> = (args) => (
  <ProgressBarCircle {...args} />
);

export const Default = Template.bind({});
