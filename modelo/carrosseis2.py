# carrosséis 4–7 (24 a 27/12) com a mesma moldura aprovada; CSS reaproveitado de carrosseis.html
import re
css = re.search(r'<style>(.*?)</style>', open('carrosseis.html').read(), re.S).group(1) + """
.vis{position:absolute;left:64px;right:64px;top:200px;z-index:1}
.cx{display:flex;gap:28px}.cx div{flex:1;height:560px;border-radius:34px;display:flex;flex-direction:column;justify-content:center;padding:0 36px;box-shadow:0 8px 18px rgba(0,0,0,.32)}
.cx b{font:700 84px O;text-transform:uppercase}.cx span{font:500 38px/1.35 I;margin-top:10px}
.lin{height:150px;border-radius:30px;background:#FFE6F2;margin-bottom:30px;display:flex;align-items:center;gap:30px;padding:0 40px;font:800 50px I;color:var(--escuro)}
.lin i{width:72px;height:72px;border-radius:50%;background:var(--rosa);display:grid;place-items:center;color:#fff;font:800 32px I;font-style:normal}
.big{font:700 400px/0.9 O;color:var(--rosa);letter-spacing:-4px}
"""
def interno(cls, n, tot, num, h2, p):
    return f'<div class="post int {cls}"><div class="logo"><b>MV</b>market vision</div><div class="num">{num}</div><h2>{h2}</h2><p>{p}</p><div class="pag">{n}/{tot}</div><div class="seta">→</div></div>'
def cta(n, tot, h2, p):
    return f'<div class="post cta"><div class="logo"><b>MV</b>market vision</div><h2>{h2}</h2><p>{p}</p><div class="botao">Link na bio ↗</div><div class="pag">{n}/{tot}</div></div>'
def capa(cls, vis, tag, h1):
    cor = 'style="color:var(--escuro)"' if cls == 'claro' else ''
    return f'<div class="post {cls}"><div class="logo"><b>MV</b>market vision</div><div class="vis">{vis}</div>{"<div class=sombra></div>" if cls != "claro" else ""}<div class="base"><span class="tag">{tag}</span><h1 {cor}>{h1}</h1></div><div class="barra"></div><div class="seta">→</div></div>'
C = {
 4: ('escuro', capa('escuro', '<div class="cx"><div style="background:#2a2c38;color:#bbb"><b>Seguidor</b><span>alcance depende do algoritmo</span></div><div style="background:var(--rosa);color:#fff"><b>Lead</b><span>contato direto e seu</span></div></div>', 'REPORTAGEM', 'Sua lista vale mais que <em>seus seguidores</em>'), [
  ('01', 'O alcance não é seu', 'No feed, quem decide quantas pessoas veem seu post é <b>o algoritmo</b>. Hoje vai bem, amanhã cai.'),
  ('02', 'A lista é sua', 'Um e-mail na lista é um contato que <b>você</b> pode chamar quando quiser, sem depender de alcance.'),
  ('03', 'Seguidor vira lead', 'Ofereça algo de valor na bio (aula, checklist, e-book) em troca do <b>e-mail</b>.'),
  ('04', 'Lead vira cliente', 'Com uma sequência de e-mails, você <b>ensina antes de vender</b>.')],
  ('Comece sua lista', 'Página de captura e e-mail no mesmo lugar: <b>leadlovers</b>.')),
 5: ('claro', capa('claro', ''.join(f'<div class="lin"><i>✓</i>{t}</div>' for t in ['Promessa clara', 'Presente de valor', 'Formulário curto', 'Uma chamada só']), 'CHECKLIST', '4 itens que toda <em>página de captura</em> precisa ter'), [
  ('01', 'Promessa clara', 'O título diz <b>o que a pessoa ganha</b> em uma frase. Sem enrolação.'),
  ('02', 'Um presente de valor', 'Aula, checklist, e-book: algo que <b>valha o contato</b> da pessoa.'),
  ('03', 'Formulário curto', 'Nome e e-mail bastam. <b>Cada campo a mais</b> é um motivo para desistir.'),
  ('04', 'Uma chamada só', 'Sem menu e sem links para fora. <b>Um botão</b>, uma ação.')],
  ('Monte a sua', 'Crie páginas de captura e ligue direto à sua lista na <b>leadlovers</b>.')),
 6: ('escuro', capa('escuro', '<div class="big">TOP 5</div>', 'RANKING', '5 tarefas de marketing para <em>automatizar hoje</em>'), [
  ('01', 'Boas-vindas ao lead', 'Quem se cadastra recebe o presente <b>na hora</b>, sem você fazer nada.'),
  ('02', 'Sequência de e-mails', 'Mensagens programadas que <b>ensinam</b> o lead dia após dia.'),
  ('03', 'Lembrete de pagamento', 'Boleto gerado? Um lembrete automático <b>recupera a venda</b>.'),
  ('04', 'Pós-compra', 'Acesso, instruções e suporte <b>assim que a compra cai</b>.'),
  ('05', 'Reativação', 'Quem sumiu recebe uma mensagem com <b>novidade ou oferta</b>.')],
  ('Coloque no automático', 'E-mail, WhatsApp e funis automáticos na <b>leadlovers</b>.')),
 7: ('claro', capa('claro', '<div class="big" style="text-decoration:line-through;text-decoration-thickness:22px">MITO</div>', 'MITOS', '3 mitos sobre <em>e-mail marketing</em>'), [
  ('01', 'E-mail morreu', '<b>Mito.</b> E-mail continua sendo um canal direto e seu, sem depender de algoritmo.'),
  ('02', 'Precisa de lista enorme', '<b>Mito.</b> Uma lista pequena e engajada pode vender mais que uma grande e fria.'),
  ('03', 'É só mandar oferta', '<b>Mito.</b> Quem só vende cansa a lista. Relacionamento vem antes.')],
  ('Comece do jeito certo', 'Lista, e-mails e automações em um lugar só: <b>leadlovers</b>.')),
}
corpo = ''
tag = lambda h, k, n: h.replace('class="post', f'data-c="{k}" data-n="{n}" class="post', 1)
for k, (cls, cp, slides, (h2, p)) in C.items():
    tot = len(slides) + 2; corpo += tag(cp, k, 1)
    for i, s in enumerate(slides): corpo += tag(interno(cls, i + 2, tot, *s), k, i + 2)
    corpo += tag(cta(tot, tot, h2, p), k, tot)
open('carrosseis2.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{corpo}</body></html>')
