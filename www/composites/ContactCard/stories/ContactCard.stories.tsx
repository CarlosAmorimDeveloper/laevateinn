import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { EmailOutlineBlack } from "../../../Icons";
import { ContactCard, IContactCard } from "../ContactCard";

export default {
  title: "Layout/Institucional/ContactCard",
  component: ContactCard,
  args: {
    title: "Imprensa",
    label:
      "Cupcake danish tiramisu powder soda ginger cake. Dessert carrot cake tartsweet marzipan.",
    iconMail: EmailOutlineBlack,
    titleContact: "Contato",
    labelContact:
      "Para solicitações de imprensa, entre em contato com: comunicacao@ligainvest.com.br",
    loading: false,
    error: "",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ContactCard</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IContactCard>;

const Template: ComponentStory<typeof ContactCard> = (args) => (
  <ContactCard {...args} />
);

export const Default = Template.bind({});
