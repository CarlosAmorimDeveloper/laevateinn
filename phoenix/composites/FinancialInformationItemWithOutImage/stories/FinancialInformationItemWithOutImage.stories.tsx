import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import {
  FinancialInformationItemWithOutImage,
  IFinancialInformationItemWithOutImage,
} from "..";
import { Box } from "../../../../src/components/primitives/Box";

export default {
  title: "Layout/HomeBroker/FinancialInformationItemWithOutImage",
  component: FinancialInformationItemWithOutImage,
  args: {
    loading: false,
    error: "",
    title: "Faturamento",
    value: "R$ 80,4 Mi",
  },
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FinancialInformationItemWithOutImage</Title>
          <Box
            style={{
              paddingTop: 20,
              display: "grid",
              gridTemplateColumns: "282px 250px 250px 280px",
            }}
          >
            <FinancialInformationItemWithOutImage
              title="Valor de mercado"
              value="R$ 38,7 Bi"
            />

            <FinancialInformationItemWithOutImage
              title="Faturamento"
              value="R$ 803,4 Mi"
            />

            <FinancialInformationItemWithOutImage
              title="Lucro"
              value="R$ 381,7 Mi"
            />

            <FinancialInformationItemWithOutImage
              title="Último dividendo"
              value="R$ 0,80/ação"
            />
            <Box
              style={{
                display: "grid",
                gridTemplateColumns: "282px 250px 250px 280px",
                paddingTop: 20,
              }}
            >
              <FinancialInformationItemWithOutImage
                title="Dividend yeld"
                value="2,7%"
              />

              <FinancialInformationItemWithOutImage
                title="EBITDA"
                value="R$ 10 Mi"
              />
            </Box>
          </Box>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFinancialInformationItemWithOutImage>;

const Template: ComponentStory<typeof FinancialInformationItemWithOutImage> = (
  args
) => <FinancialInformationItemWithOutImage {...args} />;

export const Default = Template.bind({});
