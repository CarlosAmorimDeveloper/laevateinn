import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { Box } from "../../../../src/components/primitives/Box";
import { TextInput } from "../../TextInput/TextInput";
import { SelectionButtonPartner } from "../SelectionButtonPartner";

describe("SelectionButtonPartner", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <SelectionButtonPartner
          title="Pessoa casada"
          valueCheck={false}
          onChangeCheck={() => {}}
          isPartner={false}
        >
          <Box>
            <TextInput
              placeholder={"Nome completo do cônjugue"}
              onChange={() => {}}
            />
          </Box>
        </SelectionButtonPartner>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <SelectionButtonPartner
        title="Pessoa casada"
        valueCheck={false}
        onChangeCheck={() => {}}
        isPartner={false}
        loading
        dataTestId="selection-button-partner-loading"
      >
        <Box>
          <TextInput
            placeholder="Nome completo do cônjugue"
            onChange={() => {}}
          />
        </Box>
      </SelectionButtonPartner>
    );
    expect(screen.getByTestId("selection-button-partner-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <SelectionButtonPartner
        title="Pessoa casada"
        valueCheck={false}
        onChangeCheck={() => {}}
        isPartner={false}
        error="error"
        dataTestId="selection-button-partner-error"
      >
        <Box>
          <TextInput
            placeholder="Nome completo do cônjugue"
            onChange={() => {}}
          />
        </Box>
      </SelectionButtonPartner>
    );
    expect(screen.getByTestId("selection-button-partner-error")).toBeTruthy();
  });

  test("Should test fire event change check", () => {
    const handleChangeCheck = jest.fn();

    render(
      <SelectionButtonPartner
        title="Pessoa casada"
        valueCheck={false}
        onChangeCheck={handleChangeCheck}
        onClick={() => handleChangeCheck(true)}
        isPartner={false}
        dataTestId="selection-button-partner-change-check"
      >
        <Box>
          <TextInput
            placeholder="Nome completo do cônjugue"
            onChange={() => {}}
          />
        </Box>
      </SelectionButtonPartner>
    );
    fireEvent.click(
      screen.getByTestId("selection-button-partner-change-check")
    );
    expect(handleChangeCheck).toHaveBeenCalled();
  });
});
