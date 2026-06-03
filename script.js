document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // スクロールフェードインアニメーション
    // ==========================================================================
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const checkFade = () => {
        const triggerBottom = window.innerHeight * 0.85; // 画面下の85%の位置に到達したら発火
        
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add('active');
            }
        });
    };
    
    // 初期読み込み時とスクロール時に実行
    window.addEventListener('scroll', checkFade);
    checkFade(); // 読み込み時に見えている要素をアクティブに


    // ==========================================================================
    // ヘッダーのスクロールエフェクト
    // ==========================================================================
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '5px 0';
            header.style.backgroundColor = 'rgba(253, 251, 247, 0.98)';
        } else {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(253, 251, 247, 0.9)';
        }
    });


    // ==========================================================================
    // トップに戻るボタンの表示制御
    // ==========================================================================
    const pageTopBtn = document.getElementById('js-pagetop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            pageTopBtn.classList.add('is-show');
        } else {
            pageTopBtn.classList.remove('is-show');
        }
    });


    // ==========================================================================
    // 大セクションのアコーディオン（スマホサイズのみ有効）
    // ==========================================================================
    const sectionToggles = document.querySelectorAll('.js-section-toggle');
    
    sectionToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            // 画面幅が768px以下のとき（スマホサイズ）だけ開閉処理を動かす
            if (window.innerWidth <= 768) {
                toggle.classList.toggle('is-active');
                
                // タイトルの次の要素（.js-section-body）をトグル
                const body = toggle.nextElementSibling;
                body.classList.toggle('is-open');
            }
        });
    });

});