# <img src="extension/icons/48.png" width="34" alt=""> Abas Leves

[English](README.en.md) · [Baixar a versão estável](https://github.com/eliumoraes/abas-leves/releases/latest) · [Testes](docs/testes.md) · [Roadmap](ROADMAP.md)

Descarte uma aba ou as outras abas elegíveis da janela atual sem fechá-las. Quando você volta, o navegador recarrega a página. A extensão confere o estado de cada aba e mostra quantas foram realmente desativadas.

**Salve edições antes de usar.** Formulários, chamadas e sessões podem ser interrompidos. A extensão não inspeciona o conteúdo das páginas nem mede a memória liberada.

## Como usar

- **Outras abas** mantém a ativa e preserva abas fixadas, com áudio, marcadas com `autoDiscardable: false` ou na mesma visualização dividida da ativa. O lote só considera as abas listadas ao abrir o painel e verifica novamente as proteções antes de cada pedido.
- **Aba atual** muda para outra aba carregada ou abre uma aba vazia antes do descarte. Também é possível clicar com o botão direito na aba no Brave. Quando o navegador não oferece esse menu, procure no ícone da extensão. A ação individual pode atingir uma aba fixada ou com áudio.
- **Agora** mostra a janela ao abrir o painel ou concluir uma ação. **Última ação** mostra o resultado recente por até 30 segundos ao reabrir. Uma aba ignorada deixou de ser elegível. Uma pendente não teve descarte confirmado a tempo. Uma falha indica erro sem confirmação posterior.

## Instalação manual no Brave para computador

1. Baixe o arquivo `abas-leves-*.zip` da [release](https://github.com/eliumoraes/abas-leves/releases/latest). Confira o SHA-256 com `Get-FileHash` ou `sha256sum` e extraia para uma pasta permanente.
2. Abra `brave://extensions`, ative o modo de desenvolvedor e use **Carregar sem compactação** na pasta que contém `manifest.json`. Se clonou o código, selecione `extension/`.
3. Fixe o ícone na barra. Para atualizar, substitua os arquivos na mesma pasta e clique em **Recarregar** no cartão da extensão. Se trocar de pasta, desative e remova a cópia anterior. A atualização é manual.

Testado no Brave para Windows. A interface acompanha o idioma do navegador, com traduções em português brasileiro e inglês. Outros navegadores ainda precisam de validação.

## Desenvolvimento

Com Python 3.9+ e Node.js 20+, execute `python tests/build.py`. O comando verifica o código, executa testes e gera o ZIP e o SHA-256 em `dist/`. Os ícones já estão incluídos. Pillow é opcional para redesenhá-los.

[Privacidade](docs/privacy.md) · [Contribuição](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Histórico](CHANGELOG.md) · [Licença MIT](LICENSE)
