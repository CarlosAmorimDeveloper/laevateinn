import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Heading } from "../../../../www";
import { CardLogin, ICardLogin } from "..";
export default {
  title: "Layout/HomeBroker/CardLogin",
  component: CardLogin,
  args: {
    children: (
      <Heading
        title="Entrar"
        themeMode="dark"
        titleAlign="start"
        titleFontSize={28}
        description="Para fazer login, informe o seu e-mail"
        descriptionAlign="start"
        descriptionFontSize={20}
        textSpacing={8}
      />
    ),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>CardLogin</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ICardLogin>;

const Template: ComponentStory<typeof CardLogin> = (args) => (
  <CardLogin {...args} />
);

export const Default = Template.bind({});
