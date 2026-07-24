# Gitflow de Pull Request

---

## Pull Request/Code review:

- Criar branch a partir do Jira Issue
- Iniciar a task no Jira (Em Andamento)
- Realizar a task
- Realizar commit e push
- Alterar a task no Jira (Code Review)
- No aba de REMOTE do GitKraken, estando dentro da sua branch, clique nos 3 pontinhos da develop e em “Start a pull request”
- Caso necessário alguma observação, colocar no campo de descrição.
- Entrar no pull request pelo BitBucket e adicionar as pessoas necessárias para o review

# Gitflow de versões

---

## Release:

- Entrar na <b>main</b> e realizar “<b>merge develop into main</b>”
- Dentro da <b>main</b> realizar um dos comandos:
  - “<b>yarn release:minor</b>” caso tenha somente features novas na versão
  - “<b>yarn release:major</b>” caso tenha breaking changes na versão
- Informar no publish a mesma versão gerada pela automação
- Entrar na <b>develop</b> e realizar “<b>merge main into develop</b>”
- Realizar <b>push</b>

## Patch Fix:

- Entrar na main
- Na aba GITFLOW do GitKraken => Iniciar Hotfix.
- Nome da Hotfix:
  - nome-do-componente-alteração => Start Hotfix.
    - obs: <b>NÃO FINALIZAR A HOTFIX</b>
- Realizar os ajustes necessário no componente.
- Efetuar <b>Commit</b> e <b>Push</b>.
- Clicar nos 3 pontinhos da <b>MAIN</b> e realizar “<b>merge hotfix into main</b>”
- Após o merge:
  - Entrar na master e realizar o comando “<b>release:patch</b>”
- Realizar <b>push</b> no gitkraken.
- Entrar na <b>Develop</b>.
- Clicar nos 3 pontinhos da <b>MAIN</b> e realizar “<b>merge main into develop</b>”
- Realizar <b>push</b>
