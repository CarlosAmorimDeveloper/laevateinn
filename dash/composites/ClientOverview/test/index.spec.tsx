import { FlagBraCircle, FlagUsdCircle } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Edit } from "../../../Icons";
import { StatusTag } from "../../StatusTag/StatusTag";
import { ClientOverview } from "../ClientOverview";

describe("ClientOverview", () => {
  test("Component should render", () => {
    render(<ClientOverview dataTestId="client-overview" />);
    expect(screen.getByTestId("client-overview")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<ClientOverview loading dataTestId="client-overview-loading" />);
    expect(screen.getByTestId("client-overview-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(<ClientOverview error="error" dataTestId="client-overview-error" />);
    expect(screen.getByTestId("client-overview-error")).toBeTruthy();
  });

  test("onClickEdit should be fired", () => {
    const handleClick = jest.fn();
    render(<ClientOverview onClickEdit={handleClick} />);
    fireEvent.click(screen.getByTestId("client-overview-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <ClientOverview
        labelOverview="Overview"
        urlAvatar={""}
        score="three-stars"
        labelAvatar="US Person"
        name="Juliana Almeida"
        age="34 Anos"
        nationality="Brasileira"
        profile="Perfil Arrojado"
        labelAccount="Conta Liga"
        accountBr="00025-1"
        iconAccountBr={<FlagBraCircle.Web width={16} height={16} />}
        accountUsd="10285-3"
        iconAccountUsd={<FlagUsdCircle.Web width={16} height={16} />}
        labelSince="Cliente desde"
        dateSince="21/09/2021"
        yearSince="1.3 anos"
        labelOrigin="Origem"
        origin="Picpay"
        labelStatus="Status"
        iconEdit={Edit}
        onClickEdit={handleClick}
        childrenStatus={<StatusTag name="Ativo" status="active" />}
      />
    ).root;
    expect(tree.props).toMatchObject({
      labelOverview: "Overview",
      urlAvatar: "",
      score: "three-stars",
      labelAvatar: "US Person",
      name: "Juliana Almeida",
      age: "34 Anos",
      nationality: "Brasileira",
      profile: "Perfil Arrojado",
      labelAccount: "Conta Liga",
      accountBr: "00025-1",
      iconAccountBr: <FlagBraCircle.Web width={16} height={16} />,
      accountUsd: "10285-3",
      iconAccountUsd: <FlagUsdCircle.Web width={16} height={16} />,
      labelSince: "Cliente desde",
      dateSince: "21/09/2021",
      yearSince: "1.3 anos",
      labelOrigin: "Origem",
      origin: "Picpay",
      labelStatus: "Status",
      iconEdit: Edit,
      onClickEdit: handleClick,
      childrenStatus: <StatusTag name="Ativo" status="active" />,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ClientOverview
          labelOverview="Overview"
          urlAvatar={""}
          score="three-stars"
          labelAvatar="US Person"
          name="Juliana Almeida"
          age="34 Anos"
          nationality="Brasileira"
          profile="Perfil Arrojado"
          labelAccount="Conta Liga"
          accountBr="00025-1"
          iconAccountBr={<FlagBraCircle.Web width={16} height={16} />}
          accountUsd="10285-3"
          iconAccountUsd={<FlagUsdCircle.Web width={16} height={16} />}
          labelSince="Cliente desde"
          dateSince="21/09/2021"
          yearSince="1.3 anos"
          labelOrigin="Origem"
          origin="Picpay"
          labelStatus="Status"
          iconEdit={Edit}
          onClickEdit={() => {}}
          childrenStatus={<StatusTag name="Ativo" status="active" />}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
