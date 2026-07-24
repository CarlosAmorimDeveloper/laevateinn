import { ComponentMeta, ComponentStory } from "@storybook/react";
import { Header } from "../Header";
import { StateHeader } from "../state";

const ButtonMeta: ComponentMeta<typeof Header> = {
  title: "Layout/Institucional/Header",
  args: {},
};

export default ButtonMeta;

const Template: ComponentStory<typeof Header> = (args) => <StateHeader />;

export const Default = Template.bind({});
