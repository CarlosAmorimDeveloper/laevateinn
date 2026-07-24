import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { AttendanceClientItem } from "../index";

describe("AttendanceClientItem", () => {
  test("Should be rendered without data", () => {
    render(<AttendanceClientItem dataTestId="attendance-client-item" />);
    expect(screen.getByTestId("attendance-client-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <AttendanceClientItem
        loading
        dataTestId="attendance-client-item-loading"
      />
    );
    expect(screen.getByTestId("attendance-client-item-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <AttendanceClientItem
        error="error"
        dataTestId="attendance-client-item-error"
      />
    );
    expect(screen.getByTestId("attendance-client-item-error")).toBeTruthy();
  });

  test("Order status resolved should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="resolved"
        dataTestId="attendance-client-item-status-resolved"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-resolved")
    ).toBeTruthy();
  });

  test("Order status active should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="active"
        dataTestId="attendance-client-item-status-active"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-active")
    ).toBeTruthy();
  });

  test("Order status blocked should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="blocked"
        dataTestId="attendance-client-item-status-blocked"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-blocked")
    ).toBeTruthy();
  });

  test("Order status canceled should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="canceled"
        dataTestId="attendance-client-item-status-canceled"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-canceled")
    ).toBeTruthy();
  });

  test("Order status in-progress should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="in-progress"
        dataTestId="attendance-client-item-status-in-progress"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-in-progress")
    ).toBeTruthy();
  });

  test("Order status inative should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="inative"
        dataTestId="attendance-client-item-status-inative"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-inative")
    ).toBeTruthy();
  });

  test("Order status opened should be rendered", () => {
    render(
      <AttendanceClientItem
        orderStatus="opened"
        dataTestId="attendance-client-item-status-opened"
      />
    );
    expect(
      screen.getByTestId("attendance-client-item-status-opened")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <AttendanceClientItem
        loading={false}
        error={""}
        dateLabel="10/09/2022"
        hourLabel="13:15"
        attendanceLabel="Lady Gaga"
        typeLabel="Reclamação"
        whatLabel="Abertura de conta"
        problemLabel="Erro no CPF que não apa..."
        solutionLabel="Logout/Login no App"
        orderStatusName="Resolvido"
        orderStatus="resolved"
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      error: "",
      dateLabel: "10/09/2022",
      hourLabel: "13:15",
      attendanceLabel: "Lady Gaga",
      typeLabel: "Reclamação",
      whatLabel: "Abertura de conta",
      problemLabel: "Erro no CPF que não apa...",
      solutionLabel: "Logout/Login no App",
      orderStatusName: "Resolvido",
      orderStatus: "resolved",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AttendanceClientItem
          loading={false}
          error={""}
          dateLabel="10/09/2022"
          hourLabel="13:15"
          attendanceLabel="Lady Gaga"
          typeLabel="Reclamação"
          whatLabel="Abertura de conta"
          problemLabel="Erro no CPF que não apa..."
          solutionLabel="Logout/Login no App"
          orderStatusName="Resolvido"
          orderStatus="resolved"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
