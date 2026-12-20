# Market Vision: como produzir os posts

Perfil: Instagram @mktvisionofc. Notícias, tendências e táticas de marketing digital para quem vende online.
Afiliado da leadlovers: o link da bio é o de afiliado. Só cite o que está no site oficial da leadlovers.

## Pauta: tendências do momento
- Antes de cada semana, pesquise o que está em alta: notícias de marketing e negócios, trends do Instagram e TikTok, memes, economia e finanças, política.
- Use busca na web e fontes confiáveis. Toda notícia ou número precisa de fonte conferida e data recente. Nada inventado.
- Puxe todo tema para o público do perfil: o que isso ensina sobre vender, marketing ou dinheiro.
- Política: fale de fatos e do impacto em negócios (impostos, regras, Pix, economia). Não tome partido, não ataque pessoas, não faça propaganda eleitoral.
- Humor: memes e trends adaptados ao marketing. Não use imagem, áudio ou personagem de terceiros sem direito de uso.
- No máximo 10% dos posts com chamada direta para a leadlovers.

## Formatos
- Carrossel 1080×1350: modelo em `modelo/` (`carrosseis*.py` + `tirar*.js`). Capa com etiqueta + manchete condensada; slides internos; chamada final rosa.
- Reel 1080×1920 no estilo Apollo: motor em `modelo/reels/motor.js`; roteiros em `modelo/reels/roteiros/`; áudio em `modelo/audio_motor.py`.
- Reels alternam: um com narração da Betina (ElevenLabs, voz "Betina - Comercial e vibrante", eleven_v3, 1 geração) e um sem narração.

## Fluxo (obrigatório)
1. Mostrar a pauta da semana com as fontes. O dono aprova.
2. Narrações: informar o custo em créditos antes de gerar.
3. Mostrar os quadros dos Reels e as capas. Só renderizar depois de "pode renderizar".
4. Subir em `posts/AAAA-MM-DD-*/`, fazer push na `main` e agendar no Metricool (marca mktvisionofc): Reel às 12h10 e carrossel às 18h40, horário de Brasília.
5. Agendar um post por chamada e conferir a lista do Metricool antes de repetir qualquer agendamento, para não duplicar.
