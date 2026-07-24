import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import mockedFloatImage from "../../../src/assets/images/floatImage.png";
import mockedImage from "../../../src/assets/images/image.png";
import { Heading } from "../../Heading";
import { BannerPage } from "../BannerPage";

describe("BannerPage", () => {
  test("Should be rendered without data", () => {
    render(
      <BannerPage
        imageUrl={mockedImage}
        floatImageUrl={mockedFloatImage}
        contentPosition="RIGHT"
        dataTestId="banner-page"
      >
        <Heading
          description="Investir pode ser mais simples do que você imagina e estamos aqui para te ajudar nesta jornada"
          descriptionAlign="start"
          descriptionFontSize={20}
          textSpacing={24}
          themeMode="dark"
          title="Aqui não tem complicação"
          titleAlign="start"
          titleFontSize={48}
        />
      </BannerPage>
    );
    expect(screen.getByTestId("banner-page")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BannerPage
          imageUrl={mockedImage}
          floatImageUrl={mockedFloatImage}
          contentPosition="RIGHT"
          dataTestId="banner-page"
        >
          <Heading
            description="Investir pode ser mais simples do que você imagina e estamos aqui para te ajudar nesta jornada"
            descriptionAlign="start"
            descriptionFontSize={20}
            textSpacing={24}
            themeMode="dark"
            title="Aqui não tem complicação"
            titleAlign="start"
            titleFontSize={48}
          />
        </BannerPage>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
