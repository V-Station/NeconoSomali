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
                // 【修正】 element.add('active') から element.classList.add('active') に修正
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

});