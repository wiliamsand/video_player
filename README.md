# Local Video Player

Abra `index.html` em um navegador Chromium moderno, como Google Chrome ou Microsoft Edge, e selecione a pasta dos vídeos na tela de configurações.

A autorização da pasta é guardada pelo navegador de forma independente da pasta onde o player está. Ao reabrir, o Local Video Player tenta carregar a biblioteca e continuar no último vídeo e tempo salvos. Caso o navegador suspenda a autorização, use o botão **Autorizar pasta**; não é necessário procurar o diretório novamente.

O Local Video Player não envia os vídeos para nenhum servidor: a leitura acontece localmente no navegador. Progresso, posição de reprodução e preferências ficam no armazenamento local do navegador.

Você pode adicionar várias bibliotecas e alternar entre elas pelo seletor da barra lateral ou pela lista nos ajustes. Cada pasta mantém separadamente o vídeo atual, as posições e as aulas assistidas.

A interface e os controles do player estão disponíveis em Português, Español e English. O idioma escolhido fica salvo com as demais preferências e também é incluído na exportação das configurações.

O backup inclui todas as bibliotecas e seus progressos. As permissões de acesso às pastas não podem ser transportadas no arquivo; após importar em outro navegador ou computador, reconecte cada pasta quando ela for aberta pela primeira vez.

Firefox e alguns navegadores não oferecem autorização persistente para pastas. Neles, o seletor alternativo continua funcionando, mas a pasta precisará ser escolhida novamente após fechar a página.

Em **Ajustes → Progresso**, o botão **Restaurar player ao padrão** remove a pasta autorizada, o progresso e todas as preferências, além de esvaziar o armazenamento local usado pelo player. Os arquivos de vídeo não são alterados.

Em **Ajustes → Backup e transferência**, use **Exportar configurações** para baixar um arquivo JSON com preferências, progresso e posições. **Importar configurações** valida esse arquivo e restaura os dados após confirmação. A autorização da pasta não faz parte do backup e continua protegida pelo navegador.

Em **Ajustes → Preferências de reprodução**, as cores principal e de destaque podem ser personalizadas. A escolha é salva automaticamente e também faz parte do arquivo de backup.

## Atalhos

- `N`: próxima aula
- `P`: aula anterior
- Espaço, setas e demais atalhos de reprodução são fornecidos pelo player Plyr.
