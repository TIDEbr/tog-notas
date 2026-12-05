# TOG notas — V8.7 — PWA offline

Este pacote contém apenas a aplicação pública, sem dados editoriais. Não contém credenciais. **Não envie o arquivo de projeto privado ou backups para este repositório.**

1. Crie um repositório público no GitHub (ex.: togbloco), envie os arquivos extraídos na raiz, faça commit.
2. Settings → Pages → Deploy from a branch → main → /(root) → Save.
3. Abra o endereço publicado no Chrome Android. Use Instalar aplicativo, se disponível, ou menu ⋮ → Adicionar à tela inicial → Instalar. Confirme em chrome://webapks.
4. Abra o app e importe o JSON privado fornecido separadamente, transferindo-o para o celular. O arquivo inclui a cobertura de sexta-feira. Não carregue esse JSON no repositório público.
5. Confira notas, calendário, dossiês, histórico. Feche/reabra em modo avião, faça uma anotação de teste e exporte cobertura.

A versão antiga do Netlify permanece independente. Não limpe os dados dela. A troca de origem exige migração por arquivo. Os registros e o projeto ficam em IndexedDB/localStorage local; não são sincronizados automaticamente. Exporte o ZIP privado para backup. Uma atualização editorial em formato cena-project-v1 pode ser importada sem substituir registros, mantendo IDs. GitHub Pages serve os arquivos estáticos, não grava no GitHub. Para cópia remota, guarde os backups em um repositório privado (upload manual) ou Drive; não há login/sincronização via API nesta versão. O site público não contém dados, mas qualquer visitante pode usar uma cópia vazia. Não é proteção contra pessoas com acesso ao próprio aparelho.

## V8.1
Abertura visual com ícone existente e indicador indeterminado de leitura dos registros locais, transição breve sem espera artificial, áreas seguras e indicação de cache offline verificada. Sem login, cofre ou alteração do formato de dados. O splash nativo depende do Android/navegador; a tela interna é do aplicativo. Mantenha o mesmo endereço para preservar os dados da V8 e faça backup antes de atualizar.

## V8.2
A programação é ordenada pelo número informado, mesmo antes de marcar o show como acompanhado. Toque no número ou em + ao lado da banda para editar sem abrir a ficha. Números repetidos são sinalizados, não alterados automaticamente. Sem número e ausências ficam no fim; o relatório e a navegação entre artistas usam a mesma ordenação. Mesmo armazenamento e formato de backup.

## V8.4 — Perfis editoriais
- Mantém a estrutura da V8.2, a ordenação e os identificadores; não usa login, servidor de dados ou chave.
- Home → Perfis de artistas: busca offline por nome, cidade, gênero, formação, tags, redes e texto; filtro por evento. Na programação, use Consultar perfis deste evento ou abra a ficha → Perfil / dossiê.
- Editar perfil permite adicionar uma foto ou logo do aparelho. A imagem é reduzida a até 560 px, guardada localmente e incluída no backup. Links externos exigem internet; não são carregados automaticamente. As iniciais indicam ausência de foto, não uma imagem real da banda.
- Dados privados separados: se já usa o aplicativo, faça backup e importe **CenaBR_V8_6_ATUALIZAR_DOSSIES.json** (somente projeto; não substitui anotações). Se é uma instalação vazia, importe **CenaBR_V8_6_PRIVADO_COMPLETO.json**. Nunca suba esses JSONs ao GitHub público. Mantenha o mesmo endereço e não desinstale antes de exportar um backup.
- Pesquisa estruturada para 45 artistas (20 históricos, 25 das seletivas 3–5); outros 68 têm ficha e referência de programação, ainda sem pesquisa individual. A página atualizada confirma Jovita na seletiva #4; a versão antiga diverge. Fotos externas não foram baixadas: o ambiente de execução não permitiu transferência; referências de imagem e edição local estão disponíveis. Dados incertos foram explicitados.
- Testes: validação de sintaxe JS e lógica em Node, compatibilidade de projeto anterior, preservação dos registros, pesquisa, ordenação, validação de imagens e campos locais. Chromium bloqueou a abertura do servidor local; instalação PWA e operação no Android não foram comprovadas.

## V8.4 — repertório rápido
Em Resenha, marque Tocou, Não tocou ou A confirmar; toque novamente para desmarcar. Sem marcação não significa ausência. Adicione outra música (já marcada Tocou, editável). Catálogo no projeto privado, marcações no backup local e relatório. Importe atualização de dossiês sem substituir os registros. Catálogo parcial; Dr Drunk e Lampur sem faixas confirmadas. Não é setlist previsto.

## V8.5 — Referências sonoras
Repertório compacto: ♫ Ouvir abre uma referência por faixa; ♫ Lançamento indica página de EP/álbum para localizar a música. YouTube, Spotify e Apple Music usam player incorporado quando o serviço permite. Bandcamp, Amazon Music, Palco MP3, Audiomack e outros abrem a página externa. Nenhuma mídia externa é carregada antes de tocar no botão; sem rede o registro continua disponível. Fechar o diálogo remove o iframe. Não há downloads de áudio, login ou capas novas. Disponibilidade, controles e reprodução dependem do serviço e região.
Importe o JSON de atualização somente depois de atualizar o aplicativo; preserve os backups originais. Pesquisa parcial: links ausentes permanecem sem botão. Links de catálogo prévios não são considerados faixas diretas.

Validação V8.5: Node (sintaxe, validação/importação lógica, marcações e rotas de player); comparação integral dos registros privados. Chromium recusou localhost (ERR_BLOCKED_BY_ADMINISTRATOR); reprodução externa, instalação e teste real offline no Android não verificados.

## V8.6 — Cobertura rápida
- Cinco abas: Cobertura (padrão), Repertório, Perfil, Resenha e Detalhes. Marcações de público e som, formação com contadores e integrantes divulgados, confirmação de pontos de atenção específicos, fotografia, gancho editorial, pendências e conexões observadas. Sem seleção automática de fatos. Contadores vazios não significam zero.
- Repertório: foto de setlist importada da galeria (até quatro cópias JPEG compactadas por artista, 1800 px); mantenha a original. Transcreva os títulos, reorganize com setas; aparecem primeiro no repertório, sem confirmação automática. Os links sonoros anteriores permanecem.
- Programação: comparação entre dois artistas e revisão pós-evento, com marcação de pendências ou revisão concluída. Cronologia inclui horários de registro de áudios, fotos de setlist e citações. Exportação TXT inclui campos novos; backup inclui fotos compactadas e marcações.
- JSONs privados incluem nomes divulgados de 13 artistas, pontos de atenção de 25 artistas e pistas de conexões da pesquisa anterior. Importação de atualização preserva o estado; para instalação vazia use o completo. Nenhuma pesquisa externa nova nesta revisão.
- Testes: sintaxe JS, integridade ZIP, preservação de estado, áudio e artigo. Teste de interface Chromium em DOM isolado com armazenamento simulado: navegação, marcações, contadores, seleção de integrante, foto, transcrição, repertório, relatório, comparação, revisão e restauração do estado simulado. A navegação normal foi bloqueada pelo ambiente; instalação, cache real, IndexedDB real e microfone no Android ainda precisam de teste.

### V8.6.2 — instalação e navegação
- Ícone e manifesto preservados, mesma URL e identidade; não reinstale nem limpe os dados.
- Instalação disponível também na tela inicial após importar o projeto.
- Voltar percorre as abas visitadas; diálogos são fechados antes de navegar. No modo independente, após interação, a raiz pede confirmação de saída. O sistema pode ignorar a proteção antes da primeira interação ou ao encerrar o processo; não é bloqueio nativo do Android.
- JSONs da V8.6 continuam compatíveis e não precisam ser reimportados.

### V8.6.2 — Auditoria de alterações
- Cronologia → Histórico de alterações: antes/depois, horário, motivo opcional. Exportação JSON do dia ou geral. Arquivos → Histórico de alterações exporta tudo. O ZIP completo inclui `alteracoes.json`.
- Auditoria começa com esta versão; cronologia e estado antigos permanecem, sem reconstruir valores anteriores desconhecidos. Texto consecutivo no mesmo campo é agrupado em até 20 segundos.
- Fotos e áudios não entram como binário na auditoria; apenas metadados. O JSON de auditoria não é restaurável e não substitui o backup. Dados ficam locais até exportar. Atualizar o projeto registra mudanças de programação; restaurar um backup recupera o histórico daquele backup e inicia nova referência.

### V8.6.3 — Cronômetros de cobertura
- Cronômetros independentes por apresentação e evento, calculados a partir dos horários gravados. Iniciar/finalizar em um toque, sem gravar a cada segundo.
- Ao voltar de outra tela, suspensão ou reabertura, a duração é recalculada a partir do relógio do dispositivo. Não exige execução em segundo plano.
- Horários manuais, auditoria, backup e relatório preservados; duração final só é calculada para pares válidos.
- Encerrar o dia encerra o cronômetro geral se estiver ativo; apresentações sem fim não são encerradas automaticamente.

## V8.7 — Identidade TOG notas
Nome, título, ícones e abertura monocromática atualizados. A abertura usa uma única marca e indicador indeterminado, sem atraso artificial. O evento Circuito Cena BR mantém sua identificação. Preserve o endereço, id, escopo, chaves de armazenamento e formatos de backup. A atualização do nome/ícone pelo Android depende do navegador; não é necessário reinstalar para atualizar o código. Se mudar o endereço, faça migração com backup.
