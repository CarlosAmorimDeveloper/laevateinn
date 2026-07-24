import renderer from "react-test-renderer";
import { Box } from "../../../../../src/components/primitives/Box";
import { Text } from "../../../../../src/components/primitives/Text";
import { ItemHeader } from "../ItemHeader";

describe("ItemHeader", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ItemHeader title="Bolsa Brazuca">
          <Box style={{ color: "#000" }}>
            <Text
              style={{
                fontWeight: 700,
                marginBottom: 24,
              }}
            >
              Renda fixa
            </Text>
            <Text>CDB</Text>
            <Text>LCI e LCA</Text>
            <Text>CRI e CRA</Text>
            <Text>Tesouro direto</Text>
          </Box>
        </ItemHeader>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ItemHeader title="Bolsa Brazuca">
        <Box style={{ color: "#000" }}>
          <Text
            style={{
              fontWeight: 700,
              marginBottom: 24,
            }}
          >
            Renda fixa
          </Text>
          <Text>CDB</Text>
          <Text>LCI e LCA</Text>
          <Text>CRI e CRA</Text>
          <Text>Tesouro direto</Text>
        </Box>
      </ItemHeader>
    ).root;
    expect(tree.props).toMatchObject({
      title: "Bolsa Brazuca",
    });
  });
});
