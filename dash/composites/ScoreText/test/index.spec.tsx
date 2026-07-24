import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ScoreText } from "../ScoreText";

describe("ScoreText", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ScoreText
          score="one-star"
          title="US Person"
          error=""
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <ScoreText
        loading
        dataTestId="score-text-loading"
        score="one-star"
        title="US Person"
      />
    );
    expect(screen.getAllByTestId("score-text-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <ScoreText
        error="error"
        dataTestId="score-text-error"
        score="one-star"
        title="US Person"
      />
    );
    expect(screen.getAllByTestId("score-text-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<ScoreText dataTestId="score-text-without-data" />);
    expect(screen.getAllByTestId("score-text-without-data")).toBeTruthy();
  });

  test("Should render none stars score", () => {
    render(
      <ScoreText
        title="US Person"
        score="none-stars"
        dataTestId="score-text-none-stars-score"
      />
    );
    expect(screen.getAllByTestId("score-text-none-stars-score")).toBeTruthy();
  });

  test("Should render one star score", () => {
    render(
      <ScoreText
        title="US Person"
        score="one-star"
        dataTestId="score-text-one-star-score"
      />
    );
    expect(screen.getAllByTestId("score-text-one-star-score")).toBeTruthy();
  });

  test("Should render two stars score", () => {
    render(
      <ScoreText
        title="US Person"
        score="two-stars"
        dataTestId="score-text-two-stars-score"
      />
    );
    expect(screen.getAllByTestId("score-text-two-stars-score")).toBeTruthy();
  });

  test("Should render three stars score", () => {
    render(
      <ScoreText
        title="US Person"
        score="three-stars"
        dataTestId="score-text-three-stars-score"
      />
    );
    expect(screen.getAllByTestId("score-text-three-stars-score")).toBeTruthy();
  });

  test("Should render four stars score", () => {
    render(
      <ScoreText
        title="US Person"
        score="four-stars"
        dataTestId="score-text-four-stars-score"
      />
    );
    expect(screen.getAllByTestId("score-text-four-stars-score")).toBeTruthy();
  });

  test("Should render all stars score", () => {
    render(
      <ScoreText
        title="US Person"
        score="all-stars"
        dataTestId="score-text-all-stars-score"
      />
    );
    expect(screen.getAllByTestId("score-text-all-stars-score")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ScoreText score="one-star" title="US Person" error="" loading={false} />
    ).root;
    expect(tree.props).toMatchObject({
      score: "one-star",
      title: "US Person",
      error: "",
      loading: false,
    });
  });
});
