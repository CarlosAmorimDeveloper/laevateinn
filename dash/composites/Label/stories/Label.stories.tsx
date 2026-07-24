import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ILabel, Label } from "../Label";

export default {
  title: "Layout/Dash/Label",
  component: Label,
  args: {
    title: "Juliana Almeida Santos",
    description: "Não definido",
    fontSizeDescription: "1.05rem",
    loading: false,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Label</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ILabel>;

const Template: ComponentStory<typeof Label> = (args) => <Label {...args} />;

export const Default = Template.bind({});
