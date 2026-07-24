import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { GeneralInformation } from "../GeneralInformation";

describe("GeneralInformation", () => {
  test("Loading statement should be rendered", () => {
    render(
      <GeneralInformation
        loading={true}
        src="https://logodownload.org/wp-content/uploads/2019/10/alpargatas-logo.png"
        imageFallback="Alpargatas"
        tickerName="Alpargatas"
        ticker="ALPA4"
        price="R$ 62,35"
        percentVariation="+0,41%"
        region="br"
        isFavorite={false}
        onHeartClick={() => {}}
        dataTestId="general-information-loading"
      />
    );
    expect(screen.getAllByTestId("general-information-loading")).toBeTruthy();
  });

  test("Click event should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <GeneralInformation
        loading={false}
        src="https://logodownload.org/wp-content/uploads/2019/10/alpargatas-logo.png"
        imageFallback="Alpargatas"
        tickerName="Alpargatas"
        ticker="ALPA4"
        price="R$ 62,35"
        percentVariation="+0,41%"
        region="br"
        isFavorite={true}
        onHeartClick={handleClick}
      />
    );
    fireEvent.click(screen.getByTestId("general-information-heart-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <GeneralInformation
          loading={false}
          src="https://logodownload.org/wp-content/uploads/2019/10/alpargatas-logo.png"
          imageFallback="Alpargatas"
          tickerName="Alpargatas"
          ticker="ALPA4"
          price="R$ 62,35"
          percentVariation="+0,41%"
          region="br"
          isFavorite={false}
          onHeartClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
