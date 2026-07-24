import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { CardShadow, ICardShadow } from "../";
import { Label } from "../../../../dash/composites/Label";
import { Box } from "../../../../src/components/primitives/Box";

export default {
  title: "Layout/HomeBroker/CardShadow",
  component: CardShadow,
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
          <Title>CardShadow</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICardShadow>;

const Template: ComponentStory<typeof CardShadow> = (args) => (
  <CardShadow {...args} />
);

export const Default = Template.bind({});
