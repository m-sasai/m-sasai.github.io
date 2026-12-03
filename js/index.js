
// 下からフェードイン
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('kd-fx-on');

    const kdFxObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.kd-fx').forEach((el) => kdFxObserver.observe(el));
}


//ハンバーガーメニュー
const hamburger = document.querySelector("#hamburger");
const header = document.querySelector("#header");
const navLinks = document.querySelectorAll("#header-nav a");

// ボタンをクリックしたとき
hamburger.addEventListener("click", () => {

    // 開閉状態を切り替える
    header.classList.toggle("is-open");

    // 現在の状態を取得
    const isOpen = header.classList.contains("is-open");

    // aria属性を更新
    hamburger.setAttribute("aria-expanded", isOpen);

    // ボタンの説明も変更
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "メニューを閉じる" : "メニューを開く"
    );
});


// メニュー内のリンクをクリックしたとき
navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        header.classList.remove("is-open");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "メニューを開く");

    });

});