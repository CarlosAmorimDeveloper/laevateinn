import { ArgsTable, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IProgressBar, ProgressBar } from "../ProgressBar";

export default {
  title: "Layout/PicPay/ProgressBar",
  component: ProgressBar,
  args: {
    value: "",
    loading: false,
    theme: "light",
  },
  argTypes: {
    loading: {
      type: "boolean",
    },
    value: {
      options: ["10", "20", "30", "40", "50", "60", "70", "80", "90", "100"],
      control: {
        type: "radio",
      },
    },
    theme: {
      defaultValue: "light",
      options: ["light", "dark"],
      control: {
        type: "radio",
      },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ProgressBar</Title>
          <Stories includePrimary />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<IProgressBar>,
};

const Template: ComponentStory<typeof ProgressBar> = (args) => (
  <ProgressBar {...args} />
);
export const Percentage = Template.bind({});
Percentage.args = {
  hasPercentage: true,
};

export const Step = Template.bind({});
Step.args = {
  hasStep: true,
  currentStep: "10",
  finishStep: "100",
};
