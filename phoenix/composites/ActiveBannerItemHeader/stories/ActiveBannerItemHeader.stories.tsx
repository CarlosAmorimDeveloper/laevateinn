import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ActiveBannerItemFooter } from "../../ActiveBannerItemFooter";
import { ActiveBannerItemHeader, IActiveBannerItemHeader } from "..";

export default {
  title: "Layout/HomeBroker/ActiveBannerItemHeader",
  component: ActiveBannerItemHeader,
  args: {
    loading: false,
    onClick: () => alert("ActiveBannerItemHeader"),
    tickerFallback: "A",
    children: (
      <ActiveBannerItemFooter
        ticker="ALPA3"
        companyName="Alpargatas"
        price="36,63"
        percent="1,64"
        variation="-0,35"
        loading={false}
        currency="br"
      />
    ),
    image:
      "https://files.tecnoblog.net/wp-content/ploads/2021/05/jbs-unidade.jpg",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    children: { control: { type: null } },
    onClick: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActiveBannerItemHeader</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveBannerItemHeader>;

const Template: ComponentStory<typeof ActiveBannerItemHeader> = (args) => (
  <ActiveBannerItemHeader {...args} />
);

export const Default = Template.bind({});
