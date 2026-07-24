import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { InvestmentsStock } from "../../../Icons";

import { InformativeInvestmentsCard } from "../InformativeInvestmentsCard";

describe("InformativeInvestmentsCard", () => {
  test("Component should render", () => {
    render(
      <InformativeInvestmentsCard dataTestId="informative-investments-card" />
    );
    expect(screen.getByTestId("informative-investments-card")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <InformativeInvestmentsCard
        title="Ações"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        icon={InvestmentsStock}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Ações",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      icon: InvestmentsStock,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <InformativeInvestmentsCard
          title="Ações"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          icon={InvestmentsStock}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
