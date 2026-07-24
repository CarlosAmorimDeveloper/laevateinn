import { Box } from "../../../../src/components/primitives/Box";
import { Label } from "../../Label";
import { Card, ICard } from "../Card";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/Dash/Card",
  component: Card,
  args: {
    children: (
      <Box style={{ padding: 24 }}>
        <Label title="Documentos" description="Perfil Arrojado" />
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
          <Title>Card</Title>
          <Card />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICard>;

const Template: ComponentStory<typeof Card> = (args) => <Card {...args} />;

export const Default = Template.bind({});
