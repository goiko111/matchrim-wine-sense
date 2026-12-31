import AVFoundation
import Capacitor
import Foundation

// 215 (31-dic-2026): how the name of a French or a German wine is said, with the voices that the iPhone already has. Nothing leaves the phone and nothing is
// recorded. The page has a voice of its own, but it keeps quiet when the phone is on silent, which is how it is in a restaurant: here somebody has just asked to
// hear it. What was playing goes down meanwhile and comes back.
@objc(MatchrimVoicePlugin215)
public final class MatchrimVoicePlugin215: CAPPlugin, CAPBridgedPlugin, AVSpeechSynthesizerDelegate {
    public let identifier = "MatchrimVoicePlugin215"
    public let jsName = "MatchrimVoice"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "languages", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "say", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]
    private var synthesizer: AVSpeechSynthesizer?
    private var saying: (utterance: AVSpeechUtterance, call: CAPPluginCall)?

    /// Not the robots nor the joke voices, which are also in the list of the phone.
    private static func plain(_ voice: AVSpeechSynthesisVoice) -> Bool {
        !voice.identifier.contains("eloquence") && !voice.identifier.contains("speech.synthesis.voice") && !voice.identifier.contains("personalvoice")
    }

    /// The usual one of that language, or a better one if the person has downloaded it.
    private static func voice(_ language: String) -> AVSpeechSynthesisVoice? {
        let all = AVSpeechSynthesisVoice.speechVoices().filter { $0.language == language && plain($0) }
        let usual = AVSpeechSynthesisVoice(language: language).flatMap { $0.language == language && plain($0) ? $0 : nil } ?? all.first
        guard let best = all.max(by: { $0.quality.rawValue < $1.quality.rawValue }) else { return usual }
        return best.quality.rawValue > (usual?.quality.rawValue ?? 0) ? best : usual
    }

    @objc func languages(_ call: CAPPluginCall) {
        DispatchQueue.global(qos: .userInitiated).async {
            let known = Set(AVSpeechSynthesisVoice.speechVoices().filter { Self.plain($0) }.map { $0.language })
            call.resolve(["languages": known.sorted()])
        }
    }

    @objc func say(_ call: CAPPluginCall) {
        let text = (call.getString("text") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        let language = call.getString("language") ?? ""
        guard !text.isEmpty, text.count <= 200, language.range(of: "^[a-z]{2}-[A-Z]{2}$", options: .regularExpression) != nil else {
            call.reject("Nothing to say.", "INVALID"); return
        }
        DispatchQueue.main.async {
            guard let voice = Self.voice(language) else { call.reject("This iPhone has no voice for that language.", "NO_VOICE"); return }
            let synthesizer = self.synthesizer ?? AVSpeechSynthesizer()
            synthesizer.delegate = self
            self.synthesizer = synthesizer
            let before = self.saying
            self.saying = nil
            if synthesizer.isSpeaking { synthesizer.stopSpeaking(at: .immediate) }
            before?.call.resolve(["ended": false])
            let session = AVAudioSession.sharedInstance()
            do {
                try session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
                try session.setActive(true)
            } catch { call.reject("The sound is in use.", "BUSY"); return }
            let utterance = AVSpeechUtterance(string: text)
            utterance.voice = voice
            utterance.rate = AVSpeechUtteranceDefaultSpeechRate * 0.86
            self.saying = (utterance, call)
            synthesizer.speak(utterance)
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let synthesizer = self.synthesizer, synthesizer.isSpeaking { synthesizer.stopSpeaking(at: .immediate) }
            self.finish(self.saying?.utterance, ended: false)
            call.resolve()
        }
    }

    private func finish(_ utterance: AVSpeechUtterance?, ended: Bool) {
        guard let saying, saying.utterance === utterance else { return }
        self.saying = nil
        let session = AVAudioSession.sharedInstance()
        saying.call.resolve(["ended": ended, "silent": session.outputVolume <= 0.01])
        try? session.setActive(false, options: .notifyOthersOnDeactivation)
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { self.finish(utterance, ended: true) }
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { self.finish(utterance, ended: false) }
    }
}
