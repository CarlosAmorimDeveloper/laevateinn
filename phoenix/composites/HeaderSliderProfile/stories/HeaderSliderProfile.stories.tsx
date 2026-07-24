import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { HeaderSliderProfile, IHeaderSliderProfile } from "..";

export default {
  title: "Layout/HomeBroker/HeaderSliderProfile",
  component: HeaderSliderProfile,
  args: {
    loading: false,
    profileName: "Natasha Romanova",
    planLabel: "FREE",
    profileDescription: "Cliente desde agosto de 2022",
    profileTypeText: "Seu perfil é moderado",
    profileInfoBank: "Banco",
    profileInfoBankTitle: "1234",
    profileInfoAgency: "Agência",
    profileInfoAgencyTitle: "0001",
    profileInfoAccount: "Conta",
    profileInfoAccountTitle: "07725578-3",
    profileInfoClient: "Client",
    profileInfoClientTitle: "13579",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>HeaderSliderProfile</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IHeaderSliderProfile>;

const Template: ComponentStory<typeof HeaderSliderProfile> = (args) => (
  <HeaderSliderProfile {...args} />
);

export const Default = Template.bind({});
