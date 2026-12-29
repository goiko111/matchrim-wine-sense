import Foundation
import Capacitor
import UIKit
import UserNotifications

// 207: the notice of the day after («¿Qué tal estaba?»), for whoever asks for it. The phone keeps it and shows it: there is no server, no key and
// nothing is sent. The page hands over every time the whole list of notices there have to be; only the ones of this plugin are touched.
@objc(MatchrimRemindersPlugin207)
public final class MatchrimRemindersPlugin207: CAPPlugin, CAPBridgedPlugin, NotificationHandlerProtocol {
    public let identifier = "MatchrimRemindersPlugin207"
    public let jsName = "MatchrimReminders"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "state", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ask", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "put", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "takeTapped", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openSettings", returnType: CAPPluginReturnPromise)
    ]
    private static let prefix = "ordered207."
    private var tapped = false

    override public func load() {
        bridge?.notificationRouter.localNotificationHandler = self
    }

    private static func word(_ status: UNAuthorizationStatus) -> String {
        switch status {
        case .authorized, .provisional, .ephemeral: return "yes"
        case .notDetermined: return "ask"
        default: return "no"
        }
    }

    @objc func state(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().getNotificationSettings { call.resolve(["state": Self.word($0.authorizationStatus)]) }
    }

    @objc func ask(_ call: CAPPluginCall) {
        let center = UNUserNotificationCenter.current()
        center.requestAuthorization(options: [.alert, .sound]) { _, _ in
            center.getNotificationSettings { call.resolve(["state": Self.word($0.authorizationStatus)]) }
        }
    }

    @objc func put(_ call: CAPPluginCall) {
        let items = (call.getArray("items") ?? []).prefix(10).compactMap { value -> UNNotificationRequest? in
            guard let item = value as? [String: Any], let id = item["id"] as? String, id.hasPrefix(Self.prefix),
                  let title = item["title"] as? String, let body = item["body"] as? String, let at = item["at"] as? NSNumber else { return nil }
            let date = Date(timeIntervalSince1970: at.doubleValue / 1000)
            guard date > Date() else { return nil }
            let content = UNMutableNotificationContent()
            content.title = String(title.prefix(80))
            content.body = String(body.prefix(240))
            content.sound = .default
            // By the clock of where the person is that day, as an alarm.
            let when = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute], from: date)
            return UNNotificationRequest(identifier: id, content: content, trigger: UNCalendarNotificationTrigger(dateMatching: when, repeats: false))
        }
        let center = UNUserNotificationCenter.current()
        // The app is open: what was already shown has done its work.
        center.getDeliveredNotifications { shown in
            center.removeDeliveredNotifications(withIdentifiers: shown.map { $0.request.identifier }.filter { $0.hasPrefix(Self.prefix) })
        }
        center.getPendingNotificationRequests { waiting in
            let keep = Set(items.map { $0.identifier })
            center.removePendingNotificationRequests(withIdentifiers: waiting.map { $0.identifier }.filter { $0.hasPrefix(Self.prefix) && !keep.contains($0) })
            // Without permission the phone takes none: whoever asked has to know, to hand them over again when there is.
            let all = DispatchGroup(), lock = NSLock()
            var refused = 0
            items.forEach { item in
                all.enter()
                center.add(item) { error in
                    if error != nil { lock.lock(); refused += 1; lock.unlock() }
                    all.leave()
                }
            }
            all.notify(queue: .main) {
                if refused > 0 { call.reject("The phone has not taken them.", "NOT_ALLOWED") } else { call.resolve(["waiting": items.count]) }
            }
        }
    }

    // It waits here until the page asks for it: touched with the app closed, the page is not there yet.
    @objc func takeTapped(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let was = self.tapped
            self.tapped = false
            call.resolve(["tapped": was])
        }
    }

    @objc func openSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            // Straight to the notices of the app, where the switch is; before iOS 16, to its page.
            var page = UIApplication.openSettingsURLString
            if #available(iOS 16.0, *) { page = UIApplication.openNotificationSettingsURLString }
            guard let url = URL(string: page) else { call.reject("No settings.", "UNAVAILABLE"); return }
            UIApplication.shared.open(url) { _ in call.resolve([:]) }
        }
    }

    public func willPresent(notification: UNNotification) -> UNNotificationPresentationOptions {
        if #available(iOS 14.0, *) { return [.banner, .list] }
        return [.alert]
    }

    public func didReceive(response: UNNotificationResponse) {
        guard response.notification.request.identifier.hasPrefix(Self.prefix), response.actionIdentifier == UNNotificationDefaultActionIdentifier else { return }
        DispatchQueue.main.async {
            self.tapped = true
            self.notifyListeners("tapped", data: [:], retainUntilConsumed: true)
        }
    }
}
