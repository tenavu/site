# Usar as suas regras

A maioria das skills tem um arquivo com as suas regras, o `rules.md`, e cada regra dele tem um ID, como `MERR-3` ou `MUNIT-5`. Com o ID, você muda uma regra sem copiar nem editar a skill. Quando a skill é atualizada, as suas regras continuam valendo.

## Quem vence

| Camada | Onde fica | O que tem |
|---|---|---|
| 1. Skills do tenavu | No plugin | As práticas públicas |
| 2. Pacote da empresa | `engineering/packs/<nome>/pack.yaml` | Os padrões da empresa, iguais em todos os projetos |
| 3. Projeto | `engineering/profile.yaml` | O que só este projeto decide |

A camada de baixo da tabela vence a de cima. Sem nenhum arquivo, as skills seguem os nomes que o projeto já usa.

## Comece pelo projeto

Crie o `engineering/profile.yaml` na raiz do projeto. Este é o da nossa sessão, com uma regra nova e uma trocada.

{{profile}}

| Parte | O que faz |
|---|---|
| `naming` | Diz como chamar flows, arquivos e variáveis |
| `add` | Cria uma regra sua. Use um prefixo seu no ID, como `ACME-` |
| `override` | Muda uma regra que já existe, pelo ID: o texto, a `class` explicada abaixo, ou os dois |
| `disable` | Desliga uma regra. O motivo é obrigatório |

Para desligar uma regra:

```yaml
rules:
  disable:
    LAYOUT-2: "o modelo de projeto da empresa tem as suas próprias pastas"
```

## Aplicar, propor ou perguntar

Cada regra também diz como o agente age. Você pode mudar isso com `class`.

| `class` | O agente |
|---|---|
| `auto` | Aplica |
| `propose` | Recomenda, diz o custo e aplica se você concordar ou se o pedido já disser isso |
| `ask` | Para e pergunta antes |

```yaml
rules:
  override:
    BUILD-1:
      class: auto
      why: "aqui todo build já usa Maven 3.9 e Java 17"
```

## As mesmas regras em vários projetos

1. Crie um repositório privado com um `pack.yaml` na raiz. Ele tem as mesmas partes do profile, com uma versão e sem o `extends`:

```yaml
apiVersion: tenavu/v1
kind: RulesPack
name: acme-mule
version: 1.0.0
rules:
  add:
    - id: ACME-LOG-1
      text: "Todo flow de endpoint novo grava uma linha na entrada e uma na saída."
      why: "O time de suporte procura as duas linhas."
      check: "cada flow de endpoint novo tem dois loggers"
```

2. Marque essa versão, `v1.0.0`, e traga o pacote para dentro de cada projeto:

```bash
git submodule add https://github.com/sua-empresa/acme-mule-rules.git engineering/packs/acme-mule
git -C engineering/packs/acme-mule checkout v1.0.0
git add .gitmodules engineering/packs/acme-mule
```

3. Aponte para ele no `engineering/profile.yaml`:

```yaml
apiVersion: tenavu/v1
kind: EngineeringProfile
name: catalog-team
extends:
  - engineering/packs/acme-mule
```

Faça o commit do profile e do pacote juntos: o projeto passa a guardar a versão das regras. Quem clonar o projeto também precisa do pacote: `git submodule update --init`. Cada projeto muda de versão quando quiser. O formato completo está no [README das skills](https://github.com/tenavu/tenavu-skills#your-own-layer-rules-agents-and-process).

## O que ninguém desliga

Quatro regras são o piso, e nenhum arquivo muda essas:

- dados de teste são inventados, nunca reais;
- nenhuma senha no código;
- todo endpoint declara a sua segurança;
- nenhum corpo inteiro nem dado pessoal no log, em `INFO` ou acima.

Se uma regra sua tentar, o agente recusa, avisa no relatório e segue com o resto.

## Onde achar o ID de uma regra

Pergunte ao agente: "quais regras valem neste projeto?". Ou leia os arquivos `rules.md`, no [repositório](https://github.com/tenavu/tenavu-skills/tree/main/plugins).

Os dois plugins de padrões não têm `rules.md`. Cada padrão diz quando usar e quando não usar.
