import { EditPhotoFooter, IEditPhotoFooter } from "..";
import { Box } from "../../../../src/components/primitives/Box";
import { Image } from "../../../../src/components/primitives/Image";
import { LogoWhite } from "../../../Icons";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/HomeBroker/EditPhotoFooter",
  component: EditPhotoFooter,
  args: {
    title: "Fotografia",
    description: "12/09/2022 - 13h32",
    buttonLabelUpdate: "Trocar foto",
    buttonLabelSave: "Salvar",
    onClickSave: "",
    onClickUpdate: "",
    loading: false,
    children: (
      <Box
        style={{
          backgroundColor: "#1919",
          height: 180,
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        }}
      >
        <Image src={LogoWhite} />
      </Box>
    ),
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>EditPhotoFooter</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IEditPhotoFooter>;

const Template: ComponentStory<typeof EditPhotoFooter> = (args) => (
  <EditPhotoFooter {...args} />
);

export const Default = Template.bind({});
