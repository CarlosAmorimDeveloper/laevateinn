import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import ImageBackground from "../../../../src/assets/images/pexels-keira-burton.png";
import { HelpBoxGreen } from "../../../Icons";
import { BannerDocument, IBannerDocument } from "../BannerDocument";

export default {
  title: "Layout/Institucional/BannerDocument",
  component: BannerDocument,
  args: {
    iconHelp: HelpBoxGreen,
    imageBackground: ImageBackground,
  },
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BannerDocument</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  } as Meta<IBannerDocument>,
};

const Template: ComponentStory<typeof BannerDocument> = (args) => (
  <BannerDocument {...args} />
);

export const Default = Template.bind({});
