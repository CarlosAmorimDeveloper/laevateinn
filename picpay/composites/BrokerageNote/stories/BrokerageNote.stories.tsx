import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { BrokerageNote, IBrokerageNote } from "../BrokerageNote";

export default {
  title: "Layout/PicPay/BrokerageNote",
  component: BrokerageNote,
  args: {
    loading: false,
    descriptionDate: "21/11",
    hrefDownload: "https://www.google.com.br",
    hrefView: "https://www.google.com.br",
    // hrefMail: "https://www.google.com.br",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    descriptionDate: { control: "text" },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BrokerageNote</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBrokerageNote>;

const Template: ComponentStory<typeof BrokerageNote> = (args) => (
  <BrokerageNote {...args} />
);

export const Default = Template.bind({});
