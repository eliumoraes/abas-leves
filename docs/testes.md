# Validação da 1.2.0

Brave 159.1.101.68 no Windows, Manifest V3, interface em inglês, extensão carregada sem compactação. Teste manual em janela exclusiva, sem DevTools nas páginas. Cada documento exibe o ID, document.wasDiscarded e o instante de carregamento.

| Cenário | Resultado observado |
| --- | --- |
| Botão de lote, 3 alvos | Painel 3, recarga natural com marcador verdadeiro em 3/3 |
| Botão de lote, 12 alvos | Painel 12, recarga natural com marcador verdadeiro em 12/12 |
| Uma das 12 fixada | Painel 11 descartadas, 1 protegida. A fixada manteve o instante de carregamento. |
| Menu de contexto da aba ativa | Troca de aba, painel 1, novo documento com marcador verdadeiro ao voltar |
| Botão da aba atual | Troca de aba e novo documento com marcador verdadeiro ao voltar |

Nos três lotes, a ativa conservou o instante original e o marcador falso. O painel indicou zero falhas, ignoradas e pendentes. No lote com proteção, a verificação individual foi da aba fixada. Não se mediu RAM.

## Reprodução

1. Na raiz execute `python -m http.server 8765 --bind 127.0.0.1 --directory tests`.
2. Em janela exclusiva abra http://127.0.0.1:8765/ e anote a marca de tempo. Abra os três primeiros links com o botão do meio. Aguarde o carregamento.
3. Use o botão de lote. Anote os contadores, volte a cada alvo sem atualizar manualmente e compare os marcadores. Volte ao controle e abra mais nove links. Repita.
4. Fixe um alvo, registre seu instante e repita o lote a partir do controle. Confira que o instante da fixada não mudou. Desfixe e teste os dois comandos individuais.
5. Feche a janela do ensaio e pare o servidor com Ctrl+C.

Os testes de unidade usam uma API simulada para verificar as regras, mensagens, mudanças de proteção, duplicação de IDs e erro com substituição. Áudio, tela dividida e autoDiscardable desativado foram verificados apenas nesses testes.
