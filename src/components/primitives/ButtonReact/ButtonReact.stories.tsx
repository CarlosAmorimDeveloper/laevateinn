import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ButtonReact, IButtonReact } from "./ButtonReact";

export default {
  title: "Layout/Primitives/ButtonReact",
  component: ButtonReact,
  args: {
    children: "ButtonReact",
  },
  argTypes: {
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
          <Title>ButtonReact</Title>
          <ButtonReact />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonReact>;

const Template: ComponentStory<typeof ButtonReact> = (args) => (
  <ButtonReact {...args} />
);

export const Default = Template.bind({});
