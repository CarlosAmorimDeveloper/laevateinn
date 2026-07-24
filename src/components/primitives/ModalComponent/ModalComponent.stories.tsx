import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IModalComponent } from "./ModalComponent";
import { ModalComponentState } from "./state";

export default {
  title: "Layout/Primitives/ModalComponent",
  component: ModalComponentState,
  args: {},
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      source: {
        code: `<ModalComponent onRequestClose={handleCloseModal} isOpen={value} contentLabel="Minimal Modal Example" >\n <Box style={{ flexDirection: "column", display: "flex" }}>\n  <ButtonPrimary onClick={handleCloseModal}>Close Modal</ButtonPrimary>\n   <Box style={{ height: 80 }} />\n </Box>\n</ModalComponent>`,
      },
      page: () => (
        <>
          <Title>ModalComponent</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IModalComponent>;

const Template: ComponentStory<typeof ModalComponentState> = (args) => (
  <ModalComponentState {...args} />
);

export const Default = Template.bind({});
