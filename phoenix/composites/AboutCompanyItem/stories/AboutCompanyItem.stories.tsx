import { Person } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AboutCompanyItem, IAboutCompanyItem } from "../AboutCompanyItem";

export default {
  title: "Layout/HomeBroker/AboutCompanyItem",
  component: AboutCompanyItem,
  args: {
    loading: false,
    title: "Administrador",
    label: "Roberto Funari",
    description: "(01/01/2019-)",
    iconAbout: <Person.Web width={20} height={20} fill="#00cc00" />,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AboutCompanyItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IAboutCompanyItem>;

const Template: ComponentStory<typeof AboutCompanyItem> = (args) => (
  <AboutCompanyItem {...args} />
);

export const Default = Template.bind({});
