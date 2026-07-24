import { ChevronRight } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { BreadcrumbStepItem } from "../BreadcrumbStepItem";

describe("BreadcrumbStepItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BreadcrumbStepItem
          hasBold={true}
          active={false}
          label="3. Resumo e senha"
          labelColor="#00CB00"
          separatorIcon={
            <ChevronRight.Web height={50} width={50} fill="#E4E4E4" />
          }
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <BreadcrumbStepItem loading dataTestId="abreadcrumb-step-item-loading" />
    );
    expect(screen.getAllByTestId("abreadcrumb-step-item-loading")).toBeTruthy();
  });

  test("Should render fire event click", () => {
    const handleClick = jest.fn();
    render(<BreadcrumbStepItem onClick={handleClick} />);

    fireEvent.click(screen.getByTestId("breadcrumb-step-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <BreadcrumbStepItem
        hasBold={true}
        active={true}
        label="3. Resumo e senha"
        labelColor="#00CB00"
        separatorIcon={
          <ChevronRight.Web height={50} width={50} fill="#E4E4E4" />
        }
        onClick={handleClick}
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      hasBold: true,
      active: true,
      label: "3. Resumo e senha",
      labelColor: "#00CB00",
      separatorIcon: <ChevronRight.Web height={50} width={50} fill="#E4E4E4" />,
      onClick: handleClick,
      loading: false,
    });
  });
});
