import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TagStatus } from "../TagStatus";

describe("TagStatus", () => {
  test("Component should be rendered", () => {
    render(
      <TagStatus
        type="execute"
        labelTag="Executado"
        loading={false}
        dataTestId="tag-status"
      />
    );
    expect(screen.getByTestId("tag-status")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <TagStatus
        type="execute"
        labelTag="Executado"
        loading={true}
        dataTestId="tag-status-loading"
      />
    );
    expect(screen.getByTestId("tag-status-loading")).toBeTruthy();
  });

  test("Type canceled statement should be rendered", () => {
    render(
      <TagStatus
        type="canceled"
        labelTag="Executado"
        loading={false}
        dataTestId="tag-status-canceled"
      />
    );
    expect(screen.getByTestId("tag-status-canceled")).toBeTruthy();
  });

  test("Type opened statement should be rendered", () => {
    render(
      <TagStatus
        type="opened"
        labelTag="Executado"
        loading={false}
        dataTestId="tag-status-opened"
      />
    );
    expect(screen.getByTestId("tag-status-opened")).toBeTruthy();
  });

  test("Type partial-executed statement should be rendered", () => {
    render(
      <TagStatus
        type="partial-executed"
        labelTag="Executado"
        loading={false}
        dataTestId="tag-status-partial-executed"
      />
    );
    expect(screen.getByTestId("tag-status-partial-executed")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TagStatus type="execute" labelTag="Executado" loading={false} />
    ).root;
    expect(tree.props).toMatchObject({
      labelTag: "Executado",
      type: "execute",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<TagStatus type="execute" labelTag="Executado" loading={false} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
