import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { TooltipProps } from "../../../../types/Tooltip";
import { ButtonPrimary } from "../../ButtonPrimary";
import { Tooltip } from "../Tooltip";

export default {
  title: "Layout/PicPay/Tooltip",
  component: Tooltip,
  args: {
    childrenTrigger: (
      <ButtonPrimary style={{ marginBottom: 8 }}>
        Usar todo o saldo disponível
      </ButtonPrimary>
    ),
    childrenContent: (
      <span style={{ color: "white" }}>
        Invista na maior quantidade de cotas que o seu saldo permite.
      </span>
    ),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    childrenContent: { control: { type: null } },
    childrenTrigger: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Tooltip</Title>
          <Description>Exemplo de uso com map</Description>

          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<TooltipProps>;

const Template: ComponentStory<typeof Tooltip> = (args) => (
  <Tooltip {...args} />
);

export const Default = Template.bind({});
