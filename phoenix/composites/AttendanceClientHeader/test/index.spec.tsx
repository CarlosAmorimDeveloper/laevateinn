import { VectorVertical } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { AttendanceClientHeader } from "../AttendanceClientHeader";

describe("AttendanceClientHeader", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AttendanceClientHeader
          attendanceTitle="Atendimento"
          hourTitle="Hora"
          iconPointer={
            <VectorVertical.Web fill="#ababab" width={6} height={12} />
          }
          onClickPointer={() => {}}
          openingTitle="Abertura"
          problemTitle="Problema"
          solutionTitle="Solução"
          statusTitle="Status"
          typeTitle="Tipo"
          whatTitle="O que"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <AttendanceClientHeader
        loading
        dataTestId="attendance-client-header-loading"
      />
    );
    expect(
      screen.getAllByTestId("attendance-client-header-loading")
    ).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <AttendanceClientHeader
        error="error"
        dataTestId="attendance-client-header-error"
      />
    );
    expect(
      screen.getAllByTestId("attendance-client-header-error")
    ).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(
      <AttendanceClientHeader dataTestId="attendance-client-header-without-data" />
    );
    expect(
      screen.getAllByTestId("attendance-client-header-without-data")
    ).toBeTruthy();
  });

  test("Should render fire event click pointer", () => {
    const handleClickPointer = jest.fn();
    render(
      <AttendanceClientHeader
        iconPointer={
          <VectorVertical.Web fill="#ababab" width={6} height={12} />
        }
        onClickPointer={handleClickPointer}
      />
    );

    fireEvent.click(
      screen.getAllByTestId("attendance-client-header-click-pointer")[1]
    );
    expect(handleClickPointer).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClickPointer = jest.fn();
    const tree = renderer.create(
      <AttendanceClientHeader
        attendanceTitle="Atendimento"
        hourTitle="Hora"
        iconPointer={
          <VectorVertical.Web fill="#ababab" width={6} height={12} />
        }
        onClickPointer={handleClickPointer}
        openingTitle="Abertura"
        problemTitle="Problema"
        solutionTitle="Solução"
        statusTitle="Status"
        typeTitle="Tipo"
        whatTitle="O que"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      attendanceTitle: "Atendimento",
      hourTitle: "Hora",
      iconPointer: <VectorVertical.Web fill="#ababab" width={6} height={12} />,
      onClickPointer: handleClickPointer,
      openingTitle: "Abertura",
      problemTitle: "Problema",
      solutionTitle: "Solução",
      statusTitle: "Status",
      typeTitle: "Tipo",
      whatTitle: "O que",
      error: "",
      loading: false,
    });
  });
});
