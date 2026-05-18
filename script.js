const LANG = {
  ja: { title:'神経衰弱',         player:'あなた',   pairs:'ペア',    yourTurn:'あなたのターン', cpuTurnText:'CPUのターン',    restart:'もう一度遊ぶ',    youWin:'あなたの勝ち！', cpuWin:'CPUの勝ち！',    draw:'引き分け！',    difficulty:'難易度',
        rulesBtn:'遊び方', howToPlay:'遊び方', closeBtn:'閉じる',
        rules: ['52枚のカードが裏向きに並んでいます。','あなたとCPUが交互に2枚のカードを表にします。','同じ数字（ランク）のカードが揃えばペア成立。そのままターン継続。','揃わなければカードを裏に戻し、相手のターンへ。','全26ペアが取られたらゲーム終了。ペアが多い方が勝ち！'] },
  en: { title:'Memory Game',      player:'You',      pairs:'pairs',  yourTurn:'Your Turn',      cpuTurnText:"CPU's Turn",    restart:'Play Again',      youWin:'You Win!',       cpuWin:'CPU Wins!',      draw:'Draw!',         difficulty:'Difficulty',
        rulesBtn:'How to Play', howToPlay:'How to Play', closeBtn:'Close',
        rules: ['52 cards are placed face down on the table.','You and the CPU take turns flipping 2 cards.','If the two cards share the same rank, it\'s a pair — you keep them and go again.','If they don\'t match, they\'re flipped back and it\'s the opponent\'s turn.','When all 26 pairs are found, the player with the most pairs wins!'] },
  zh: { title:'记忆游戏',          player:'你',       pairs:'对',     yourTurn:'你的回合',        cpuTurnText:'CPU的回合',     restart:'再玩一次',         youWin:'你赢了！',        cpuWin:'CPU赢了！',       draw:'平局！',         difficulty:'难度',
        rulesBtn:'玩法说明', howToPlay:'玩法说明', closeBtn:'关闭',
        rules: ['52张牌面朝下排列在桌上。','你和CPU轮流翻开2张牌。','如果两张牌点数相同，即为一对，继续你的回合。','不相同则翻回，换对方回合。','全部26对找完后，对数多者获胜！'] },
  ko: { title:'짝 맞추기',         player:'당신',     pairs:'쌍',     yourTurn:'당신의 차례',     cpuTurnText:'CPU 차례',      restart:'다시 하기',        youWin:'당신이 이겼습니다!', cpuWin:'CPU가 이겼습니다!', draw:'무승부!',   difficulty:'난이도',
        rulesBtn:'게임 방법', howToPlay:'게임 방법', closeBtn:'닫기',
        rules: ['52장의 카드가 뒤집어 놓여 있습니다.','당신과 CPU가 번갈아 가며 카드 2장을 뒤집습니다.','두 카드의 숫자가 같으면 한 쌍! 계속 진행합니다.','다르면 카드를 다시 뒤집고 상대방 차례가 됩니다.','26쌍을 모두 찾으면 게임 종료. 쌍이 많은 쪽이 승리!'] },
  es: { title:'Juego de Memoria',  player:'Tú',      pairs:'pares',  yourTurn:'Tu turno',        cpuTurnText:'Turno de CPU',  restart:'Jugar de nuevo',  youWin:'¡Ganaste!',      cpuWin:'¡CPU gana!',     draw:'¡Empate!',      difficulty:'Dificultad',
        rulesBtn:'Cómo jugar', howToPlay:'Cómo jugar', closeBtn:'Cerrar',
        rules: ['52 cartas están boca abajo sobre la mesa.','Tú y la CPU se turnan para voltear 2 cartas.','Si las dos cartas tienen el mismo número, ¡forman un par! Sigue tu turno.','Si no coinciden, se voltean de nuevo y es el turno del oponente.','Cuando se encuentren los 26 pares, gana quien tenga más.'] },
  fr: { title:'Jeu de Mémoire',    player:'Vous',    pairs:'paires', yourTurn:'Votre tour',      cpuTurnText:'Tour du CPU',   restart:'Rejouer',         youWin:'Vous gagnez !',  cpuWin:'CPU gagne !',    draw:'Égalité !',     difficulty:'Difficulté',
        rulesBtn:'Comment jouer', howToPlay:'Comment jouer', closeBtn:'Fermer',
        rules: ['52 cartes sont posées face cachée sur la table.','Vous et le CPU retournez chacun 2 cartes à tour de rôle.','Si les deux cartes ont le même rang, c\'est une paire ! Vous rejouez.','Sinon, les cartes sont retournées et c\'est au tour de l\'adversaire.','Quand les 26 paires sont trouvées, celui qui en a le plus gagne !'] },
  de: { title:'Memory-Spiel',      player:'Du',      pairs:'Paare',  yourTurn:'Dein Zug',        cpuTurnText:'CPU am Zug',    restart:'Nochmal spielen', youWin:'Du gewinnst!',   cpuWin:'CPU gewinnt!',   draw:'Unentschieden!', difficulty:'Schwierigkeit',
        rulesBtn:'Spielanleitung', howToPlay:'Spielanleitung', closeBtn:'Schließen',
        rules: ['52 Karten liegen verdeckt auf dem Tisch.','Du und die CPU deckt abwechselnd 2 Karten auf.','Haben beide Karten denselben Wert, ist es ein Paar – du spielst weiter.','Stimmen sie nicht überein, werden sie umgedreht und der Gegner ist dran.','Wer nach allen 26 Paaren mehr hat, gewinnt!'] },
  pt: { title:'Jogo da Memória',   player:'Você',    pairs:'pares',  yourTurn:'Sua vez',         cpuTurnText:'Vez do CPU',    restart:'Jogar novamente', youWin:'Você venceu!',   cpuWin:'CPU venceu!',    draw:'Empate!',       difficulty:'Dificuldade',
        rulesBtn:'Como jogar', howToPlay:'Como jogar', closeBtn:'Fechar',
        rules: ['52 cartas estão viradas para baixo na mesa.','Você e o CPU se revezam virando 2 cartas.','Se as duas cartas tiverem o mesmo número, é um par! Continue jogando.','Se não combinarem, as cartas são viradas e é a vez do adversário.','Quando todos os 26 pares forem encontrados, quem tiver mais vence!'] },
  it: { title:'Gioco di Memoria',  player:'Tu',      pairs:'coppie', yourTurn:'Il tuo turno',    cpuTurnText:'Turno del CPU', restart:'Gioca ancora',    youWin:'Hai vinto!',     cpuWin:'CPU ha vinto!',  draw:'Pareggio!',     difficulty:'Difficoltà',
        rulesBtn:'Come si gioca', howToPlay:'Come si gioca', closeBtn:'Chiudi',
        rules: ['52 carte sono disposte a faccia in giù sul tavolo.','Tu e il CPU vi alternate a girare 2 carte.','Se le due carte hanno lo stesso valore, è una coppia! Continui a giocare.','Se non coincidono, si girano di nuovo ed è il turno dell\'avversario.','Quando tutte le 26 coppie sono trovate, vince chi ne ha di più!'] },
  ru: { title:'Игра Память',       player:'Вы',      pairs:'пары',   yourTurn:'Ваш ход',         cpuTurnText:'Ход CPU',       restart:'Играть снова',    youWin:'Вы выиграли!',   cpuWin:'CPU выиграл!',   draw:'Ничья!',        difficulty:'Сложность',
        rulesBtn:'Как играть', howToPlay:'Как играть', closeBtn:'Закрыть',
        rules: ['52 карты лежат рубашкой вверх на столе.','Вы и CPU поочерёдно открываете по 2 карты.','Если карты одного достоинства — это пара! Ход продолжается.','Если нет — карты переворачиваются, ход переходит сопернику.','Когда найдены все 26 пар, побеждает тот, у кого их больше!'] },
  ar: { title:'لعبة الذاكرة',     player:'أنت',      pairs:'أزواج',  yourTurn:'دورك',            cpuTurnText:'دور CPU',       restart:'العب مجدداً',     youWin:'فزت!',           cpuWin:'CPU فاز!',       draw:'تعادل!',        difficulty:'الصعوبة',
        rulesBtn:'كيف تلعب', howToPlay:'كيف تلعب', closeBtn:'إغلاق',
        rules: ['تُوضع 52 بطاقة مقلوبة على الطاولة.','تتناوب أنت وـCPU في قلب بطاقتين.','إذا تطابق رقم البطاقتين فهما زوج! يستمر دورك.','إذا اختلفتا تُقلبان من جديد وينتقل الدور للخصم.','عند اكتمال الـ26 زوجاً يفوز من جمع الأكثر!'] },
  hi: { title:'मेमोरी गेम',       player:'आप',       pairs:'जोड़े',   yourTurn:'आपकी बारी',       cpuTurnText:'CPU की बारी',  restart:'फिर खेलें',       youWin:'आप जीते!',       cpuWin:'CPU जीता!',      draw:'बराबरी!',       difficulty:'कठिनाई',
        rulesBtn:'कैसे खेलें', howToPlay:'कैसे खेलें', closeBtn:'बंद करें',
        rules: ['52 कार्ड टेबल पर उल्टे रखे हैं।','आप और CPU बारी-बारी से 2 कार्ड पलटते हैं।','यदि दोनों का नंबर एक जैसा हो तो जोड़ा! आप फिर से खेलते हैं।','नहीं मिले तो कार्ड वापस पलट दिए जाते हैं, अगली बारी विरोधी की।','26 जोड़े पूरे होने पर जिसके पास अधिक जोड़े वह जीतता है!'] }
};

const DIFF_CONFIG = {
  1: { memCap:  0, smartChance: 0,    errRate: 0    },
  2: { memCap:  5, smartChance: 0.30, errRate: 0    },
  3: { memCap: 12, smartChance: 0.60, errRate: 0    },
  4: { memCap: 24, smartChance: 0.85, errRate: 0    },
  5: { memCap: 36, smartChance: 0.85, errRate: 0.22 }
};

let currentLang = 'en';

function applyLang() {
  const t = LANG[currentLang];
  document.getElementById('title').textContent             = t.title;
  document.getElementById('label-player').textContent      = t.player;
  document.getElementById('label-pairs-p').textContent     = t.pairs;
  document.getElementById('label-pairs-c').textContent     = t.pairs;
  document.getElementById('restart-btn').textContent       = t.restart;
  document.getElementById('label-difficulty').textContent  = t.difficulty;
  document.getElementById('help-btn').textContent          = t.rulesBtn;
  document.getElementById('modal-title').textContent       = t.howToPlay;
  document.getElementById('modal-close').textContent       = t.closeBtn;
  const list = document.getElementById('modal-rules');
  list.innerHTML = '';
  t.rules.forEach(function(r) {
    var li = document.createElement('li');
    li.textContent = r;
    list.appendChild(li);
  });
  updateTurnIndicator();
}

const SUITS = ['♠', '♥', '♦', '♣'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

let deck = [];
let flippedCards = [];
let matchedPairs = 0;
let playerPairs = 0;
let cpuPairs = 0;
let isPlayerTurn = true;
let isLocked = false;
let cpuMemory     = new Map();
let cpuDifficulty = 1;

function createDeck() {
  deck = [];
  for (let s = 0; s < SUITS.length; s++) {
    for (let r = 0; r < RANKS.length; r++) {
      deck.push({
        suit:  SUITS[s],
        rank:  RANKS[r],
        color: (SUITS[s] === '♥' || SUITS[s] === '♦') ? 'red' : 'black'
      });
    }
  }
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

const RANK_CODE = {
  'A':'A','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7',
  '8':'8','9':'9','10':'0','J':'J','Q':'Q','K':'K'
};
const SUIT_CODE = { '♠':'S', '♥':'H', '♦':'D', '♣':'C' };

function getCardUrl(rank, suit) {
  return 'cards/' + RANK_CODE[rank] + SUIT_CODE[suit] + '.png';
}

function renderCards() {
  var grid = document.getElementById('card-grid');
  grid.innerHTML = '';
  for (var i = 0; i < deck.length; i++) {
    var el = document.createElement('div');
    el.className = 'card';
    el.dataset.index = String(i);
    el.addEventListener('click', onCardClick);
    grid.appendChild(el);
  }
}

function addToMemory(index) {
  var cap = DIFF_CONFIG[cpuDifficulty].memCap;
  if (cap === 0) return;
  cpuMemory.set(index, deck[index]);
  if (cpuMemory.size > cap) {
    cpuMemory.delete(cpuMemory.keys().next().value);
  }
}

function findKnownPair(unmatched) {
  var idxSet = new Set(unmatched.map(function(e) { return parseInt(e.dataset.index); }));
  var seen = {};
  var result = null;
  cpuMemory.forEach(function(card, idx) {
    if (result || !idxSet.has(idx)) return;
    if (seen[card.rank] !== undefined && idxSet.has(seen[card.rank])) {
      var e1 = null, e2 = null;
      for (var i = 0; i < unmatched.length; i++) {
        var ui = parseInt(unmatched[i].dataset.index);
        if (ui === seen[card.rank]) e1 = unmatched[i];
        if (ui === idx)             e2 = unmatched[i];
      }
      if (e1 && e2) result = [e1, e2];
    } else {
      seen[card.rank] = idx;
    }
  });
  return result;
}

function flipTwoCards(c1, c2) {
  setTimeout(function() {
    showCardFace(c1);
    flippedCards.push(c1);
    setTimeout(function() {
      showCardFace(c2);
      flippedCards.push(c2);
      isLocked = true;
      checkMatch();
    }, 700);
  }, 500);
}

function showCardFace(el) {
  var card = deck[parseInt(el.dataset.index)];
  addToMemory(parseInt(el.dataset.index));
  el.dataset.face          = 'up';
  el.style.backgroundImage = 'url(' + getCardUrl(card.rank, card.suit) + ')';
  el.style.backgroundSize  = '100% 100%';
  el.style.backgroundColor = '#fffef8';
  el.style.borderColor     = '#c8c8c8';
  el.style.boxShadow       = '2px 3px 6px rgba(0,0,0,0.35)';
  el.style.opacity         = '1';
  el.textContent           = '';
}

function hideCardFace(el) {
  el.dataset.face          = '';
  el.style.backgroundImage = '';
  el.style.backgroundSize  = '';
  el.style.backgroundColor = '';
  el.style.borderColor     = '';
  el.style.boxShadow       = '';
  el.style.opacity         = '';
  el.textContent           = '';
}

function markMatched(el) {
  el.style.opacity = '0.45';
  el.style.cursor  = 'default';
  el.removeEventListener('click', onCardClick);
}

function onCardClick(e) {
  const el = e.currentTarget;
  if (!isPlayerTurn || isLocked) return;
  if (el.dataset.face === 'up') return;

  showCardFace(el);
  flippedCards.push(el);

  if (flippedCards.length === 2) {
    isLocked = true;
    checkMatch();
  }
}

function checkMatch() {
  const first  = flippedCards[0];
  const second = flippedCards[1];
  const rankA  = deck[parseInt(first.dataset.index)].rank;
  const rankB  = deck[parseInt(second.dataset.index)].rank;

  setTimeout(function () {
    if (rankA === rankB) {
      markMatched(first);
      markMatched(second);
      matchedPairs++;

      if (isPlayerTurn) {
        playerPairs++;
        document.getElementById('player-pairs').textContent = playerPairs;
      } else {
        cpuPairs++;
        document.getElementById('cpu-pairs').textContent = cpuPairs;
      }

      flippedCards = [];
      isLocked = false;

      if (matchedPairs === 26) { endGame(); return; }
      if (!isPlayerTurn) setTimeout(cpuTurn, 800);

    } else {
      hideCardFace(first);
      hideCardFace(second);
      flippedCards = [];
      isLocked = false;

      isPlayerTurn = !isPlayerTurn;
      updateTurnIndicator();
      if (!isPlayerTurn) setTimeout(cpuTurn, 800);
    }
  }, 1000);
}

function cpuTurn() {
  var all = document.querySelectorAll('.card');
  var unmatched = [];
  for (var i = 0; i < all.length; i++) {
    if (all[i].dataset.face !== 'up' && all[i].style.opacity !== '0.45') {
      unmatched.push(all[i]);
    }
  }
  if (unmatched.length < 2) return;

  var cfg   = DIFF_CONFIG[cpuDifficulty];
  var smart = Math.random() < cfg.smartChance;

  // 既知のペアを探して使う
  if (smart) {
    var pair = findKnownPair(unmatched);
    if (pair) {
      var c1 = pair[0], c2 = pair[1];
      // エキスパートはわざとミスをすることがある
      if (Math.random() < cfg.errRate) {
        var others = unmatched.filter(function(e) { return e !== c1; });
        c2 = others[Math.floor(Math.random() * others.length)];
      }
      flipTwoCards(c1, c2);
      return;
    }
  }

  // 未知のカードを優先して1枚目をランダムに選ぶ
  var unknown = unmatched.filter(function(e) {
    return !cpuMemory.has(parseInt(e.dataset.index));
  });
  var pool = unknown.length > 0 ? unknown : unmatched;
  var first = pool[Math.floor(Math.random() * pool.length)];

  setTimeout(function() {
    showCardFace(first);
    flippedCards.push(first);

    // 1枚目を見た後、記憶から同じランクのカードを探す
    var firstRank = deck[parseInt(first.dataset.index)].rank;
    var matchEl   = null;
    if (smart) {
      cpuMemory.forEach(function(card, idx) {
        if (matchEl || idx === parseInt(first.dataset.index)) return;
        if (card.rank === firstRank) {
          for (var j = 0; j < unmatched.length; j++) {
            if (parseInt(unmatched[j].dataset.index) === idx && unmatched[j] !== first) {
              matchEl = unmatched[j];
              return;
            }
          }
        }
      });
    }

    var second = matchEl;
    if (!second) {
      var rest = unmatched.filter(function(e) { return e !== first; });
      second = rest[Math.floor(Math.random() * rest.length)];
    }

    setTimeout(function() {
      showCardFace(second);
      flippedCards.push(second);
      isLocked = true;
      checkMatch();
    }, 700);
  }, 500);
}

function updateTurnIndicator() {
  const t = LANG[currentLang];
  document.getElementById('turn-indicator').textContent =
    isPlayerTurn ? t.yourTurn : t.cpuTurnText;
}

function endGame() {
  const t   = LANG[currentLang];
  const msg = document.getElementById('result-message');
  if      (playerPairs > cpuPairs) msg.textContent = t.youWin + ' ' + playerPairs + ' vs ' + cpuPairs;
  else if (cpuPairs > playerPairs) msg.textContent = t.cpuWin + ' ' + cpuPairs   + ' vs ' + playerPairs;
  else                             msg.textContent = t.draw   + ' ' + playerPairs + ' vs ' + cpuPairs;
}

function startGame() {
  playerPairs = cpuPairs = matchedPairs = 0;
  flippedCards = [];
  isPlayerTurn = true;
  isLocked = false;
  cpuMemory.clear();
  cpuDifficulty = parseInt(document.getElementById('diff-select').value) || 1;

  document.getElementById('player-pairs').textContent   = '0';
  document.getElementById('cpu-pairs').textContent      = '0';
  document.getElementById('result-message').textContent = '';
  updateTurnIndicator();

  createDeck();
  shuffle(deck);
  renderCards();
}

document.getElementById('restart-btn').addEventListener('click', startGame);

document.getElementById('lang-select').addEventListener('change', function () {
  currentLang = this.value;
  applyLang();
});

document.getElementById('diff-select').addEventListener('change', startGame);

document.getElementById('help-btn').addEventListener('click', function () {
  document.getElementById('modal-overlay').classList.add('open');
});

document.getElementById('modal-close').addEventListener('click', function () {
  document.getElementById('modal-overlay').classList.remove('open');
});

document.getElementById('modal-overlay').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('open');
});

startGame();
applyLang();
