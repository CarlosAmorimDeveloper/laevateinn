import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { DocumentCardData } from "../data";
import { DocumentCard, IDocumentCard } from "../DocumentCard";

export default {
  title: "Layout/Institucional/DocumentCard",
  component: DocumentCard,
  args: {
    title: "Órgãos Reguladores",
    data: DocumentCardData,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>DocumentCard</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IDocumentCard>;

const Template: ComponentStory<typeof DocumentCard> = (args) => (
  <DocumentCard {...args} />
);

export const Default = Template.bind({});
