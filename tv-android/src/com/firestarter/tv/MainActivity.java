package com.firestarter.tv;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    // The page posts to the relative path "events", so it must load from the API origin.
    private static final String URL = "https://cs0ya6k6f1.execute-api.us-east-1.amazonaws.com/";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView web = new WebView(this);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        // adb shell am start -n com.firestarter.tv/.MainActivity --es device firestick-demo-05
        final String device = getIntent().getStringExtra("device");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                // A number input swallows the remote's up and down keys, so swap each for a picker.
                view.evaluateJavascript("['season','episode'].forEach(function(id){"
                        + "var o=document.getElementById(id);if(!o||o.tagName==='SELECT')return;"
                        + "var s=document.createElement('select');s.id=id;"
                        + "for(var i=1;i<=12;i++){var p=document.createElement('option');p.textContent=i;s.appendChild(p);}"
                        + "s.value=o.value;o.replaceWith(s);});", null);
                if (device == null || !device.matches("[A-Za-z0-9_-]{1,64}")) return;
                view.evaluateJavascript("localStorage.setItem('fs-device','" + device + "');"
                        + "document.getElementById('device').value='" + device + "';", null);
            }
        });
        setContentView(web);
        web.requestFocus();
        web.loadUrl(URL);
    }
}
