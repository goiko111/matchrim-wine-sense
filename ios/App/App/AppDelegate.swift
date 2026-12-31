import UIKit
import Capacitor

/// 208: whether this copy of the app was installed from TestFlight. The one of the App Store has a receipt with another name.
func matchrimFromTestFlight208(_ receipt: URL?) -> Bool {
    receipt?.lastPathComponent == "sandboxReceipt"
}

class MatchrimBridgeViewController: CAPBridgeViewController {
    private var loadingObserver196: NSKeyValueObservation?

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        bridge?.registerPluginInstance(MatchrimOCRPlugin106())
        bridge?.registerPluginInstance(MatchrimPlacesPlugin162())
        bridge?.registerPluginInstance(MatchrimRemindersPlugin207())
        bridge?.registerPluginInstance(MatchrimVoicePlugin215())
        // 208 (asked to the owner and allowed, 29/12/2026): the copies of TestFlight can be looked at and driven from a Mac, by cable, to check them on
        // a real iPhone. It also takes a Mac this iPhone trusts and «Inspector web» turned on in its settings. Never the copy of the App Store.
        if #available(iOS 16.4, *), matchrimFromTestFlight208(Bundle.main.appStoreReceiptURL) {
            webView?.isInspectable = true
        }
        applyPreferredContentSize()
        // 196: the size is written on the page, so a page that loads again (iOS closes it when memory is short, or the
        // person taps «Reintentar») went back to the normal text until the app was closed.
        loadingObserver196 = webView?.observe(\.isLoading) { [weak self] web, _ in
            if !web.isLoading { DispatchQueue.main.async { self?.applyPreferredContentSize() } }
        }
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(matchrimContentSizeCategoryDidChange),
            name: UIContentSizeCategory.didChangeNotification,
            object: nil
        )
    }

    @objc private func matchrimContentSizeCategoryDidChange() {
        applyPreferredContentSize()
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        applyPreferredContentSize()
        for delay in [0.5, 1.5, 3.0] {
            DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in
                self?.applyPreferredContentSize()
            }
        }
    }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        applyPreferredContentSize()
    }

    private func applyPreferredContentSize() {
        let standardTraits = UITraitCollection(preferredContentSizeCategory: .large)
        let standardSize = UIFont.preferredFont(forTextStyle: .body, compatibleWith: standardTraits).pointSize
        let preferredSize = UIFont.preferredFont(forTextStyle: .body).pointSize
        let scale = max(preferredSize / standardSize, 0.94)
        let percentage = Int((scale * 100).rounded())
        let usesAccessibilityLayout = scale >= 1.2 ? "true" : "false"
        let safeTop = Int(view.safeAreaInsets.top.rounded(.up))
        let safeBottom = Int(view.safeAreaInsets.bottom.rounded(.up))

        webView?.pageZoom = 1
        webView?.evaluateJavaScript(
            "document.documentElement.style.webkitTextSizeAdjust = '\(percentage)%';" +
            "document.documentElement.style.fontSize = '100%';" +
            "document.documentElement.classList.toggle('matchrim-accessibility-text', \(usesAccessibilityLayout));" +
            "document.documentElement.style.setProperty('--matchrim-native-safe-top', '\(safeTop)px');" +
            "document.documentElement.style.setProperty('--matchrim-native-safe-bottom', '\(safeBottom)px');"
        )
    }
}

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    // 206: what was chosen by holding the icon down. It waits in the plugin until the page asks for it, so that it also
    // works when the app was closed and the page is not there yet.
    func application(_ application: UIApplication, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        MatchrimOCRPlugin106.shortcut206 = shortcutItem.type
        NotificationCenter.default.post(name: MatchrimOCRPlugin106.shortcutChosen206, object: nil)
        completionHandler(true)
    }

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        // Called when the app was launched with a url. Feel free to add additional processing here,
        // but if you want the App API to support tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        // Called when the app was launched with an activity, including Universal Links.
        // Feel free to add additional processing here, but if you want the App API to support
        // tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(application, continue: userActivity, restorationHandler: restorationHandler)
    }

}
