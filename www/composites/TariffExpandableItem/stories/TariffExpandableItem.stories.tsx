import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Box } from "../../../../src/components/primitives/Box";
import { ChevronDownCircle } from "../../../Icons";
import { ChildrenTariffExpandable } from "../ChildrenTariffExpandable";
import {
  ITariffExpandableItem,
  TariffExpandableItem,
} from "../TariffExpandableItem";

export default {
  title: "Layout/Institucional/TariffExpandableItem",
  component: TariffExpandableItem,
  args: {
    title: "Fundos imobiliarios",
    description:
      "Muffin lemon drops toffee. Pudding tootsie roll brownie jelly beans.",
    taxZero: "Taxa zero",
    iconArrow: ChevronDownCircle,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TariffExpandableItem</Title>
          <Description>
            Exemplo de uso utilizando o componente ChildrenTariffExpandable
          </Description>
          <Box style={{ border: "1px solid #E4E4E4", padding: "24px 8px" }}>
            <TariffExpandableItem
              title="Fundos imobiliarios"
              description="Muffin lemon drops toffee. Pudding tootsie roll brownie jelly beans."
              taxZero="Taxa zero"
              iconArrow={ChevronDownCircle}
            >
              <Box
                style={{
                  gap: 10,
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr)",
                  marginTop: 16,
                }}
              >
                <ChildrenTariffExpandable
                  title="Lote Padrão (100)"
                  description="Taxa Zero"
                />
                <ChildrenTariffExpandable
                  title="Lote Fracionário (1)"
                  description="Taxa Zero"
                />
                <ChildrenTariffExpandable
                  title="Imposto"
                  description="15% a 20%*"
                  condition="*Com isenção de ganhos até R$ 20.000"
                />
              </Box>
            </TariffExpandableItem>
          </Box>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ITariffExpandableItem>;

const Template: ComponentStory<typeof TariffExpandableItem> = (args) => (
  <TariffExpandableItem {...args} />
);

export const Default = Template.bind({});
