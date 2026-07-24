import {
  ArgsTable,
  Primary,
  Stories,
  Title as StorybookTitle,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ITitle, Title } from "../Title";

export default {
  title: "Layout/Dash/Title",
  component: Title,
  args: {
    title: "Contas Liga",
    alignChildren: "space-between",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <StorybookTitle>Title</StorybookTitle>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ITitle>;

const Template: ComponentStory<typeof Title> = (args) => <Title {...args} />;

export const Default = Template.bind({});
