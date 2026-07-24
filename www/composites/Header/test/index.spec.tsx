import renderer from "react-test-renderer";
import { Header } from "..";
import { Button } from "../../../../dash/composites/Button";
import { Box } from "../../../../src/components/primitives/Box";
import { Text } from "../../../../src/components/primitives/Text";
import Banner from "../../../src/assets/images/teste-fullbanner.png";
import { HeaderImage } from "../../HeaderImage/HeaderImage";
import { Heading } from "../../Heading";
import { dataHeader } from "../data";
import { ItemHeader } from "../Item/ItemHeader";

describe("Header", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <>
          <Box style={{ height: "120vh", width: "95vw" }}>
            <Box
              style={{ position: "fixed", width: "95vw", top: 0, zIndex: 99 }}
            >
              <Header
                getIndexChildren={() => {}}
                data={dataHeader}
                buttonOpenAccount="://"
                buttonOpenAccountLabel="Seja um dos primeiros"
              >
                {dataHeader[0].title === "Investimentos" && (
                  <>
                    {window.innerWidth < 1190 ? (
                      <Box style={{ marginLeft: 32, color: "#000" }}>
                        <Text>Renda fixa</Text>
                        <Text>CDB</Text>
                        <Text>LCI e LCA</Text>
                        <Text>CRI e CRA</Text>
                        <Text>Tesouro direto</Text>
                      </Box>
                    ) : (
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
                    )}
                  </>
                )}
                {dataHeader[1].title === "Como investir" && (
                  <ItemHeader title="Como investir">
                    <Box style={{ color: "#000" }}>
                      <Text style={{ fontWeight: 700, marginBottom: 24 }}>
                        Bolsa Brazuca
                      </Text>
                      <Text>CDB</Text>
                      <Text>LCI e LCA</Text>
                      <Text>CRI e CRA</Text>
                      <Text>Tesouro direto</Text>
                    </Box>
                  </ItemHeader>
                )}
              </Header>
            </Box>
            <HeaderImage src={Banner}>
              <Box style={{ marginTop: 250, marginLeft: 135, width: 578 }}>
                <Heading
                  title="É diferente, e vai mudar seu jeito de investir"
                  description="A Liga é uma plataforma de investimentos feita todos, simples e que vai te ajudar a lidar melhor com seu dinheiro."
                  descriptionAlign="left"
                />
                <Button
                  mode="primary"
                  href="://"
                  style={{ maxWidth: 250, marginTop: 40 }}
                >
                  Seja um dos primeiros
                </Button>
              </Box>
            </HeaderImage>
          </Box>
        </>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});
