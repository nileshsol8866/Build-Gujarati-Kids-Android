package com.gujaratikids.game;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.Locale;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener {

    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        tts = new TextToSpeech(this, this);

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);

        webView.clearCache(true);
        webView.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS) {
            ttsReady = true;
            tts.setSpeechRate(0.85f);
            tts.setPitch(1.08f);
        }
    }

    public class TtsBridge {
        @JavascriptInterface
        public void speak(final String text, final String langCode, final String fallbackText) {
            speakWithRate(text, langCode, fallbackText, 0.85f);
        }

        @JavascriptInterface
        public void speakWithRate(final String text, final String langCode, final String fallbackText, final float rate) {
            if (!ttsReady || tts == null || text == null) return;

            runOnUiThread(() -> {
                if (tts == null || !ttsReady) return;

                float safeRate = Math.max(0.45f, Math.min(1.25f, rate));
                tts.setSpeechRate(safeRate);

                String textToSpeak = text;
                if (langCode != null && langCode.toLowerCase(Locale.US).startsWith("gu")) {
                    Locale guLocale = new Locale("gu", "IN");
                    int guSupport = tts.isLanguageAvailable(guLocale);
                    if (guSupport >= TextToSpeech.LANG_AVAILABLE) {
                        tts.setLanguage(guLocale);
                    } else {
                        setEnglishLocale();
                        if (fallbackText != null && !fallbackText.isEmpty()) {
                            textToSpeak = fallbackText;
                        }
                    }
                } else {
                    setEnglishLocale();
                }

                tts.speak(textToSpeak, TextToSpeech.QUEUE_FLUSH, null, "guj_kids_tts");
            });
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) {
                runOnUiThread(() -> {
                    if (tts != null) tts.stop();
                });
            }
        }
    }

    private void setEnglishLocale() {
        Locale enIn = new Locale("en", "IN");
        if (tts.isLanguageAvailable(enIn) >= TextToSpeech.LANG_AVAILABLE) {
            tts.setLanguage(enIn);
        } else {
            tts.setLanguage(Locale.US);
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        super.onDestroy();
    }
}
