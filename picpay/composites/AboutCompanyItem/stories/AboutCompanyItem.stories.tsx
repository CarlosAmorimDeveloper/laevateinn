import { UserCircle } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AboutCompanyItem, IAboutCompanyItem } from "../AboutCompanyItem";

export default {
  title: "Layout/PicPay/AboutCompanyItem",
  component: AboutCompanyItem,
  args: {
    description: "(28 de junho de 2022)",
    error: "",
    label: "Caio Mário Paes de Andrade",
    loading: false,
    title: "CEO",
    iconAbout: <UserCircle.Web width={19} height={19} fill="#717171" />,
  },
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    iconAbout: { control: { type: null } },
    dataTestId: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AboutCompanyItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IAboutCompanyItem>;

const Template: ComponentStory<typeof AboutCompanyItem> = (args) => (
  <AboutCompanyItem {...args} />
);

export const Default = Template.bind({});
