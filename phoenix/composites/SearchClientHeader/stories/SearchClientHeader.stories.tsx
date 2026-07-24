import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ISearchClientHeader, SearchClientHeader } from "..";

export default {
  title: "Layout/HomeBroker/SearchClientHeader",
  component: SearchClientHeader,
  args: {
    loading: false,
    error: "",
    account: "Conta Liga",
    client: "Cliente",
    document: "CPF",
    origin: "Origem",
    score: "Score",
    since: "Cliente desde",
    status: "Status",
    icon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    onClickClient: () => alert("Click Cliente"),
    onClickOrigin: () => alert("Click Origem"),
    onClickScore: () => alert("Click Score"),
    onClickSince: () => alert("Click Cliente desde"),
    onClickStatus: () => alert("Click Status"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SearchClientHeader</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ISearchClientHeader>;

const Template: ComponentStory<typeof SearchClientHeader> = (args) => (
  <SearchClientHeader {...args} />
);

export const Default = Template.bind({});
