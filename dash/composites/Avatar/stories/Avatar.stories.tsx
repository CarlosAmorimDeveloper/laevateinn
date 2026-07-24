import { AvatarFilled } from "@laevateinn/temple/liga";
import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import mockedImage from "../../../../src/assets/images/avatar.png";
import { Box } from "../../../../src/components/primitives/Box";
import { Avatar, IAvatar } from "../Avatar";

export default {
  title: "Layout/Dash/Avatar",
  component: Avatar,
  args: {
    loading: false,
    error: "",
    image: mockedImage,
    height: 68,
    width: 68,
    borderRadius: 16,
    fallback: AvatarFilled,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Avatar</Title>
          <Description>Exemplo de Avatar utilizando borderRadius</Description>
          <Box style={{ display: "flex" }}>
            <Avatar
              image={mockedImage}
              height={100}
              width={100}
              borderRadius={12}
            />
            <Box style={{ marginRight: 20 }} />
            <Avatar
              image={mockedImage}
              height={100}
              width={100}
              borderRadius={100}
            />
          </Box>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IAvatar>;

const Template: ComponentStory<typeof Avatar> = (args) => <Avatar {...args} />;

export const Default = Template.bind({});
