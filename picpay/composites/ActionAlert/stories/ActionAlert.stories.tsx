import { FeedbackWarning } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ActionAlert, IActionAlert } from "../ActionAlert";

export default {
  title: "Layout/PicPay/ActionAlert",
  component: ActionAlert,
  args: {
    loading: false,
    title: "Essa é uma operação de risco",
    titleAlign: "center",
    titleDecoration: "underline",
    titleFontSize: 14,
    titleWeight: "700",
    iconAlign: "center",
    iconAction: <FeedbackWarning.Web fill="#F7B228" height={16} width={16} />,
  },

  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActionAlert</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActionAlert>;

const Template: ComponentStory<typeof ActionAlert> = (args) => (
  <ActionAlert {...args} />
);

export const Default = Template.bind({});
