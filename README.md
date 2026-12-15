# Portal Ricardo Aldana

[Visitar o portal](https://ricardoaldanainfo.github.io/) · [Acompanhar a publicação](https://github.com/ricardoaldanainfo/ricardoaldanainfo.github.io/actions/workflows/publicar.yml)

## Como atualizar uma página pelo navegador

1. Na tabela abaixo, abra o arquivo da página e clique no lápis **Edit this file**.
2. Altere o texto entre as marcações HTML. Preserve as marcações, os atributos e os delimitadores do bloco de código.
3. Revise as alterações. Clique em **Commit changes…**, descreva a mudança e confirme na branch `main`. **Esse commit inicia a publicação automática.**
4. Abra [Publicar Portal](https://github.com/ricardoaldanainfo/ricardoaldanainfo.github.io/actions/workflows/publicar.yml) e localize a execução correspondente ao seu commit.
5. Aguarde o sucesso de **Gerar site com Quarto** e **Publicar no GitHub Pages**. Abra a página publicada e confira o resultado. No Windows, use **Ctrl + F5** se ainda aparecer a versão anterior.

| Página publicada | Arquivo para editar |
|---|---|
| [Início](https://ricardoaldanainfo.github.io/) | [index.qmd](index.qmd) |
| [Perfil profissional](https://ricardoaldanainfo.github.io/profissional.html) | [profissional.qmd](profissional.qmd) |
| [Perfil acadêmico](https://ricardoaldanainfo.github.io/academico.html) | [academico.qmd](academico.qmd) |
| [Sobre o site](https://ricardoaldanainfo.github.io/site.html) | [site.qmd](site.qmd) |
| [Contato](https://ricardoaldanainfo.github.io/contato.html) | [contato.qmd](contato.qmd) |

**Exemplo de edição do banner.** Em [index.qmd](index.qmd), altere apenas o texto entre `<h1>` e `</h1>`. O campo `title` no início do arquivo define o título da aba do navegador.

## Onde manter os elementos compartilhados

| Elemento | Arquivo ou pasta |
|---|---|
| Identificação, menu lateral, perfis da barra lateral e rodapé | [estrutura.html](estrutura.html) |
| Cores, fontes, espaçamentos e layout em telas menores | [estilos.css](estilos.css) |
| Interação do menu e do botão de contato | [menu.js](menu.js) |
| Marca, ícone e imagens | [ativos/](ativos/) |
| Configuração do Quarto e recursos incluídos na publicação | [_quarto.yml](_quarto.yml) |
| Geração, verificações e publicação | [publicar.yml](.github/workflows/publicar.yml) |
| Arquivos locais ignorados pelo Git | [.gitignore](.gitignore) |

Ao trocar um canal de contato, confira a barra de botões em [index.qmd](index.qmd) e [contato.qmd](contato.qmd). Para perfis exibidos na lateral, confira também [estrutura.html](estrutura.html).

## Como funciona a publicação

Em **Settings → Pages → Build and deployment**, mantenha **GitHub Actions** como origem. A cada envio para `main`, a automação executa `quarto render` em um ambiente temporário. Ela verifica se as cinco páginas, a folha de estilos, o script do menu e a marca foram gerados e têm conteúdo. Em seguida, publica a pasta `docs/` no GitHub Pages.

**Não crie nem envie a pasta `docs/` ao repositório.** O Quarto gera essa pasta a cada execução. Para editar pelo navegador, não é preciso instalar programas.

## Se algo der errado

- **A execução falhou.** Abra a etapa em vermelho e leia a mensagem. Se a falha ocorrer em **Verificar páginas geradas**, confira o nome e o caminho do arquivo indicado. Corrija o arquivo de origem e confirme um novo commit.
- **A execução terminou, mas a página parece antiga.** Confira se a execução corresponde ao seu commit e se você abriu o endereço da página correta. Atualize com **Ctrl + F5**.
- **É preciso desfazer uma edição.** Abra o histórico do arquivo em **History**, consulte a versão anterior e restaure apenas o trecho desejado em um novo commit. Confira a publicação novamente.

## Ao ampliar o portal

Para incluir uma página no menu, crie o arquivo `.qmd` usando uma página existente como modelo e acrescente o link para o endereço `.html` em [estrutura.html](estrutura.html). Ao renomear uma página, revise também os links internos, os redirecionamentos e as verificações em [publicar.yml](.github/workflows/publicar.yml).

Este repositório é público. Mantenha credenciais, dados de clientes e documentos confidenciais fora dele.
