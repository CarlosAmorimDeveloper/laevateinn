import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextDayVariation } from "../../TextDayVariation/TextDayVariation";
import { Highlights } from "../Highlights";

describe("Highlights", () => {
  test("Loading statement should be rendered", () => {
    render(
      <Highlights
        loading={true}
        icon="https://s3-alpha-sig.figma.com/img/2634/bde4/e232a455622ab573197bc1b0fac3350e?Expires=1664755200&Signature=Ko5AjTDAJ5vyVt0jUOfECdWA8nfRTem~CcQRJNKyd6sr~6I~BJIQHsbLSFALFu4722vbRvBzJgo9fw5GNtH9L53WEjvrtNWyAT1Ng1BUdePNAtGqedBKir6NiDAHGn1NDVxVN3YbcpfFxp7mAnIkEHWOuS3uPLFB7gFVqYn48n~0nOdRwaJCyqeY-MuPopng6Wojv9DUof4-6c-Y2h75Fjh-y-go2LvoNlj9qp6-cG7cV58PfHK2SRu2qjTdogKOrhc8IBWHRFk6cf7001kCAiTDgNfY-SD9hPc6SMvqqHtKuGPTeN1QOXqMl3zVqrV6HThWpKYvdTeFGDMrw7bI7Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
        title="Ambev"
        region="br"
        tag="ABEV3"
        ContentSubscription={() => (
          <TextDayVariation
            percentage="-0,41"
            value="R$ 14,76"
            loading={false}
          />
        )}
        dataTestId="highlights"
      />
    );
    expect(screen.getByTestId("highlights")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Highlights
          loading={false}
          icon="https://s3-alpha-sig.figma.com/img/2634/bde4/e232a455622ab573197bc1b0fac3350e?Expires=1664755200&Signature=Ko5AjTDAJ5vyVt0jUOfECdWA8nfRTem~CcQRJNKyd6sr~6I~BJIQHsbLSFALFu4722vbRvBzJgo9fw5GNtH9L53WEjvrtNWyAT1Ng1BUdePNAtGqedBKir6NiDAHGn1NDVxVN3YbcpfFxp7mAnIkEHWOuS3uPLFB7gFVqYn48n~0nOdRwaJCyqeY-MuPopng6Wojv9DUof4-6c-Y2h75Fjh-y-go2LvoNlj9qp6-cG7cV58PfHK2SRu2qjTdogKOrhc8IBWHRFk6cf7001kCAiTDgNfY-SD9hPc6SMvqqHtKuGPTeN1QOXqMl3zVqrV6HThWpKYvdTeFGDMrw7bI7Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
          title="Ambev"
          region="br"
          tag="ABEV3"
          ContentSubscription={() => (
            <TextDayVariation
              percentage="-0,41"
              value="R$ 14,76"
              loading={false}
            />
          )}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
