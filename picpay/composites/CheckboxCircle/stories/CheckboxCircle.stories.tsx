import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { CheckboxCircle, ICheckboxCircle } from "../CheckboxCircle";
import { CheckboxCircleState } from "../state";

export default {
  title: "Layout/PicPay/CheckboxCircle",
  component: CheckboxCircle,
  args: {
    value: "",
    onChange: () => {},
  },

  argTypes: {
    value: {
      table: {
        type: { summary: "string | number | readonly string[] | undefined" },
      },
    },
    onChange: {
      table: {
        type: {
          summary: "React.ChangeEventHandler<HTMLInputElement>",
        },
      },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>CheckboxCircle</Title>
          <Description>Exemplo de uso com useState</Description>
          <CheckboxCircleState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICheckboxCircle>;

const Template: ComponentStory<typeof CheckboxCircle> = (args) => (
  <CheckboxCircle {...args} />
);

export const Default = Template.bind({});
