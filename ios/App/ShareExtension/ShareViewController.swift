import UIKit
import UniformTypeIdentifiers

// 155: «Compartir → Matchrim». A photo of a bottle shared from Fotos, WhatsApp or the browser is left for the app in
// the folder both share (the app group) and the app is opened; the scanner picks it up there. Nothing is sent
// anywhere from here: the extension only resizes the photo and writes one file on the phone.
// 211: also the page of a wine list, or its PDF. The app asks before opening them. What was shared last is what waits.
final class ShareViewController: UIViewController {
    static let group = "group.wine.matchrim.app"
    static let fileName = "shared-photo155.jpg"
    static let listName = "shared-list211.json"
    static let pdfName = "shared-list211.pdf"
    private static let maxDimension: CGFloat = 3_000
    private static let maxPdfBytes = 25 * 1024 * 1024
    private let message = UILabel()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor.black.withAlphaComponent(0.35)
        let card = UIView()
        card.backgroundColor = UIColor(red: 0.27, green: 0.04, blue: 0.04, alpha: 1)
        card.layer.cornerRadius = 20
        card.translatesAutoresizingMaskIntoConstraints = false
        message.text = "Pasándolo a Matchrim…"
        message.textColor = .white
        message.font = .preferredFont(forTextStyle: .headline)
        message.adjustsFontForContentSizeCategory = true
        message.numberOfLines = 0
        message.textAlignment = .center
        message.translatesAutoresizingMaskIntoConstraints = false
        card.addSubview(message)
        view.addSubview(card)
        NSLayoutConstraint.activate([
            card.centerYAnchor.constraint(equalTo: view.centerYAnchor),
            card.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 32),
            card.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -32),
            message.topAnchor.constraint(equalTo: card.topAnchor, constant: 24),
            message.bottomAnchor.constraint(equalTo: card.bottomAnchor, constant: -24),
            message.leadingAnchor.constraint(equalTo: card.leadingAnchor, constant: 20),
            message.trailingAnchor.constraint(equalTo: card.trailingAnchor, constant: -20)
        ])
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        let items = extensionContext?.inputItems as? [NSExtensionItem] ?? [], providers = items.flatMap { $0.attachments ?? [] }
        if let pdf = providers.first(where: { $0.hasItemConformingToTypeIdentifier(UTType.pdf.identifier) }) { takePdf(pdf); return }
        guard let provider = providers.first(where: { $0.hasItemConformingToTypeIdentifier(UTType.image.identifier) }) else {
            takeLinks(items, providers); return
        }
        provider.loadItem(forTypeIdentifier: UTType.image.identifier, options: nil) { [weak self] item, _ in
            let image: UIImage? = (item as? UIImage)
                ?? (item as? URL).flatMap { try? Data(contentsOf: $0) }.flatMap { UIImage(data: $0) }
                ?? (item as? Data).flatMap { UIImage(data: $0) }
            let saved = image.flatMap(Self.jpeg).map(Self.store) ?? false
            DispatchQueue.main.async {
                self?.finish(saved ? "Foto enviada. Abre Matchrim para ver el vino." : "No se ha podido leer esa foto.", open: saved)
            }
        }
    }

    /// Copied from file to file: an extension has very little memory.
    private func takePdf(_ provider: NSItemProvider) {
        let suggested = provider.suggestedName
        provider.loadFileRepresentation(forTypeIdentifier: UTType.pdf.identifier) { [weak self] file, _ in
            let bytes = file.flatMap { try? $0.resourceValues(forKeys: [.fileSizeKey]).fileSize } ?? 0, fits = bytes > 0 && bytes <= Self.maxPdfBytes
            let saved = file.map { fits && Self.keepPdf($0, name: suggested ?? $0.deletingPathExtension().lastPathComponent) } ?? false
            DispatchQueue.main.async {
                self?.finish(saved ? "PDF enviado. Abre Matchrim para ver la carta." : bytes > Self.maxPdfBytes ? "Ese PDF pesa más de 25 MB. Haz una captura de la página de los vinos y compártela." : "No se ha podido leer ese PDF.", open: saved)
            }
        }
    }

    /// Every address that comes, in the attachments or in the words: the app chooses the one of the list.
    private func takeLinks(_ items: [NSExtensionItem], _ providers: [NSItemProvider]) {
        let group = DispatchGroup(), lock = NSLock(), detector = try? NSDataDetector(types: NSTextCheckingResult.CheckingType.link.rawValue)
        var found: [String] = []
        let add: (String) -> Void = { link in
            lock.lock(); defer { lock.unlock() }
            if found.count < 10, link.count <= 2_000, !found.contains(link) { found.append(link) }
        }
        for provider in providers where provider.canLoadObject(ofClass: URL.self) {
            group.enter()
            _ = provider.loadObject(ofClass: URL.self) { link, _ in
                if let link = link, !link.isFileURL { add(link.absoluteString) }
                group.leave()
            }
        }
        group.notify(queue: .main) { [weak self] in
            for words in items.compactMap({ $0.attributedContentText?.string }) {
                for match in detector?.matches(in: words, options: [], range: NSRange(words.startIndex..., in: words)) ?? [] { if let link = match.url { add(link.absoluteString) } }
            }
            let saved = !found.isEmpty && Self.keepList(["kind": "link", "links": found])
            self?.finish(saved ? "Enlace enviado. Abre Matchrim para ver la carta." : "Matchrim abre fotos, PDF y enlaces de cartas de vinos.", open: saved)
        }
    }

    private static func keepPdf(_ file: URL, name: String) -> Bool {
        guard let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) else { return false }
        let place = folder.appendingPathComponent(pdfName)
        drop([listName, pdfName])
        guard (try? FileManager.default.copyItem(at: file, to: place)) != nil else { return false }
        return keepList(["kind": "pdf", "name": String(name.prefix(120))], keeping: pdfName)
    }

    /// Written last and in one go: the app only sees it whole.
    private static func keepList(_ said: [String: Any], keeping kept: String? = nil) -> Bool {
        guard let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group),
              let data = try? JSONSerialization.data(withJSONObject: said.merging(["id": UUID().uuidString, "at": Date().timeIntervalSince1970]) { old, _ in old }) else { return false }
        drop([fileName, listName, pdfName].filter { $0 != kept })
        return (try? data.write(to: folder.appendingPathComponent(listName), options: .atomic)) != nil
    }

    private static func drop(_ names: [String]) {
        guard let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) else { return }
        for name in names { try? FileManager.default.removeItem(at: folder.appendingPathComponent(name)) }
    }

    // Drawing applies the photo's orientation, so the app always receives it upright (as from its own camera).
    private static func jpeg(_ image: UIImage) -> Data? {
        let longest = max(image.size.width, image.size.height)
        guard longest > 0 else { return nil }
        let scale = min(1, maxDimension / longest)
        let size = CGSize(width: floor(image.size.width * scale), height: floor(image.size.height * scale))
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        return UIGraphicsImageRenderer(size: size, format: format).image { _ in image.draw(in: CGRect(origin: .zero, size: size)) }.jpegData(compressionQuality: 0.88)
    }

    private static func store(_ data: Data) -> Bool {
        guard let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) else { return false }
        drop([listName, pdfName])
        return (try? data.write(to: folder.appendingPathComponent(fileName), options: .atomic)) != nil
    }

    private func finish(_ text: String, open: Bool) {
        message.text = text
        // An extension may not open its app directly; asking the application object up the responder chain is the
        // way share extensions do it. When iOS declines, the message tells the person to open Matchrim.
        if open, let url = URL(string: "matchrim://shared") {
            var responder: UIResponder? = self
            while let current = responder {
                if let application = current as? UIApplication { application.open(url, options: [:], completionHandler: nil); break }
                responder = current.next
            }
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + (open ? 0.9 : 1.8)) { [weak self] in
            self?.extensionContext?.completeRequest(returningItems: nil, completionHandler: nil)
        }
    }
}
