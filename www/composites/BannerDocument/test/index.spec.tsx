import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Box } from "../../../../src/components/primitives/Box";
import { HelpBoxGreen } from "../../../Icons";
import { BannerDocument } from "../BannerDocument";

describe("BannerDocument", () => {
  test("Should be rendered without data", () => {
    render(
      <BannerDocument
        iconHelp={HelpBoxGreen}
        imageBackground={HelpBoxGreen}
        dataTestId="banner-document"
      >
        <Box />
      </BannerDocument>
    );
    expect(screen.getByTestId("banner-document")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BannerDocument
          iconHelp={HelpBoxGreen}
          imageBackground={HelpBoxGreen}
          childrenHeading={<Box />}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
