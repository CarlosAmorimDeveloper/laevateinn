import React from "react";

export interface IImage
  extends Omit<
    React.DetailedHTMLProps<
      React.ImgHTMLAttributes<HTMLImageElement>,
      HTMLImageElement
    >,
    "ref"
  > {
  dataComponent?: string;
  dataTestId?: string;
}
