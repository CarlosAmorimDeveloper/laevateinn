import { VectorVertical } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AttendanceClientHeader, IAttendanceClientHeader } from "..";

export default {
  title: "Layout/HomeBroker/AttendanceClientHeader",
  component: AttendanceClientHeader,
  args: {
    loading: false,
    error: "",
    attendanceTitle: "Atendimento",
    hourTitle: "Hora",
    iconPointer: <VectorVertical.Web fill="#ababab" width={6} height={12} />,
    onClickPointer: () => alert("Click Pointer"),
    openingTitle: "Abertura",
    problemTitle: "Problema",
    solutionTitle: "Solução",
    statusTitle: "Status",
    typeTitle: "Tipo",
    whatTitle: "O que",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AttendanceClientHeader</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IAttendanceClientHeader>;

const Template: ComponentStory<typeof AttendanceClientHeader> = (args) => (
  <AttendanceClientHeader {...args} />
);

export const Default = Template.bind({});
