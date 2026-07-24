import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ImageTicker } from "../ImageTicker";

describe("ImageTicker", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ImageTicker
          src="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
          tickerFallback="j"
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should render image ticker without src", () => {
    render(
      <ImageTicker dataTestId="image-ticker-without-src" tickerFallback="j" />
    );
    expect(screen.getAllByTestId("image-ticker-without-src")).toBeTruthy();
  });

  test("Should test fire event on error", () => {
    const handleOnError = jest.fn();
    render(
      <ImageTicker
        src="https://ww.gogle.co"
        onError={handleOnError}
        tickerFallback="j"
        dataTestId="image-ticker-on-error"
      />
    );
    fireEvent.error(screen.getByTestId("image-ticker-on-error"));
    expect(handleOnError).toBeTruthy();
  });
});
