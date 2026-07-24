import { Edit, FeedbackInfo, FlagSquareUs } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ITradeResumeItem, TradeResumeItem } from "../TradeResumeItem";

export default {
  title: "Layout/PicPay/TradeResumeItem",
  component: TradeResumeItem,
  args: {
    loading: false,
    hasTopBorder: false,
    hasBottomBorder: false,
    isEditing: false,
    title: "R$ 0,00",
    label: "Taxa de corretagem",
    icon: <FeedbackInfo.Web fill="#486DE8" width={16} height={16} />,
    onClickIcon: () => alert("Click InfoCircleBright"),
    editIcon: <Edit.Web fill="#238662" width={20} height={20} />,
    onClickEdit: () => alert("Click EditGreen"),
    iconFlag: <FlagSquareUs.Web fill="#333333" width={23} height={23} />,
    error: "",
    href: "https://www.google.com",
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
          <Title>TradeResumeItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITradeResumeItem>;

const Template: ComponentStory<typeof TradeResumeItem> = (args) => (
  <TradeResumeItem {...args} />
);

export const Default = Template.bind({});
