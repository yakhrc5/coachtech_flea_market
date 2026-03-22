@extends('layouts.app')

@section('title', '商品購入')

@section('css')
<link rel="stylesheet" href="{{ asset('css/purchase.css') }}">
@endsection

@section('content')
<div class="purchase">
    <div class="purchase__inner">
        <h1 class="visually-hidden">商品購入</h1>

        <form action="{{ route('purchase.store', ['item_id' => $item->id]) }}" method="POST" class="purchase__form">
            @csrf

            <div class="purchase__grid">
                {{-- 左カラム --}}
                <section class="purchase__left">
                    {{-- 商品情報 --}}
                    <div class="purchase-item">
                        <div class="purchase-item__image-wrap">
                            <img
                                class="purchase-item__image"
                                src="{{ Storage::url($item->image_path) }}"
                                alt="{{ $item->name }}">
                        </div>

                        <div class="purchase-item__meta">
                            <p class="purchase-item__name">{{ $item->name }}</p>
                            <p class="purchase-item__price">
                                <span class="purchase-item__price-prefix">¥</span>
                                <span class="purchase-item__price-value">{{ number_format($item->price) }}</span>
                            </p>
                        </div>
                    </div>

                    <div class="purchase__divider"></div>

                    {{-- 支払い方法 --}}
                    <section class="purchase-section">
                        <h2 class="purchase-section__title">支払い方法</h2>

                        <div class="purchase-payment">
                            <input
                                type="hidden"
                                name="payment_method_id"
                                id="payment_method_id"
                                value="{{ old('payment_method_id', '') }}">

                            <div
                                class="payment-select"
                                id="paymentMethodSelect"
                                data-placeholder="選択してください">
                                <button
                                    type="button"
                                    class="payment-select__trigger"
                                    aria-haspopup="listbox"
                                    aria-expanded="false">
                                    <span class="payment-select__trigger-text">選択してください</span>
                                    <span class="payment-select__trigger-arrow"></span>
                                </button>

                                <div class="payment-select__panel" role="listbox">
                                    <div class="payment-select__options" data-options>
                                        @foreach ($paymentMethods as $paymentMethod)
                                        <button
                                            type="button"
                                            class="payment-select__option"
                                            data-value="{{ $paymentMethod->id }}"
                                            data-label="{{ $paymentMethod->name }}"
                                            data-code="{{ $paymentMethod->code }}"
                                            role="option">
                                            <span class="payment-select__check">✓</span>
                                            <span class="payment-select__label">{{ $paymentMethod->name }}</span>
                                        </button>
                                        @endforeach
                                    </div>
                                </div>
                            </div>
                            <div class="purchase__error-area">
                                @error('payment_method_id')
                                <p class="purchase__error">{{ $message }}</p>
                                @enderror
                            </div>
                        </div>
                    </section>

                    <div class="purchase__divider"></div>

                    {{-- 配送先 --}}
                    <section class="purchase-section">
                        <div class="purchase-ship">
                            <div class="purchase-ship__head">
                                <h2 class="purchase-section__title">配送先</h2>
                                <a
                                    href="{{ route('purchase.address.edit', ['item_id' => $item->id]) }}"
                                    class="purchase-ship__link">
                                    変更する
                                </a>
                            </div>

                            <div class="purchase-ship__body">
                                <p class="purchase-ship__text">
                                    〒 {{ $shipping['postal_code'] ?? 'XXX-YYYY' }}
                                </p>
                                <p class="purchase-ship__text">{{ $shipping['address'] }}</p>

                                @if (!empty($shipping['building']))
                                <p class="purchase-ship__text">{{ $shipping['building'] }}</p>
                                @endif
                            </div>
                        </div>

                        <div class="purchase__error-area">
                            @error('shipping')
                            <p class="purchase__error">{{ $message }}</p>
                            @enderror
                        </div>
                    </section>

                    <div class="purchase__divider"></div>
                </section>

                {{-- 右カラム --}}
                <aside class="purchase__right">
                    @php
                    $oldPaymentMethodId = old('payment_method_id');
                    $oldPaymentMethodName = $paymentMethods->firstWhere('id', (int) $oldPaymentMethodId)?->name;
                    @endphp

                    <div class="purchase-summary">
                        <div class="purchase-summary__grid">
                            <div class="purchase-summary__cell">
                                <p class="purchase-summary__label">商品代金</p>
                            </div>
                            <div class="purchase-summary__cell">
                                <p class="purchase-summary__value">
                                    <span class="purchase-summary__value-prefix">¥</span>
                                    <span class="purchase-summary__value-price">{{ number_format($item->price) }}</span>
                                </p>
                            </div>

                            <div class="purchase-summary__cell">
                                <p class="purchase-summary__label">支払い方法</p>
                            </div>
                            <div class="purchase-summary__cell">
                                <p class="purchase-summary__value" id="paymentMethodPreview">
                                    {{ $oldPaymentMethodName ?: '選択してください' }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="purchase__submit-btn">
                        購入する
                    </button>

                </aside>
            </div>
        </form>
    </div>
</div>
@endsection

@section('js')
<script src="{{ asset('js/purchase.js') }}"></script>
@endsection