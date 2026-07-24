import { FileUpload } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { UploadFile } from "../UploadFile";

describe("UploadFile", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <UploadFile
          loading={false}
          titleHasBold={true}
          error=""
          description="PNG, JPG, GIF de até 20MB"
          title="Faça um upload ou arraste para cá"
          buttonName="Procurar arquivo"
          iconName={<FileUpload.Web width={64} height={64} fill="#6B7280" />}
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should be rendered", () => {
    render(<UploadFile loading dataTestId="upload-file-loading" />);
    expect(screen.getAllByTestId("upload-file-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(<UploadFile error="error" dataTestId="upload-file-error" />);
    expect(screen.getAllByTestId("upload-file-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<UploadFile dataTestId="upload-file-without-data" />);
    expect(screen.getAllByTestId("upload-file-without-data")).toBeTruthy();
  });

  test("Should be render fire event test", () => {
    const handleClick = jest.fn();

    render(<UploadFile onClick={handleClick} />);
    fireEvent.click(screen.getAllByTestId("upload-file-click")[1]);
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <UploadFile
        loading={false}
        titleHasBold={true}
        error=""
        description="PNG, JPG, GIF de até 20MB"
        title="Faça um upload ou arraste para cá"
        buttonName="Procurar arquivo"
        iconName={<FileUpload.Web width={64} height={64} fill="#6B7280" />}
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      titleHasBold: true,
      error: "",
      description: "PNG, JPG, GIF de até 20MB",
      title: "Faça um upload ou arraste para cá",
      buttonName: "Procurar arquivo",
      iconName: <FileUpload.Web width={64} height={64} fill="#6B7280" />,
      onClick: handleClick,
    });
  });
});
