import AVFoundation
import UIKit
import WebKit

private final class WeakScriptMessageHandler: NSObject, WKScriptMessageHandler {
    private weak var delegate: WKScriptMessageHandler?

    init(_ delegate: WKScriptMessageHandler) {
        self.delegate = delegate
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        delegate?.userContentController(userContentController, didReceive: message)
    }
}

final class ViewController: UIViewController, WKScriptMessageHandler {

    private var webView: WKWebView!
    private let synthesizer = AVSpeechSynthesizer()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.87, green: 0.95, blue: 1.0, alpha: 1.0)

        configureAudioSession()

        let userContentController = WKUserContentController()
        userContentController.add(WeakScriptMessageHandler(self), name: "iosTTS")

        let config = WKWebViewConfiguration()
        config.userContentController = userContentController
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        webView = WKWebView(frame: view.bounds, configuration: config)
        webView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        webView.scrollView.bounces = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        view.addSubview(webView)

        if let indexURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") {
            let wwwDir = indexURL.deletingLastPathComponent()
            webView.loadFileURL(indexURL, allowingReadAccessTo: wwwDir)
        }
    }

    private func configureAudioSession() {
        do {
            try AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try AVAudioSession.sharedInstance().setActive(true)
        } catch {
            // Ignore audio session setup errors
        }
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard message.name == "iosTTS",
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else {
            return
        }

        if action == "stop" {
            synthesizer.stopSpeaking(at: .immediate)
            return
        }

        if action == "speak", let text = body["text"] as? String, !text.isEmpty {
            let lang = (body["lang"] as? String) ?? "en-IN"
            let fallback = (body["fallback"] as? String) ?? text
            speak(text: text, preferredLang: lang, fallbackText: fallback)
        }
    }

    private func speak(text: String, preferredLang: String, fallbackText: String) {
        synthesizer.stopSpeaking(at: .immediate)

        var chosenText = text
        var voice = AVSpeechSynthesisVoice(language: preferredLang)

        if voice == nil && preferredLang.lowercased().hasPrefix("gu") {
            chosenText = fallbackText
            voice = AVSpeechSynthesisVoice(language: "en-IN") ?? AVSpeechSynthesisVoice(language: "en-US")
        } else if voice == nil {
            voice = AVSpeechSynthesisVoice(language: "en-US")
        }

        let utterance = AVSpeechUtterance(string: chosenText)
        utterance.voice = voice
        utterance.rate = 0.44
        utterance.pitchMultiplier = 1.08
        synthesizer.speak(utterance)
    }
}
