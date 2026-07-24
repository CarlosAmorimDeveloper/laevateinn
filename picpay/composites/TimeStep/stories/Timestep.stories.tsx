import { ArrowRight } from "@laevateinn/temple/picpay";
import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { TimeStepState } from "../state";
import { ITimeStep, TimeStep } from "../TimeStep";

export default {
  title: "Layout/PicPay/TimeStep",
  component: TimeStep,
  args: {
    loading: false,
    connector: true,
    icon: <ArrowRight.Web fill="#333333" />,
    status: "opened",
    statusLabel: "Em aberto",
    label: "14h43 - 14/abr/2022",
    onClick: () => alert("Click"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TimeStep</Title>
          <Description>Exemplo de uso com map</Description>
          <TimeStepState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITimeStep>;

const Template: ComponentStory<typeof TimeStep> = (args) => (
  <TimeStep {...args} />
);

export const Default = Template.bind({});
