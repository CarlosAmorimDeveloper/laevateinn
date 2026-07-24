import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ISkeleton, Skeleton } from "./";

export default {
  title: "Layout/Primitives/Skeleton",
  component: Skeleton,
  args: {
    width: 300,
    height: 30,
    borderRadius: 35,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Skeleton</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ISkeleton>;

const Template: ComponentStory<typeof Skeleton> = (args) => (
  <Skeleton {...args} />
);

export const Default = Template.bind({});
