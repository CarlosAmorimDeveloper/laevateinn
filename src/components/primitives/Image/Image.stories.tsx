import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IImage, Image } from "./Image";

export default {
  title: "Layout/Primitives/Image",
  component: Image,
  args: {
    title: "components/primitives/Image",
    src: "https://create-react-app.dev/img/logo.svg",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Image</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IImage>;

const Template: ComponentStory<typeof Image> = (args) => <Image {...args} />;

export const Default = Template.bind({});
