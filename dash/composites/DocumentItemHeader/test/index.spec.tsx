import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { DocumentItemHeader } from "../DocumentItemHeader";

describe("DocumentItemHeader", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <DocumentItemHeader
          titleDate="Data"
          titleType="Tipo"
          titleUpload="Upload"
          titleView="Visializar"
          onClickDate={() => {}}
          onClickType={() => {}}
          icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should rendered without data", () => {
    render(
      <DocumentItemHeader dataTestId="document-item-header-without-data" />
    );
    expect(
      screen.getAllByTestId("document-item-header-without-data")
    ).toBeTruthy();
  });

  test("Should render fire event click date", () => {
    const handleClickDate = jest.fn();
    render(<DocumentItemHeader onClickDate={handleClickDate} />);

    fireEvent.click(screen.getByTestId("document-item-header-click-date"));
    expect(handleClickDate).toHaveBeenCalled();
  });

  test("Should render fire event click type", () => {
    const handleClickType = jest.fn();
    render(<DocumentItemHeader onClickType={handleClickType} />);

    fireEvent.click(screen.getByTestId("document-item-header-click-type"));
    expect(handleClickType).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClickDate = jest.fn();
    const handleClickType = jest.fn();

    const tree = renderer.create(
      <DocumentItemHeader
        titleDate="Data"
        titleType="Tipo"
        titleUpload="Upload"
        titleView="Visializar"
        onClickDate={handleClickDate}
        onClickType={handleClickType}
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
      />
    ).root;
    expect(tree.props).toMatchObject({
      titleDate: "Data",
      titleType: "Tipo",
      titleUpload: "Upload",
      titleView: "Visializar",
      onClickDate: handleClickDate,
      onClickType: handleClickType,
      icon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    });
  });
});
