import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IInputSearch, InputSearch } from "../InputSearch";
import { InputSearchState } from "../state";
export default {
  title: "Layout/Dash/InputSearch",
  component: InputSearch,
  args: {
    loading: false,
    color: "black",
    hideClearButton: false,
    placeholder: "Busque um cliente por Nome, CPF ou ID",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InputSearch</Title>
          <Description>Exemplo de uso com useState </Description>
          <InputSearchState />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IInputSearch>;

const Template: ComponentStory<typeof InputSearch> = (args) => (
  <InputSearch {...args} />
);

export const Default = Template.bind({});
