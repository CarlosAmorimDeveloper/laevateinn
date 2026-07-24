import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Button } from "../../../../dash/composites/Button";
import { Image } from "../../../../src/components/primitives/Image";
import { Text } from "../../../../src/components/primitives/Text";
import {
  ArrowRightBlack,
  ChartBoxPlusOutline,
  ChartBoxPlusOutlineGreen,
} from "../../../Icons";
import { CardInformation, ICardInformation } from "../CardInformation";

export default {
  title: "Layout/Institucional/CardInformation",
  component: CardInformation,
  args: {
    loading: false,
    title: "Comece a investir com pouca grana",
    description:
      "Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!",
    iconSelectedName: ChartBoxPlusOutlineGreen,
    iconName: ChartBoxPlusOutline,
    subDescription: (
      <Button
        mode="tertiary"
        href=""
        style={{ display: "flex", alignItems: "center", paddingLeft: 0 }}
        onClick={() => alert("Clique Abrir sua conta")}
      >
        <Text style={{ fontWeight: "600", fontSize: 16 }}>Abrir sua conta</Text>
        <Image
          src={ArrowRightBlack}
          style={{
            marginLeft: 8,
            height: 20,
            width: 20,
            alignSelf: "center",
          }}
        />
      </Button>
    ),
  },
  argTypes: {
    subDescription: {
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
          <Title>CardInformation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICardInformation>;

const Template: ComponentStory<typeof CardInformation> = (args) => (
  <CardInformation {...args} />
);

export const Default = Template.bind({});
