# Melhores práticas

---

## Commits

Inspirado no uso do [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)

- Commit mensagens:
  - <b>fix</b>: Um commit do tipo fix corrige um bug em sua base de código (isso se correlaciona com PATCH no controle de versão semântica).
  - <b>feat</b>: Um commit do tipo feat introduz um novo recurso na base de código (isso se correlaciona com MINOR no controle de versão semântica).
  - <b>chore</b>: Um commit do tipo chore realiza um ajuste em sua develop.
  - <b>BREAKING CHANGE</b>: Um commit que tem um BREAKING CHANGE:, ou anexa um ! após o tipo/escopo, introduz uma mudança de quebra de código (correlacionando com MAJOR em Versão Semântica). Uma BREAKING CHANGE pode fazer parte de commits de qualquer tipo.
  - <b>docs</b>: Utilizado para atualizações em documentos
  - <b>test</b>: Adicionando testes ausentes ou corrigindo testes existentes

```
<tipo de ocorrência>: <NomeDoComponente>: <Descrição do que foi feito no componente>
```

---

## Estrutura do Projeto

### picpay/

#### basic/

- Componentes que vem do Design System da área de Design

#### composites/

- Componentes que utilizam os basics e os primitives

#### index.ts

- Exportação de todos componentes a serem utilizados no projeto

### www/

#### basic/

- Componentes que vem do Design System da área de Design

#### composites/

- Componentes que utilizam os basics e os primitives

#### index.ts

- Exportação de todos componentes a serem utilizados no projeto

### dash/

#### basic/

- Componentes que vem do Design System da área de Design

#### composites/

- Componentes que utilizam os basics e os primitives

#### index.ts

- Exportação de todos componentes a serem utilizados no projeto

### phoenix/

#### basic/

- Componentes que vem do Design System da área de Design

#### composites/

- Componentes que utilizam os basics e os primitives

#### index.ts

- Exportação de todos componentes a serem utilizados no projeto

### types/

- Todos arquivos de tipagem, sejam de componentes (NomeDoComponente.ts), ou sejam de funções (nomeDaFunção.ts).

### src/

- Pasta raiz do projeto

#### assets/

- Pasta para armazenar imagens utilizadas no projeto

#### components/

- Componentes do projeto

##### primitives/

- Componentes primitivos do projeto

##### CHANGELOG.stories.mdx

- Documento exibido no storybook

##### README.stories.mdx

- Documento exibido no storybook

---

## Estrutura de Componente

#### index.tsx

- Export do componente e de seu type

#### NomeDoComponente.tsx

- Layout do componente.

#### styles.less

- Estilização do componente.

### stories/

- Pasta com a história e os arquivos necessários para a construção dela

##### data.ts

- Estrutura de dados que um dia virão do back-end

#### state.tsx

- Usagem de estado no componente.

#### NomeDoComponente.stories.tsx

- Exemplificação de componente para o StoryBook.

### **test**/

- Pasta com os arquivos necessários para realização de testes

#### index.spec.tsx

- Arquivo de construção de teste

---

## Criação do Component

1. Criar pastas do componente, dentro do caminho: <b>/laevateinn-web/src/components</b>

2. Seguir a <b>Estrutura de component</b> acima.

3. Adicionar o "export" do componente no seguinte caminho: <b>/laevateinn-web/src/index.ts</b>

---

## Geral

- Utilizar o Hook useCallback em funções que tenham props de loading ou que recebam subscriptions e retornam um elemento JSX.

  - Exemplo useCallback:

  ```javascript
  const renderCompanyNameContainer = useCallback(
    (companyName?: string) => {
      return <Text>{companyName}</Text>;
    },
    [companyName]
  );
  ```

  - Exemplo de uso:

  ```javascript
  <Box>{renderCompanyNameContainer(companyName)}</Box>
  ```

- Criar história dos componentes, podendo editá-los em sua história. - Exemplo:

  ```javascript
  import { Meta, StoryObj } from "@storybook/react";
  import { Title, Primary, Stories, ArgsTable, Description} from "@storybook/addon-docs";

  export default {
  title: "Components/Component",
  component: Component,
  args: {},
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Componente</Title>
          <Description>Exemplo de descrição</Description>
          <ComponentState />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
  } as Meta<ComponentProps>;

  export const Default: StoryObj<ComponentProps> = {};
  ```

- Ternário somente utilizado para resguardar a aparição da tag que contempla o campo da prop.

  - Exemplo:

  ```javascript
  <Box>{Boolean(propQualquer) && <Text>{propQualquer}</Text>}</Box>
  ```

- Componentes deverão possuir estado de loading quando necessário.

  - Exemplo:

  ```javascript
  <Skeleton width={40} height={24} borderRadius={100} />
  ```

- Aplicar dataTestId, repassando como props. - Exemplo

  ```javascript
  export function Box({ dataComponent = "Box", dataTestId, ...props }: IBox) {
    return (
      <div data-component={dataComponent} data-testid={dataTestId} {...props} />
    );
  }
  ```

- Criar testes nos seguintes estados:
  - success
  - error
  - loading
  - onClick
  - inputs
