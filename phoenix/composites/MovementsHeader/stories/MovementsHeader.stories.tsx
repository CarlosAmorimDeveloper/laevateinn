import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { MovementsItem } from "../../MovementsItem";
import { IMovementsHeader, MovementsHeader } from "..";

export default {
  title: "Layout/HomeBroker/MovementsHeader",
  component: MovementsHeader,
  args: {
    loading: false,
    error: "",
    dateTitle: "Data",
    hourTitle: "Hora",
    typeTitle: "Tipo",
    orderTypeTitle: "Tipo de ordem",
    tickerTitle: "Produto",
    ammountTitle: "Qtd.",
    valueTitle: "Valor Unit.",
    totalValueTitle: "Total",
    orderStatusTitle: "Status da ordem",
    onAmmountClick: () => alert("ammount"),
    onDateClick: () => alert("date"),
    onHourClick: () => alert("hour"),
    onOrderStatusClick: () => alert("orderStatus"),
    onOrderTypeClick: () => alert("orderType"),
    onTickerClick: () => alert("ticker"),
    onTotalValueClick: () => alert("totalValue"),
    onTypeClick: () => alert("type"),
    onValueClick: () => alert("value"),
    ammountIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    dateIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    hourIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    orderStatusIcon: (
      <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
    ),
    orderTypeIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    tickerIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    totalValueIcon: (
      <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
    ),
    typeIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    valueIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>MovementsHeader</Title>
          <Description>
            Exemplo de uso utilizando o componente MovementsItem
          </Description>

          <MovementsHeader
            loading={false}
            error=""
            dateTitle="Data"
            hourTitle="Hora"
            typeTitle="Tipo"
            orderTypeTitle="Tipo de ordem"
            tickerTitle="Produto"
            ammountTitle="Qtd."
            valueTitle="Valor Unit."
            totalValueTitle="Total"
            orderStatusTitle="Status da ordem"
            onAmmountClick={() => alert("ammount")}
            onDateClick={() => alert("date")}
            onHourClick={() => alert("hour")}
            onOrderStatusClick={() => alert("orderStatus")}
            onOrderTypeClick={() => alert("orderType")}
            onTickerClick={() => alert("ticker")}
            onTotalValueClick={() => alert("totalValue")}
            onTypeClick={() => alert("type")}
            onValueClick={() => alert("value")}
            ammountIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            dateIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            hourIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            orderStatusIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            orderTypeIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            tickerIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            totalValueIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            typeIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
            valueIcon={
              <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
            }
          />

          <MovementsItem
            loading={false}
            error=""
            date="10/09/2022"
            hour="13:15"
            type="Compra"
            orderType="A mercado"
            ticker="JBSS3"
            ammount="100"
            value="R$ 26,42"
            totalValue="R$ 100.000,00"
            orderStatus="in-progress"
            orderStatusName="Em andamento"
          />

          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IMovementsHeader>;

const Template: ComponentStory<typeof MovementsHeader> = (args) => (
  <MovementsHeader {...args} />
);

export const Default = Template.bind({});
