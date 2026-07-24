import { MouseEventHandler } from "react";

export interface IDocumentInformationItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  date?: string;
  document?: string;
  error?: string;
  hrefUpload: string;
  hrefView: string;
  iconUpload?: string;
  iconView?: string;
  loading?: boolean;
  uploadClick?: MouseEventHandler;
  viewClick?: MouseEventHandler;
}

export const TermsData = [
  { id: "1", document: "Fotografia", date: "02/03/2022" },
  { id: "1", document: "RG", date: "02/03/2022" },
  { id: "1", document: "Certidão de Nascimento", date: "02/03/2022" },
];
