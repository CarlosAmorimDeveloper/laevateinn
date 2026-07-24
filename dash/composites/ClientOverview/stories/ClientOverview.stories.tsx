import { FlagBraCircle, FlagUsdCircle } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import Avatar from "../../../../src/assets/images/avatar.png";
import { Box } from "../../../../src/components/primitives/Box";
import { Edit } from "../../../Icons";
import { StatusTag } from "../../StatusTag/StatusTag";
import { ClientOverview, IClientOverview } from "../ClientOverview";

export default {
  title: "Layout/Dash/ClientOverview",
  component: ClientOverview,
  args: {
    labelOverview: "Overview",
    urlAvatar: Avatar,
    score: "three-stars",
    labelAvatar: "US Person",
    name: "Juliana Almeida",
    age: "34 Anos",
    nationality: "Brasileira",
    profile: "Perfil Arrojado",
    labelAccount: "Conta Liga",
    accountBr: "00025-1",
    iconAccountBr: <FlagBraCircle.Web width={16} height={16} />,
    accountUsd: "10285-3",
    iconAccountUsd: <FlagUsdCircle.Web width={16} height={16} />,
    labelSince: "Cliente desde",
    dateSince: "21/09/2021",
    yearSince: "1.3 anos",
    labelOrigin: "Origem",
    origin: "Picpay",
    labelStatus: "Status",
    iconEdit: Edit,
    childrenStatus: (
      <Box>
        <StatusTag name="Ativo" status="active" />
      </Box>
    ),
    loading: false,
  },
  argTypes: {
    childrenStatus: {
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
          <Title>ClientOverview</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IClientOverview>;

const Template: ComponentStory<typeof ClientOverview> = (args) => (
  <ClientOverview {...args} />
);

export const Default = Template.bind({});
