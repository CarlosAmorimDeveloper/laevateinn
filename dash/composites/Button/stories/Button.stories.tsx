import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Button, IButton } from "../Button";

export default {
  title: "Layout/Dash/Button",
  component: Button,
  args: {
    mode: "primary",
    children: "Button primary",
    href: "",
  },
  argTypes: {
    mode: {
      control: "select",
      options: ["primary", "secondary", "tertiary"],
    },
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Button</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<IButton>,
};

const Template: ComponentStory<typeof Button> = (args) => <Button {...args} />;

export const Default = Template.bind({});
