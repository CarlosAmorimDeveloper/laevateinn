import { FlagBraCircle } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { AccountLabel } from "../AccountLabel";

describe("AccountLabel", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AccountLabel
          icon={<FlagBraCircle.Web width={16} height={16} />}
          title={"00025-1"}
          widthLoading={100}
          heightLoading={24}
          radiusLoading={8}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <AccountLabel
        loading
        dataTestId="account-label-loading"
        icon={<FlagBraCircle.Web width={16} height={16} />}
        title={"00025-1"}
        widthLoading={100}
        heightLoading={24}
        radiusLoading={8}
      />
    );
    expect(screen.getAllByTestId("account-label-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <AccountLabel
        error="error"
        dataTestId="account-label-error"
        icon={<FlagBraCircle.Web width={16} height={16} />}
        title={"00025-1"}
        widthLoading={100}
        heightLoading={24}
        radiusLoading={8}
      />
    );
    expect(screen.getAllByTestId("account-label-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <AccountLabel
        icon={<FlagBraCircle.Web width={16} height={16} />}
        title="00025-1"
        widthLoading={100}
        heightLoading={24}
        radiusLoading={8}
        loading={false}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      icon: <FlagBraCircle.Web width={16} height={16} />,
      title: "00025-1",
      widthLoading: 100,
      heightLoading: 24,
      radiusLoading: 8,
      loading: false,
      error: "",
    });
  });
});
