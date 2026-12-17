/*
 * code-highlight.js : nettoyage et coloration syntaxique simple des extraits
 * de code affichés dans les fiches projets.
 */
const CodeHighlight = (function () {
  const REGLES_CODE = {
    html: [
      ['comment', /<!--[\s\S]*?-->/y],
      ['template', /\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/y],
      ['tag', /<\/?[a-zA-Z][\w-]*/y],
      ['string', /"[^"\n]*"|'[^'\n]*'/y],
      ['attr', /[a-zA-Z_:][\w:.-]*(?==)/y]
    ],
    css: [
      ['comment', /\/\*[\s\S]*?\*\//y],
      ['string', /"[^"\n]*"|'[^'\n]*'/y],
      ['at', /@[a-z-]+/y],
      ['variable', /--[a-zA-Z0-9-]+/y],
      ['color', /#[0-9a-fA-F]{3,8}\b/y],
      ['property', /[a-z-]+(?=\s*:)/y],
      ['number', /\b\d+(?:\.\d+)?(?:px|rem|em|s|ms|%|vh|dvh|vw|fr)?\b/y]
    ],
    python: [
      ['comment', /#[^\n]*/y],
      ['string', /"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
      ['decorator', /@[A-Za-z_][\w.]*/y],
      ['keyword', /\b(?:def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|None|True|False|raise|try|except|with|lambda|is|pass|break|continue|self)\b/y],
      ['number', /\b\d+(?:\.\d+)?\b/y]
    ],
    js: [
      ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
      ['string', /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/y],
      ['keyword', /\b(?:const|let|var|function|return|if|else|for|while|document|window|true|false|null|undefined|new|of|in)\b/y],
      ['number', /\b\d+(?:\.\d+)?\b/y]
    ]
  };

  function nettoyerCode(code) {
    const lignes = String(code).replace(/\r\n/g, '\n').split('\n');
    while (lignes.length && !lignes[0].trim()) {
      lignes.shift();
    }
    while (lignes.length && !lignes[lignes.length - 1].trim()) {
      lignes.pop();
    }
    const retraits = lignes.filter(function (ligne) {
      return ligne.trim();
    }).map(function (ligne) {
      return ligne.match(/^ */)[0].length;
    });
    const minimum = retraits.length ? Math.min.apply(null, retraits) : 0;
    return lignes.map(function (ligne) {
      return ligne.slice(minimum);
    }).join('\n');
  }

  function ajouterToken(liste, type, texte) {
    if (type === 'plain' && liste.length && liste[liste.length - 1].type === 'plain') {
      liste[liste.length - 1].texte += texte;
      return;
    }
    liste.push({ type: type, texte: texte });
  }

  function decouperCode(code, langage) {
    const texte = String(code);
    const regles = REGLES_CODE[langage] || [];
    const tokens = [];
    let position = 0;
    while (position < texte.length) {
      let trouve = null;
      for (let index = 0; index < regles.length; index += 1) {
        const regle = regles[index];
        regle[1].lastIndex = position;
        const resultat = regle[1].exec(texte);
        if (resultat && resultat.index === position && resultat[0].length) {
          trouve = { type: regle[0], texte: resultat[0] };
          break;
        }
      }
      if (trouve) {
        ajouterToken(tokens, trouve.type, trouve.texte);
        position += trouve.texte.length;
        continue;
      }
      ajouterToken(tokens, 'plain', texte[position]);
      position += 1;
    }
    return tokens;
  }

  function numerosLignes(code) {
    const total = code.split('\n').length;
    const lignes = [];
    for (let index = 1; index <= total; index += 1) {
      lignes.push(String(index));
    }
    return lignes.join('\n');
  }

  return { nettoyerCode, decouperCode, numerosLignes };
})();
