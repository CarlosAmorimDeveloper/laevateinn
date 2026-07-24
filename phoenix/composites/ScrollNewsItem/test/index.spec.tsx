import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ScrollNewsItem } from "../ScrollNewsItem";

describe("ScrollNewsItem", () => {
  test("Component should render", () => {
    render(<ScrollNewsItem dataTestId="scroll-news-item" />);
    expect(screen.getByTestId("scroll-news-item")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(<ScrollNewsItem loading dataTestId="scroll-news-item-loading" />);
    expect(screen.getByTestId("scroll-news-item-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ScrollNewsItem
        loading={false}
        imageTitle="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm0uIiPPK2cQdmMVDjR_VAUb2GHxnD7GWQmQyzt4qW77LT5bWUUroyVecQ9RaRvU7x9aE&usqp=CAU"
        title="ScrollNewsItem"
        description="RECT11 anuncia devolução dos conjunto de lojas"
        period="Ontem"
        periodDescription="3 min de leitura"
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      imageTitle:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm0uIiPPK2cQdmMVDjR_VAUb2GHxnD7GWQmQyzt4qW77LT5bWUUroyVecQ9RaRvU7x9aE&usqp=CAU",
      title: "ScrollNewsItem",
      description: "RECT11 anuncia devolução dos conjunto de lojas",
      period: "Ontem",
      periodDescription: "3 min de leitura",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ScrollNewsItem
          loading={false}
          imageTitle="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm0uIiPPK2cQdmMVDjR_VAUb2GHxnD7GWQmQyzt4qW77LT5bWUUroyVecQ9RaRvU7x9aE&usqp=CAU"
          title="ScrollNewsItem"
          description="RECT11 anuncia devolução dos conjunto de lojas"
          period="Ontem"
          periodDescription="3 min de leitura"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
