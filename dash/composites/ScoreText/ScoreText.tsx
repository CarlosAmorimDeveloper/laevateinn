import {
  RatingAllStars,
  RatingFourStars,
  RatingNoneStars,
  RatingOneStar,
  RatingThreeStars,
  RatingTwoStars,
} from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IScoreText } from "./types";
export * from "./types";

/**
 * ScoreText
 * @example
 *   <ScoreText
      error=''
      loading={false}
      score="one-star"
      title="US Person"
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean.
 * @param score atributo do tipo select.
 * @param title atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ScoreText({
  error = "",
  loading = false,
  className,
  dataComponent = "ScoreText",
  score,
  title,
  dataTestId,
}: IScoreText) {
  const inspectClassName = classNames("ScoreText-Dash", className);

  const renderScore = useCallback(() => {
    if (score === "all-stars") {
      return <RatingAllStars.Web height={8} width={58} />;
    } else if (score === "four-stars") {
      return <RatingFourStars.Web height={8} width={58} />;
    } else if (score === "three-stars") {
      return <RatingThreeStars.Web height={8} width={58} />;
    } else if (score === "two-stars") {
      return <RatingTwoStars.Web height={8} width={58} />;
    } else if (score === "one-star") {
      return <RatingOneStar.Web height={8} width={58} />;
    }
    return <RatingNoneStars.Web height={8} width={58} />;
  }, [score]);

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton height={30} width={70} />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          {renderScore()}
          <Text>{Boolean(title) && title}</Text>
        </Box>
      );
    },
    [dataComponent, dataTestId, inspectClassName, renderScore, title]
  );

  return renderContent(error, loading);
}
