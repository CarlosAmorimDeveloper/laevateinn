import { HighlightTopItem, IHighlightTopItem } from "..";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { HighlightBottomItem } from "../../HighlightBottomItem";

export default {
  title: "Layout/HomeBroker/HighlightTopItem",
  component: HighlightTopItem,
  args: {
    loading: false,
    currency: "br",
    onClick: () => alert("Highlight"),
    tickerFallback: "J",
    children: (
      <HighlightBottomItem
        ticker="JBSS3"
        companyName="JBS S.A"
        price="36,63"
        percent="1,64"
        variation="-0,35"
        loading={false}
        currency="br"
      />
    ),
    image:
      "https://files.tecnoblog.net/wp-content/uploads/2021/05/jbs-unidade.jpg",
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
    onClick: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>HighlightTopItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IHighlightTopItem>;

const Template: ComponentStory<typeof HighlightTopItem> = (args) => (
  <HighlightTopItem {...args} />
);

export const Default = Template.bind({});
