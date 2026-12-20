# gera carrosseis.html com a moldura aprovada (CSS de posts.html) + slides internos e de chamada
import re, html
css = re.search(r'<style>(.*?)</style>', open('posts.html').read(), re.S).group(1)
capas = re.findall(r'(<div class="post" id="p\d">.*?<div class="seta">→</div></div>)', open('posts.html').read(), re.S)
css += """
.int{padding:0 64px}.int .num{position:absolute;left:64px;top:330px;font:700 220px/1 O;color:var(--rosa);opacity:.95}
.int h2{position:absolute;left:64px;right:64px;top:580px;font:700 92px/1.02 O;text-transform:uppercase}
.int p{position:absolute;left:64px;right:110px;top:860px;font:500 46px/1.42 I;opacity:.88}
.int p b{color:var(--rosa);font-weight:800}
.claro{background:var(--creme);color:var(--escuro)}.claro .logo{color:var(--escuro)}
.escuro{background:radial-gradient(circle at 80% 15%,#3a1530 0,#181A23 55%)}
.pag{position:absolute;left:64px;bottom:44px;font:700 26px I;letter-spacing:2px;opacity:.55;z-index:3}
.cta{background:linear-gradient(160deg,#FF1A9E,#FF2464)}.cta .logo b{background:#fff;color:var(--rosa)}
.cta h2{position:absolute;left:64px;right:64px;top:380px;font:700 120px/1.0 O;text-transform:uppercase}
.cta p{position:absolute;left:64px;right:90px;top:760px;font:500 42px/1.42 I}
.botao{position:absolute;left:64px;top:1020px;background:#fff;color:var(--rosa);font:800 44px I;padding:30px 56px;border-radius:70px;box-shadow:0 8px 18px rgba(0,0,0,.25)}
.aviso{position:absolute;left:64px;right:64px;bottom:150px;font:500 28px/1.4 I;opacity:.9}
"""
def interno(cls, n, tot, num, h2, p):
    return f'<div class="post int {cls}"><div class="logo"><b>MV</b>market vision</div><div class="num">{num}</div><h2>{h2}</h2><p>{p}</p><div class="pag">{n}/{tot}</div><div class="seta">→</div></div>'
def cta(n, tot, h2, p, aviso=''):
    a = f'<div class="aviso">{aviso}</div>' if aviso else ''
    return f'<div class="post cta"><div class="logo"><b>MV</b>market vision</div><h2>{h2}</h2><p>{p}</p><div class="botao">Link na bio ↗</div>{a}<div class="pag">{n}/{tot}</div></div>'
C = {
 1: ('claro', [
  ('01', 'Uma lista só para tudo', 'Quem comprou o curso recebe e-mail da loja. Quem é da loja recebe oferta de mentoria. Resultado: <b>descadastro</b> e cliente confuso.'),
  ('02', 'Páginas misturadas', 'Uma página tentando vender tudo não vende nada direito. Cada oferta precisa da <b>sua página</b>, com uma chamada só.'),
  ('03', 'Automação genérica', 'Boas-vindas igual para todo mundo ignora o que a pessoa veio buscar. A mensagem certa depende do <b>projeto</b> em que ela entrou.'),
  ('04', 'Uma máquina por projeto', 'Lista, páginas e automações <b>separadas</b> para cada negócio, e tudo gerenciado no mesmo painel.')],
  ('Organize seus projetos', 'Na leadlovers você cria uma máquina de vendas para cada negócio, <b>tudo dentro da mesma assinatura</b>.', '')),
 2: ('escuro', [
  ('01', 'Resposta imediata', 'Quem chama fora do horário recebe resposta <b>na hora</b>, com o próximo passo. Lead que espera esfria.'),
  ('02', 'Lembrete de pagamento', 'Gerou boleto ou parou no checkout? Um lembrete no momento certo <b>recupera vendas</b> que já eram suas.'),
  ('03', 'Boas-vindas pós-compra', 'Acesso, instruções e suporte assim que o pagamento cai. Menos dúvida, <b>menos reembolso</b>.'),
  ('04', 'Lembrete de evento', 'Aula ao vivo ou live? Avise <b>1 dia e 1 hora antes</b>. Mais gente presente, mais gente comprando.'),
  ('05', 'Reativação', 'Cliente que não compra há um tempo recebe uma mensagem com <b>novidade ou oferta</b> feita para ele.')],
  ('Coloque no automático', 'Automação de WhatsApp, e-mail e Instagram no mesmo lugar: <b>leadlovers</b>.', 'Use automação só com contatos que autorizaram receber mensagens.')),
 3: ('claro', [
  ('01', 'Captura', 'Página com uma promessa clara e um formulário curto. Troque algo de valor (aula, e-book, checklist) <b>pelo contato</b>.'),
  ('02', 'E-mail', 'Sequência de relacionamento: entregue o prometido, ensine e mostre provas <b>antes de oferecer</b>.'),
  ('03', 'Venda', 'Oferta com prazo e uma chamada só. Quem não comprou <b>volta para a sequência</b> de conteúdo.'),
  ('+', 'Meça cada etapa', 'Visitas → leads → vendas. Onde o número <b>cai mais</b> é onde você ajusta primeiro.')],
  ('Monte seu funil', 'Páginas, e-mail e automações em um lugar só, <b>sem juntar cinco ferramentas</b>.', '')),
}
corpo = ''
for k, (cls, slides, (h2, p, av)) in C.items():
    tot = len(slides) + 2
    corpo += capas[k-1].replace('class="post"', f'class="post" data-c="{k}" data-n="1"', 1)
    for i, s in enumerate(slides):
        corpo += interno(cls, i+2, tot, *s).replace('class="post', f'data-c="{k}" data-n="{i+2}" class="post', 1)
    corpo += cta(tot, tot, h2, p, av).replace('class="post', f'data-c="{k}" data-n="{tot}" class="post', 1)
open('carrosseis.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{corpo}</body></html>')
