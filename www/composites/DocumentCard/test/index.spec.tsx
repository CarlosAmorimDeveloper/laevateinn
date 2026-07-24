import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ArrowRightAngle } from "../../../Icons";
import { DocumentCardData } from "../data";
import { DocumentCard } from "../DocumentCard";

describe("DocumentCard", () => {
  test("Component should render", () => {
    render(
      <DocumentCard
        title="Órgãos Reguladores"
        data={[
          {
            id: "1",
            label: "Banco Central",
            href: "#",
            iconName: ArrowRightAngle,
          },
          { id: "2", label: "CVM", href: "#", iconName: ArrowRightAngle },
          { id: "3", label: "BCB", href: "#", iconName: ArrowRightAngle },
          { id: "4", label: "B3", href: "#", iconName: ArrowRightAngle },
        ]}
        dataTestId="document-card"
      />
    );
    expect(screen.getByTestId("document-card")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <DocumentCard title="Órgãos Reguladores" data={DocumentCardData} />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Órgãos Reguladores",
      data: DocumentCardData,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <DocumentCard
          title="Órgãos Reguladores"
          data={[
            {
              id: "1",
              label: "Banco Central",
              href: "#",
              iconName: ArrowRightAngle,
            },
            { id: "2", label: "CVM", href: "#", iconName: ArrowRightAngle },
            { id: "3", label: "BCB", href: "#", iconName: ArrowRightAngle },
            { id: "4", label: "B3", href: "#", iconName: ArrowRightAngle },
          ]}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
