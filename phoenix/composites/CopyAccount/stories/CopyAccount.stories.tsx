import { CopyRight } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { CopyAccount, ICopyAccount } from "../CopyAccount";

export default {
  title: "Layout/HomeBroker/CopyAccount",
  component: CopyAccount,
  args: {
    loading: false,
    title: "1234",
    description: "Banco",
    iconName: <CopyRight.Web fill={"#000"} />,
    onCopyClick: () => alert("Click"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>CopyAccount</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICopyAccount>;

const Template: ComponentStory<typeof CopyAccount> = (args) => (
  <CopyAccount {...args} />
);

export const Default = Template.bind({});
