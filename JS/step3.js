document.addEventListener('DOMContentLoaded', () => {
    const chickenCardSection = document.getElementById('ChickenCardSection');
    const beefCardSection = document.getElementById('BeefCardSection');
    const pigCardSection = document.getElementById('PigCardSection');
    const fishCardSection = document.getElementById('FishCardSection');
    const comboCardSection = document.getElementById('ComboCardSection');
    const nextStepBtn = document.getElementById('NextStepBtn');

    // 1. 尺寸資料陣列
    const chickenItems = [
        {
            id: "roasted", name: "香烤雞肉",
            img: "Assets/img/roasted.png",
            desc: "香嫩雞胸排",
            price: "$128"
        },
        {
            id: "teriyaki",
            name: "照燒雞肉",
            img: "Assets/img/teriyaki.png",
            desc: "照燒鮮嫩柳條",
            price: "$131"
        },
        {
            id: "chicken strips",
            name: "鮮嫩雞柳",
            img: "Assets/img/chicken strips.png",
            desc: "鮮嫩雞柳條",
            price: "$128"
            
        },
        {
            id: "sliced ​​chicken",
            name: "嫩切雞肉",
            img: "Assets/img/sliced ​​chicken.png",
            desc: "鮮嫩雞肉切片",
            price: "$113"
            
        },
    ];

    // 2. 口味資料陣列（支援詳細介紹文字描述）
    const beefItems = [
        {
            id: "thick-cut",
            name: "厚切嫩牛",
            img: "Assets/img/Thick-cut.png",
            desc: "特選嫩牛",
            price: "$157"
        },
        {
            id: "grilled",
            name: "燒烤牛肉",
            img: "Assets/img/Grilled.png",
            desc: "香烤牛肉",
            price: "$147"
        },
        {
            id: "italian beef balls",
            name: "義大利牛肉丸",
            img: "Assets/img/Italian beef balls.png",
            desc: "牛肉丸",
            price: "$132"
        },
        {
            id: "mexican Spicy Beef",
            name: "墨西哥辣牛",
            img: "Assets/img/Mexican Spicy Beef.png",
            desc: "墨西哥辣牛肉",
            price: "$118"
        },
    ];

    const pigItems = [
        {
            id: "ham",
            name: "火腿",
            img: "Assets/img/Ham.png",
            desc: "精選火腿",
            price: "$108"
        }
    ];

    const fishItems = [
        {
            id: "tuna",
            name: "鮪魚",
            img: "Assets/img/Tuna.png",
            desc: "鮪魚",
            price: "$128"
        }
    ];

    const comboItems = [
        {
            id: "tuna",
            name: "鮪魚",
            img: "Assets/img/Tuna.png",
            desc: "鮪魚",
            price: "$128"
        }
    ];

    let selectedchicken = "";
    let selectedbeef = "";
    let selectedpig = "";
    let selectedfish = "";
    let selectedcombo = "";

    // 3. 渲染雞肉卡片
    function renderChickenCards() {
        if (!chickenCardSection) return;
        chickenCardSection.innerHTML = chickenItems.map(item => `
            <div class="card-summary chicken-card" data-name="${item.name}">
                <div class="card-img">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="radio-circle"></div> 
                </div>
                <div class="card-title">${item.name}</div>
                ${item.desc ? `<div class="card-desc">${item.desc}</div>` : ''}
                ${item.price ? `<div class="card-price">${item.price}</div>` : ''}
            </div>
        `).join('');
    }

    // 4. 渲染口味卡片（包含描述文字區塊）
    function renderBeefCards() {
        if (!beefCardSection) return;
        beefCardSection.innerHTML = beefItems.map(item => `
            <div class="card-summary beef-card" data-name="${item.name}">
                <div class="card-img">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="radio-circle"></div> 
                </div>
                <div class="card-title">${item.name}</div>
                ${item.desc ? `<div class="card-desc">${item.desc}</div>` : ''}
                ${item.price ? `<div class="card-price">${item.price}</div>` : ''}
            </div>
        `).join('');
    }

    function renderPigCards() {
        if (!pigCardSection) return;
        pigCardSection.innerHTML = pigItems.map(item => `
            <div class="card-summary pig-card" data-name="${item.name}">
                <div class="card-img">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="radio-circle"></div> 
                </div>
                <div class="card-title">${item.name}</div>
                ${item.desc ? `<div class="card-desc">${item.desc}</div>` : ''}
                ${item.price ? `<div class="card-price">${item.price}</div>` : ''}
            </div>
        `).join('');
    }

    function renderFishCards() {
        if (!fishCardSection) return;
        fishCardSection.innerHTML = fishItems.map(item => `
            <div class="card-summary fish-card" data-name="${item.name}">
                <div class="card-img">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="radio-circle"></div> 
                </div>
                <div class="card-title">${item.name}</div>
                ${item.desc ? `<div class="card-desc">${item.desc}</div>` : ''}
                ${item.price ? `<div class="card-price">${item.price}</div>` : ''}
            </div>
        `).join('');
    }

    function renderComboCards() {
        if (!comboCardSection) return;
        comboCardSection.innerHTML = comboItems.map(item => `
            <div class="card-summary Combo-card" data-name="${item.name}">
                <div class="card-img">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="radio-circle"></div> 
                </div>
                <div class="card-title">${item.name}</div>
                ${item.desc ? `<div class="card-desc">${item.desc}</div>` : ''}
                ${item.price ? `<div class="card-price">${item.price}</div>` : ''}
            </div>
        `).join('');
    }

   
    // 先執行畫面渲染
    renderChickenCards();
    renderBeefCards();
    renderPigCards();
    renderFishCards();
    renderComboCards();


    // 5. 檢查是否顯示下一步按鈕（尺寸與口味都必須選擇）
    function checkAndShowNextButton() {
        if (selectedSize && selectedFlavor) {
            nextStepBtn.style.display = 'flex';
        } else {
            nextStepBtn.style.display = 'none';
        }
    }

    // 6. 💡 頁面載入時：從 step.js / localStorage 把之前存的狀態讀回來並還原（對齊第一步驟邏輯）
    if (typeof getOrderState === 'function') {
        const savedState = getOrderState(); // 取得目前的點餐狀態物件

        // 還原尺寸
        if (savedState.size) {
            selectedSize = savedState.size;
            const targetSizeCard = sizeCardSection.querySelector(`[data-name="${selectedSize}"]`);
            if (targetSizeCard) {
                targetSizeCard.classList.add('active');
            }
        }

        // 還原口味
        if (savedState.flavor) {
            selectedFlavor = savedState.flavor;
            const targetFlavorCard = flavorCardSection.querySelector(`[data-name="${selectedFlavor}"]`);
            if (targetFlavorCard) {
                targetFlavorCard.classList.add('active');
            }
        }

        // 檢查是否要顯示下一步按鈕
        checkAndShowNextButton();
    }

    // 7. 監聽尺寸點擊（不即時呼叫 saveOrderState，對齊第一步驟）
    if (sizeCardSection) {
        sizeCardSection.addEventListener('click', (e) => {
            const card = e.target.closest('.size-card');
            if (!card) return;

            sizeCardSection.querySelectorAll('.size-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            selectedSize = card.getAttribute('data-name');
            console.log("已選擇尺寸：", selectedSize);

            checkAndShowNextButton();
        });
    }

    // 8. 監聽口味點擊（不即時呼叫 saveOrderState，對齊第一步驟）
    if (flavorCardSection) {
        flavorCardSection.addEventListener('click', (e) => {
            const card = e.target.closest('.flavor-card');
            if (!card) return;

            flavorCardSection.querySelectorAll('.flavor-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            selectedFlavor = card.getAttribute('data-name');
            console.log("已選擇口味：", selectedFlavor);

            checkAndShowNextButton();
        });
    }

    // 9. 點擊「下一步」按鈕：才正式寫入資料並跳轉
    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            if (!selectedSize || !selectedFlavor) return;

            // 存入全域狀態 (step.js)
            if (typeof saveOrderState === 'function') {
                saveOrderState({
                    size: selectedSize,
                    flavor: selectedFlavor
                });
            }

            // 跳轉至步驟 3
            window.location.href = "step3.html";
        });
    }
});