import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ITagStatus, TagStatus } from "../TagStatus";

export default {
  title: "Layout/PicPay/TagStatus",
  component: TagStatus,
  args: {
    loading: false,
    type: "execute",
    labelTag: "Executado",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TagStatus</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITagStatus>;

const Template: ComponentStory<typeof TagStatus> = (args) => (
  <TagStatus {...args} />
);

export const Default = Template.bind({});
