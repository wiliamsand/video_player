# Nexo — reprodutor local de aulas

Abra `index.html` em um navegador Chromium moderno, como Google Chrome ou Microsoft Edge, e selecione a pasta dos vídeos na tela de configurações.

A autorização da pasta é guardada pelo navegador de forma independente da pasta onde o player está. Ao reabrir, o Nexo tenta carregar a biblioteca e continuar no último vídeo e tempo salvos. Caso o navegador suspenda a autorização, use o botão **Autorizar pasta**; não é necessário procurar o diretório novamente.

O Nexo não envia os vídeos para nenhum servidor: a leitura acontece localmente no navegador. Progresso, posição de reprodução e preferências ficam no armazenamento local do navegador.

Firefox e alguns navegadores não oferecem autorização persistente para pastas. Neles, o seletor alternativo continua funcionando, mas a pasta precisará ser escolhida novamente após fechar a página.

Em **Ajustes → Progresso**, o botão **Restaurar player ao padrão** remove a pasta autorizada, o progresso e todas as preferências, além de esvaziar o armazenamento local usado pelo player. Os arquivos de vídeo não são alterados.

Em **Ajustes → Backup e transferência**, use **Exportar configurações** para baixar um arquivo JSON com preferências, progresso e posições. **Importar configurações** valida esse arquivo e restaura os dados após confirmação. A autorização da pasta não faz parte do backup e continua protegida pelo navegador.

## Atalhos

- `N`: próxima aula
- `P`: aula anterior
- Espaço, setas e demais atalhos de reprodução são fornecidos pelo player Plyr.
