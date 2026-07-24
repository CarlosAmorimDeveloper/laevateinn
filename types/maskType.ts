import { masks } from "./masks";

export const MaskType = {
  BRL_CNPJ: masks.CNPJ_MASK,
  BRL_CPF_CNPJ: masks.BRL_CPF_CNPJ,
  BRL_CPF: masks.CPF_MASK,
  BRL_CURRENCY: masks.BRL_CURRENCY,
  BRL_PHONE: masks.BRL_PHONE,
  CREDIT_CARD: masks.CREDIT_CARD,
  DATE_TIME: masks.DATE_DDMMYYYY,
  INTEGER: masks.INTEGER,
  USD_CURRENCY: masks.USD_CURRENCY,
  ZIP_CODE: masks.ZIP_CODE,
};
