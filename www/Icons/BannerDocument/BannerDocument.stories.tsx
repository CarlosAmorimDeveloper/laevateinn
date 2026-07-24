import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { BannerDocument, IBannerDocument } from ".";
import ImageBackground from "../../../src/assets/images/pexels-keira-burton.png";
import { HelpBoxGreen } from "../../Icons";

import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/Institucional/BannerDocument",
  component: BannerDocument,
  args: {
    title: "Perguntas Frequentes",
    description:
      "Cupcake danish tiramisu powder soda ginger cake. Dessert carrot cake tartsweet marzipan.",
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
