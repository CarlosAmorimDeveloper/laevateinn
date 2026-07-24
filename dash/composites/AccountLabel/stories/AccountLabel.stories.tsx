import { FlagBraCircle } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AccountLabel, IAccountLabel } from "../AccountLabel";

export default {
  title: "Layout/Dash/AccountLabel",
  component: AccountLabel,
  args: {
    loading: false,
    error: "",
    icon: <FlagBraCircle.Web width={16} height={16} />,
    title: "00025-1",
    widthLoading: 100,
    heightLoading: 24,
    radiusLoading: 8,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AccountLabel</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IAccountLabel>;

const Template: ComponentStory<typeof AccountLabel> = (args) => (
  <AccountLabel {...args} />
);

export const Default = Template.bind({});
