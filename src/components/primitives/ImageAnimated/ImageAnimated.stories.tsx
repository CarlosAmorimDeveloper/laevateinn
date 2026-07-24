import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IImageAnimated, ImageAnimated } from ".";

export default {
  title: "Layout/Primitives/ImageAnimated",
  component: ImageAnimated,
  args: {
    src: "https://create-react-app.dev/img/logo.svg",
    width: 200,
    height: 200,
  },
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ImageAnimated</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IImageAnimated>;

const Template: ComponentStory<typeof ImageAnimated> = (args) => (
  <ImageAnimated {...args} />
);

export const Default = Template.bind({});
