import { Text } from "../../primitives/Text";
import { BoxAnimated, IBoxAnimated } from "./BoxAnimated";

import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/Primitives/BoxAnimated",
  component: BoxAnimated,
  args: {
    children: <Text>Box Animated</Text>,
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    onClick: {
      control: { type: null },
    },
    onCopy: {
      control: { type: null },
    },
    onCopyCapture: {
      control: { type: null },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BoxAnimated</Title>
          <Description>Exemplos de BoxAnimated</Description>
          <BoxAnimated />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBoxAnimated>;

const Template: ComponentStory<typeof BoxAnimated> = (args) => (
  <BoxAnimated {...args} />
);

export const Default = Template.bind({});
