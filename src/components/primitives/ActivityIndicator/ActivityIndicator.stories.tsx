import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ActivityIndicator, IActivityIndicator } from ".";

export default {
  title: "Layout/Primitives/ActivityIndicator",
  component: ActivityIndicator,
  args: {
    fill: "#000",
    style: { width: 35, height: 35 },
  },
  argTypes: {
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActivityIndicator</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IActivityIndicator>;

const Template: ComponentStory<typeof ActivityIndicator> = (args) => (
  <ActivityIndicator {...args} />
);

export const Default = Template.bind({});
