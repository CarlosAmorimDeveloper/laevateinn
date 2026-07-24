import { Logo } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IScrollNewsItem, ScrollNewsItem } from "..";
export default {
  title: "Layout/HomeBroker/ScrollNewsItem",
  component: ScrollNewsItem,
  args: {
    loading: false,
    iconName: Logo,
    imageTitle:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm0uIiPPK2cQdmMVDjR_VAUb2GHxnD7GWQmQyzt4qW77LT5bWUUroyVecQ9RaRvU7x9aE&usqp=CAU",
    title: "ScrollNewsItem",
    description: "RECT11 anuncia devolução dos conjunto de lojas",
    period: "Ontem",
    periodDescription: "3 min de leitura",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ScrollNewsItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IScrollNewsItem>;

const Template: ComponentStory<typeof ScrollNewsItem> = (args) => (
  <ScrollNewsItem {...args} />
);

export const Default = Template.bind({});
