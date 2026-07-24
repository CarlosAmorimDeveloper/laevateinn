import React from "react";
import { IImage } from "./types";
export * from "./types";

/**
 * Image
 * @example
 *<Image src="https://create-react-app.dev/img/logo.svg" />
 * @param animation atributo para verificar se irá ou não ter animação no componente.
 * @param duration tempo para a animação ser realizada.
 * @param loop atributo para gerar um loop na animação
 * @param source arquivo source do tipo ImageSourcePropType.
 * @param style acesso ao style para definir width e height.
 * @returns retorna um JSX.Element.
 */

export const Image = React.forwardRef(
  (
    { dataComponent = "Image", dataTestId, ...props }: IImage,
    ref: React.Ref<HTMLImageElement>
  ) => {
    return (
      <img
        alt={props.alt}
        data-component={dataComponent}
        ref={ref}
        data-testid={dataTestId}
        {...props}
      />
    );
  }
);
