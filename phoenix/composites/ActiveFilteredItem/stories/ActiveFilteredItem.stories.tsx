import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ActiveFilteredItem, IActiveFilteredItem } from "..";
import { TextDayVariation } from "../../TextDayVariation";

export default {
  title: "Layout/HomeBroker/ActiveFilteredItem",
  component: ActiveFilteredItem,
  args: {
    bordered: true,
    loading: false,
    icon: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    title: `Bolsa Gringa`,
    tag: "JBSS3",
    onClick: () => alert("ActiveFilteredItem"),
    href: "",
    ContentSubscription: () => (
      <TextDayVariation
        percentage="1,64"
        value="142.70"
        variation="+0,35"
        hasIndicator={false}
        loading={false}
        sensitiveInfo={false}
        hasCurrencyIcon
        currency="br"
        spacing={0}
      />
    ),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActiveFilteredItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveFilteredItem>;

const Template: ComponentStory<typeof ActiveFilteredItem> = (args) => (
  <ActiveFilteredItem {...args} />
);

export const Default = Template.bind({});
