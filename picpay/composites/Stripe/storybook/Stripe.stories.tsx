import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Stripe } from "..";
import { StripeProps } from "../../../../types/Stripe";
import { Text } from "../../../../src/components/primitives/Text";
import "../styles.less";

export default {
  title: "Layout/Picpay/Stripe",
  component: Stripe,
  args: {
    loading: false,
    error: "",
    backgroundColor: "#9ADBC2",
    children: (
      <Text className="ds-strip-description">
        Este ativo está na sua <u>Carteira</u>
      </Text>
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
          <Title>Stripe</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<StripeProps>;

const Template: ComponentStory<typeof Stripe> = (args) => <Stripe {...args} />;

export const Default = Template.bind({});
