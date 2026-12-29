# Privacidade • Privacy

A extensão processa localmente identificadores e estados de abas e janelas para executar os comandos. Usa contextMenus para adicionar a ação individual. Não solicita acesso a sites, não lê o conteúdo das páginas e não inclui telemetria, publicidade ou código remoto. Não envia dados a servidores. A recarga normal de cada site pelo navegador segue as regras daquele site.

O último resultado por janela fica em memória no service worker e pode ser mostrado ao reabrir o painel por até 30 segundos. Um novo resultado o substitui. Fechar a janela ou encerrar o worker apaga esse estado. Não há armazenamento persistente.

Tab and window IDs and states are processed locally. The contextMenus permission adds an individual action. No site access, telemetry, advertising, remote code, data transfers or persistent storage. Normal page reloads contact their respective sites. The latest result per window is held in worker memory and can be shown on reopening for up to 30 seconds. It is replaced by a new result or cleared when the window closes or the worker stops.
