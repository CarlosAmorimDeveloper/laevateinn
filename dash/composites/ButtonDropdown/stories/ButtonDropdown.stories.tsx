import { Rocket } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { Meta, Story } from "@storybook/react";
import { ButtonDropdown, IButtonDropdown } from "../ButtonDropdown";
import { cidadania } from "../data";
export default {
  title: "Layout/Dash/ButtonDropdown",
  component: ButtonDropdown,
  args: {
    name: "Nacionalidade",
    options: cidadania,
    placeholder: "Selecione",
    title: "Status",
    isSearchable: true,
    leftIcon: <Rocket.Web width={16} height={16} fill="#000000" />,
  },
  argTypes: {
    error: {
      control: {
        type: "select",
        options: {
          error: "Opa! Escolha uma das opções pra continuar",
          notError: "",
        },
      },
    },
    options: {
      table: {
        type: {
          summary: "OptionsOrGroups<unknown, GroupBase<unknown>> | undefined",
        },
      },
    },
    placeholder: { table: { type: { summary: "string" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonDropdown</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonDropdown>;

const Template: Story<IButtonDropdown> = (args) => <ButtonDropdown {...args} />;

export const Default = Template.bind({});
