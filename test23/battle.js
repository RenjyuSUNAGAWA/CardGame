document.addEventListener('DOMContentLoaded', () => {
    const selectedCardsData = sessionStorage.getItem('selectedCards'); // カード選択画面からの初回データ
    const battle1StateData = sessionStorage.getItem('battle1State'); // battle.htmlのゲーム状態保存用キー
    const battle2StateData = sessionStorage.getItem('battle2State'); // battle2.jsが保存したPlayer2のゲーム状態 // ★追加

    const playerHandContainer = document.getElementById('player-hand-container');
    const deckContainer = document.getElementById('deck-container');
    const deckPlaceholder = document.getElementById('deck-placeholder');
    const battleArea = document.getElementById('battle-area');
    const graveyardContainer = document.getElementById('graveyard-container');
    const graveyardPlaceholder = document.getElementById('graveyard-placeholder');
    const graveyardCountElement = document.getElementById('graveyard-count');
    const graveyardModal = document.getElementById('graveyard-modal');
    const graveyardCardList = document.getElementById('graveyard-card-list');
    const closeModalButton = document.querySelector('#graveyard-modal .close-button');

    // Player 2 のバトルエリア表示用要素を取得 // ★追加
    const battleAreaPlayer2 = document.getElementById('battle-area2'); 

    // HPバー要素の取得
    const playerHpBarWrapper = document.querySelector('.hp-bar-wrapper');
    const initialHpInput = document.getElementById('initial-hp-input');
    const setHpButton = document.getElementById('set-hp-button');
    const playerHpValueElement = document.getElementById('player-hp-value');
    const playerMaxHpElement = document.getElementById('player-max-hp');
    const playerHpFillElement = document.querySelector('#player-hp-bar .hp-fill');
    const playerHpBarElement = document.getElementById('player-hp-bar');

    let currentPlayerHp;
    let maxPlayerHp = 1000;

    let deck = [];
    let hand = [];
    let cardsInBattleArea = [];
    let graveyard = [];
    let cardsInBattleAreaPlayer2 = []; // Player2のバトルエリア用配列 // ★追加
    let enemyHp;

    let draggedCardData = null;
    let draggedCardElement = null;
    let dragOrigin = null;
    let dropTargetIndex = -1;

    const insertIndicator = document.createElement('div');
    insertIndicator.classList.add('insert-indicator');
    if (battleArea) {
        battleArea.appendChild(insertIndicator);
    }

    const handPlaceholder = document.createElement('p');
    handPlaceholder.classList.add('hand-placeholder');
    handPlaceholder.textContent = '手札にカードがありません。';

    let energy = 0;
    const energyValueElement = document.getElementById('energy-value');
    const energyCircle = document.getElementById('energy-circle');

    // セッションから復元
    const storedEnergy = sessionStorage.getItem('energyValue');
    if (storedEnergy !== null) {
        energy = parseInt(storedEnergy, 10);
        energyValueElement.textContent = energy;
    }

    if (energyCircle) {
        energyCircle.addEventListener('click', (e) => {
            const rect = energyCircle.getBoundingClientRect();
            const clickY = e.clientY;
            const centerY = rect.top + rect.height / 2;

            if (clickY < centerY) {
                energy++;
            } else {
                if (energy > 0) energy--;
            }

            energyValueElement.textContent = energy;
            sessionStorage.setItem('energyValue', energy); // ← 保存
        });
    }



    let shield = 0;
    const shieldValueElement = document.getElementById('shield-value');
    const shieldIcon = document.getElementById('shield-icon');

    // セッションストレージから復元
    const storedShield = sessionStorage.getItem('shieldValue');
    if (storedShield !== null) {
        shield = parseInt(storedShield, 10);
        shieldValueElement.textContent = shield;
    } else {
        shieldValueElement.textContent = shield; // 初期値
    }

    if (shieldIcon) {
        shieldIcon.addEventListener('click', (e) => {
            const rect = shieldIcon.getBoundingClientRect();
            const clickY = e.clientY;
            const centerY = rect.top + rect.height / 2;

            if (clickY < centerY) {
                shield++;
            } else {
                if (shield > 0) shield--;
            }

            shieldValueElement.textContent = shield;
            sessionStorage.setItem('shieldValue', shield); // ← 保存
        });
    }

    const diceButton = document.getElementById('dice-button');
    const dots = Array.from(diceButton.querySelectorAll('.dot'));

    const dicePatterns = {
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };

    diceButton.addEventListener('click', () => {
        const roll = Math.floor(Math.random() * 6) + 1;
        dots.forEach(dot => dot.style.opacity = '0');
        dicePatterns[roll].forEach(index => {
            dots[index].style.opacity = '1';
        });
    });


    // --- ゲームの状態を保存する関数 ---
    function saveBattle1State() {
        // backButtonが押された場合の処理
        const backPressed = sessionStorage.getItem('backPressed');
        if (backPressed === 'true') {
            sessionStorage.removeItem('selectedCards');
            sessionStorage.removeItem('selectedCards2');
            sessionStorage.removeItem('battle1State');
            sessionStorage.removeItem('battle1State2');
            sessionStorage.removeItem('battle2State');
            sessionStorage.removeItem('battle2State2');
            sessionStorage.removeItem('backPressed');
            sessionStorage.removeItem('energyValue');
            sessionStorage.removeItem('energyValue2');
            sessionStorage.removeItem('shieldValue');
            sessionStorage.removeItem('shieldValue2');
            console.log('Back button pressed — game state cleared.');
            return; // 保存処理はスキップ
        }

        const stateToSave = {
            hand: hand,
            deck: deck,
            cardsInBattleArea: cardsInBattleArea,
            graveyard: graveyard,
            currentPlayerHp: currentPlayerHp
        };
        sessionStorage.setItem('battle1State', JSON.stringify(stateToSave));
        sessionStorage.setItem('battle2State2', JSON.stringify({
            cardsInbattleArea2: cardsInBattleArea,
            currentPlayerHp2: currentPlayerHp
        }));
        console.log('Battle 1 state saved.');
    }


    // --- ユーティリティ関数 ---
    function adjustFontSizeToFit(element, maxWidth, minFontSizePx = 8) {
        let currentFontSize = parseFloat(window.getComputedStyle(element).fontSize);
        element.style.whiteSpace = 'nowrap';
        element.style.fontSize = currentFontSize + 'px';
        while (element.scrollWidth > maxWidth && currentFontSize > minFontSizePx) {
            currentFontSize -= 0.5;
            element.style.fontSize = currentFontSize + 'px';
        }
        if (element.scrollWidth > maxWidth && currentFontSize <= minFontSizePx) {
            element.style.textOverflow = 'ellipsis';
            element.style.overflow = 'hidden';
        } else {
            element.style.textOverflow = 'clip';
            element.style.overflow = 'visible';
        }
    }

    let countdown;
    let remainingSeconds = 600;
    let isRunning = true;  // タイマーが動作中かどうか


    function updateDisplay(seconds) {
        const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
        const secs = String(seconds % 60).padStart(2, '0');
        document.getElementById('countdown-display').textContent = `${mins}:${secs}`;
    }

    function startCountdown() {
        clearInterval(countdown);
        countdown = setInterval(() => {
            if (remainingSeconds > 0) {
                remainingSeconds--;
                updateDisplay(remainingSeconds);
            } else {
                clearInterval(countdown);
            }
        }, 1000);
    }

    const toggleButton = document.getElementById('toggle-timer-button');

    toggleButton.addEventListener('click', () => {
        if (isRunning) {
            clearInterval(countdown);
            isRunning = false;
            toggleButton.textContent = 'スタート';
        } else {
            const input = document.getElementById('timer-input').value;
            if (input && !isNaN(input)) {
                remainingSeconds = parseInt(input, 10);
            }
            updateDisplay(remainingSeconds);
            startCountdown();
            isRunning = true;
            toggleButton.textContent = 'ストップ';
        }
    });

    updateDisplay(remainingSeconds);
    startCountdown(); // 自動開始

    function createCardElement(characterData, fromGraveyardModal = false) {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('card-container');
        cardContainer.setAttribute('draggable', fromGraveyardModal ? 'false' : 'true'); 
        cardContainer.dataset.cardName = characterData.name; 

        const cost = document.createElement('div');
        cost.classList.add('character-cost');
        cost.textContent = characterData.cost;

        const img = document.createElement('img');
        img.classList.add('card-image');
        img.src = characterData.image; 
        img.alt = characterData.name;
        img.setAttribute('draggable', 'false'); 

        const nameDiv = document.createElement('div');
        nameDiv.classList.add('character-name');
        nameDiv.innerHTML = characterData.name;

        if (characterData.name && characterData.name.includes('<span class="large-font">GAME</span>')) {
            nameDiv.classList.add('name-game-offset');
        }
        if (characterData.name === 'シャギーとスクービー・ドゥー') {
            nameDiv.classList.add('name-gjaggy-offset');
        }
        if (characterData.name === '30キロ以下で走る極悪ライダー') {
            nameDiv.classList.add('name-30-offset');
        }   
        if (characterData.name === '新しい学校のリーダーズ') {
            nameDiv.classList.add('name-school-offset');
        }
        if (characterData.name === 'テバムラサキホネツバメ') {
            nameDiv.classList.add('name-mura-offset');
        }                   

        const descDiv = document.createElement('div');
        descDiv.classList.add('card-description');
        descDiv.innerHTML = characterData.description;  

        const power = document.createElement('div');
        power.classList.add('character-power');
        power.textContent = characterData.power;

        descDiv.appendChild(power);

        cardContainer.appendChild(cost);
        cardContainer.appendChild(img);
        cardContainer.appendChild(nameDiv);
        cardContainer.appendChild(descDiv);

        return cardContainer;
    }

    // 山札の表示を更新する関数
    function updateDeckDisplay() {
        const existingDeckCards = deckContainer.querySelectorAll('.card-container');
        existingDeckCards.forEach(card => card.remove());

        if (deck.length > 0) {
            deckPlaceholder.style.display = 'none';
            deckPlaceholder.style.backgroundColor = '#555'; 
            deckPlaceholder.style.color = 'white'; 
            
            deck.forEach((character, index) => {
                const deckCardElement = createCardElement(character); 
                deckCardElement.style.position = 'absolute';
                deckCardElement.style.top = `${index * 1}px`;
                deckCardElement.style.left = `${index * 1}px`;
                deckCardElement.style.zIndex = index;

                deckCardElement.innerHTML = '';
                deckCardElement.classList.add('card-back');
                deckCardElement.style.cursor = 'pointer';
                // 山札の一番上のカードのみドラッグ可能にする
                if (index === deck.length - 1) { // 最後に追加されたカードが一番上
                    deckCardElement.setAttribute('draggable', 'true');
                    deckCardElement.addEventListener('dragstart', handleDragStart);
                } else {
                    deckCardElement.removeAttribute('draggable'); 
                }

                deckContainer.appendChild(deckCardElement);
            });
            if (deck.length > 0) {
                 const topCard = deckContainer.lastElementChild;
                if (topCard) {
                    topCard.style.top = `${(deck.length -1) * 1}px`;
                    topCard.style.left = `${(deck.length -1) * 1}px`;
                }
            }
        } else {
            deckPlaceholder.textContent = '山札はもうありません。';
            deckPlaceholder.style.display = 'flex';
        }
    }

    function updateHandDisplay() {
        if (!playerHandContainer) return;
        playerHandContainer.innerHTML = '';

        if (hand.length > 0) {
            handPlaceholder.remove();
            hand.forEach((character, index) => {
                const cardElement = createCardElement(character);
                cardElement.style.zIndex = index;

                playerHandContainer.appendChild(cardElement);

                cardElement.addEventListener('dragstart', handleDragStart);

                const nameDiv = cardElement.querySelector('.card-front .character-name');
                const power = cardElement.querySelector('.card-front .character-power');
                if (nameDiv) adjustFontSizeToFit(nameDiv, 160);
                if (power) adjustFontSizeToFit(power, 70);
            });
        } else {
            playerHandContainer.appendChild(handPlaceholder);
            handPlaceholder.style.width = '100%';
            handPlaceholder.style.textAlign = 'center';
            handPlaceholder.style.color = '#666';
            handPlaceholder.style.fontSize = '1.2em';
            handPlaceholder.style.fontWeight = 'bold';
        }
    }

    function updateBattleAreaDisplay() {
        if (!battleArea) return;
        battleArea.innerHTML = '';
        if (insertIndicator) {
            battleArea.appendChild(insertIndicator);
        }

        if (cardsInBattleArea.length > 0) {
            const placeholder = battleArea.querySelector('.battle-area-placeholder');
            if (placeholder) placeholder.remove();

            cardsInBattleArea.forEach(character => {
                const cardElement = createCardElement(character);
                cardElement.addEventListener('dragstart', handleDragStart);

                battleArea.appendChild(cardElement);

                const nameDiv = cardElement.querySelector('.card-front .character-name');
                const power = cardElement.querySelector('.card-front .character-power');
                if (nameDiv) adjustFontSizeToFit(nameDiv, 160);
                if (power) adjustFontSizeToFit(power, 70);
            });
        } else {
            const placeholder = document.createElement('p');
            placeholder.classList.add('battle-area-placeholder');
            placeholder.textContent = '';
            battleArea.appendChild(placeholder);
        }
    }

    // Player 2 のバトルエリア表示を更新する関数 // ★追加
    function updateBattleAreaPlayer2Display() {
        if (!battleAreaPlayer2) return;
        battleAreaPlayer2.innerHTML = ''; // 既存のカードをクリア

        if (cardsInBattleAreaPlayer2.length > 0) {
            const placeholder = battleAreaPlayer2.querySelector('.battle-area-placeholder2'); // P2用のプレースホルダーがあるなら
            if (placeholder) placeholder.remove();

            cardsInBattleAreaPlayer2.forEach(character => {
                const cardElement = createCardElement(character); // カード要素を再利用
                // Player2のバトルエリアのカードはドラッグできないようにする
                cardElement.setAttribute('draggable', 'True'); 
                cardElement.classList.add('player2-card-display'); // 視覚的な区別のためのクラス
                battleAreaPlayer2.appendChild(cardElement);

                const nameDiv = cardElement.querySelector('.card-front .character-name');
                const power = cardElement.querySelector('.card-front .character-power');
                if (nameDiv) adjustFontSizeToFit(nameDiv, 160);
                if (power) adjustFontSizeToFit(power, 70);
            });
        } else {
            const placeholder = document.createElement('p');
            placeholder.classList.add('battle-area-placeholder2'); // P2用のプレースホルダーを新しく作成
            placeholder.textContent = '';
            battleAreaPlayer2.appendChild(placeholder);
        }
    }


    function updatePlayerHpDisplay() {
        if (playerHpValueElement) playerHpValueElement.textContent = currentPlayerHp;
        if (playerMaxHpElement) playerMaxHpElement.textContent = maxPlayerHp;
        if (playerHpFillElement && maxPlayerHp > 0) {
            const percentage = (currentPlayerHp / maxPlayerHp) * 100;
            playerHpFillElement.style.width = `${percentage}%`;
        }
    }

    function displayGraveyardCards() {
        if (!graveyardCardList) return;
        graveyardCardList.innerHTML = '';

        if (graveyard.length > 0) {
            graveyard.forEach(cardData => {
                const cardElement = createCardElement(cardData, true);
                graveyardCardList.appendChild(cardElement);

                cardElement.addEventListener('mouseover', () => {
                    cardElement.classList.add('graveyard-card-hover-effect');
                });
                cardElement.addEventListener('mouseout', () => {
                    cardElement.classList.remove('graveyard-card-hover-effect');
                });

                cardElement.addEventListener('click', handleGraveyardCardClick);
            });
        } else {
            graveyardCardList.textContent = '墓地にはまだカードがありません。';
            graveyardCardList.style.textAlign = 'center';
            graveyardCardList.style.color = '#666';
            graveyardCardList.style.marginTop = '20px';
        }
    }

    function updateGraveyardDisplay() {
        if (graveyardCountElement) graveyardCountElement.textContent = graveyard.length;
        if (graveyardPlaceholder) {
            if (graveyard.length > 0) {
                graveyardPlaceholder.style.display = 'none';
            } else {
                graveyardPlaceholder.style.display = 'flex';
            }
        }
    }

    function handleGraveyardCardClick(e) {
        const clickedCardElement = e.currentTarget;
        const cardName = clickedCardElement.dataset.cardName;

        const cardIndexInGraveyard = graveyard.findIndex(card => card.name === cardName);

        if (cardIndexInGraveyard > -1) {
            const cardToMove = graveyard.splice(cardIndexInGraveyard, 1)[0];
            hand.push(cardToMove);
            console.log(`墓地から手札にカードを戻しました: ${cardToMove.name}`);

            updateHandDisplay();
            updateGraveyardDisplay();
            displayGraveyardCards();

            if (graveyardModal) graveyardModal.style.display = 'none';
        } else {
            console.warn('墓地からカードが見つかりませんでした:', cardName);
        }
    }


    // --- ドラッグ&ドロップのイベントハンドラ ---

    function handleDragStart(e) {
        draggedCardElement = e.target.closest('.card-container');
        if (!draggedCardElement) {
            e.preventDefault();
            return;
        }

        const cardName = draggedCardElement.dataset.cardName;

        if (playerHandContainer && playerHandContainer.contains(draggedCardElement)) {
            draggedCardData = hand.find(card => card.name === cardName);
            dragOrigin = 'hand';
        } else if (battleArea && battleArea.contains(draggedCardElement)) {
            draggedCardData = cardsInBattleArea.find(card => card.name === cardName);
            dragOrigin = 'battleArea';
        } else if (deckContainer && deckContainer.contains(draggedCardElement)) {
            draggedCardData = deck[deck.length - 1];
            dragOrigin = 'deck';
        }
        else {
            e.preventDefault();
            return;
        }

        e.dataTransfer.setData('application/json', JSON.stringify({
            cardName: cardName,
            origin: dragOrigin
        }));
        e.dataTransfer.effectAllowed = 'move';

        setTimeout(() => {
            if (draggedCardElement) draggedCardElement.style.opacity = '0.5';
        }, 0);
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';

        const clientX = e.clientX;
        const targetContainer = e.currentTarget;

        if (insertIndicator) insertIndicator.style.display = 'none';

        if (targetContainer === battleArea) {
            if (dragOrigin === 'deck' || dragOrigin === 'hand') {
                const battleAreaRect = battleArea.getBoundingClientRect();
                const battleAreaLeft = battleAreaRect.left;
                const battleAreaRight = battleAreaRect.right;
                const battleAreaCards = Array.from(battleArea.querySelectorAll('.card-container'));

                if (clientX < battleAreaLeft || clientX > battleAreaRight) {
                    return;
                }

                const placeholder = battleArea.querySelector('.battle-area-placeholder');
                if (placeholder && cardsInBattleArea.length === 0) {
                    dropTargetIndex = 0;
                    if (insertIndicator) {
                        insertIndicator.style.left = `${clientX - battleAreaRect.left}px`;
                        insertIndicator.style.display = 'block';
                    }
                    return;
                }

                let closestCard = null;
                let minDistance = Infinity;

                battleAreaCards.forEach((card, index) => {
                    const cardRect = card.getBoundingClientRect();
                    const cardCenter = cardRect.left + cardRect.width / 2;
                    const distance = Math.abs(clientX - cardCenter);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestCard = card;
                    }
                });

                if (closestCard) {
                    const closestRect = closestCard.getBoundingClientRect();
                    let indicatorX;
                    if (clientX < (closestRect.left + closestRect.width / 2)) {
                        indicatorX = closestRect.left - battleAreaRect.left;
                        dropTargetIndex = Array.from(battleAreaCards).indexOf(closestCard);
                    } else {
                        indicatorX = closestRect.right - battleAreaRect.left;
                        dropTargetIndex = Array.from(battleAreaCards).indexOf(closestCard) + 1;
                    }
                    if (insertIndicator) {
                        insertIndicator.style.left = `${indicatorX}px`;
                        insertIndicator.style.display = 'block';
                    }
                } else {
                    dropTargetIndex = cardsInBattleArea.length;
                    if (insertIndicator) {
                        insertIndicator.style.left = `${battleAreaRect.width}px`;
                        insertIndicator.style.display = 'block';
                    }
                }
            } else if (dragOrigin === 'battleArea') {
                const battleAreaRect = battleArea.getBoundingClientRect();
                const battleAreaLeft = battleAreaRect.left;
                const battleAreaRight = battleAreaRect.right;
                const battleAreaCards = Array.from(battleArea.querySelectorAll('.card-container'));

                if (clientX < battleAreaLeft || clientX > battleAreaRight) {
                    return;
                }

                const placeholder = battleArea.querySelector('.battle-area-placeholder');
                if (placeholder && cardsInBattleArea.length === 0) {
                    dropTargetIndex = 0;
                    if (insertIndicator) {
                        insertIndicator.style.left = `${clientX - battleAreaRect.left}px`;
                        insertIndicator.style.display = 'block';
                    }
                    return;
                }

                let closestCard = null;
                let minDistance = Infinity;

                battleAreaCards.forEach((card, index) => {
                    const cardRect = card.getBoundingClientRect();
                    const cardCenter = cardRect.left + cardRect.width / 2;
                    const distance = Math.abs(clientX - cardCenter);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestCard = card;
                    }
                });

                if (closestCard) {
                    const closestRect = closestCard.getBoundingClientRect();
                    let indicatorX;
                    if (clientX < (closestRect.left + closestRect.width / 2)) {
                        indicatorX = closestRect.left - battleAreaRect.left;
                        dropTargetIndex = Array.from(battleAreaCards).indexOf(closestCard);
                    } else {
                        indicatorX = closestRect.right - battleAreaRect.left;
                        dropTargetIndex = Array.from(battleAreaCards).indexOf(closestCard) + 1;
                    }
                    if (insertIndicator) {
                        insertIndicator.style.left = `${indicatorX}px`;
                        insertIndicator.style.display = 'block';
                    }
                } else {
                    dropTargetIndex = cardsInBattleArea.length;
                    if (insertIndicator) {
                        insertIndicator.style.left = `${battleAreaRect.width}px`;
                        insertIndicator.style.display = 'block';
                    }
                }
            }
        }
        else if (targetContainer === playerHandContainer) {
            if (dragOrigin === 'deck') {
                e.dataTransfer.dropEffect = 'none';
                return;
            }
        }
        else if (targetContainer === graveyardContainer) {
            if (dragOrigin === 'deck') {
                e.dataTransfer.dropEffect = 'none';
                return;
            }
            if (graveyardContainer) graveyardContainer.classList.add('drag-over');
        }
        else if (targetContainer === deckContainer) {
            if (dragOrigin === 'deck') {
                e.dataTransfer.dropEffect = 'none';
                return;
            }
            if (deckContainer) deckContainer.classList.add('drag-over');
        }
    }

    function handleDragLeave(e) {
        if (!e.currentTarget.contains(e.relatedTarget)) {
            if (e.currentTarget) e.currentTarget.classList.remove('drag-over');
            if (insertIndicator) insertIndicator.style.display = 'none';
        }
        if (e.currentTarget === graveyardContainer) {
            if (graveyardContainer) graveyardContainer.classList.remove('drag-over');
        }
        if (e.currentTarget === deckContainer) {
            if (deckContainer) deckContainer.classList.remove('drag-over');
        }
    }

    function handleDrop(e) {
        e.preventDefault();
        if (e.currentTarget) e.currentTarget.classList.remove('drag-over');
        if (insertIndicator) insertIndicator.style.display = 'none';

        const data = JSON.parse(e.dataTransfer.getData('application/json'));
        const droppedCardName = data.cardName;
        const origin = data.origin;
        const targetContainer = e.currentTarget;

        let cardToMove = null;
        let originalIndex = -1;

        if (origin === 'deck') {
            if (deck.length > 0 && draggedCardData && draggedCardData.name === droppedCardName) {
                cardToMove = deck.pop();
                console.log(`山札からカードをドロップしました: ${cardToMove.name}`);
            } else {
                console.warn('山札からのドロップエラー: カードが見つからないか、データが一致しません。');
                if (draggedCardElement) {
                    draggedCardElement.style.opacity = '1';
                }
                draggedCardElement = null;
                draggedCardData = null;
                dragOrigin = null;
                dropTargetIndex = -1;
                return;
            }
        }
        else if (origin === 'hand') {
            originalIndex = hand.findIndex(card => card.name === droppedCardName);
            if (originalIndex > -1) {
                cardToMove = hand.splice(originalIndex, 1)[0];
            }
        } else if (origin === 'battleArea') {
            originalIndex = cardsInBattleArea.findIndex(card => card.name === droppedCardName);
            if (originalIndex > -1) {
                cardToMove = cardsInBattleArea.splice(originalIndex, 1)[0];
            }
        }

        if (!cardToMove) {
            console.warn('ドロップされたカードのデータが見つかりませんでした。');
            if (draggedCardElement) {
                draggedCardElement.style.opacity = '1';
                draggedCardElement = null;
                draggedCardData = null;
                dragOrigin = null;
            }
            dropTargetIndex = -1;
            return;
        }

        if (targetContainer === battleArea) {
            if (origin === 'battleArea' && originalIndex !== -1 && dropTargetIndex > originalIndex) {
                cardsInBattleArea.splice(dropTargetIndex - 1, 0, cardToMove);
            } else {
                cardsInBattleArea.splice(dropTargetIndex, 0, cardToMove);
            }
        } else if (targetContainer === playerHandContainer) {
            hand.push(cardToMove);
        }
        else if (targetContainer === graveyardContainer) {
            graveyard.push(cardToMove);
            console.log('カードを墓地に送りました:', cardToMove.name);
        }
        else if (targetContainer === deckContainer) {
            deck.push(cardToMove);
            deck.sort(() => Math.random() - 0.5);
            console.log('カードを山札に戻しました:', cardToMove.name);
        }
        else {
            console.warn('不明なドロップターゲットです。カードを手札に戻します。');
            hand.push(cardToMove);
        }

        updateHandDisplay();
        updateBattleAreaDisplay();
        updateGraveyardDisplay();
        updateDeckDisplay();

        if (draggedCardElement) {
            draggedCardElement.style.opacity = '1';
            draggedCardElement = null;
            draggedCardData = null;
            dragOrigin = null;
        }
        dropTargetIndex = -1;
    }

    let isDraggingHpBar = false;
    let initialHpBarWidth = 0;
    let initialMouseX = 0;

    if (playerHpFillElement) {
        playerHpFillElement.addEventListener('mousedown', (e) => {
            if (e.button === 0) {
                isDraggingHpBar = true;
                initialHpBarWidth = playerHpFillElement.offsetWidth;
                initialMouseX = e.clientX;
                playerHpFillElement.style.transition = 'none';
                document.body.style.userSelect = 'none';
                document.body.style.cursor = 'ew-resize';
            }
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (isDraggingHpBar) {
            const dx = e.clientX - initialMouseX;
            if (!playerHpBarElement) return;
            const hpBarRect = playerHpBarElement.getBoundingClientRect();

            let newFillWidth = initialHpBarWidth + dx;

            newFillWidth = Math.max(0, Math.min(hpBarRect.width, newFillWidth));

            if (maxPlayerHp > 0) {
                currentPlayerHp = Math.round((newFillWidth / hpBarRect.width) * maxPlayerHp);
            } else {
                currentPlayerHp = 0;
            }

            updatePlayerHpDisplay();
        }
    });

    document.addEventListener('mouseup', () => {
        if (isDraggingHpBar) {
            isDraggingHpBar = false;
            if (playerHpFillElement) playerHpFillElement.style.transition = 'width 0.1s linear';
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        }
    });

    // HP設定ボタンのイベントリスナー
    if (setHpButton) {
        setHpButton.addEventListener('click', () => {
            if (!initialHpInput) {
                alert('HP入力欄が見つかりません。');
                return;
            }
            const inputHp = parseInt(initialHpInput.value, 10);
            if (!isNaN(inputHp) && inputHp >= 0 && inputHp <= maxPlayerHp) {
                currentPlayerHp = inputHp;
                updatePlayerHpDisplay();
                initialHpInput.value = '';
            } else {
                alert(`有効なHP値を入力してください。（0から${maxPlayerHp}の間の整数）`);
                initialHpInput.value = '';
            }
        });
    }


    // ゲーム初期化処理
    currentPlayerHp = maxPlayerHp;
    if (initialHpInput) {
        initialHpInput.value = maxPlayerHp;
    }
    updatePlayerHpDisplay();

    // --- ゲーム状態のロードロジック ---
    if (battle1StateData) {
        console.log('Loading Battle 1 state from session storage...');
        const loadedState = JSON.parse(battle1StateData);
        hand = loadedState.hand || [];
        deck = loadedState.deck || [];
        cardsInBattleArea = loadedState.cardsInBattleArea || [];
        graveyard = loadedState.graveyard || [];
        currentPlayerHp = loadedState.currentPlayerHp !== undefined ? loadedState.currentPlayerHp : maxPlayerHp;
        
        updateHandDisplay();
        updateDeckDisplay();
        updateBattleAreaDisplay();
        updateGraveyardDisplay();
        updatePlayerHpDisplay();
    } else if (selectedCardsData) {
        console.log("Loading initial cards from selectedCardsData (player 1)...");
        const allCharacters = JSON.parse(selectedCardsData);

        if (allCharacters.length > 0) {
            for (let i = allCharacters.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [allCharacters[i], allCharacters[j]] = [allCharacters[j], allCharacters[i]];
            }

            hand = allCharacters.slice(0, 6);
            deck = allCharacters.slice(6);

            updateHandDisplay();
            updateDeckDisplay();
            updateBattleAreaDisplay();
            updateGraveyardDisplay();
        } else {
            if (deckPlaceholder) {
                deckPlaceholder.textContent = '山札がありません。';
                deckPlaceholder.style.display = 'flex';
            }
            updateHandDisplay();
            updateBattleAreaDisplay();
            updateGraveyardDisplay();
        }
    } else {
        console.warn("selectedCardsDataもbattle1StateDataも見つかりませんでした。ダミーデータを使用します。");
        const dummyCharacters = [
            { name: 'ダミーカードP1-1', cost: 1, image: 'https://via.placeholder.com/60x80?text=P1-C1', description: '説明P1-1', power: 100 },
            { name: 'ダミーカードP1-2', cost: 2, image: 'https://via.placeholder.com/60x80?text=P1-C2', description: '説明P1-2', power: 200 },
            { name: 'ダミーカードP1-3', cost: 3, image: 'https://via.placeholder.com/60x80?text=P1-C3', description: '説明P1-3', power: 300 },
            { name: 'ダミーカードP1-4', cost: 4, image: 'https://via.placeholder.com/60x80?text=P1-C4', description: '説明P1-4', power: 400 },
            { name: 'ダミーカードP1-5', cost: 5, image: 'https://via.placeholder.com/60x80?text=P1-C5', description: '説明P1-5', power: 500 },
            { name: 'ダミーカードP1-6', cost: 6, image: 'https://via.placeholder.com/60x80?text=P1-C6', description: '説明P1-6', power: 600 },
            { name: 'ダミーカードP1-7', cost: 7, image: 'https://via.placeholder.com/60x80?text=P1-C7', description: '説明P1-7', power: 700 },
            { name: 'ダミーカードP1-8', cost: 8, image: 'https://via.placeholder.com/60x80?text=P1-C8', description: '説明P1-8', power: 800 },
        ];
        for (let i = dummyCharacters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [dummyCharacters[i], dummyCharacters[j]] = [dummyCharacters[j], dummyCharacters[i]];
        }
        hand = dummyCharacters.slice(0, 6);
        deck = dummyCharacters.slice(6);

        updateHandDisplay();
        updateDeckDisplay();
        updateBattleAreaDisplay();
        updateGraveyardDisplay();
    }

    // Player 2のバトルエリア状態のロードと表示 // ★追加
    if (battle2StateData) {
        console.log('Loading Battle 2 state for display from session storage...');
        const loadedStateP = JSON.parse(battle2StateData);
        cardsInBattleAreaPlayer2 = loadedStateP.cardsInBattleArea || [];
        enemyHp = loadedStateP.currentPlayerHp || [];
        updateBattleAreaPlayer2Display();

        // ←★敵HP表示用に追記
        const enemyHpFill = document.getElementById('enemy-hp-fill');
        const enemyHpText = document.getElementById('enemy-hp-text');
        const maxEnemyHp = 1000;

        if (enemyHpFill && enemyHpText) {
            const percent = Math.max(0, (enemyHp / maxEnemyHp) * 100); // 安全対策
            const minWidthPx = 40; // 数字が見える最低幅（px）
            if (enemyHp <= 0) {
                enemyHpFill.style.width = '0%';
                enemyHpFill.style.display = 'none';  // 完全に非表示に
            } else {
                enemyHpFill.style.display = 'block';
                enemyHpFill.style.width = `${percent}%`;
            }
            enemyHpText.textContent = `${enemyHp} / ${maxEnemyHp}`;
        }
    } else {
        console.warn("battle2StateDataが見つかりませんでした。Player 2のバトルエリアは空です。");
        updateBattleAreaPlayer2Display(); // 空の状態で表示を更新
    }


    if (deckContainer) {
        deckContainer.addEventListener('click', (event) => {
            const topCardElement = deckContainer.querySelector('.card-container[draggable="true"]');
            if (topCardElement && topCardElement.contains(event.target)) {
                if (deck.length > 0) {
                    const drawnCard = deck.pop();
                    hand.push(drawnCard);

                    updateHandDisplay();
                    updateDeckDisplay();
                } else {
                    alert('山札はもうありません！');
                }
            }
        });
    }

    if (graveyardContainer) {
        graveyardContainer.addEventListener('click', () => {
            displayGraveyardCards();
            if (graveyardModal) graveyardModal.style.display = 'flex';
        });
    }

    if (closeModalButton) {
        closeModalButton.addEventListener('click', () => {
            if (graveyardModal) graveyardModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === graveyardModal) {
            if (graveyardModal) graveyardModal.style.display = 'none';
        }
    });

    if (battleArea) {
        battleArea.addEventListener('dragover', handleDragOver);
        battleArea.addEventListener('dragleave', handleDragLeave);
        battleArea.addEventListener('drop', handleDrop);
        battleArea.addEventListener('dragenter', (e) => {
            e.preventDefault();
            battleArea.classList.add('drag-over');
        });
    }

    if (playerHandContainer) {
        playerHandContainer.addEventListener('dragover', handleDragOver);
        playerHandContainer.addEventListener('dragleave', handleDragLeave);
        playerHandContainer.addEventListener('drop', handleDrop);
        playerHandContainer.addEventListener('dragenter', (e) => {
            e.preventDefault();
        });
    }

    if (graveyardContainer) {
        graveyardContainer.addEventListener('dragover', handleDragOver);
        graveyardContainer.addEventListener('dragleave', handleDragLeave);
        graveyardContainer.addEventListener('drop', handleDrop);
        graveyardContainer.addEventListener('dragenter', (e) => {
            e.preventDefault();
            graveyardContainer.classList.add('drag-over');
        });
    }

    if (deckContainer) {
        deckContainer.addEventListener('dragover', handleDragOver);
        deckContainer.addEventListener('dragleave', handleDragLeave);
        deckContainer.addEventListener('drop', handleDrop);
        deckContainer.addEventListener('dragenter', (e) => {
            e.preventDefault();
            deckContainer.classList.add('drag-over');
        });
    }
    
    const backButton = document.getElementById('back-button');
    if (backButton) {
        backButton.addEventListener('click', () => {
            sessionStorage.setItem('backPressed', 'true'); // ← フラグを立てる
            saveBattle1State(); // ← 状態削除をこの中で行うようになる
            window.location.href = 'index.html';
        });
    }

    const confirmSelectionButton = document.getElementById('Player2-button');

    if (confirmSelectionButton) {
        confirmSelectionButton.addEventListener('click', () => {
            saveBattle1State(); // 遷移前に状態を保存
            window.location.href = 'battle2.html';
        });
    }
});