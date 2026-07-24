import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ICenterModal } from "../CenterModal";
import { CenterModalState } from "../state";

export default {
  title: "Layout/Dash/CenterModal",
  component: CenterModalState,
  args: {
    isOpen: false,
    onRequestClose: () => {},
  },
  argTypes: {
    className: { control: { type: "null" } },
    dataComponent: { control: { type: "null" } },
    isOpen: { table: { type: { summary: "boolean" } } },
    onRequestClose: { table: { type: { summary: "function" } } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>CenterModal</Title>
          <Description>
            Abaixo são exemplos de props principais do componente, no JSDOC do
            componente tem todas as demais props utilizadas.
          </Description>
          <Description>
            Para mais informaçoes acessar a Lib:
            https://github.com/reactjs/react-modal
          </Description>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
      source: {
        code: `<CenterModal onRequestClose={handleCloseModal} isOpen={value} contentLabel="Minimal Modal Example">${"\n"}{content}${"\n"}</CenterModal>`,
      },
    },
  },
} as Meta<ICenterModal>;

const Template: ComponentStory<typeof CenterModalState> = (args) => (
  <CenterModalState {...args} />
);

export const Default = Template.bind({});
