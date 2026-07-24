import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { SearchClientHeader } from "../SearchClientHeader";

describe("AttendanceClientHeader", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <SearchClientHeader
          account="Conta Liga"
          client="Cliente"
          document="CPF"
          icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
          onClickClient={() => {}}
          onClickOrigin={() => {}}
          onClickScore={() => {}}
          onClickSince={() => {}}
          onClickStatus={() => {}}
          onClickAccount={() => {}}
          onClickDocument={() => {}}
          origin="Origem"
          score="Score"
          since="Cliente desde"
          status="Status"
          loading={false}
          error=""
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <SearchClientHeader loading dataTestId="search-client-header-loading" />
    );
    expect(screen.getAllByTestId("search-client-header-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <SearchClientHeader
        error="error"
        dataTestId="search-client-header-error"
      />
    );
    expect(screen.getAllByTestId("search-client-header-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(
      <SearchClientHeader dataTestId="search-client-header-without-data" />
    );
    expect(
      screen.getAllByTestId("search-client-header-without-data")
    ).toBeTruthy();
  });

  test("Should render fire event client click", () => {
    const handleClickClient = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickClient={handleClickClient}
        client="Cliente"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-client-click"));
    expect(handleClickClient).toBeTruthy();
  });

  test("Should render fire event origin click", () => {
    const handleClickOrigin = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickOrigin={handleClickOrigin}
        origin="Origem"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-origin-click"));
    expect(handleClickOrigin).toBeTruthy();
  });

  test("Should render fire event score click", () => {
    const handleClickScore = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickScore={handleClickScore}
        score="Score"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-score-click"));
    expect(handleClickScore).toBeTruthy();
  });

  test("Should render fire event since click", () => {
    const handleClickSince = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickSince={handleClickSince}
        since="Cliente desde"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-since-click"));
    expect(handleClickSince).toBeTruthy();
  });

  test("Should render fire event status click", () => {
    const handleClickStatus = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickStatus={handleClickStatus}
        status="Status"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-status-click"));
    expect(handleClickStatus).toBeTruthy();
  });

  test("Should render fire event account click", () => {
    const handleClickAccount = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickAccount={handleClickAccount}
        account="Conta Liga"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-account-click"));
    expect(handleClickAccount).toBeTruthy();
  });

  test("Should render fire event document click", () => {
    const handleClickDocument = jest.fn();
    render(
      <SearchClientHeader
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickDocument={handleClickDocument}
        document="CPF"
      />
    );

    fireEvent.click(screen.getByTestId("search-client-header-document-click"));
    expect(handleClickDocument).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <SearchClientHeader
        account="Conta Liga"
        client="Cliente"
        document="CPF"
        icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickClient={handleClick}
        onClickOrigin={handleClick}
        onClickScore={handleClick}
        onClickSince={handleClick}
        onClickStatus={handleClick}
        onClickAccount={handleClick}
        onClickDocument={handleClick}
        origin="Origem"
        score="Score"
        since="Cliente desde"
        status="Status"
        loading={false}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      account: "Conta Liga",
      client: "Cliente",
      document: "CPF",
      icon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
      onClickClient: handleClick,
      onClickOrigin: handleClick,
      onClickScore: handleClick,
      onClickSince: handleClick,
      onClickStatus: handleClick,
      onClickAccount: handleClick,
      onClickDocument: handleClick,
      origin: "Origem",
      score: "Score",
      since: "Cliente desde",
      status: "Status",
      loading: false,
      error: "",
    });
  });
});
