import { ChangeConfirmation, IChangeConfirmation } from "..";
import { FileCheckBlack } from "../../../Icons";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/HomeBroker/ChangeConfirmation",
  component: ChangeConfirmation,
  args: {
    loading: false,
    error: "",
    icon: FileCheckBlack,
    title: "Salvar Alterações?",
    description: "A short passage of text...",
    labelSecondary: "Não",
    onClickSecondary: () => alert("click Não"),
    hrefPrimary: "",
    hrefSecondary: "",
    onClickPrimary: () => alert("click Sim"),
    labelPrimary: "Sim",
    widthLoading: 251,
    heightLoading: 229,
    borderRadiusLoading: 8,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ChangeConfirmation</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IChangeConfirmation>;

const Template: ComponentStory<typeof ChangeConfirmation> = (args) => (
  <ChangeConfirmation {...args} />
);

export const Default = Template.bind({});
