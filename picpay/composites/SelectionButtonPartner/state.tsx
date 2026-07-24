import { ChangeEvent, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { ButtonDropdown } from "../ButtonDropdown/ButtonDropdown";
import { SelectionButton } from "../SelectionButton/SelectionButton";
import { TextInput } from "../TextInput/TextInput";
import { SelectionButtonPartner } from "./";

export function SelectionButtonPartnerState({ loading, error }: any) {
  const [value, setValue] = useState(false);
  const [value2, setValue2] = useState(false);
  const [value3, setValue3] = useState(false);
  const [, setName] = useState<ChangeEvent<HTMLInputElement>>();
  const [, setCpf] = useState<ChangeEvent<HTMLInputElement>>();
  const [citizenship, setCitizenship] = useState<any>([
    { value: "Brasileiro Nato", label: "Brasileiro Nato" },
    { value: "Brasileiro Naturalizado", label: "Brasileiro Naturalizado" },
    { value: "Estrageiro", label: "Estrageiro" },
  ]);

  return (
    <>
      <SelectionButton
        title={"Pessoa solteira"}
        valueCheck={value}
        onChangeCheck={(item) => setValue(item)}
        loading={loading}
        error={error}
      />
      <Box style={{ marginBottom: 12 }} />
      <SelectionButtonPartner
        title={"Pessoa casada"}
        valueCheck={value2}
        onChangeCheck={(item) => setValue2(item)}
        loading={loading}
        error={error}
        isPartner={value2}
      >
        <Box style={{ paddingBottom: 16 }}>
          <TextInput
            placeholder={"Nome completo do cônjuge"}
            onChange={setName}
          />
        </Box>
        <Box style={{ marginBottom: 16 }}>
          <TextInput placeholder={"CPF do cônjuge"} onChange={setCpf} />
        </Box>
        <Box>
          <ButtonDropdown
            placeholder={"Cidadania do cônjuge"}
            onChange={setCitizenship}
            options={citizenship}
          />
        </Box>
      </SelectionButtonPartner>

      <Box style={{ marginBottom: 12 }} />

      <SelectionButton
        title={"Pessoa em união estável"}
        valueCheck={value3}
        onChangeCheck={(item) => setValue3(item)}
        loading={loading}
        error={error}
      />
    </>
  );
}
