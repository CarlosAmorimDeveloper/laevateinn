import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import {
  DotsVertical,
  FlagBraRounded,
  FlagUsdRounded,
  RatingFourStars,
} from "../../../Icons";
import { SearchClientItem } from "../SearchClientItem";

describe("SearchClientItem", () => {
  test("Component should render", () => {
    render(<SearchClientItem dataTestId="search-client-item" />);
    expect(screen.getByTestId("search-client-item")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <SearchClientItem loading dataTestId="search-client-item-loading" />
    );
    expect(screen.getByTestId("search-client-item-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(
      <SearchClientItem error="error" dataTestId="search-client-item-error" />
    );
    expect(screen.getByTestId("search-client-item-error")).toBeTruthy();
  });

  test("OnClickOption statement should render", () => {
    const handleClick = jest.fn();

    render(
      <SearchClientItem iconOption={DotsVertical} onClickOption={handleClick} />
    );
    fireEvent.click(screen.getByTestId("search-client-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <SearchClientItem
        accountBra="00025-1"
        accountUsd="10285-3"
        date="21/Set/2021"
        document="123.345.567-99"
        iconFlagBra={FlagBraRounded}
        iconFlagUsd={FlagUsdRounded}
        iconOption={DotsVertical}
        iconStar={RatingFourStars}
        name="Juliana Almeida Santos"
        note="4.0"
        onClickOption={handleClick}
        orderStatus="active"
        orderStatusName="Ativo"
        origin="Liga"
        status="Arrojado"
        year="1 ano"
        loading={false}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      accountBra: "00025-1",
      accountUsd: "10285-3",
      date: "21/Set/2021",
      document: "123.345.567-99",
      iconFlagBra: FlagBraRounded,
      iconFlagUsd: FlagUsdRounded,
      iconOption: DotsVertical,
      iconStar: RatingFourStars,
      name: "Juliana Almeida Santos",
      note: "4.0",
      onClickOption: handleClick,
      orderStatus: "active",
      orderStatusName: "Ativo",
      origin: "Liga",
      status: "Arrojado",
      year: "1 ano",
      loading: false,
      error: "",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <SearchClientItem
          accountBra="00025-1"
          accountUsd="10285-3"
          date="21/Set/2021"
          document="123.345.567-99"
          iconFlagBra={FlagBraRounded}
          iconFlagUsd={FlagUsdRounded}
          iconOption={DotsVertical}
          iconStar={RatingFourStars}
          name="Juliana Almeida Santos"
          note="4.0"
          onClickOption={() => {}}
          orderStatus="active"
          orderStatusName="Ativo"
          origin="Liga"
          status="Arrojado"
          year="1 ano"
          loading={false}
          error=""
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
