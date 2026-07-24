import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Heading } from "../Heading";

describe("Heading", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Heading
          description="A Liga é uma plataforma de investimentos feita todos,\nsimples e que vai te ajudar a lidar melhor com seu dinheiro."
          descriptionAlign="start"
          descriptionFontSize={20}
          textSpacing={24}
          themeMode="light"
          title="É diferente e vai mudar\nseu jeito de investir"
          titleAlign="start"
          titleFontSize={48}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <Heading
        loading
        dataTestId="heading-loading"
        description="A Liga é uma plataforma de investimentos feita todos,\nsimples e que vai te ajudar a lidar melhor com seu dinheiro."
        descriptionAlign="start"
        descriptionFontSize={20}
        textSpacing={24}
        themeMode="light"
        title="É diferente e vai mudar\nseu jeito de investir"
        titleAlign="start"
        titleFontSize={48}
      />
    );
    expect(screen.getAllByTestId("heading-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <Heading
        loading={false}
        description={
          "A Liga é uma plataforma de investimentos feita todos,\nsimples e que vai te ajudar a lidar melhor com seu dinheiro."
        }
        descriptionAlign="start"
        descriptionFontSize={20}
        textSpacing={24}
        themeMode="light"
        title={"É diferente e vai mudar\nseu jeito de investir"}
        titleAlign="start"
        titleFontSize={48}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      description:
        "A Liga é uma plataforma de investimentos feita todos,\nsimples e que vai te ajudar a lidar melhor com seu dinheiro.",
      descriptionAlign: "start",
      descriptionFontSize: 20,
      textSpacing: 24,
      themeMode: "light",
      title: "É diferente e vai mudar\nseu jeito de investir",
      titleAlign: "start",
      titleFontSize: 48,
    });
  });
});
