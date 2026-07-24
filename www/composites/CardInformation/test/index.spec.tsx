import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Button } from "../../../../dash/composites/Button";
import { Image } from "../../../../src/components/primitives/Image";
import { Text } from "../../../../src/components/primitives/Text";
import {
  ArrowRightBlack,
  ChartBoxPlusOutline,
  ChartBoxPlusOutlineGreen,
} from "../../../Icons";
import { CardInformation } from "../CardInformation";

describe("CardInformation", () => {
  test("Component should render", () => {
    render(
      <CardInformation
        loading={false}
        title="Comece a investir com pouca grana"
        description="Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!"
        subDescription={
          <Button
            mode="tertiary"
            href="://"
            style={{ display: "flex", alignItems: "center", paddingLeft: 0 }}
            onClick={() => alert("Clique Abrir sua conta")}
          >
            <Text style={{ fontWeight: "600", fontSize: 16 }}>
              Abrir sua conta
            </Text>
            <Image
              src={ArrowRightBlack}
              style={{
                marginLeft: 8,
                height: 20,
                width: 20,
                alignSelf: "center",
              }}
            />
          </Button>
        }
        onClick={() => alert("click")}
        iconSelectedName={ChartBoxPlusOutlineGreen}
        iconName={ChartBoxPlusOutline}
        dataTestId="card-information"
      />
    );
    expect(screen.getByTestId("card-information")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <CardInformation
        loading={true}
        title="Comece a investir com pouca grana"
        description="Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!"
        subDescription={
          <Button
            mode="tertiary"
            href="://"
            style={{ display: "flex", alignItems: "center", paddingLeft: 0 }}
            onClick={() => alert("Clique Abrir sua conta")}
          >
            <Text style={{ fontWeight: "600", fontSize: 16 }}>
              Abrir sua conta
            </Text>
            <Image
              src={ArrowRightBlack}
              style={{
                marginLeft: 8,
                height: 20,
                width: 20,
                alignSelf: "center",
              }}
            />
          </Button>
        }
        onClick={() => alert("click")}
        iconSelectedName={ChartBoxPlusOutlineGreen}
        iconName={ChartBoxPlusOutline}
        dataTestId="card-information-loading"
      />
    );
    expect(screen.getByTestId("card-information-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const mock = (
      <Button
        mode="tertiary"
        href="://"
        style={{ display: "flex", alignItems: "center", paddingLeft: 0 }}
        onClick={() => alert("Clique Abrir sua conta")}
      >
        <Text style={{ fontWeight: "600", fontSize: 16 }}>Abrir sua conta</Text>
        <Image
          src={ArrowRightBlack}
          style={{
            marginLeft: 8,
            height: 20,
            width: 20,
            alignSelf: "center",
          }}
        />
      </Button>
    );

    const handleClick = jest.fn();

    const tree = renderer.create(
      <CardInformation
        loading={false}
        title="Comece a investir com pouca grana"
        description="Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!"
        subDescription={mock}
        onClick={handleClick}
        iconSelectedName={ChartBoxPlusOutlineGreen}
        iconName={ChartBoxPlusOutline}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      title: "Comece a investir com pouca grana",
      description:
        "Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!",
      subDescription: mock,
      onClick: handleClick,
      iconSelectedName: ChartBoxPlusOutlineGreen,
      iconName: ChartBoxPlusOutline,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <CardInformation
          loading={false}
          title="Comece a investir com pouca grana"
          description="Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!"
          subDescription={
            <Button
              mode="tertiary"
              href="://"
              style={{ display: "flex", alignItems: "center", paddingLeft: 0 }}
              onClick={() => alert("Clique Abrir sua conta")}
            >
              <Text style={{ fontWeight: "600", fontSize: 16 }}>
                Abrir sua conta
              </Text>
              <Image
                src={ArrowRightBlack}
                style={{
                  marginLeft: 8,
                  height: 20,
                  width: 20,
                  alignSelf: "center",
                }}
              />
            </Button>
          }
          onClick={() => alert("click")}
          iconSelectedName={ChartBoxPlusOutlineGreen}
          iconName={ChartBoxPlusOutline}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
