import { Cashback } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ExtractItem, IExtractItem } from "../ExtractItem";

export default {
  title: "Layout/PicPay/ExtractItem",
  component: ExtractItem,
  args: {
    loading: false,
    region: "br",
    title: "Câmbio real pra dólar",
    label: "Total",
    date: "18h34",
    value: "+1.000.000,000",
    error: "",
    icon: <Cashback.Web height={25} width={25} fill="#000" />,
  },
  argTypes: {
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ExtractItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IExtractItem>;

const Template: ComponentStory<typeof ExtractItem> = (args) => (
  <ExtractItem {...args} />
);

export const Default = Template.bind({});
