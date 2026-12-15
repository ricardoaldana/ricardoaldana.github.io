# Portal Ricardo Aldana

A pasta docs contém o site pronto. Para visualizar a versão local, abra docs/index.html.

## Publicação no GitHub Pages

1. Envie o conteúdo descompactado para a raiz do repositório na branch main. A pasta docs deve ficar no mesmo nível deste README.
2. Em Settings → Pages → Build and deployment, escolha Deploy from a branch, main e /docs. Salve.
3. Aguarde a conclusão em Actions e abra o endereço indicado em Pages.
4. Confira os destinos abaixo antes de alterar os redirecionamentos. Mantenha o acervo anterior acessível.

| Destino | Caminho relativo |
| --- | --- |
| Início | index.html |
| Profissional | profissional.html |
| Acadêmico | academico.html |
| Sobre o site | site.html |
| Contato | contato.html |

## Manutenção

Edite os arquivos .qmd na raiz. O conteúdo de cada página fica dentro de um bloco HTML. A navegação e o rodapé ficam em estrutura.html. O estilo fica em estilos.css e a interação do menu em menu.js.

Com Quarto instalado, execute `quarto render` na raiz. Confira a saída em docs e mantenha o arquivo vazio docs/.nojekyll. Envie os fontes e a pasta docs atualizada juntos. Alterações feitas apenas nos arquivos HTML de docs serão substituídas na próxima geração.

No GitHub Free, todo o conteúdo do repositório público fica disponível para consulta. Guarde rascunhos, dados de clientes e documentos internos fora dele.
