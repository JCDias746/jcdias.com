/* =========================================================
   MEDIÇÃO DO SITE · Pixel da Meta (J. C. Dias)

   PÁGINA NOVA: cole uma linha antes de </head>

   Página de venda (troque pelo código do produto na Hotmart):
   <script src="/assets/js/medicao.js" data-produto="U108240157U" defer></script>

   Página sem produto:
   <script src="/assets/js/medicao.js" defer></script>

   Página com formulário (conta o cadastro quando a mensagem
   de sucesso aparece):
   <script src="/assets/js/medicao.js" data-cadastro="#done" data-nome="Teste" defer></script>

   PRODUTO NOVO: acrescente uma linha em PRODUTOS.
   O código é o que vem depois de pay.hotmart.com/
   A compra (Purchase) é registrada pela Hotmart, não aqui.
   ========================================================= */
(function(){
  if(window.__medicaoJC) return;
  window.__medicaoJC = true;

  var PIXEL_ID = '2122287675194601';

  var PRODUTOS = {
    U108240157U: {nome:'A Forja', valor:1997},
    Y108191253K: {nome:'STRIPPED · Liderando Sem Título (treinamento)', valor:297},
    U108185543N: {nome:'STRIPPED (livro)', valor:67},
    Q107758655U: {nome:'Do Escuro à Luz (4 livros digitais)', valor:197},
    N107210576J: {nome:'Recomeçar com Propósito (ebook)', valor:27},
    C107208791R: {nome:'Recomeçar com Propósito (físico)', valor:47},
    K107210239H: {nome:'Quando Morri por Dentro (ebook)', valor:67},
    G107039692K: {nome:'Quando Morri por Dentro (físico)', valor:127},
    W107210420T: {nome:'De Volta Para o Nada (ebook)', valor:67},
    D107208767P: {nome:'De Volta Para o Nada (físico)', valor:127}
  };

  var tag = document.currentScript;
  var cfg = tag ? tag.dataset : {};

  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
  (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');

  function dados(codigo){
    var p = PRODUTOS[codigo], d = {content_ids:[codigo], content_type:'product'};
    if(p){ d.content_name = p.nome; d.value = p.valor; d.currency = 'BRL'; }
    return d;
  }

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
  if(cfg.produto) fbq('track', 'ViewContent', dados(cfg.produto));

  /* Início de compra: todo link para a Hotmart, uma vez por produto a cada visita à página */
  var contados = {};
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href*="pay.hotmart.com/"]') : null;
    if(!a) return;
    var m = a.href.match(/pay\.hotmart\.com\/([A-Za-z0-9]+)/);
    if(!m || contados[m[1]]) return;
    contados[m[1]] = true;
    fbq('track', 'InitiateCheckout', dados(m[1]));
  }, true);

  /* Cadastro: só conta quando a mensagem de sucesso aparece depois do envio.
     Nome e e-mail nunca são enviados. */
  if(cfg.cadastro){
    var enviado = false;
    document.addEventListener('submit', function(){
      if(enviado) return;
      var n = 0, t = setInterval(function(){
        var ok = document.querySelector(cfg.cadastro);
        if(ok && ok.getClientRects().length && !enviado){
          enviado = true; clearInterval(t);
          fbq('track', 'Lead', {content_name: cfg.nome || document.title});
        } else if(++n > 60){ clearInterval(t); }
      }, 250);
    }, true);
  }
})();
