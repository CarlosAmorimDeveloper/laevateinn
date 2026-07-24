import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { CheckboxSquare, ICheckboxSquare } from "../CheckboxSquare";
import { CheckboxSquareState } from "../state";

export default {
  title: "Layout/PicPay/CheckboxSquare",
  component: CheckboxSquare,
  args: {
    value: "",
    onChange: () => {},
  },
  argTypes: {
    value: {
      table: {
        type: { summary: "string | number | readonly string[]" },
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
          <Title>CheckboxSquare</Title>
          <Description>Exemplo de uso com useState</Description>
          <CheckboxSquareState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<ICheckboxSquare>,
};

const Template: ComponentStory<typeof CheckboxSquare> = (args) => (
  <CheckboxSquare {...args} />
);

export const Default = Template.bind({});
