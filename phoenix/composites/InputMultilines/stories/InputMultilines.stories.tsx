import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IInputMultilines, InputMultilines } from "..";

export default {
  title: "Layout/HomeBroker/InputMultilines",
  component: InputMultilines,
  args: {
    loading: false,
    error: "",
    column: 50,
    row: 10,
    label: "Observação",
    widthLoading: 365,
    heightLoading: 150,
    borderRadiusLoading: 10,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InputMultilines</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IInputMultilines>;

const Template: ComponentStory<typeof InputMultilines> = (args) => (
  <InputMultilines {...args} />
);

export const Default = Template.bind({});
