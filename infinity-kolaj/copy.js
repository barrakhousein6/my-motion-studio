// One row per passage. Times in seconds map to the six master scenes and end.
// hook [art, prompt, title], dial [badge, title, accent],
// push [art, headline, qualifier], fold [art, caption, title],
// recap [art, three words], closing [line 1, line 2].
const passages=[
 {times:[0,140/60,323/60,507/60,691/60,786/60,896/60],
 hook:['face','muka makin','SEMBAB?'],dial:['dagu berlapis?','BUANG','AIR BERLEBIH'],
 push:['belly','PERUT BUNCIT?','selalu berangin?'],fold:['scope','untuk usus','BAKTERIA BAIK'],
 recap:['face',['KULIT','DAH','KUSAM?']],closing:['BADAN','CEPAT LESU?']},
 {times:[896/60,18.2,20.05,22.7,25.45,28.4,30.29],
 hook:['face','dalam badan','FLUSH TOKSIN'],dial:['korang nak','MOOD','STABIL?'],
 push:['smile','SHARP FOCUS','fokus korang'],fold:['brain','pastikan badan','SERAP NUTRIEN'],
 recap:['bottle',['INFINITY','PROBIOTICS','PLUS']],closing:['DALAM','SATU BOTOL']},
 {times:[30.29,32.55,35.7,38.06,41.56,43.98,46.09],
 hook:['bottle','gabungan','PROBIOTIK'],dial:['satu botol','DAN','PREBIOTIK'],
 push:['jar','MASALAH TADI','boleh dibantu'],fold:['jar','tak perlu beli','BANYAK SUPLEMEN'],
 recap:['bottle',['FOKUS','YANG','INI']],closing:['DAH LEBIH','600,000']},
 {times:[46.09,48.35,51.05,54.1,56.76,59.35,3665/60],
 hook:['bottle','lebih 600,000','BOTOL TERJUAL'],dial:['KKM dan Halal','TENGOK','REVIEW'],
 push:['smile','PUAS HATI','dan repeat order'],fold:['hand','lalu dekat','FYP KORANG?'],
 recap:['bottle',['CUBA','SEMAK','HARGA']],closing:['KALAU MURAH','GRAB TERUS!']}
]
