import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { SwitchState } from "../state";
import { ISwitch, Switch } from "../Switch";

export default {
  title: "Layout/PicPay/Switch",
  component: Switch,
  args: {
    checked: true,
    onChange: () => {},
  },
  argTypes: {
    checked: {
      table: {
        type: { summary: "boolean" },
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
          <Title>Switch</Title>
          <Description>Exemplo de uso com useState</Description>
          <SwitchState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISwitch>;

const Template: ComponentStory<typeof Switch> = (args) => <Switch {...args} />;

export const Default = Template.bind({});
