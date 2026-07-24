import { FeedbackWarning } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ActionAlert } from "../ActionAlert";

describe("ActionAlert", () => {
  test("Should render loading statement", () => {
    render(<ActionAlert loading dataTestId="action-alert-loading" />);
    expect(screen.getAllByTestId("action-alert-loading")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<ActionAlert dataTestId="action-alert-without-data" />);
    expect(screen.getAllByTestId("action-alert-without-data")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActionAlert
          title="Essa é uma operação de risco"
          titleAlign="center"
          titleDecoration="underline"
          titleFontSize={14}
          titleWeight="700"
          iconAction={
            <FeedbackWarning.Web fill="#F7B228" height={16} width={16} />
          }
          iconAlign="center"
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ActionAlert
        title="Essa é uma operação de risco"
        titleAlign="center"
        titleDecoration="underline"
        titleFontSize={14}
        titleWeight="700"
        iconAction={
          <FeedbackWarning.Web fill="#F7B228" height={16} width={16} />
        }
        iconAlign="center"
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Essa é uma operação de risco",
      titleAlign: "center",
      titleDecoration: "underline",
      titleFontSize: 14,
      titleWeight: "700",
      iconAction: <FeedbackWarning.Web fill="#F7B228" height={16} width={16} />,
      iconAlign: "center",
      loading: false,
    });
  });
});
