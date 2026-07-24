import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { GeneralInformationFixedIncome } from "../GeneralInformationFixedIncome";

describe("GeneralInformation", () => {
  test("Loading statement should be rendered", () => {
    render(
      <GeneralInformationFixedIncome
        loading
        dataTestId="general-information-fixed-income-loading"
      />
    );
    expect(
      screen.getAllByTestId("general-information-fixed-income-loading")
    ).toBeTruthy();
  });

  test("Click heart event should be rendered", () => {
    const handleClickHeart = jest.fn();

    render(
      <GeneralInformationFixedIncome
        isFavorite={true}
        priceTitle="LCA Banco Original"
        price="R$ 2.16509"
        fixedIncomePercentage="IPCA + 1395%"
        description="Mínimo pra investir"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn92d2BEK-dbd5yy2LkGr5Co6TDWcOar-TyS_LQslnqVGkTdUzvuGVvLbF1qOMmDZnsKc&usqp=CAU"
        imageFallback="LCA Banco Original"
        onHeartClick={handleClickHeart}
        onInfoClick={() => {}}
      />
    );
    fireEvent.click(
      screen.getByTestId("general-information-fixed-income-click")
    );
    expect(handleClickHeart).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <GeneralInformationFixedIncome
          loading={false}
          isFavorite={false}
          priceTitle="LCA Banco Original"
          price="R$ 2.16509"
          fixedIncomePercentage="IPCA + 1395%"
          description="Mínimo pra investir"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn92d2BEK-dbd5yy2LkGr5Co6TDWcOar-TyS_LQslnqVGkTdUzvuGVvLbF1qOMmDZnsKc&usqp=CAU"
          imageFallback="LCA Banco Original"
          onHeartClick={() => {}}
          onInfoClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const handleClickInfo = jest.fn();
    const handleClickHeart = jest.fn();
    const tree = renderer.create(
      <GeneralInformationFixedIncome
        loading={false}
        isFavorite={false}
        priceTitle="LCA Banco Original"
        price="R$ 2.16509"
        fixedIncomePercentage="IPCA + 1395%"
        description="Mínimo pra investir"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn92d2BEK-dbd5yy2LkGr5Co6TDWcOar-TyS_LQslnqVGkTdUzvuGVvLbF1qOMmDZnsKc&usqp=CAU"
        imageFallback="LCA Banco Original"
        onHeartClick={handleClickHeart}
        onInfoClick={handleClickInfo}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      isFavorite: false,
      priceTitle: "LCA Banco Original",
      price: "R$ 2.16509",
      fixedIncomePercentage: "IPCA + 1395%",
      description: "Mínimo pra investir",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn92d2BEK-dbd5yy2LkGr5Co6TDWcOar-TyS_LQslnqVGkTdUzvuGVvLbF1qOMmDZnsKc&usqp=CAU",
      imageFallback: "LCA Banco Original",
      onHeartClick: handleClickHeart,
      onInfoClick: handleClickInfo,
    });
  });
});
