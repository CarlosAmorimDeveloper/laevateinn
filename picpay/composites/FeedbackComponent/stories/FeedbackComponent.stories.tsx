import { FeedbackError } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { FeedbackComponent, IFeedbackComponent } from "../FeedbackComponent";

export default {
  title: "Layout/PicPay/FeedbackComponent",
  component: FeedbackComponent,
  args: {
    loading: false,
    width: 176,
    height: 143,
    icon: FeedbackError,
    title: "Opa! Essa experiência ainda não está disponível",
    subtitle:
      "O investimento pela Liga Invest está sendo liberado aos poucos para a nossa base. Vamos te avisar assim que estiver disponível pra você.",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FeedbackComponent</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFeedbackComponent>;

const Template: ComponentStory<typeof FeedbackComponent> = (args) => (
  <FeedbackComponent {...args} />
);

export const Default = Template.bind({});
