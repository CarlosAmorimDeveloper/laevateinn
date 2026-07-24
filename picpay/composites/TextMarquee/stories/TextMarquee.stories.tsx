import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ITextMarquee, TextMarquee } from "../TextMarquee";

export default {
  title: "Layout/PicPay/TextMarquee",
  component: TextMarquee,
  args: {
    children:
      "Os Preços são de 15 minutos atrás. Abra a sua conta e aproveite o mercado em tempo real",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextMarquee</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextMarquee>;

const Template: ComponentStory<typeof TextMarquee> = (args) => (
  <TextMarquee {...args} />
);

export const Default = Template.bind({});
