import { BagBr } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ExploreListItem, IExploreListItem } from "..";

export default {
  title: "Layout/HomeBroker/ExploreListItem",
  component: ExploreListItem,
  args: {
    loading: false,
    notification: "12",
    title: "Bolsa",
    description: "Brazuca",
    iconName: <BagBr.Web width={45} height={30} fill={"#000"} />,
    onClick: () => alert("Click"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ExploreListItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IExploreListItem>;

const Template: ComponentStory<typeof ExploreListItem> = (args) => (
  <ExploreListItem {...args} />
);

export const Default = Template.bind({});
