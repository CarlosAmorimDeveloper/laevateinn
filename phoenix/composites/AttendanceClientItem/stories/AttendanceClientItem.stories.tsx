import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AttendanceClientItem, IAttendanceClientItem } from "..";
import { PointerVertical } from "../../../Icons";
import { AttendanceClientHeader } from "../../AttendanceClientHeader";

export default {
  title: "Layout/HomeBroker/AttendanceClientItem",
  component: AttendanceClientItem,
  args: {
    loading: false,
    error: "",
    attendanceLabel: "Lady Gaga",
    dateLabel: "10/09/2022",
    hourLabel: "13:15",
    orderStatus: "resolved",
    orderStatusName: "Resolvido",
    problemLabel: "Erro no CPF que não apaaaaa",
    solutionLabel: "Logout/Login no App",
    typeLabel: "Reclamação",
    whatLabel: "Abertura de conta",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AttendanceClientItem</Title>
          <Description>
            Exemplo de uso utilizando o componente AttendanceClientHeader
          </Description>
          <AttendanceClientHeader
            attendanceTitle="Atendimento"
            error={""}
            hourTitle="Hora"
            iconPointer={PointerVertical}
            loading={false}
            onClickPointer={() => alert("Click")}
            openingTitle="Abertura"
            problemTitle="Problema"
            solutionTitle="Solução"
            statusTitle="Status"
            typeTitle="Tipo"
            whatTitle="O que"
          />
          <AttendanceClientItem
            loading={false}
            error=""
            attendanceLabel="Lady Gaga"
            dateLabel="10/09/2022"
            hourLabel="13:15"
            orderStatus="resolved"
            orderStatusName="Resolvido"
            problemLabel="Erro no CPF que não apaaaaa"
            solutionLabel="Logout/Login no App"
            typeLabel="Reclamação"
            whatLabel="Abertura de conta"
          />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IAttendanceClientItem>;

const Template: ComponentStory<typeof AttendanceClientItem> = (args) => (
  <AttendanceClientItem {...args} />
);

export const Default = Template.bind({});
