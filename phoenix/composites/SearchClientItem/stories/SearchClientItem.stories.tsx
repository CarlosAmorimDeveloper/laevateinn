import { ISearchClientItem, SearchClientItem } from "..";
import { Box } from "../../../../src/components/primitives/Box";
import {
  DotsVertical,
  FlagBraRounded,
  FlagUsdRounded,
  RatingFourStars,
} from "../../../Icons";

import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { SearchClientHeader } from "../../SearchClientHeader/SearchClientHeader";

export default {
  title: "Layout/HomeBroker/SearchClientItem",
  component: SearchClientItem,
  args: {
    loading: false,
    orderStatus: "active",
    error: "",
    accountBra: "00025-1",
    accountUsd: "10285-3",
    date: "21/Set/2021",
    document: "123.345.567-99",
    iconFlagBra: FlagBraRounded,
    iconFlagUsd: FlagUsdRounded,
    iconOption: DotsVertical,
    iconStar: RatingFourStars,
    name: "Juliana Almeida Santos",
    note: "4.0",
    onClickOption: () => alert("Click Option"),
    orderStatusName: "Ativo",
    origin: "Liga",
    status: "Arrojado",
    year: "1 ano",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SearchClientItem</Title>
          <Description>
            Exemplo de uso utilizando o componente SearchClientHeader
          </Description>
          <Box style={{ paddingLeft: 16, paddingRight: 16 }}>
            <SearchClientHeader
              account="Conta Liga"
              client="Cliente"
              document="CPF"
              error=""
              // icon={SwitchVertical}
              loading={false}
              onClickClient={() => {}}
              onClickOrigin={() => {}}
              onClickScore={() => {}}
              onClickSince={() => {}}
              onClickStatus={() => {}}
              origin="Origem"
              score="Score"
              since="Cliente desde"
              status="Status"
            />
          </Box>
          <SearchClientItem
            loading={false}
            orderStatus="active"
            error=""
            accountBra="00025-1"
            accountUsd="10285-3"
            date="21/Set/2021"
            document="123.345.567-99"
            iconFlagBra={FlagBraRounded}
            iconFlagUsd={FlagUsdRounded}
            iconOption={DotsVertical}
            iconStar={RatingFourStars}
            name="Juliana Almeida Santos"
            note="4.0"
            onClickOption={() => alert("Click Option")}
            orderStatusName="Ativo"
            origin="Liga"
            status="Arrojado"
            year="1 ano"
          />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<ISearchClientItem>;

const Template: ComponentStory<typeof SearchClientItem> = (args) => (
  <SearchClientItem {...args} />
);

export const Default = Template.bind({});
