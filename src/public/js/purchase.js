// HTMLの読み込みが完了してから処理を開始
document.addEventListener('DOMContentLoaded', () => {
    // 支払い方法セレクト全体の親要素を取得
    const root = document.getElementById('paymentMethodSelect');

    // 要素が存在しないページでは何もしない
    if (!root) {
        return;
    }

    // 開閉ボタンを取得
    const trigger = root.querySelector('.payment-select__trigger');

    // 開閉ボタン内に表示するテキストを取得
    const triggerText = root.querySelector('.payment-select__trigger-text');

    // 選択肢一覧のラッパー要素を取得
    const optionsWrap = root.querySelector('[data-options]');

    // フォーム送信用の hidden input を取得
    const hiddenInput = document.getElementById('payment_method_id');

    // 右側の購入確認欄に表示するテキスト要素を取得
    const preview = document.getElementById('paymentMethodPreview');

    // data-placeholder があれば使い、なければデフォルト文言を使う
    const placeholder = root.dataset.placeholder || '選択してください';

    // 選択肢の is-active をすべて外す
    const clearActive = () => {
        optionsWrap.querySelectorAll('.payment-select__option.is-active').forEach((el) => {
            el.classList.remove('is-active');
        });
    };

    // 指定した選択肢だけ is-active を付ける
    const setActive = (btn) => {
        // 対象がなければ処理しない
        if (!btn) {
            return;
        }

        // いったん全解除してから対象だけ active にする
        clearActive();
        btn.classList.add('is-active');
    };

    // 現在の選択値に応じて表示ラベルを更新する
    const setLabels = (value) => {
        // 未選択ならプレースホルダーを表示する
        if (!value) {
            triggerText.textContent = placeholder;

            // 確認欄がある場合だけ同じ文言を表示する
            if (preview) {
                preview.textContent = placeholder;
            }

            return;
        }

        // value に一致する選択肢ボタンを探す
        const btn = optionsWrap.querySelector(
            `.payment-select__option[data-value="${CSS.escape(String(value))}"]`
        );

        // 一致するボタンがあればそのラベルを使い、なければプレースホルダーにする
        const label = btn ? btn.dataset.label : placeholder;

        // トリガー内の表示を更新する
        triggerText.textContent = label;

        // 確認欄がある場合はそちらも更新する
        if (preview) {
            preview.textContent = label;
        }
    };

    // hidden input の値から現在選択中のボタンを取得する
    const getSelectedButton = () => {
        // hidden input に入っている現在値を取得
        const value = hiddenInput.value;

        // 未選択なら null を返す
        if (!value) {
            return null;
        }

        // 現在値と一致する選択肢ボタンを返す
        return optionsWrap.querySelector(
            `.payment-select__option[data-value="${CSS.escape(String(value))}"]`
        );
    };

    // セレクトを閉じる
    const close = () => {
        // 開閉用クラスを外す
        root.classList.remove('is-open');

        // アクセシビリティ用属性を閉じた状態にする
        trigger.setAttribute('aria-expanded', 'false');

        // active 表示を解除する
        clearActive();
    };

    // セレクトを開く
    const open = () => {
        // 開閉用クラスを付ける
        root.classList.add('is-open');

        // アクセシビリティ用属性を開いた状態にする
        trigger.setAttribute('aria-expanded', 'true');

        // すでに選択済みの項目があれば active を付ける
        const selectedButton = getSelectedButton();

        if (selectedButton) {
            setActive(selectedButton);
        }
    };

    // 初期表示時に hidden input の値をもとにラベルを反映する
    setLabels(hiddenInput.value);

    // トリガークリック時の処理
    trigger.addEventListener('click', (e) => {
        // button のデフォルト動作を止める
        e.preventDefault();

        // 開いているなら閉じる
        if (root.classList.contains('is-open')) {
            close();
            return;
        }

        // 閉じているなら開く
        open();
    });

    // 選択肢にマウスを乗せたときの処理
    optionsWrap.addEventListener('mouseover', (e) => {
        // マウスが乗った選択肢ボタンを取得
        const btn = e.target.closest('.payment-select__option');

        // 選択肢以外なら何もしない
        if (!btn) {
            return;
        }

        // hover 中の項目に active を付ける
        setActive(btn);
    });

    // 選択肢クリック時の処理
    optionsWrap.addEventListener('click', (e) => {
        // クリックされた選択肢ボタンを取得
        const btn = e.target.closest('.payment-select__option');

        // 選択肢以外なら何もしない
        if (!btn) {
            return;
        }

        // hidden input に選択値を入れる
        hiddenInput.value = btn.dataset.value;

        // 表示ラベルを更新する
        setLabels(btn.dataset.value);

        // 選択後は一覧を閉じる
        close();
    });

    // セレクト外をクリックしたら閉じる
    document.addEventListener('click', (e) => {
        if (!root.contains(e.target)) {
            close();
        }
    });

    // Escape キーで閉じる
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            close();
        }
    });
});