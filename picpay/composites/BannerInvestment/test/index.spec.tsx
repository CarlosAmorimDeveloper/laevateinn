import { ComeInvestUsd } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { Text } from "../../../../src/components/primitives/Text";
import { BannerInvestment } from "../BannerInvestment";

describe("BannerInvestment", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BannerInvestment
          title={"Vem investir na Bolsa Gringa!"}
          description={
            <Text>
              Compre ações de marcas internacionais.
              <b> Abra sua conta e aproveite!</b>
            </Text>
          }
          us
          icon={ComeInvestUsd}
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Click test", () => {
    const handleClick = jest.fn();

    render(
      <BannerInvestment
        title={"Vem investir na Bolsa Gringa!"}
        description={
          <Text>
            Compre ações de marcas internacionais.
            <b> Abra sua conta e aproveite!</b>
          </Text>
        }
        us
        icon={ComeInvestUsd}
        onClick={handleClick}
        dataTestId="banner-investment"
      />
    );
    fireEvent.click(screen.getByTestId("banner-investment"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <BannerInvestment
        title={"Vem investir na Bolsa Gringa!"}
        description={<Text>text</Text>}
        us
        icon={ComeInvestUsd}
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Vem investir na Bolsa Gringa!",
      description: <Text>text</Text>,
      us: true,
      icon: ComeInvestUsd,
      onClick: handleClick,
    });
  });
});
