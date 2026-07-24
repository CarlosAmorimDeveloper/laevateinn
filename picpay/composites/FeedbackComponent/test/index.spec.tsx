import { FeedbackError } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { FeedbackComponent } from "../FeedbackComponent";

describe("FeedbackComponent", () => {
  test("Loading statement should be rendered", () => {
    render(
      <FeedbackComponent
        icon={FeedbackError}
        width={176}
        height={143}
        title={"Opa! Essa experiência ainda não está disponível"}
        subtitle={
          "O investimento pela Liga Invest está sendo liberado aos poucos para a nossa base. Vamos te avisar assim que estiver disponível pra você."
        }
        loading
        dataTestId="feedback-component-loading"
      />
    );
    expect(screen.getAllByTestId("feedback-component-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <FeedbackComponent
        icon={FeedbackError}
        width={176}
        height={143}
        title={"Opa! Essa experiência ainda não está disponível"}
        subtitle={
          "O investimento pela Liga Invest está sendo liberado aos poucos para a nossa base. Vamos te avisar assim que estiver disponível pra você."
        }
        error={"error"}
        loading={false}
        dataTestId="feedback-component-error"
      />
    );
    expect(screen.getAllByTestId("feedback-component-error")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FeedbackComponent
          icon={FeedbackError}
          width={176}
          height={143}
          title={"Opa! Essa experiência ainda não está disponível"}
          subtitle={
            "O investimento pela Liga Invest está sendo liberado aos poucos para a nossa base. Vamos te avisar assim que estiver disponível pra você."
          }
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
