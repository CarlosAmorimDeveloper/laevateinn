import { DualSelector, IDualSelector } from "..";

import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { DualSelectorState } from "../state";

export default {
  title: "Layout/HomeBroker/DualSelector",
  component: DualSelector,
  args: {
    loading: false,
    isOn: false,
    leftText: "U$",
    rightText: "Qtd.",
    onClick: () => {},
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>DualSelector</Title>
          <Description>Exemplo de uso com useState</Description>
          <DualSelectorState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
      source: {
        code: `
        <DualSelector loading={false}
        isOn={selected}
        leftText="U$"
        rightText="Qtd."
        onClick={() => setIsSelected(!selected)}
        />
        `,
      },
    },
  },
} as Meta<IDualSelector>;

const Template: ComponentStory<typeof DualSelector> = (args) => (
  <DualSelector {...args} />
);

export const Default = Template.bind({});
