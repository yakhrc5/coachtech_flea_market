// HTMLの読み込みが完了してから処理を開始
document.addEventListener('DOMContentLoaded', () => {
    // カスタムセレクト全体の親要素を取得
    const root = document.getElementById('conditionSelect');

    // 要素が存在しないページでは何もしない
    if (!root) {
        return;
    }

    // 開閉ボタンを取得
    const trigger = root.querySelector('.exhibit-select__trigger');

    // ボタン内に表示するテキスト要素を取得
    const triggerText = root.querySelector('.exhibit-select__trigger-text');

    // 選択肢一覧のラッパー要素を取得
    const optionsWrap = root.querySelector('[data-options]');

    // 実際に送信用の値を保持する hidden input を取得
    const hiddenInput = document.getElementById('condition_id');

    // data-placeholder があれば使い、なければデフォルト文言を使う
    const placeholder = root.dataset.placeholder || '選択してください';

    // active状態の選択肢をすべて解除する
    const clearActive = () => {
        optionsWrap.querySelectorAll('.exhibit-select__option.is-active').forEach((option) => {
            option.classList.remove('is-active');
        });
    };

    // 指定した選択肢だけ active 状態にする
    const setActive = (option) => {
        // 対象がなければ何もしない
        if (!option) {
            return;
        }

        // いったん全解除してから対象だけ active を付ける
        clearActive();
        option.classList.add('is-active');
    };

    // トリガーに表示する文言を更新する
    const setTriggerLabel = (value) => {
        // 未選択ならプレースホルダーを表示する
        if (!value) {
            triggerText.textContent = placeholder;
            return;
        }

        // value に一致する選択肢を探す
        const option = optionsWrap.querySelector(
            `.exhibit-select__option[data-value="${CSS.escape(String(value))}"]`
        );

        // 一致する選択肢があればそのラベルを表示し、なければプレースホルダーを表示する
        triggerText.textContent = option ? option.dataset.label : placeholder;
    };

    // hidden input の値から現在選択中のボタンを取得する
    const getSelectedOption = () => {
        // 現在の選択値を取得
        const value = hiddenInput.value;

        // 未選択なら null を返す
        if (!value) {
            return null;
        }

        // 現在値に一致する選択肢を返す
        return optionsWrap.querySelector(
            `.exhibit-select__option[data-value="${CSS.escape(String(value))}"]`
        );
    };

    // ドロップダウンを閉じる
    const close = () => {
        // 開いた状態を表すクラスを外す
        root.classList.remove('is-open');

        // アクセシビリティ用の属性を閉じた状態にする
        trigger.setAttribute('aria-expanded', 'false');

        // active 表示を解除する
        clearActive();
    };

    // ドロップダウンを開く
    const open = () => {
        // 開いた状態を表すクラスを付ける
        root.classList.add('is-open');

        // アクセシビリティ用の属性を開いた状態にする
        trigger.setAttribute('aria-expanded', 'true');

        // すでに選択済みの項目があれば active を付ける
        const selectedOption = getSelectedOption();

        if (selectedOption) {
            setActive(selectedOption);
        }
    };

    // 初期表示時に hidden input の値をもとに表示文言を反映する
    setTriggerLabel(hiddenInput.value);

    // トリガークリック時の処理
    trigger.addEventListener('click', (event) => {
        // button のデフォルト動作を止める
        event.preventDefault();

        // すでに開いているなら閉じる
        if (root.classList.contains('is-open')) {
            close();
            return;
        }

        // 閉じているなら開く
        open();
    });

    // 選択肢にマウスを乗せたときの処理
    optionsWrap.addEventListener('mouseover', (event) => {
        // マウスが乗った選択肢を取得
        const option = event.target.closest('.exhibit-select__option');

        // 選択肢以外なら何もしない
        if (!option) {
            return;
        }

        // hover中の項目に active を付ける
        setActive(option);
    });

    // 選択肢クリック時の処理
    optionsWrap.addEventListener('click', (event) => {
        // クリックされた選択肢を取得
        const option = event.target.closest('.exhibit-select__option');

        // 選択肢以外なら何もしない
        if (!option) {
            return;
        }

        // hidden input に選択値を入れる
        hiddenInput.value = option.dataset.value;

        // トリガー表示を更新する
        setTriggerLabel(option.dataset.value);

        // 選択後はドロップダウンを閉じる
        close();
    });

    // セレクト外をクリックしたら閉じる
    document.addEventListener('click', (event) => {
        if (!root.contains(event.target)) {
            close();
        }
    });

    // Escapeキーで閉じる
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            close();
        }
    });
});