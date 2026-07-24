import { ArrowSort } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  BrokerageNoteHeader,
  IBrokerageNoteHeader,
} from "../BrokerageNoteHeader";

export default {
  title: "Layout/PicPay/BrokerageNoteHeader",
  component: BrokerageNoteHeader,
  args: {
    loading: false,
    titleDate: "Data",
    icon: <ArrowSort.Web fill="#333333" width={14} height={14} />,
    // titleMail: `Enviar${"\n"}por e-mail`,
    titleDownload: `Baixar${"\n"}em PDF`,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    titleDate: { control: "text" },
    titleMail: { control: { type: null } },
    titleDownload: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BrokerageNoteHeader</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBrokerageNoteHeader>;

const Template: ComponentStory<typeof BrokerageNoteHeader> = (args) => (
  <BrokerageNoteHeader {...args} />
);

export const Default = Template.bind({});
