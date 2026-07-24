import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { DocumentItemHeader, IDocumentItemHeader } from "../DocumentItemHeader";

export default {
  title: "Layout/Dash/DocumentItemHeader",
  component: DocumentItemHeader,
  args: {
    icon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    titleDate: "Data",
    titleType: "Tipo",
    titleUpload: "Upload",
    titleView: "Visualizar",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    onClickDate: { control: { type: null } },
    titleDate: { control: { type: "text" } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>DocumentItemHeader</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IDocumentItemHeader>;

const Template: ComponentStory<typeof DocumentItemHeader> = (args) => (
  <DocumentItemHeader {...args} />
);

export const Default = Template.bind({});
