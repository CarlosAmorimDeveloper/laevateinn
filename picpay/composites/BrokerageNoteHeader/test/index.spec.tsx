import { ArrowSort } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { BrokerageNoteHeader } from "../BrokerageNoteHeader";

describe("BrokerageNoteHeader", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BrokerageNoteHeader
          icon={<ArrowSort.Web fill="#333333" width={16} height={16} />}
          titleDate="Data"
          titleDownload="Baixar em PDF"
          titleView="Visualizar"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <BrokerageNoteHeader
        loading
        dataTestId="brokerage-note-header-loading"
        icon={<ArrowSort.Web fill="#333333" width={16} height={16} />}
        titleDate="Data"
        titleDownload="Baixar em PDF"
        titleView="Visualizar"
      />
    );
    expect(screen.getAllByTestId("brokerage-note-header-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <BrokerageNoteHeader
        error="error"
        dataTestId="brokerage-note-header-error"
        icon={<ArrowSort.Web fill="#333333" width={16} height={16} />}
        titleDate="Data"
        titleDownload="Baixar em PDF"
        titleView="Visualizar"
      />
    );
    expect(screen.getAllByTestId("brokerage-note-header-error")).toBeTruthy();
  });

  test("Should render without data", () => {
    render(
      <BrokerageNoteHeader dataTestId="brokerage-note-header-without-data" />
    );
    expect(
      screen.getAllByTestId("brokerage-note-header-without-data")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <BrokerageNoteHeader
        icon={<ArrowSort.Web fill="#333333" width={16} height={16} />}
        titleDate="Data"
        titleDownload="Baixar em PDF"
        titleView="Visualizar"
      />
    ).root;
    expect(tree.props).toMatchObject({
      icon: <ArrowSort.Web fill="#333333" width={16} height={16} />,
      titleDate: "Data",
      titleDownload: "Baixar em PDF",
      titleView: "Visualizar",
    });
  });
});
