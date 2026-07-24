import React from "react";
import { ChevronRight } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { BreadcrumbStepItem, IBreadcrumbStepItem } from "..";

export default {
  title: "Layout/HomeBroker/BreadcrumbStepItem",
  component: BreadcrumbStepItem,
  args: {
    loading: false,
    hasBold: true,
    active: false,
    label: "3. Resumo e senha",
    labelColor: "#00CB00",
    separatorIcon: <ChevronRight.Web height={50} width={50} fill="#E4E4E4" />,
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    separatorIcon: {
      control: { type: null },
    },
    className: {
      control: { type: null },
    },
    dataComponent: {
      control: { type: null },
    },
    onClick: {
      control: { type: null },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BreadcrumbStepItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBreadcrumbStepItem>;

const Template: ComponentStory<typeof BreadcrumbStepItem> = (args) => (
  <BreadcrumbStepItem {...args} />
);

export const Default = Template.bind({});
