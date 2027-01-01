import Foundation
import Capacitor
import MapKit
import CoreLocation
import SafariServices

// 162 (owner's video of the 159: «¿Dónde lo tomaste?» took a typed word, «Narru», with no place behind it). Apple's
// own place search: free, no key, no account and no location permission. Only the typed text leaves the phone, to
// Apple, as in the Maps app. Returns names and addresses; nothing is stored here.
@objc(MatchrimPlacesPlugin162)
public final class MatchrimPlacesPlugin162: CAPPlugin, CAPBridgedPlugin, CLLocationManagerDelegate {
    public let identifier = "MatchrimPlacesPlugin162"
    public let jsName = "MatchrimPlaces"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "search", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openMap", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "locationState", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "nearby", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openSettings", returnType: CAPPluginReturnPromise)
    ]
    private var current: MKLocalSearch?

    @objc func search(_ call: CAPPluginCall) {
        let query = (call.getString("query") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        guard query.count >= 3, query.count <= 80 else { call.resolve(["places": []]); return }
        DispatchQueue.main.async {
            self.current?.cancel()
            let request = MKLocalSearch.Request()
            request.naturalLanguageQuery = query
            request.resultTypes = .pointOfInterest
            let search = MKLocalSearch(request: request)
            self.current = search
            search.start { response, _ in
                call.resolve(["places": (response?.mapItems ?? []).prefix(8).compactMap { MatchrimPlacesPlugin162.described($0) }])
            }
        }
    }

    private static func described(_ item: MKMapItem) -> [String: Any]? {
        guard let name = item.name, !name.isEmpty else { return nil }
        let mark = item.placemark
        let street = [mark.thoroughfare, mark.subThoroughfare].compactMap { $0 }.joined(separator: " ")
        let address = [street, mark.locality, mark.country].compactMap { $0 }.filter { !$0.isEmpty }.joined(separator: ", ")
        return ["name": String(name.prefix(120)), "address": String(address.prefix(160)),
                "lat": mark.coordinate.latitude, "lng": mark.coordinate.longitude,
                "category": item.pointOfInterestCategory?.rawValue ?? ""]
    }

    // 216 (owner, standing in a bar: «me interesa la geolocalización»). The bars, restaurants and shops around, asked of
    // Apple's maps with the position of the phone. Only when the person is naming a place, only while the app is open,
    // one reading each time: nothing follows them. Where they are is not given to the web page nor kept: only the
    // places come back. Without permission, or without an answer, the name is typed as always.
    private var manager: CLLocationManager?
    private var asking: CAPPluginCall?
    private var turn = 0
    private var returning: NSObjectProtocol?

    override public func load() {
        // The system's own question can go away without an answer (the phone is locked with it on screen): whoever asked is told.
        returning = NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
                guard let self = self, self.asking != nil, let manager = self.manager, UIApplication.shared.applicationState == .active else { return }
                if self.state(manager) == "ask" { self.answer("ask") }
            }
        }
    }

    deinit { if let returning = returning { NotificationCenter.default.removeObserver(returning) } }

    /// «Denied» is also what iOS says when location is off for the whole phone: that is another switch.
    private func refuse(_ status: String) {
        guard status == "denied" else { answer(status); return }
        turn += 1
        let mine = turn
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            let on = CLLocationManager.locationServicesEnabled()
            DispatchQueue.main.async {
                guard let self = self, self.turn == mine, self.asking != nil else { return }
                self.answer(on ? "denied" : "off")
            }
        }
    }

    private func state(_ manager: CLLocationManager) -> String {
        switch manager.authorizationStatus {
        case .notDetermined: return "ask"
        case .denied: return "denied"
        case .restricted: return "restricted"
        case .authorizedAlways, .authorizedWhenInUse: return manager.accuracyAuthorization == .reducedAccuracy ? "reduced" : "granted"
        @unknown default: return "denied"
        }
    }

    private func answer(_ status: String, _ places: [[String: Any]] = []) {
        turn += 1
        let call = asking; asking = nil
        manager?.stopUpdatingLocation()
        call?.resolve(["status": status, "places": places])
    }

    @objc func locationState(_ call: CAPPluginCall) {
        DispatchQueue.main.async { call.resolve(["status": self.state(CLLocationManager())]) }
    }

    @objc func nearby(_ call: CAPPluginCall) {
        let prompt = call.getBool("prompt") ?? false
        DispatchQueue.main.async {
            self.answer("replaced")
            let manager = self.manager ?? CLLocationManager()
            self.manager = manager
            manager.delegate = self
            manager.desiredAccuracy = kCLLocationAccuracyNearestTenMeters
            self.asking = call
            let status = self.state(manager)
            if status == "granted" { self.locate(manager) }
            else if status == "ask" && prompt { manager.requestWhenInUseAuthorization() } // goes on in locationManagerDidChangeAuthorization
            else { self.refuse(status) }
        }
    }

    private func locate(_ manager: CLLocationManager) {
        turn += 1
        let mine = turn
        manager.requestLocation()
        DispatchQueue.main.asyncAfter(deadline: .now() + 12) { [weak self] in
            guard let self = self, self.turn == mine, self.asking != nil else { return }
            self.answer("timeout")
        }
    }

    public func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        guard asking != nil else { return }
        let status = state(manager)
        if status == "granted" { locate(manager) } else if status != "ask" { refuse(status) }
    }

    public func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        guard asking != nil else { return }
        answer((error as? CLError)?.code == .denied ? "off" : "timeout")
    }

    public func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard asking != nil, let here = locations.last else { return }
        turn += 1
        let mine = turn
        search(around: here, radii: [150, 500], turn: mine)
        DispatchQueue.main.asyncAfter(deadline: .now() + 10) { [weak self] in
            guard let self = self, self.turn == mine, self.asking != nil else { return }
            self.answer("offline")
        }
    }

    private func search(around here: CLLocation, radii: [CLLocationDistance], turn mine: Int) {
        guard let radius = radii.first else { answer("empty"); return }
        let request = MKLocalPointsOfInterestRequest(center: here.coordinate, radius: radius)
        request.pointOfInterestFilter = MKPointOfInterestFilter(including: [.restaurant, .cafe, .bakery, .brewery, .winery, .foodMarket, .nightlife, .store, .hotel])
        MKLocalSearch(request: request).start { [weak self] response, error in
            guard let self = self, self.turn == mine, self.asking != nil else { return }
            let found = (response?.mapItems ?? []).compactMap { item -> (CLLocationDistance, [String: Any])? in
                guard var place = MatchrimPlacesPlugin162.described(item) else { return nil }
                let metres = here.distance(from: CLLocation(latitude: item.placemark.coordinate.latitude, longitude: item.placemark.coordinate.longitude))
                place["metres"] = Int(metres.rounded())
                return (metres, place)
            }.sorted { $0.0 < $1.0 }.prefix(12).map { $0.1 }
            if found.count >= 3 || (radii.count == 1 && !found.isEmpty) { self.answer("ok", Array(found)); return }
            if let code = (error as? MKError)?.code, code != .placemarkNotFound, radii.count == 1 { self.answer(code == .loadingThrottled ? "busy" : "offline"); return }
            self.search(around: here, radii: Array(radii.dropFirst()), turn: mine)
        }
    }

    /// Only the page of this app in Settings, where the person gives or takes the permission.
    @objc func openSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let url = URL(string: UIApplication.openSettingsURLString) else { call.resolve(["status": "unavailable"]); return }
            UIApplication.shared.open(url) { done in call.resolve(["status": done ? "shown" : "unavailable"]) }
        }
    }

    // 168 (owner's iPhone, 30-nov-2026): «Ver Rioja en el mapa» left the app for the default browser (his asks for a
    // code before opening). Winerim's map opens over the app instead, in the system's own in-app browser, and «OK»
    // comes back to the wine. Only Winerim's map is opened this way; any other address is refused.
    @objc func openMap(_ call: CAPPluginCall) {
        guard let text = call.getString("url"), let url = URL(string: text), url.scheme == "https", url.host == "map.winerim.wine" else {
            call.reject("Only Winerim's map opens inside the app.", "NOT_ALLOWED"); return
        }
        DispatchQueue.main.async {
            guard let presenter = self.bridge?.viewController else { call.reject("No screen to show the map on.", "UNAVAILABLE"); return }
            var top: UIViewController = presenter
            while let next = top.presentedViewController { top = next }
            let browser = SFSafariViewController(url: url)
            browser.dismissButtonStyle = .close
            top.present(browser, animated: true) { call.resolve(["status": "shown"]) }
        }
    }
}
