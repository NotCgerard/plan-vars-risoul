// webcams : simples liens vers les pages des fournisseurs, tels que publiés par les deux stations ; aucune image n'est copiée
const WC=[
[592,288,'Télémix de Chabrières','Vars · sommet du télémix','https://www.skaping.com/vars/chabrieres'],
[352,392,'Les Claux','Vars · front de neige des Claux','https://www.skaping.com/vars/les-claux'],
[866,262,'Mayt','Vars · arrivée du télésiège de la Mayt','https://www.skaping.com/vars/mayt'],
[124,352,'Peynier','Vars · sommet de Peynier','https://www.skaping.com/vars/peynier'],
[674,196,'Col de Crévoux','Vars · en haut des téléskis de Crévoux','https://www.skaping.com/vars/col-de-crevoux'],
[842,124,'Vars Speed Master','Vars · sommet du Speed Master','https://www.skaping.com/vars/speed-master'],
[612,664,'Sainte-Marie','Vars Sainte-Marie · bas du télésiège','https://app.webcam-hd.com/vars/sainte-marie'],
[1092,262,'Razis','Risoul · sommet, arrivée du R7','https://app.webcam-hd.com/risoul/sommet-razis'],
[1646,288,'Homme de Pierre','Risoul · arrivée du R3','https://app.webcam-hd.com/risoul/homme-de-pierre'],
[1410,342,'Pré du Bois','Risoul · arrivée du R8','https://app.webcam-hd.com/risoul/pre-du-bois'],
[1470,520,'Risoul 1850','Risoul · front de neige','https://app.webcam-hd.com/risoul/risoul_front']];
WC.forEach(w=>N.push({k:'cam',n:'Webcam '+w[2],pts:[[w[0],w[1]]],sub:w[3],url:w[4]}));
const site=u=>u.includes('skaping')?'skaping.com':'webcam-hd.com';
const lcam=(o,c)=>`<a class="${c}" href="${o.url}" target="_blank" rel="noopener noreferrer">Ouvrir la webcam</a>`;
