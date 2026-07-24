import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IHighlights } from "./types";
export * from "./types";

/**
 * Highlights
 * @example
 *   <Highlights
    loading={false}
    icon="https://s3-alpha-sig.figma.com/img/2634/bde4/e232a455622ab573197bc1b0fac3350e?Expires=1664755200&Signature=Ko5AjTDAJ5vyVt0jUOfECdWA8nfRTem~CcQRJNKyd6sr~6I~BJIQHsbLSFALFu4722vbRvBzJgo9fw5GNtH9L53WEjvrtNWyAT1Ng1BUdePNAtGqedBKir6NiDAHGn1NDVxVN3YbcpfFxp7mAnIkEHWOuS3uPLFB7gFVqYn48n~0nOdRwaJCyqeY-MuPopng6Wojv9DUof4-6c-Y2h75Fjh-y-go2LvoNlj9qp6-cG7cV58PfHK2SRu2qjTdogKOrhc8IBWHRFk6cf7001kCAiTDgNfY-SD9hPc6SMvqqHtKuGPTeN1QOXqMl3zVqrV6HThWpKYvdTeFGDMrw7bI7Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
    title="Ambev"
    region="br"
    tag="ABEV3"
    ContentSubscription={() => (
      <TextDayVariation percentage="-0,41" value="R$ 14,76" loading={false} />
    )}
    />
 * @param loading atributo do tipo boolean.
 * @param ContentSubscription atributo do tipo children.
 * @param icon atributo do tipo string.
 * @param region atributo do tipo select. Valores: 'br' | 'us'.
 * @param tag atributo do tipo string.
 * @param title atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function Highlights({
  className,
  ContentSubscription,
  dataComponent = "Highlights",
  icon,
  loading = false,
  region,
  tag,
  title,
  dataTestId,
}: IHighlights) {
  const renderContent = useCallback(
    (loading: boolean) => {
      const inspectClassName = classNames(
        "Highlights-Picpay",
        { loading },
        className
      );

      const inspectTagClassName = classNames("ds-tag-container", {
        br: region === "br",
        us: region === "us",
      });

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box>
            <Box className="ds-highlight-icon-container">
              {loading ? (
                <Skeleton className="ds-highlights-image-loading" />
              ) : (
                <ImageTicker
                  className="ds-highlights-image"
                  src={icon}
                  tickerFallback={title}
                />
              )}
            </Box>
            {loading ? (
              <>
                <Skeleton className="ds-highlight-title-loading" />
                <Skeleton className="ds-highlight-tag-loading" />
              </>
            ) : (
              <>
                {title && <Text className="ds-highlight-title">{title}</Text>}
                {tag && (
                  <Text className={inspectTagClassName}>
                    {tag.toUpperCase()}
                  </Text>
                )}
              </>
            )}
          </Box>

          <Box className="ds-variation-wrapper">
            <ContentSubscription />
          </Box>
        </Box>
      );
    },
    [
      ContentSubscription,
      className,
      dataComponent,
      dataTestId,
      icon,
      region,
      tag,
      title,
    ]
  );

  return renderContent(loading);
}
