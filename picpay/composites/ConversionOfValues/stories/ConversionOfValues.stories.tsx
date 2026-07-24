import {
  ArrowRight,
  FlagSquareBr,
  FlagSquareUs,
} from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ConversionOfValues, IConversionOfValues } from "../ConversionOfValues";

export default {
  title: "Layout/PicPay/ConversionOfValues",
  component: ConversionOfValues,
  args: {
    loading: false,
    iconCenter: <ArrowRight.Web height={16} width={16} fill="#238662" />,
    iconLeft: <FlagSquareBr.Web height={24} width={24} fill="#238662" />,
    iconRight: <FlagSquareUs.Web height={24} width={24} fill="#238662" />,
    countryLeft: "BRL",
    coinLeft: "Real",
    countryRight: "USD",
    coinRight: "Dólar",
    href: "https://www.google.com.br",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    iconCenter: { control: { type: null } },
    iconLeft: { control: { type: null } },
    iconRight: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ConversionOfValues</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IConversionOfValues>;

const Template: ComponentStory<typeof ConversionOfValues> = (args) => (
  <ConversionOfValues {...args} />
);

export const Default = Template.bind({});
