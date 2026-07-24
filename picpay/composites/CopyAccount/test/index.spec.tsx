import { Copy } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { CopyAccount } from "../CopyAccount";

describe("CopyAccount", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <CopyAccount
          loading={false}
          title="732"
          description="Banco"
          iconName={<Copy.Web height={24} width={24} />}
          onCopyClick={() => alert("Clicou")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("should be rendered without data", () => {
    render(
      <CopyAccount
        loading={false}
        onCopyClick={() => alert("Clicou")}
        dataTestId="copy-account-without-data"
      />
    );
    expect(screen.getAllByTestId("copy-account-without-data")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <CopyAccount
        loading={true}
        title="732"
        description="Banco"
        iconName={<Copy.Web height={24} width={24} />}
        onCopyClick={() => alert("Clicou")}
        dataTestId="copy-account-loading"
      />
    );
    expect(screen.getAllByTestId("copy-account-loading")).toBeTruthy();
  });

  test("Fire action should be called", () => {
    const handleClick = jest.fn();

    render(
      <CopyAccount
        loading={false}
        title="732"
        description="Banco"
        iconName={<Copy.Web height={24} width={24} />}
        onCopyClick={handleClick}
        dataTestId="copy-account-fire-action"
      />
    );
    fireEvent.click(screen.getByTestId("copy-account-fire-action"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should cover default values", () => {
    render(
      <CopyAccount
        title="732"
        description="Banco"
        iconName={<Copy.Web height={24} width={24} />}
        onCopyClick={() => {}}
        dataTestId="copy-account-default-values"
      />
    );
    expect(screen.getAllByTestId("copy-account-default-values")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <CopyAccount
        loading={false}
        title="732"
        description="Banco"
        iconName={<Copy.Web height={24} width={24} />}
        onCopyClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      title: "732",
      description: "Banco",
      iconName: <Copy.Web height={24} width={24} />,
      onCopyClick: handleClick,
    });
  });
});
