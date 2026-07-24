import { Edit, FeedbackInfo, FlagSquareUs } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TradeResumeItem } from "../TradeResumeItem";

describe("TradeResumeItem", () => {
  test("Should render loading statement", () => {
    render(<TradeResumeItem loading dataTestId="trade-resume-item-loading" />);
    expect(screen.getAllByTestId("trade-resume-item-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <TradeResumeItem error="error" dataTestId="trade-resume-item-error" />
    );
    expect(screen.getAllByTestId("trade-resume-item-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<TradeResumeItem dataTestId="trade-resume-item-without-data" />);
    expect(
      screen.getAllByTestId("trade-resume-item-without-data")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TradeResumeItem
          iconFlag={<FlagSquareUs.Web fill="#3333" width={23} height={23} />}
          title="R$ 0,00"
          label="Taxa de corretagem"
          icon={<FeedbackInfo.Web fill="#486DE8" width={16} height={16} />}
          onClickIcon={() => {}}
          editIcon={<Edit.Web fill="#238662" width={21} height={21} />}
          onClickEdit={() => {}}
          hasTopBorder={false}
          hasBottomBorder={false}
          href="https://www.google.com/"
          loading={false}
          error=""
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Button click should be called", () => {
    const handleClick = jest.fn();

    render(
      <TradeResumeItem
        iconFlag={<FlagSquareUs.Web fill="#3333" width={23} height={23} />}
        title="R$ 0,00"
        label="Taxa de corretagem"
        icon={<FeedbackInfo.Web fill="#486DE8" width={16} height={16} />}
        onClickIcon={() => {}}
        editIcon={<Edit.Web fill="#238662" width={21} height={21} />}
        onClickEdit={handleClick}
        hasTopBorder={false}
        hasBottomBorder={false}
        href="https://www.google.com/"
        loading={false}
        error=""
      />
    );

    fireEvent.click(screen.getByTestId("trade-resume-item-edit-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TradeResumeItem
        title="R$ 100"
        label="Taxa de corretagem"
        iconFlag={<FlagSquareUs.Web fill="#3333" width={23} height={23} />}
        icon={<FeedbackInfo.Web fill="#486DE8" width={16} height={16} />}
        editIcon={<Edit.Web fill="#238662" width={21} height={21} />}
        href="https://www.google.com/"
        hasTopBorder={false}
        hasBottomBorder={false}
        loading={false}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "R$ 100",
      label: "Taxa de corretagem",
      iconFlag: <FlagSquareUs.Web fill="#3333" width={23} height={23} />,
      icon: <FeedbackInfo.Web fill="#486DE8" width={16} height={16} />,
      editIcon: <Edit.Web fill="#238662" width={21} height={21} />,
      href: "https://www.google.com/",
      hasTopBorder: false,
      hasBottomBorder: false,
      loading: false,
      error: "",
    });
  });
});
