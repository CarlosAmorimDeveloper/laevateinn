import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IDrawerModal } from "../DrawerModal";
import { DrawerModalState } from "../state";

export default {
  title: "Layout/PicPay/DrawerModal",
  component: DrawerModalState,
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
          <Title>DrawerModal</Title>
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
        code: `<DrawerModal onRequestClose={handleCloseModal} isOpen={value} contentLabel="Minimal Modal Example">${"\n"}{content}${"\n"}</DrawerModal>`,
      },
    },
  },
} as Meta<IDrawerModal>;

const Template: ComponentStory<typeof DrawerModalState> = (args) => (
  <DrawerModalState {...args} />
);

export const Default = Template.bind({});
