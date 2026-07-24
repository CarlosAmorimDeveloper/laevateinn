import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  FinancialInformationItemWithOutImage,
  IFinancialInformationItemWithOutImage,
} from "../FinancialInformationItemWithOutImage";

export default {
  title: "Layout/PicPay/FinancialInformationItemWithOutImage",
  component: FinancialInformationItemWithOutImage,
  args: {
    loading: false,
    error: "",
    title: "Faturamento",
    value: "R$ 80,4 Mi",
    label: "fev 2022",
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
          <Title>FinancialInformationItemWithOutImage</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFinancialInformationItemWithOutImage>;

const Template: ComponentStory<typeof FinancialInformationItemWithOutImage> = (
  args
) => <FinancialInformationItemWithOutImage {...args} />;

export const Default = Template.bind({});
