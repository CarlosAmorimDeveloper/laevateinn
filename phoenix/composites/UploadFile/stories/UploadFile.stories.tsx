import { FileUpload } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IUploadFile, UploadFile } from "..";

export default {
  title: "Layout/HomeBroker/UploadFile",
  component: UploadFile,
  args: {
    loading: false,
    titleHasBold: false,
    error: "",
    description: "PNG, JPG, GIF de até 20MB",
    title: "Faça um upload ou arraste para cá",
    buttonName: "Procurar arquivo",
    iconName: <FileUpload.Web width={64} height={64} fill="#6B7280" />,
    onClick: () => alert("clicou"),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>UploadFile</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IUploadFile>;

const Template: ComponentStory<typeof UploadFile> = (args) => (
  <UploadFile {...args} />
);

export const Default = Template.bind({});
