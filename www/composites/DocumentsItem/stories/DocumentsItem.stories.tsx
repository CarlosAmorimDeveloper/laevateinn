import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { DocumentsItem, IDocumentsItem } from "../DocumentsItem";

export default {
  title: "Layout/Institucional/DocumentsItem",
  component: DocumentsItem,
  args: {
    hasTopLine: false,
    hasBottomLine: false,
    title: "Termos e Condições de Uso",
    loading: false,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>DocumentsItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IDocumentsItem>;

const Template: ComponentStory<typeof DocumentsItem> = (args) => (
  <DocumentsItem {...args} />
);

export const Default = Template.bind({});
