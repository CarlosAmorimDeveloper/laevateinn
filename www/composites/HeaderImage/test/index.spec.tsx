import renderer from "react-test-renderer";
import { HeaderImage } from "../../HeaderImage";
import { Heading } from "../../Heading";

describe("HeaderImage", () => {
  test("Should render tree of snpashot test in component", () => {
    const tree = renderer
      .create(
        <HeaderImage src="://" hasOpacity={true} alt="">
          <Heading
            title="title"
            description="description"
            titleAlign="left"
            descriptionAlign="left"
          />
        </HeaderImage>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <HeaderImage src="://" hasOpacity={true} alt="">
        <Heading
          title="title"
          description="description"
          titleAlign="left"
          descriptionAlign="left"
        />
      </HeaderImage>
    ).root;
    expect(tree.props).toMatchObject({
      src: "://",
      hasOpacity: true,
      alt: "",
    });
  });
});
