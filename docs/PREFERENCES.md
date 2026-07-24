# User Preferences

### Pressione F1, selecione Preferences: Open Settings (JSON) e cole o seguinte JSON:

```json
{
  "editor.fontSize": 14,
  "editor.lineHeight": 24,
  "explorer.compactFolders": false,
  // Aplica linhas verticais para lembrar de quebrar linha em códigos muito grandes
  "editor.rulers": [110],
  "editor.formatOnSave": true,
  "trailing-spaces.trimOnSave": true,
  "eslint.packageManager": "yarn",
  "[javascript]": {
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true
    },
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[javascriptreact]": {
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true
    },
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescript]": {
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true
    },
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true
    },
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "files.associations": {
    ".sequelizerc": "javascript",
    ".stylelintrc": "json",
    ".prettierrc": "json"
  },
  // Aplica um sinal visual na esquerda da linha selecionada
  "editor.renderLineHighlight": "gutter",
  // Aumenta a fonte do terminal
  "terminal.integrated.fontSize": 14,
  // Define o tema dos ícones na sidebar
  "workbench.iconTheme": "material-icon-theme",
  "workbench.startupEditor": "newUntitledFile",
  "editor.tabSize": 2,
  "extensions.ignoreRecommendations": true,
  "emmet.syntaxProfiles": {
    "javascript": "jsx"
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  },
  "javascript.updateImportsOnFileMove.enabled": "never",
  "gitlens.codeLens.recentChange.enabled": false,
  "gitlens.codeLens.authors.enabled": false,
  "gitlens.codeLens.enabled": false,
  "breadcrumbs.enabled": true,
  "git.enableSmartCommit": true,
  "editor.parameterHints.enabled": false,
  "typescript.updateImportsOnFileMove.enabled": "never",
  "explorer.confirmDragAndDrop": false,
  "liveshare.featureSet": "insiders",
  "explorer.confirmDelete": false,
  "typescript.tsserver.log": "verbose",
  "javascript.suggest.autoImports": true,
  "typescript.suggest.autoImports": true,
  "workbench.activityBar.visible": true,
  "material-icon-theme.folders.associations": {
    "infra": "app",
    "entities": "class",
    "schemas": "class",
    "typeorm": "database",
    "repositories": "mappings",
    "http": "container",
    "migrations": "tools",
    "modules": "components",
    "implementations": "core",
    "dtos": "typescript",
    "mock": "mock"
  },
  "material-icon-theme.files.associations": {
    "ormconfig.json": "database",
    "tsconfig.json": "tune"
  },
  "security.workspace.trust.untrustedFiles": "open",
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[jsonc]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "importSorter.generalConfiguration.sortOnBeforeSave": false,
  "prettier.printWidth": 110,
  "importSorter.importStringConfiguration.trailingComma": "multiLine",
  "window.zoomLevel": -1,
  "vscode-pets.petSize": "large",
  "vscode-pets.petColor": "black",
  "vscode-pets.petType": "totoro",
  "vscode-pets.theme": "forest",
  "importSorter.importStringConfiguration.maximumNumberOfImportExpressionsPerLine.count": 120
}
```

### Pressione F1, selecione Preferences: Open Keyboard Shortcuts (JSON) e cole o seguinte JSON:

```json
[
  {
    "key": "ctrl+alt+u",
    "command": "editor.action.transformToUppercase"
  },
  {
    "key": "ctrl+alt+l",
    "command": "editor.action.transformToLowercase"
  },
  {
    "key": "f9",
    "command": "-editor.debug.action.toggleBreakpoint",
    "when": "editorTextFocus"
  },
  {
    "key": "f9",
    "command": "sortLines.sortLinesNatural",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+w",
    "command": "-workbench.action.closeWindow",
    "when": "!editorIsOpen && !multipleEditorGroups"
  },
  {
    "key": "f9",
    "command": "editor.action.sortLinesAscending"
  },
  {
    "key": "ctrl+shift+u",
    "command": "editor.action.transformToUppercase",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+shift+l",
    "command": "editor.action.transformToLowercase",
    "when": "editorTextFocus"
  }
]
```

### Pressione F1, selecione Preferences: Configure User Snippets, selecione typescriptreact.json e cole o seguinte JSON:

```json
{
  "Arquitetura de componente base para desenvolvimento": {
    "prefix": "rnbc",
    "body": [
      "import {Text} from 'modules/Texts';",
      "import React, {useCallback} from 'react';",
      "import {Container} from './styles';",
      "",
      "interface IComponent {",
      "  error?: string;",
      "  loading?: boolean;",
      "}",
      "export const Container = styled(Box)``;",
      "",
      "/**",
      " * Component",
      " * @example",
      " *   <Component",
      "      error={'error'}",
      "      loading",
      "    />",
      " * @param error atributo do tipo string. Valor padrão: ''",
      " * @param loading atributo do tipo boolean",
      " * @returns retorna um JSX.Element.",
      " */",
      "",
      "export function Component({error = '', loading = false}: IComponent) {",
      "  const renderContent = useCallback(",
      "    () => {",
      "      if (loading) {",
      "        return <></>;",
      "      }",
      "      if (error) {",
      "        return <Text>{error}</Text>;",
      "      }",
      "      return <></>;",
      "    },",
      "    [error, loading],",
      "  );",
      "",
      "  return renderContent();",
      "}",
      ""
    ],
    "description": "Arquitetura de componente base para desenvolvimento"
  },
  "create storybook story": {
    "prefix": "sbns",
    "body": [
      "import { Meta, StoryObj } from \"@storybook/react\";",
      "import { Title, Primary, Stories, ArgsTable, Description} from \"@storybook/addon-docs\";",
      "",
      "export default {",
      "  title: \"Components/Component\",",
      "  args: {},",
      "  component: Component,",
      "  argTypes: {},",
      "  parameters: {",
      "    docs: {",
      "      page: () => (",
      "        <>",
      "          <Title>Componente</Title>",
      "          <Description>Exemplo de descrição</Description>",
      "          <ComponentState />",
      "          <Primary />",
      "          <Stories />",
      "          <ArgsTable />",
      "        </>",
      "      ),",
      "    },",
      "  },",
      "} as Meta<ComponentProps>;",
      "",
      "const Template: ComponentStory<typeof Box> = args => <Box {...args} />;",
      "",
      "export const Default = Template.bind({});"
      ""
    ],
    "description": "Storybook com componente useState"
  }
}
```
