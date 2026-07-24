import { ArrowRightMonotalic, FlagBr, FlagUs } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ConversionOfValues, IConversionOfValues } from "..";

export default {
  title: "Layout/HomeBroker/ConversionOfValues",
  component: ConversionOfValues,
  args: {
    href: "",
    title: "Transferir para a Gringa",
    description: "Converta sua grana de real para dólar",
    iconLeft: <FlagBr.Web width={24} height={16} />,
    iconRight: <FlagUs.Web width={24} height={16} />,
    iconCenter: (
      <ArrowRightMonotalic.Web width={32} height={24} fill="#00CB00" />
    ),
    countryLeft: "BRL",
    coinLeft: "Real",
    countryRight: "USD",
    coinRight: "Dólar",
    onClick: () => alert("Click"),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ConversionOfValues</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IConversionOfValues>;

const Template: ComponentStory<typeof ConversionOfValues> = (args) => (
  <ConversionOfValues {...args} />
);

export const Default = Template.bind({});
