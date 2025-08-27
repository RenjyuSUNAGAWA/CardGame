document.addEventListener('DOMContentLoaded', () => {
    const selectedCards2Data2 = sessionStorage.getItem('selectedCards2'); // カード選択画面からの初回データ
    const battle1State2Data2 = sessionStorage.getItem('battle1State2'); // battle.htmlのゲーム状態保存用キー
    const battle2State2Data2 = sessionStorage.getItem('battle2State2'); // battle2.jsが保存したPlayer2のゲーム状態 // ★追加

    const playerhand2Container2 = document.getElementById('player-hand2-container2');
    const deck2Container2 = document.getElementById('deck2-container2');
    const deck2Placeholder2 = document.getElementById('deck2-placeholder2');
    const battleArea2 = document.getElementById('battle-area2');
    const graveyard2Container2 = document.getElementById('graveyard2-container2');
    const graveyard2Placeholder2 = document.getElementById('graveyard2-placeholder2');
    const graveyard2CountElement2 = document.getElementById('graveyard2-count2');
    const graveyard2Modal2 = document.getElementById('graveyard2-modal2');
    const graveyard2CardList2 = document.getElementById('graveyard2-card-list2');
    const closeModalButton2 = document.querySelector('#graveyard2-modal2 .close-button2');

    // Player 1 のバトルエリア表示用要素を取得 // ★追加
    const battleArea2Player2 = document.getElementById('battle-area'); 

    // HPバー要素の取得
    const playerHpBarWrapper2 = document.querySelector('.hp-bar-wrapper2');
    const initialHpInput2 = document.getElementById('initial-hp-input2');
    const setHpButton2 = document.getElementById('set-hp-button2');
    const playerHpValueElement2 = document.getElementById('player-hp-value2');
    const playerMaxHpElement2 = document.getElementById('player-max-hp2');
    const playerHpFillElement2 = document.querySelector('#player-hp-bar2 .hp-fill2');
    const playerHpBarElement2 = document.getElementById('player-hp-bar2');
    

    let currentPlayerHp2;
    let maxPlayerHp2 = 1000;

    let deck2 = [];
    let hand2 = [];
    let cardsInbattleArea2 = [];
    let graveyard2 = [];
    let cardsInbattleArea2Player2 = []; // Player2のバトルエリア用配列 // ★追加
    let enemyHp2;

    let draggedCardData2 = null;
    let draggedCardElement2 = null;
    let dragOrigin2 = null;
    let dropTargetIndex2 = -1;

    const insertIndicator2 = document.createElement('div');
    insertIndicator2.classList.add('insert-indicator2');
    if (battleArea2) {
        battleArea2.appendChild(insertIndicator2);
    }

    const hand2Placeholder2 = document.createElement('p');
    hand2Placeholder2.classList.add('hand2-placeholder2');
    hand2Placeholder2.textContent = '手札にカードがありません。';

    let energy2 = 0;
    const energy2ValueElement2 = document.getElementById('energy-value2');
    const energy2Circle2 = document.getElementById('energy-circle2');

    // セッションから復元
    const storedEnergy2 = sessionStorage.getItem('energyValue2');
    if (storedEnergy2 !== null) {
        energy2 = parseInt(storedEnergy2, 10);
        energy2ValueElement2.textContent = energy2;
    }

    if (energy2Circle2) {
        energy2Circle2.addEventListener('click', (e) => {
            const rect = energy2Circle2.getBoundingClientRect();
            const clickY = e.clientY;
            const centerY = rect.top + rect.height / 2;

            if (clickY < centerY) {
                energy2++;
            } else {
                if (energy2 > 0) energy2--;
            }

            energy2ValueElement2.textContent = energy2;
            sessionStorage.setItem('energyValue2', energy2); // ← 保存
        });
    }

    let shield2 = 0;
    const shield2ValueElement2 = document.getElementById('shield-value2');
    const shield2Icon2 = document.getElementById('shield-icon2');

    // セッションストレージから復元
    const storedShield2 = sessionStorage.getItem('shieldValue2');
    if (storedShield2 !== null) {
        shield2 = parseInt(storedShield2, 10);
        shield2ValueElement2.textContent = shield2;
    } else {
        shield2ValueElement2.textContent = shield2; // 初期値
    }

    if (shield2Icon2) {
        shield2Icon2.addEventListener('click', (e) => {
            const rect = shield2Icon2.getBoundingClientRect();
            const clickY = e.clientY;
            const centerY = rect.top + rect.height / 2;

            if (clickY < centerY) {
                shield2++;
            } else {
                if (shield2 > 0) shield2--;
            }

            shield2ValueElement2.textContent = shield2;
            sessionStorage.setItem('shieldValue2', shield2); // ← 保存
        });
    }  

    const diceButton2 = document.getElementById('dice-button2');
    const dots2 = Array.from(diceButton2.querySelectorAll('.dot2'));

    const dicePatterns2 = {
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };

    diceButton2.addEventListener('click', () => {
        const roll2 = Math.floor(Math.random() * 6) + 1;
        dots2.forEach(dot => dot.style.opacity = '0');
        dicePatterns2[roll2].forEach(index => {
            dots2[index].style.opacity = '1';
        });
    });    

    // --- ゲームの状態を保存する関数 ---
    function savebattle1State2() {
        const stateToSave = {
            hand2: hand2,
            deck2: deck2,
            cardsInbattleArea2: cardsInbattleArea2,
            graveyard2: graveyard2,
            currentPlayerHp2: currentPlayerHp2
        };
        sessionStorage.setItem('battle1State2', JSON.stringify(stateToSave));
        sessionStorage.setItem('battle2State', JSON.stringify({
            cardsInBattleArea: cardsInbattleArea2,
            currentPlayerHp: currentPlayerHp2
        })); // ← Player1に見せる用
        console.log('Battle 1 state saved.');
    }

    // --- ユーティリティ関数 ---
    function adjustFontSizeToFit2(element, maxWidth, minFontSizePx = 8) {
        let currentFontSize = parseFloat(window.getComputedStyle(element).fontSize);
        element.style.whiteSpace = 'nowrap';
        element.style.fontSize = currentFontSize + 'px';
        while (element.scroll2Width > maxWidth && currentFontSize > minFontSizePx) {
            currentFontSize -= 0.5;
            element.style.fontSize = currentFontSize + 'px';
        }
        if (element.scroll2Width > maxWidth && currentFontSize <= minFontSizePx) {
            element.style.textOverflow = 'ellipsis';
            element.style.overflow = 'hidden';
        } else {
            element.style.textOverflow = 'clip';
            element.style.overflow = 'visible';
        }
    }

    let countdown;
    let remainingSeconds = 600;
    let isTimerRunning2 = true;  // ← これを追加

    function updateDisplay2(seconds) {
        const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
        const secs = String(seconds % 60).padStart(2, '0');
        document.getElementById('countdown-display2').textContent = `${mins}:${secs}`;
    }

    function startCountdown2() {
        clearInterval(countdown);
        countdown = setInterval(() => {
            if (remainingSeconds > 0) {
                remainingSeconds--;
                updateDisplay2(remainingSeconds);
            } else if(remainingSeconds <= 0) {
                clearInterval(countdown);
                isTimerRunning2 = false;
                startStopButton.textContent = 'スタート';
            }
        }, 1000);
    }

    const startStopButton = document.getElementById('start-stop-timer-button2');
    if (startStopButton) {
        startStopButton.textContent = 'ストップ';  // ← 初期状態をストップにする
        startStopButton.addEventListener('click', () => {
            if (isTimerRunning2) {
                // Stop
                clearInterval(countdown);
                isTimerRunning2 = false;
                startStopButton.textContent = 'スタート';
            } else {
                // Start
                const input = document.getElementById('timer-input2').value;
                if (input && !isNaN(input)) {
                    remainingSeconds = parseInt(input, 10);
                }
                updateDisplay2(remainingSeconds);
                startCountdown2();
                isTimerRunning2 = true;
                startStopButton.textContent = 'ストップ';
            }
        });
    }

    // document.getElementById('start-timer-button2').addEventListener('click', () => {
    //     const input = document.getElementById('timer-input2').value;
    //     if (input && !isNaN(input)) {
    //         remainingSeconds = parseInt(input, 10);
    //     }
    //     updateDisplay2(remainingSeconds);
    //     startCountdown2();
    // });

    // document.getElementById('stop-timer-button2').addEventListener('click', () => {
    //     clearInterval(countdown);
    // });

    // document.getElementById('reset-timer-button2').addEventListener('click', () => {
    //     clearInterval(countdown);
    //     remainingSeconds = 600;
    //     updateDisplay2(remainingSeconds);
    // });

    // 初期表示
    updateDisplay2(remainingSeconds);  
    startCountdown2(); // ← 自動でタイマー開始

    function createCardElement2(characterData, fromgraveyard2Modal2 = false) {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('card-container2');
        cardContainer.setAttribute('draggable', fromgraveyard2Modal2 ? 'false' : 'true'); 
        cardContainer.dataset.cardName = characterData.name; 

        const cost = document.createElement('div');
        cost.classList.add('character-cost2');
        cost.textContent = characterData.cost;

        const img = document.createElement('img');
        img.classList.add('card-image2');
        img.src = characterData.image; 
        img.alt = characterData.name;
        img.setAttribute('draggable', 'false'); 

        const nameDiv = document.createElement('div');
        nameDiv.classList.add('character-name2');
        nameDiv.innerHTML = characterData.name;

        if (characterData.name && characterData.name.includes('<span class="large-font2">GAME</span>')) {
            nameDiv.classList.add('name-game-offset2');
        }
        if (characterData.name === 'シャギーとスクービー・ドゥー') {
            nameDiv.classList.add('name-gjaggy-offset2');
        }
        if (characterData.name === '30キロ以下で走る極悪ライダー') {
            nameDiv.classList.add('name-30-offset2');
        }  
        if (characterData.name === '新しい学校のリーダーズ') {
            nameDiv.classList.add('name-school-offset2');
        }
        if (characterData.name === 'テバムラサキホネツバメ') {
            nameDiv.classList.add('name-mura-offset2');
        }                   

        const descDiv = document.createElement('div');
        descDiv.classList.add('card-description2');
        descDiv.innerHTML = characterData.description;  

        const power = document.createElement('div');
        power.classList.add('character-power2');
        power.textContent = characterData.power;

        descDiv.appendChild(power);

        cardContainer.appendChild(cost);
        cardContainer.appendChild(img);
        cardContainer.appendChild(nameDiv);
        cardContainer.appendChild(descDiv);

        return cardContainer;
    }

    // 山札の表示を更新する関数
    function updatedeck2Display2() {
        const existingdeck2Cards = deck2Container2.querySelectorAll('.card-container2');
        existingdeck2Cards.forEach(card => card.remove());

        if (deck2.length > 0) {
            deck2Placeholder2.style.display = 'none';
            deck2Placeholder2.style.backgroundColor = '#555'; 
            deck2Placeholder2.style.color = 'white'; 
            
            deck2.forEach((character, index) => {
                const deck2CardElement = createCardElement2(character); 
                deck2CardElement.style.position = 'absolute';
                deck2CardElement.style.top = `${index * 1}px`;
                deck2CardElement.style.left = `${index * 1}px`;
                deck2CardElement.style.zIndex = index;

                deck2CardElement.innerHTML = '';
                deck2CardElement.classList.add('card-back2');
                deck2CardElement.style.cursor = 'pointer';
                // 山札の一番上のカードのみドラッグ可能にする
                if (index === deck2.length - 1) { // 最後に追加されたカードが一番上
                    deck2CardElement.setAttribute('draggable', 'true');
                    deck2CardElement.addEventListener('dragstart', hand2leDragStart2);
                } else {
                    deck2CardElement.removeAttribute('draggable'); 
                }

                deck2Container2.appendChild(deck2CardElement);
            });
            if (deck2.length > 0) {
                 const topCard = deck2Container2.lastElementChild;
                if (topCard) {
                    topCard.style.top = `${(deck2.length -1) * 1}px`;
                    topCard.style.left = `${(deck2.length -1) * 1}px`;
                }
            }
        } else {
            deck2Placeholder2.textContent = '山札はもうありません。';
            deck2Placeholder2.style.display = 'flex';
        }
    }

    function updatehand2Display2() {
        if (!playerhand2Container2) return;
        playerhand2Container2.innerHTML = '';

        if (hand2.length > 0) {
            hand2Placeholder2.remove();
            hand2.forEach((character, index) => {
                const cardElement = createCardElement2(character);
                cardElement.style.zIndex = index;

                playerhand2Container2.appendChild(cardElement);

                cardElement.addEventListener('dragstart', hand2leDragStart2);

                const nameDiv = cardElement.querySelector('.card-front2 .character-name2');
                const power = cardElement.querySelector('.card-front2 .character-power2');
                if (nameDiv) adjustFontSizeToFit2(nameDiv, 160);
                if (power) adjustFontSizeToFit2(power, 70);
            });
        } else {
            playerhand2Container2.appendChild(hand2Placeholder2);
            hand2Placeholder2.style.width = '100%';
            hand2Placeholder2.style.textAlign = 'center';
            hand2Placeholder2.style.color = '#666';
            hand2Placeholder2.style.fontSize = '1.2em';
            hand2Placeholder2.style.fontWeight = 'bold';
        }
    }

    function updatebattleArea2Display2() {
        if (!battleArea2) return;
        battleArea2.innerHTML = '';
        if (insertIndicator2) {
            battleArea2.appendChild(insertIndicator2);
        }

        if (cardsInbattleArea2.length > 0) {
            const placeholder = battleArea2.querySelector('.battle-area2-placeholder2');
            if (placeholder) placeholder.remove();

            cardsInbattleArea2.forEach(character => {
                const cardElement = createCardElement2(character);
                cardElement.addEventListener('dragstart', hand2leDragStart2);

                battleArea2.appendChild(cardElement);

                const nameDiv = cardElement.querySelector('.card-front2 .character-name2');
                const power = cardElement.querySelector('.card-front2 .character-power2');
                if (nameDiv) adjustFontSizeToFit2(nameDiv, 160);
                if (power) adjustFontSizeToFit2(power, 70);
            });
        } else {
            const placeholder = document.createElement('p');
            placeholder.classList.add('battle-area2-placeholder2');
            placeholder.textContent = '';
            battleArea2.appendChild(placeholder);
        }
    }

    // Player 2 のバトルエリア表示を更新する関数 // ★追加
    function updatebattleArea2Player2Display2() {
        if (!battleArea2Player2) return;
        battleArea2Player2.innerHTML = ''; // 既存のカードをクリア

        if (cardsInbattleArea2Player2.length > 0) {
            const placeholder = battleArea2Player2.querySelector('.battle-area2-placeholder2'); // P2用のプレースホルダーがあるなら
            if (placeholder) placeholder.remove();

            cardsInbattleArea2Player2.forEach(character => {
                const cardElement = createCardElement2(character); // カード要素を再利用
                // Player2のバトルエリアのカードはドラッグできないようにする
                cardElement.setAttribute('draggable', 'True'); 
                cardElement.classList.add('player2-card-display2'); // 視覚的な区別のためのクラス
                battleArea2Player2.appendChild(cardElement);

                const nameDiv = cardElement.querySelector('.card-front2 .character-name2');
                const power = cardElement.querySelector('.card-front2 .character-power2');
                if (nameDiv) adjustFontSizeToFit2(nameDiv, 160);
                if (power) adjustFontSizeToFit2(power, 70);
            });
        } else {
            const placeholder = document.createElement('p');
            placeholder.classList.add('battle-area2-placeholder2'); // P2用のプレースホルダーを新しく作成
            placeholder.textContent = '';
            battleArea2Player2.appendChild(placeholder);
        }
    }


    function updatePlayerHpDisplay2() {
        if (playerHpValueElement2) playerHpValueElement2.textContent = currentPlayerHp2;
        if (playerMaxHpElement2) playerMaxHpElement2.textContent = maxPlayerHp2;
        if (playerHpFillElement2 && maxPlayerHp2 > 0) {
            const percentage = (currentPlayerHp2 / maxPlayerHp2) * 100;
            playerHpFillElement2.style.width = `${percentage}%`;
        }
    }

    function displaygraveyard2Cards2() {
        if (!graveyard2CardList2) return;
        graveyard2CardList2.innerHTML = '';

        if (graveyard2.length > 0) {
            graveyard2.forEach(cardData => {
                const cardElement = createCardElement2(cardData, true);
                graveyard2CardList2.appendChild(cardElement);

                cardElement.addEventListener('mouseover', () => {
                    cardElement.classList.add('graveyard2-card-hover-effect2');
                });
                cardElement.addEventListener('mouseout', () => {
                    cardElement.classList.remove('graveyard2-card-hover-effect2');
                });

                cardElement.addEventListener('click', hand2legraveyard2CardClick2);
            });
        } else {
            graveyard2CardList2.textContent = '墓地にはまだカードがありません。';
            graveyard2CardList2.style.textAlign = 'center';
            graveyard2CardList2.style.color = '#666';
            graveyard2CardList2.style.marginTop = '20px';
        }
    }

    function updategraveyard2Display2() {
        if (graveyard2CountElement2) graveyard2CountElement2.textContent = graveyard2.length;
        if (graveyard2Placeholder2) {
            if (graveyard2.length > 0) {
                graveyard2Placeholder2.style.display = 'none';
            } else {
                graveyard2Placeholder2.style.display = 'flex';
            }
        }
    }

    function hand2legraveyard2CardClick2(e) {
        const clickedCardElement = e.currentTarget;
        const cardName = clickedCardElement.dataset.cardName;

        const cardIndexIngraveyard2 = graveyard2.findIndex(card => card.name === cardName);

        if (cardIndexIngraveyard2 > -1) {
            const cardToMove = graveyard2.splice(cardIndexIngraveyard2, 1)[0];
            hand2.push(cardToMove);
            console.log(`墓地から手札にカードを戻しました: ${cardToMove.name}`);

            updatehand2Display2();
            updategraveyard2Display2();
            displaygraveyard2Cards2();

            if (graveyard2Modal2) graveyard2Modal2.style.display = 'none';
        } else {
            console.warn('墓地からカードが見つかりませんでした:', cardName);
        }
    }


    // --- ドラッグ&ドロップのイベントハンドラ ---

    function hand2leDragStart2(e) {
        draggedCardElement2 = e.target.closest('.card-container2');
        if (!draggedCardElement2) {
            e.preventDefault();
            return;
        }

        const cardName = draggedCardElement2.dataset.cardName;

        if (playerhand2Container2 && playerhand2Container2.contains(draggedCardElement2)) {
            draggedCardData2 = hand2.find(card => card.name === cardName);
            dragOrigin2 = 'hand2';
        } else if (battleArea2 && battleArea2.contains(draggedCardElement2)) {
            draggedCardData2 = cardsInbattleArea2.find(card => card.name === cardName);
            dragOrigin2 = 'battleArea2';
        } else if (deck2Container2 && deck2Container2.contains(draggedCardElement2)) {
            draggedCardData2 = deck2[deck2.length - 1];
            dragOrigin2 = 'deck2';
        }
        else {
            e.preventDefault();
            return;
        }

        e.dataTransfer.setData('application/json', JSON.stringify({
            cardName: cardName,
            origin: dragOrigin2
        }));
        e.dataTransfer.effectAllowed = 'move';

        setTimeout(() => {
            if (draggedCardElement2) draggedCardElement2.style.opacity = '0.5';
        }, 0);
    }

    function hand2leDragOver2(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';

        const clientX = e.clientX;
        const targetContainer = e.currentTarget;

        if (insertIndicator2) insertIndicator2.style.display = 'none';

        if (targetContainer === battleArea2) {
            if (dragOrigin2 === 'deck2' || dragOrigin2 === 'hand2') {
                const battleArea2Rect = battleArea2.getBoundingClientRect();
                const battleArea2Left = battleArea2Rect.left;
                const battleArea2Right = battleArea2Rect.right;
                const battleArea2Cards = Array.from(battleArea2.querySelectorAll('.card-container2'));

                if (clientX < battleArea2Left || clientX > battleArea2Right) {
                    return;
                }

                const placeholder = battleArea2.querySelector('.battle-area2-placeholder2');
                if (placeholder && cardsInbattleArea2.length === 0) {
                    dropTargetIndex2 = 0;
                    if (insertIndicator2) {
                        insertIndicator2.style.left = `${clientX - battleArea2Rect.left}px`;
                        insertIndicator2.style.display = 'block';
                    }
                    return;
                }

                let closestCard = null;
                let minDistance = Infinity;

                battleArea2Cards.forEach((card, index) => {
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
                        indicatorX = closestRect.left - battleArea2Rect.left;
                        dropTargetIndex2 = Array.from(battleArea2Cards).indexOf(closestCard);
                    } else {
                        indicatorX = closestRect.right - battleArea2Rect.left;
                        dropTargetIndex2 = Array.from(battleArea2Cards).indexOf(closestCard) + 1;
                    }
                    if (insertIndicator2) {
                        insertIndicator2.style.left = `${indicatorX}px`;
                        insertIndicator2.style.display = 'block';
                    }
                } else {
                    dropTargetIndex2 = cardsInbattleArea2.length;
                    if (insertIndicator2) {
                        insertIndicator2.style.left = `${battleArea2Rect.width}px`;
                        insertIndicator2.style.display = 'block';
                    }
                }
            } else if (dragOrigin2 === 'battleArea2') {
                const battleArea2Rect = battleArea2.getBoundingClientRect();
                const battleArea2Left = battleArea2Rect.left;
                const battleArea2Right = battleArea2Rect.right;
                const battleArea2Cards = Array.from(battleArea2.querySelectorAll('.card-container2'));

                if (clientX < battleArea2Left || clientX > battleArea2Right) {
                    return;
                }

                const placeholder = battleArea2.querySelector('.battle-area2-placeholder2');
                if (placeholder && cardsInbattleArea2.length === 0) {
                    dropTargetIndex2 = 0;
                    if (insertIndicator2) {
                        insertIndicator2.style.left = `${clientX - battleArea2Rect.left}px`;
                        insertIndicator2.style.display = 'block';
                    }
                    return;
                }

                let closestCard = null;
                let minDistance = Infinity;

                battleArea2Cards.forEach((card, index) => {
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
                        indicatorX = closestRect.left - battleArea2Rect.left;
                        dropTargetIndex2 = Array.from(battleArea2Cards).indexOf(closestCard);
                    } else {
                        indicatorX = closestRect.right - battleArea2Rect.left;
                        dropTargetIndex2 = Array.from(battleArea2Cards).indexOf(closestCard) + 1;
                    }
                    if (insertIndicator2) {
                        insertIndicator2.style.left = `${indicatorX}px`;
                        insertIndicator2.style.display = 'block';
                    }
                } else {
                    dropTargetIndex2 = cardsInbattleArea2.length;
                    if (insertIndicator2) {
                        insertIndicator2.style.left = `${battleArea2Rect.width}px`;
                        insertIndicator2.style.display = 'block';
                    }
                }
            }
        }
        else if (targetContainer === playerhand2Container2) {
            if (dragOrigin2 === 'deck2') {
                e.dataTransfer.dropEffect = 'none';
                return;
            }
        }
        else if (targetContainer === graveyard2Container2) {
            if (dragOrigin2 === 'deck2') {
                e.dataTransfer.dropEffect = 'none';
                return;
            }
            if (graveyard2Container2) graveyard2Container2.classList.add('drag-over2');
        }
        else if (targetContainer === deck2Container2) {
            if (dragOrigin2 === 'deck2') {
                e.dataTransfer.dropEffect = 'none';
                return;
            }
            if (deck2Container2) deck2Container2.classList.add('drag-over2');
        }
    }

    function hand2leDragLeave2(e) {
        if (!e.currentTarget.contains(e.relatedTarget)) {
            if (e.currentTarget) e.currentTarget.classList.remove('drag-over2');
            if (insertIndicator2) insertIndicator2.style.display = 'none';
        }
        if (e.currentTarget === graveyard2Container2) {
            if (graveyard2Container2) graveyard2Container2.classList.remove('drag-over2');
        }
        if (e.currentTarget === deck2Container2) {
            if (deck2Container2) deck2Container2.classList.remove('drag-over2');
        }
    }

    function hand2leDrop2(e) {
        e.preventDefault();
        if (e.currentTarget) e.currentTarget.classList.remove('drag-over2');
        if (insertIndicator2) insertIndicator2.style.display = 'none';

        const data = JSON.parse(e.dataTransfer.getData('application/json'));
        const droppedCardName = data.cardName;
        const origin = data.origin;
        const targetContainer = e.currentTarget;

        let cardToMove = null;
        let originalIndex = -1;

        if (origin === 'deck2') {
            if (deck2.length > 0 && draggedCardData2 && draggedCardData2.name === droppedCardName) {
                cardToMove = deck2.pop();
                console.log(`山札からカードをドロップしました: ${cardToMove.name}`);
            } else {
                console.warn('山札からのドロップエラー: カードが見つからないか、データが一致しません。');
                if (draggedCardElement2) {
                    draggedCardElement2.style.opacity = '1';
                }
                draggedCardElement2 = null;
                draggedCardData2 = null;
                dragOrigin2 = null;
                dropTargetIndex2 = -1;
                return;
            }
        }
        else if (origin === 'hand2') {
            originalIndex = hand2.findIndex(card => card.name === droppedCardName);
            if (originalIndex > -1) {
                cardToMove = hand2.splice(originalIndex, 1)[0];
            }
        } else if (origin === 'battleArea2') {
            originalIndex = cardsInbattleArea2.findIndex(card => card.name === droppedCardName);
            if (originalIndex > -1) {
                cardToMove = cardsInbattleArea2.splice(originalIndex, 1)[0];
            }
        }

        if (!cardToMove) {
            console.warn('ドロップされたカードのデータが見つかりませんでした。');
            if (draggedCardElement2) {
                draggedCardElement2.style.opacity = '1';
                draggedCardElement2 = null;
                draggedCardData2 = null;
                dragOrigin2 = null;
            }
            dropTargetIndex2 = -1;
            return;
        }

        if (targetContainer === battleArea2) {
            if (origin === 'battleArea2' && originalIndex !== -1 && dropTargetIndex2 > originalIndex) {
                cardsInbattleArea2.splice(dropTargetIndex2 - 1, 0, cardToMove);
            } else {
                cardsInbattleArea2.splice(dropTargetIndex2, 0, cardToMove);
            }
        } else if (targetContainer === playerhand2Container2) {
            hand2.push(cardToMove);
        }
        else if (targetContainer === graveyard2Container2) {
            graveyard2.push(cardToMove);
            console.log('カードを墓地に送りました:', cardToMove.name);
        }
        else if (targetContainer === deck2Container2) {
            deck2.push(cardToMove);
            deck2.sort(() => Math.random() - 0.5);
            console.log('カードを山札に戻しました:', cardToMove.name);
        }
        else {
            console.warn('不明なドロップターゲットです。カードを手札に戻します。');
            hand2.push(cardToMove);
        }

        updatehand2Display2();
        updatebattleArea2Display2();
        updategraveyard2Display2();
        updatedeck2Display2();

        if (draggedCardElement2) {
            draggedCardElement2.style.opacity = '1';
            draggedCardElement2 = null;
            draggedCardData2 = null;
            dragOrigin2 = null;
        }
        dropTargetIndex2 = -1;
    }

    let isDraggingHpBar2 = false;
    let initialHpBarWidth2 = 0;
    let initialMouseX2 = 0;

    if (playerHpFillElement2) {
        playerHpFillElement2.addEventListener('mousedown', (e) => {
            if (e.button === 0) {
                isDraggingHpBar2 = true;
                initialHpBarWidth2 = playerHpFillElement2.offsetWidth;
                initialMouseX2 = e.clientX;
                playerHpFillElement2.style.transition = 'none';
                document.body.style.userSelect = 'none';
                document.body.style.cursor = 'ew-resize';
            }
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (isDraggingHpBar2) {
            const dx = e.clientX - initialMouseX2;
            if (!playerHpBarElement2) return;
            const hpBarRect = playerHpBarElement2.getBoundingClientRect();

            let newFillWidth = initialHpBarWidth2 + dx;

            newFillWidth = Math.max(0, Math.min(hpBarRect.width, newFillWidth));

            if (maxPlayerHp2 > 0) {
                currentPlayerHp2 = Math.round((newFillWidth / hpBarRect.width) * maxPlayerHp2);
            } else {
                currentPlayerHp2 = 0;
            }

            updatePlayerHpDisplay2();
        }
    });

    document.addEventListener('mouseup', () => {
        if (isDraggingHpBar2) {
            isDraggingHpBar2 = false;
            if (playerHpFillElement2) playerHpFillElement2.style.transition = 'width 0.1s linear';
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        }
    });


    // HP設定ボタンのイベントリスナー
    if (setHpButton2) {
        setHpButton2.addEventListener('click', () => {
            if (!initialHpInput2) {
                alert('HP入力欄が見つかりません。');
                return;
            }
            const inputHp = parseInt(initialHpInput2.value, 10);
            if (!isNaN(inputHp) && inputHp >= 0 && inputHp <= maxPlayerHp2) {
                currentPlayerHp2 = inputHp;
                updatePlayerHpDisplay2();
                initialHpInput2.value = '';
            } else {
                alert(`有効なHP値を入力してください。（0から${maxPlayerHp2}の間の整数）`);
                initialHpInput2.value = '';
            }
        });
    }


    // ゲーム初期化処理
    currentPlayerHp2 = maxPlayerHp2;
    if (initialHpInput2) {
        initialHpInput2.value = maxPlayerHp2;
    }
    updatePlayerHpDisplay2();

    // --- ゲーム状態のロードロジック ---
    if (battle1State2Data2) {
        console.log('Loading Battle 1 state from session storage...');
        const loadedState = JSON.parse(battle1State2Data2);
        hand2 = loadedState.hand2 || [];
        deck2 = loadedState.deck2 || [];
        cardsInbattleArea2 = loadedState.cardsInbattleArea2 || [];
        graveyard2 = loadedState.graveyard2 || [];
        currentPlayerHp2 = loadedState.currentPlayerHp2 !== undefined ? loadedState.currentPlayerHp2 : maxPlayerHp2;

        updatehand2Display2();
        updatedeck2Display2();
        updatebattleArea2Display2();
        updategraveyard2Display2();
        updatePlayerHpDisplay2();
    } else if (selectedCards2Data2) {
        console.log("Loading initial cards from selectedCards2Data2 (player 1)...");
        const allCharacters = JSON.parse(selectedCards2Data2);

        if (allCharacters.length > 0) {
            for (let i = allCharacters.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [allCharacters[i], allCharacters[j]] = [allCharacters[j], allCharacters[i]];
            }

            hand2 = allCharacters.slice(0, 6);
            deck2 = allCharacters.slice(6);

            updatehand2Display2();
            updatedeck2Display2();
            updatebattleArea2Display2();
            updategraveyard2Display2();
        } else {
            if (deck2Placeholder2) {
                deck2Placeholder2.textContent = '山札がありません。';
                deck2Placeholder2.style.display = 'flex';
            }
            updatehand2Display2();
            updatebattleArea2Display2();
            updategraveyard2Display2();
        }
    } else {
        console.warn("selectedCards2Data2もbattle1State2Data2も見つかりませんでした。ダミーデータを使用します。");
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
        hand2 = dummyCharacters.slice(0, 6);
        deck2 = dummyCharacters.slice(6);

        updatehand2Display2();
        updatedeck2Display2();
        updatebattleArea2Display2();
        updategraveyard2Display2();
    }

    // Player 2のバトルエリア状態のロードと表示 // ★追加
    if (battle2State2Data2) {
        console.log('Loading Battle 2 state for display from session storage...');
        const loadedStateP2 = JSON.parse(battle2State2Data2);
        cardsInbattleArea2Player2 = loadedStateP2.cardsInbattleArea2 || [];
        enemyHp2 = loadedStateP2.currentPlayerHp2 || [];
        updatebattleArea2Player2Display2();

        // ←★敵HP表示用に追記
        const enemyHpFill2 = document.getElementById('enemy-hp-fill2');
        const enemyHpText2 = document.getElementById('enemy-hp-text2');
        const maxEnemyHp2 = 1000; // ここはゲーム仕様に合わせて

        if (enemyHpFill2 && enemyHpText2) {
            const percent = Math.max(0, (enemyHp2 / maxEnemyHp2) * 100); // 安全対策
            if (enemyHp2 <= 0) {
                enemyHpFill2.style.width = '0%';
                enemyHpFill2.style.display = 'none';  // 完全に非表示に
            } else {
                enemyHpFill2.style.display = 'block';
                enemyHpFill2.style.width = `${percent}%`;
            }
            enemyHpText2.textContent = `${enemyHp2} / ${maxEnemyHp2}`;
        }     
    } else {
        console.warn("battle2State2Data2が見つかりませんでした。Player 2のバトルエリアは空です。");
        updatebattleArea2Player2Display2(); // 空の状態で表示を更新
    }


    if (deck2Container2) {
        deck2Container2.addEventListener('click', (event) => {
            const topCardElement = deck2Container2.querySelector('.card-container2[draggable="true"]');
            if (topCardElement && topCardElement.contains(event.target)) {
                if (deck2.length > 0) {
                    const drawnCard = deck2.pop();
                    hand2.push(drawnCard);

                    updatehand2Display2();
                    updatedeck2Display2();
                } else {
                    alert('山札はもうありません！');
                }
            }
        });
    }

    if (graveyard2Container2) {
        graveyard2Container2.addEventListener('click', () => {
            displaygraveyard2Cards2();
            if (graveyard2Modal2) graveyard2Modal2.style.display = 'flex';
        });
    }

    if (closeModalButton2) {
        closeModalButton2.addEventListener('click', () => {
            if (graveyard2Modal2) graveyard2Modal2.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === graveyard2Modal2) {
            if (graveyard2Modal2) graveyard2Modal2.style.display = 'none';
        }
    });

    if (battleArea2) {
        battleArea2.addEventListener('dragover', hand2leDragOver2);
        battleArea2.addEventListener('dragleave', hand2leDragLeave2);
        battleArea2.addEventListener('drop', hand2leDrop2);
        battleArea2.addEventListener('dragenter', (e) => {
            e.preventDefault();
            battleArea2.classList.add('drag-over2');
        });
    }

    if (playerhand2Container2) {
        playerhand2Container2.addEventListener('dragover', hand2leDragOver2);
        playerhand2Container2.addEventListener('dragleave', hand2leDragLeave2);
        playerhand2Container2.addEventListener('drop', hand2leDrop2);
        playerhand2Container2.addEventListener('dragenter', (e) => {
            e.preventDefault();
        });
    }

    if (graveyard2Container2) {
        graveyard2Container2.addEventListener('dragover', hand2leDragOver2);
        graveyard2Container2.addEventListener('dragleave', hand2leDragLeave2);
        graveyard2Container2.addEventListener('drop', hand2leDrop2);
        graveyard2Container2.addEventListener('dragenter', (e) => {
            e.preventDefault();
            graveyard2Container2.classList.add('drag-over2');
        });
    }

    if (deck2Container2) {
        deck2Container2.addEventListener('dragover', hand2leDragOver2);
        deck2Container2.addEventListener('dragleave', hand2leDragLeave2);
        deck2Container2.addEventListener('drop', hand2leDrop2);
        deck2Container2.addEventListener('dragenter', (e) => {
            e.preventDefault();
            deck2Container2.classList.add('drag-over2');
        });
    }

    const backButton2 = document.getElementById('back-button2');
    if (backButton2) {
        backButton2.addEventListener('click', () => {
            sessionStorage.removeItem('selectedCards2'); 
            sessionStorage.removeItem('battle1State2'); 
            sessionStorage.removeItem('battle2State2'); // Player2のバトル状態も削除
            window.location.href = 'index.html';
        });
    }

    const confirmSelectionButton2 = document.getElementById('Player1-button');

    if (confirmSelectionButton2) {
        confirmSelectionButton2.addEventListener('click', () => {
            savebattle1State2(); // 遷移前に状態を保存
            window.location.href = 'battle.html';
        });
    }
});