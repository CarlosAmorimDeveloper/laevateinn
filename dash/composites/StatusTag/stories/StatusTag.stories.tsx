import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IStatusTag, StatusTag } from "../StatusTag";

export default {
  title: "Layout/Dash/StatusTag",
  component: StatusTag,
  args: {
    name: "Ativo",
    status: "active",
    borderRadius: 12,
    paddingTop: 8,
    paddingRight: 16,
    paddingBottom: 8,
    paddingLeft: 16,
    loading: false,
    error: "",
  },
  argTypes: {
    status: {
      control: {
        type: "radio",
        options: [
          "active",
          "blocked",
          "canceled",
          "inative",
          "opened",
          "resolved",
          "in-progress",
        ],
      },
    },
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>StatusTag</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IStatusTag>;

const Template: ComponentStory<typeof StatusTag> = (args) => (
  <StatusTag {...args} />
);

export const Default = Template.bind({});
