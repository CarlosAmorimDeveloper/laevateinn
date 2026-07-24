import { Heart } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ActiveFilteredItemFavorite, IActiveFilteredItemFavorite } from "..";
import { TextDayVariation } from "../../TextDayVariation";

export default {
  title: "Layout/HomeBroker/ActiveFilteredItemFavorite",
  component: ActiveFilteredItemFavorite,
  args: {
    loading: false,
    onClickHeart: () => alert("Heart Click"),
    heartIcon: <Heart.Web fill="#00CB00" height={12} width={13} />,
    bordered: true,
    icon: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    title: `Bolsa Gringa`,
    tag: "JBSS3",
    onClick: () => alert("ActiveFilteredItemFavorite"),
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
    heartIcon: { control: { type: null } },
    onClick: { control: { type: null } },
    onClickHeart: { control: { type: null } },
    dataComponent: { control: { type: null } },
    loading: {
      control: { type: "boolean" },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActiveFilteredItemFavorite</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveFilteredItemFavorite>;

const Template: ComponentStory<typeof ActiveFilteredItemFavorite> = (args) => (
  <ActiveFilteredItemFavorite {...args} />
);

export const Default = Template.bind({});
