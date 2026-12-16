// Aris Licitações — utilidades no navegador (sem servidor, sem coleta de dados)
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// 1. Banco de dados do Aris — monta busca no PNCP
$('#form-busca')?.addEventListener('submit',e=>{e.preventDefault();
 const q=$('#busca-q').value.trim(),uf=$('#busca-uf').value,mod=$('#busca-mod').value;
 const termos=[q,uf,mod].filter(Boolean).join(' ');
 const url='https://pncp.gov.br/app/editais?q='+encodeURIComponent(termos)+'&status=recebendo_proposta&pagina=1';
 $('#busca-resultado').innerHTML=`<p><strong>Sua busca no PNCP está pronta:</strong></p><p><a href="${url}" target="_blank" rel="noopener">${esc(url)}</a></p><p>Termos usados: <em>${esc(termos||'—')}</em>. No portal, refine por UF, município e modalidade nos filtros laterais. Também vale conferir o <a href="https://www.gov.br/compras/pt-br" target="_blank" rel="noopener">Compras.gov.br</a>, onde acontecem as sessões federais.</p>`;});

// 2. Boletins do Aris — perfil de alerta copiável
$('#form-boletim')?.addEventListener('submit',e=>{e.preventDefault();
 const seg=$('#bol-seg').value.trim(),uf=$('#bol-uf').value,pal=$('#bol-pal').value.trim();
 const txt=`PERFIL DE ALERTA — ARIS LICITAÇÕES\nSegmento: ${seg||'—'}\nUF de interesse: ${uf||'Todo o Brasil'}\nPalavras-chave: ${pal||'—'}\nFrequência desejada: diária`;
 const url='https://pncp.gov.br/app/editais?q='+encodeURIComponent([pal||seg,uf].filter(Boolean).join(' '))+'&status=recebendo_proposta&pagina=1';
 $('#bol-resultado').innerHTML=`<p><strong>Seu perfil de alerta:</strong></p><pre>${esc(txt)}</pre><button class="btn small" type="button" id="bol-copiar">Copiar perfil</button> <a class="btn small alt" href="${url}" target="_blank" rel="noopener">Ver editais agora no PNCP</a><p class="aviso">O envio automático de boletins do Aris está <strong>em breve</strong> — por enquanto, guarde este perfil e use o link para consultar quando quiser. Nenhum dado sai do seu navegador.</p>`;
 $('#bol-copiar').onclick=()=>navigator.clipboard?.writeText(txt).then(()=>$('#bol-copiar').textContent='Copiado!');});

// 3. Gestão de documentos — checklist com validade (localStorage)
const DOCS=[['Jurídica','Contrato social / ato constitutivo e alterações'],['Jurídica','Documento de identificação dos sócios/administradores'],['Fiscal','Certidão negativa de débitos federais e Dívida Ativa da União'],['Fiscal','Certidão de regularidade fiscal estadual'],['Fiscal','Certidão de regularidade fiscal municipal'],['Trabalhista','Certidão Negativa de Débitos Trabalhistas (CNDT)'],['Trabalhista','Certificado de Regularidade do FGTS (CRF)'],['Econômico-financeira','Balanço patrimonial e demonstrações contábeis'],['Econômico-financeira','Certidão negativa de falência/recuperação judicial'],['Técnica','Atestados de capacidade técnica'],['Técnica','Registro no conselho profissional (quando exigido)'],['Declarações','Declaração de cumprimento do art. 7º, XXXIII, da Constituição (menor)'],['Declarações','Declaração de enquadramento ME/EPP (se aplicável)']];
function renderDocs(){
 const salvos=JSON.parse(localStorage.getItem('aris-docs')||'{}');const hoje=new Date();hoje.setHours(0,0,0,0);
 const tb=$('#docs-corpo');if(!tb)return;tb.innerHTML='';
 DOCS.forEach(([cat,nome],i)=>{const v=salvos[i]||{};let classe='',badge='<span class="badge atencao">sem data</span>';
  if(v.validade){const d=new Date(v.validade+'T00:00:00');const dias=Math.round((d-hoje)/864e5);
   if(dias<0){classe='vencido';badge=`<span class="badge alerta">vencido há ${-dias} dia(s)</span>`}
   else if(dias<=30){classe='vencendo';badge=`<span class="badge atencao">vence em ${dias} dia(s)</span>`}
   else badge=`<span class="badge ok">válido (${dias} dias)</span>`}
  tb.insertAdjacentHTML('beforeend',`<tr class="${classe}"><td><input type="checkbox" data-i="${i}" class="doc-ok" ${v.ok?'checked':''} aria-label="Tenho: ${esc(nome)}"></td><td><strong>${esc(cat)}</strong><br>${esc(nome)}</td><td><input type="date" data-i="${i}" class="doc-data" value="${v.validade||''}" aria-label="Validade de ${esc(nome)}"></td><td>${badge}</td></tr>`);});
 $$('.doc-ok,.doc-data').forEach(el=>el.addEventListener('change',()=>{
  const s=JSON.parse(localStorage.getItem('aris-docs')||'{}');const i=el.dataset.i;s[i]=s[i]||{};
  if(el.classList.contains('doc-ok'))s[i].ok=el.checked;else s[i].validade=el.value;
  localStorage.setItem('aris-docs',JSON.stringify(s));renderDocs();}));}
renderDocs();

// 4. Monitoramento de chat — gerador de palavras-chave
$('#form-chat')?.addEventListener('submit',e=>{e.preventDefault();
 const base=['convocação','habilitação','recurso','prazo','suspensão','retomada','diligência','proposta','amostra','ata'];
 const extra=$('#chat-extra').value.split(',').map(s=>s.trim()).filter(Boolean);
 const lista=[...new Set([...base,...extra])];
 $('#chat-resultado').innerHTML=`<p><strong>Palavras-chave para configurar nos alertas do portal do pregão:</strong></p><p>${lista.map(esc).join(' · ')}</p><button class="btn small" type="button" id="chat-copiar">Copiar lista</button>`;
 $('#chat-copiar').onclick=()=>navigator.clipboard?.writeText(lista.join(', ')).then(()=>$('#chat-copiar').textContent='Copiado!');});

// 5. Análise de concorrentes — links oficiais por CNPJ
$('#form-conc')?.addEventListener('submit',e=>{e.preventDefault();
 const cnpj=$('#conc-cnpj').value.replace(/\D/g,'');
 $('#conc-resultado').innerHTML=`<p><strong>Roteiro de consulta${cnpj?` para o CNPJ ${esc(cnpj)}`:''}:</strong></p><ol>
 <li><a href="https://portaldatransparencia.gov.br/sancoes/consulta?cadastro=1" target="_blank" rel="noopener">CEIS — empresas inidôneas e suspensas</a> (cole o CNPJ no filtro)</li>
 <li><a href="https://portaldatransparencia.gov.br/sancoes/consulta?cadastro=2" target="_blank" rel="noopener">CNEP — empresas punidas (Lei Anticorrupção)</a></li>
 <li><a href="https://portal.tcu.gov.br/" target="_blank" rel="noopener">TCU</a> — lista de licitantes inidôneos e certidões</li>
 <li><a href="https://pncp.gov.br/app/contratos?q=${encodeURIComponent(cnpj)}&pagina=1" target="_blank" rel="noopener">Contratos no PNCP</a> — histórico de contratações</li></ol>
 <p>Verifique: sanções vigentes e prazos, órgãos sancionadores, contratos recentes no mesmo objeto e preços praticados. Guarde capturas com data como evidência.</p>`;});

// 6. Análise de mercado — média/mediana
$('#form-precos')?.addEventListener('submit',e=>{e.preventDefault();
 const vals=$('#precos').value.split(/[\s;]+/).map(s=>parseFloat(s.replace(/\./g,'').replace(',','.'))).filter(v=>isFinite(v)&&v>0).sort((a,b)=>a-b);
 if(!vals.length){$('#precos-resultado').innerHTML='<p>Cole ao menos um valor válido (ex.: 1.250,00).</p>';return}
 const media=vals.reduce((a,b)=>a+b,0)/vals.length;
 const mediana=vals.length%2?vals[(vals.length-1)/2]:(vals[vals.length/2-1]+vals[vals.length/2])/2;
 const fmt=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 $('#precos-resultado').innerHTML=`<p><strong>${vals.length} preço(s) analisado(s)</strong> — menor: ${fmt(vals[0])} · maior: ${fmt(vals[vals.length-1])}<br><strong>Média: ${fmt(media)}</strong> · <strong>Mediana: ${fmt(mediana)}</strong></p><p>A mediana costuma representar melhor o preço de mercado quando há valores extremos. Confira preços oficiais no <a href="https://pncp.gov.br/app/atas?pagina=1" target="_blank" rel="noopener">PNCP (atas)</a> e no painel de preços do Compras.gov.br.</p>`;});

// 8. Assessoria cadastral — checklist SICAF salvo
$$('.sicaf-item').forEach((el,i)=>{const s=JSON.parse(localStorage.getItem('aris-sicaf')||'{}');el.checked=!!s[i];
 el.addEventListener('change',()=>{const v=JSON.parse(localStorage.getItem('aris-sicaf')||'{}');v[i]=el.checked;localStorage.setItem('aris-sicaf',JSON.stringify(v));});});
