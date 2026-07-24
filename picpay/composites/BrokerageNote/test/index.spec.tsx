import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { BrokerageNote } from "../BrokerageNote";

describe("BrokerageNote", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BrokerageNote
          descriptionDate="21/11"
          onClickDownload={() => {}}
          onClickView={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render fire event click download", () => {
    const handleClickDownload = jest.fn();
    render(
      <BrokerageNote
        descriptionDate="21/11"
        onClickDownload={handleClickDownload}
        onClickView={() => {}}
      />
    );
    fireEvent.click(screen.getByTestId("brokerage-note-click-download"));
    expect(handleClickDownload).toHaveBeenCalled();
  });

  test("Should render fire event click view", () => {
    const handleClickView = jest.fn();
    render(
      <BrokerageNote
        descriptionDate="21/11"
        onClickDownload={() => {}}
        onClickView={handleClickView}
      />
    );
    fireEvent.click(screen.getByTestId("brokerage-note-click-view"));
    expect(handleClickView).toHaveBeenCalled();
  });

  test("Should render loading statement", () => {
    render(
      <BrokerageNote
        loading
        dataTestId="brokerage-note-loading"
        descriptionDate="21/11"
        onClickDownload={() => {}}
        onClickView={() => {}}
      />
    );
    expect(screen.getAllByTestId("brokerage-note-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <BrokerageNote
        error="error"
        dataTestId="brokerage-note-error"
        descriptionDate="21/11"
        onClickDownload={() => {}}
        onClickView={() => {}}
      />
    );
    expect(screen.getAllByTestId("brokerage-note-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<BrokerageNote dataTestId="brokerage-note-without-data" />);
    expect(screen.getAllByTestId("brokerage-note-without-data")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleClickDownload = jest.fn();
    const handleClickView = jest.fn();

    const tree = renderer.create(
      <BrokerageNote
        descriptionDate="21/11"
        onClickDownload={handleClickDownload}
        onClickView={handleClickView}
      />
    ).root;
    expect(tree.props).toMatchObject({
      descriptionDate: "21/11",
      onClickDownload: handleClickDownload,
      onClickView: handleClickView,
    });
  });
});
