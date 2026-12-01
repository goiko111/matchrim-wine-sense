import Foundation
import XCTest

final class MatchrimOffline220Tests: XCTestCase {
    @MainActor func testIncompleteQuizRecovery276() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "quiz276-end") }
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.buttons["Conocer mis gustos"].firstMatch, app)
        try tap(app.buttons["Comenzar el test"].firstMatch, app)
        try assertQuizQuestion(1, app)
        try tap(app.buttons["QA276 preparar test incompleto"].firstMatch, app)
        try assertQuizQuestion(20, app)
        capture(app, "quiz276-injected-partial-before-submit")
        try tap(app.buttons["Ver mi perfil"].firstMatch, app)
        try assertQuizQuestion(1, app)
        XCTAssertFalse(app.staticTexts["Tu perfil"].firstMatch.exists)
        XCTAssertTrue(app.staticTexts["QA276 sin perfil guardado"].firstMatch.waitForExistence(timeout: 8))
        capture(app, "quiz276-returned-to-missing-answer")
        // WebKit exposes the inner radio at16pt; activate its visible label, as in the full quiz flow.
        let recoveredAnswer = app.staticTexts["Me gusta"].firstMatch
        XCTAssertTrue(recoveredAnswer.waitForExistence(timeout: 8))
        for _ in 0..<8 {
            if recoveredAnswer.isHittable && recoveredAnswer.frame.minY >= 0 && recoveredAnswer.frame.maxY <= app.frame.height { break }
            swipeContent(app)
        }
        XCTAssertTrue(recoveredAnswer.isHittable)
        XCTAssertGreaterThanOrEqual(recoveredAnswer.frame.minY, 0)
        XCTAssertLessThanOrEqual(recoveredAnswer.frame.maxY, app.frame.height)
        recoveredAnswer.tap()
        try tap(app.buttons["Siguiente"].firstMatch, app, activate: false)
        capture(app, "quiz276-recovered-answer-next-visible")
        try tap(app.buttons["Siguiente"].firstMatch, app)
        try assertQuizQuestion(2, app)
        capture(app, "quiz276-recovery-can-continue")
        app.terminate(); app.launch()
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        XCTAssertTrue(app.buttons["Conocer mis gustos"].firstMatch.waitForExistence(timeout: 8))
        XCTAssertFalse(app.buttons["Mis gustos"].firstMatch.exists)
        try tap(app.buttons["Conocer mis gustos"].firstMatch, app, activate: false)
        capture(app, "quiz276-no-partial-profile-after-relaunch")
    }

    @MainActor func testNativeMasterCatalogue259() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "master259-end") }
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let privacy = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if privacy.waitForExistence(timeout: 3) { try tap(privacy, app); try tap(app.buttons["Entiendo y continuar"].firstMatch, app) }
        try tap(app.switches["Una etiqueta"].firstMatch, app)
        try tap(app.buttons["QA220 cargar etiqueta local"].firstMatch, app)
        let correct = app.buttons["Corregir identificación"].firstMatch
        XCTAssertTrue(correct.waitForExistence(timeout: 45) || app.buttons["Ver si me gustará"].firstMatch.exists)
        if !correct.exists { try tap(app.buttons["Ver si me gustará"].firstMatch, app) }
        try tap(correct, app)
        try fill(app.textFields["Vino"].firstMatch, "La Migratoria", app)
        try fill(app.textFields["Bodega"].firstMatch, "Bodegas Frontonio", app)
        try fill(app.textFields["Añada (opcional)"].firstMatch, "2023", app)
        try tap(app.buttons["Aplicar corrección"].firstMatch, app)
        capture(app, "master259-corrected-before-lookup")
        XCTAssertTrue(app.staticTexts["QA259 consultas locales: 0"].firstMatch.exists, "No automatic master lookup")
        let search = app.buttons["Buscar este vino en Winerim"].firstMatch
        try tap(search, app, activate: false)
        capture(app, "master259-before-explicit-search")
        try tap(search, app)
        let choose = app.buttons["Esta es mi referencia"].firstMatch
        XCTAssertTrue(choose.waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["QA259 consultas locales: 2"].firstMatch.exists)
        try tap(choose, app, activate: false)
        capture(app, "master259-proposal-not-yet-confirmed")
        try tap(choose, app)
        XCTAssertFalse(choose.exists, "Only explicit choice applies the reference")
        let title = app.staticTexts["Vino encontrado; faltan datos para compararlo contigo"].firstMatch
        try tap(title, app, activate: false)
        capture(app, "master259-linked-no-invented-affinity")
        XCTAssertFalse(app.links["Ver ficha original Winerim"].firstMatch.exists, "Unlisted canonical ID must not become a fake public URL")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        try tap(app.buttons["Vinos (1)"].firstMatch, app)
        let row = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "Abrir detalle de La Migratoria")).firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: 8))
        XCTAssertTrue(row.label.contains("Sin calcular"), "Reader must hear the visible affinity state")
        XCTAssertTrue(row.label.contains("Referencia del catálogo Winerim"), "Reader must hear the linked identity state")
        capture(app, "master259-batch-honest-gap")
        if row.frame.height > app.frame.height {
            for _ in 0..<3 { swipeContent(app) }
            capture(app, "master259-large-row-affinity-tail")
        }
        try tap(app.buttons["Ver si me gustará"].firstMatch, app)
        try tap(app.buttons["Corregir identificación"].firstMatch, app)
        try fill(app.textFields["Añada (opcional)"].firstMatch, "2024", app)
        try tap(app.buttons["Aplicar corrección"].firstMatch, app)
        try tap(app.buttons["Buscar este vino en Winerim"].firstMatch, app, activate: false)
        XCTAssertFalse(title.exists, "Changing harvest invalidates the linked reference")
        XCTAssertTrue(app.staticTexts["QA259 consultas locales: 2"].firstMatch.exists, "Correction must not retry lookup")
        capture(app, "master259-vintage-edit-invalidates-link")
    }

    @MainActor func testNativeMasterVintageRows283() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "vintage283-end") }
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let privacy = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if privacy.waitForExistence(timeout: 3) { try tap(privacy, app); try tap(app.buttons["Entiendo y continuar"].firstMatch, app) }
        try tap(app.switches["Una etiqueta"].firstMatch, app)
        try tap(app.buttons["QA220 cargar etiqueta local"].firstMatch, app)
        let correct = app.buttons["Corregir identificación"].firstMatch
        XCTAssertTrue(correct.waitForExistence(timeout: 45) || app.buttons["Ver si me gustará"].firstMatch.exists)
        if !correct.exists { try tap(app.buttons["Ver si me gustará"].firstMatch, app) }
        try tap(correct, app)
        // First20 img-020: the label hint reads2000; the catalogue only has2020 rows.
        try fill(app.textFields["Vino"].firstMatch, "Pinot Blanc", app)
        try fill(app.textFields["Bodega"].firstMatch, "De Lozey", app)
        try fill(app.textFields["Añada (opcional)"].firstMatch, "2000", app)
        try tap(app.buttons["Aplicar corrección"].firstMatch, app)
        XCTAssertTrue(app.staticTexts["QA283 consultas locales: 0"].firstMatch.exists, "No automatic master lookup")
        let search = app.buttons["Buscar este vino en Winerim"].firstMatch
        try tap(search, app)
        let choose = app.buttons["Esta es mi referencia"].firstMatch
        XCTAssertTrue(choose.waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["QA283 consultas locales: 2"].firstMatch.exists)
        try tap(choose, app)
        let title = app.staticTexts["Vino encontrado; faltan datos para compararlo contigo"].firstMatch
        // Copy longer than128 characters cannot be an XCUITest subscript; match the exact label instead.
        let rowsOnly = app.staticTexts.matching(NSPredicate(format: "label == %@", "Winerim tiene valores de sabor de esta referencia solo para la añada 2020. No los aplicamos a otra cosecha ni a una sin indicar.")).firstMatch
        let otherVintage = app.staticTexts.matching(NSPredicate(format: "label == %@", "Esta ficha solo recoge la añada 2020 y tu botella figura como de 2000. Si la añada no es correcta, corrígela en «Ficha e identificación» y vuelve a buscar; no usaremos datos de otra cosecha como si fueran de 2000.")).firstMatch
        try tap(title, app, activate: false)
        XCTAssertTrue(rowsOnly.exists, "Year-only rows are not described as missing data")
        XCTAssertTrue(otherVintage.exists, "The bottle year is kept and correction is offered")
        XCTAssertFalse(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "no incluye los datos")).firstMatch.exists)
        XCTAssertFalse(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "tampoco")).firstMatch.exists)
        capture(app, "vintage283-2000-rows-only-2020")
        reveal(otherVintage, app); capture(app, "vintage283-2000-next-step")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        try tap(app.buttons["Vinos (1)"].firstMatch, app)
        let row = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "Abrir detalle de Pinot Blanc")).firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: 8))
        XCTAssertTrue(row.label.contains("Añada indicada: 2000") && row.label.contains("Sin calcular") && row.label.contains("Datos de sabor solo de 2020"), row.label)
        capture(app, "vintage283-batch-row-2000")
        try tap(app.buttons["Ver si me gustará"].firstMatch, app)
        try tap(app.buttons["Corregir identificación"].firstMatch, app)
        try fill(app.textFields["Añada (opcional)"].firstMatch, "2020", app)
        try tap(app.buttons["Aplicar corrección"].firstMatch, app)
        try tap(search, app, activate: false)
        XCTAssertFalse(title.exists, "A corrected harvest needs a new explicit lookup")
        XCTAssertTrue(app.staticTexts["QA283 consultas locales: 2"].firstMatch.exists, "Correction must not retry lookup")
        try tap(search, app)
        XCTAssertTrue(choose.waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["QA283 consultas locales: 4"].firstMatch.exists)
        try tap(choose, app)
        // 285: Winerim's own 2020 values now score against the injected synthetic quiz profile.
        // 129: the reference and its harvest stay visible beneath the affinity; a one-line title is text, not a control.
        let affinity = app.otherElements.matching(NSPredicate(format: "label BEGINSWITH %@", "Afinidad orientativa:")).firstMatch
        let found = app.staticTexts["Vino encontrado en Winerim"].firstMatch
        let exact = app.staticTexts.matching(NSPredicate(format: "label == %@", "Datos de sabor de Winerim para la añada 2020: cuerpo, acidez, dulzor, tanino y fruta en una escala de 0 a 5.")).firstMatch
        XCTAssertTrue(affinity.waitForExistence(timeout: 10), "Winerim's 2020 values score")
        XCTAssertTrue(found.waitForExistence(timeout: 5), "The Winerim reference stays visible beneath the affinity")
        XCTAssertTrue(exact.exists, "Human-corrected 2020 reads the exact Winerim row")
        XCTAssertFalse(title.exists, "No missing-data gap once the exact row applies")
        capture(app, "vintage283-2020-exact-winerim")
        reveal(exact, app); capture(app, "vintage283-2020-description")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        try tap(app.buttons["Vinos (1)"].firstMatch, app)
        XCTAssertTrue(row.waitForExistence(timeout: 8))
        // 145 (owner's decision): this white's tannin of 0 is not compared, so the row says 93 (85 with it counted).
        XCTAssertTrue(row.label.contains("≈93/100") && !row.label.contains("Sin calcular"), row.label)
        capture(app, "vintage283-batch-row-2020")
    }

    @MainActor func testNativeGalleryPickerCancellation() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "gallery252-end") }
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let checkbox = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if checkbox.waitForExistence(timeout: 3) {
            try tap(checkbox, app); try tap(app.buttons["Entiendo y continuar"].firstMatch, app)
        }
        try tap(app.switches["Una etiqueta"].firstMatch, app)
        for attempt in 1...2 {
            try tap(app.buttons["Elegir de galería"].firstMatch, app)
            capture(app, "gallery252-native-source-menu-\(attempt)")
            let library = app.buttons["Photo Library"].firstMatch
            XCTAssertTrue(library.waitForExistence(timeout: 8) && library.isHittable)
            // This is the observed42pt system menu item, not an app touch target.
            library.tap()
            let cancel = app.buttons.matching(NSPredicate(format: "label IN %@", ["Cancel", "Cancelar"])).firstMatch
            XCTAssertTrue(cancel.waitForExistence(timeout: 8), "Inspect real picker AX if the native cancellation label differs")
            XCTAssertTrue(cancel.isHittable)
            capture(app, "gallery252-photos-picker-open-\(attempt)")
            cancel.tap()
            XCTAssertTrue(app.buttons["Elegir de galería"].firstMatch.waitForExistence(timeout: 8))
            XCTAssertTrue(app.staticTexts["Fotografía una etiqueta"].firstMatch.exists)
            XCTAssertFalse(app.buttons["Ver si me gustará"].firstMatch.exists, "Cancelling must not create an analysis or result")
            capture(app, "gallery252-cancelled-no-selection-\(attempt)")
        }
    }

    @MainActor func testRetainedQuizResultActions() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "result248-end") }
        XCTAssertTrue(app.buttons["Mis gustos"].waitForExistence(timeout: 15), "Use only a retained, actually completed own QA quiz")
        try tap(app.buttons["Mis gustos"].firstMatch, app)
        try tap(app.buttons["Escanear un vino"].firstMatch, app)
        XCTAssertTrue(app.staticTexts["Etiqueta de vino"].firstMatch.waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["Antes de analizar una imagen"].firstMatch.exists, "Opening a command must not acknowledge privacy automatically")
        capture(app, "result248-scan-destination-privacy-unaccepted")
        try tap(app.links["Inicio"].firstMatch, app)
        try tap(app.buttons["Mis gustos"].firstMatch, app)
        try tap(app.buttons["Elegir vino para mi comida"].firstMatch, app)
        XCTAssertTrue(app.staticTexts["En el restaurante"].firstMatch.waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["Antes de analizar una imagen"].firstMatch.exists)
        capture(app, "result248-restaurant-destination-privacy-unaccepted")
        try tap(app.links["Inicio"].firstMatch, app)
        try tap(app.buttons["Mis gustos"].firstMatch, app)
        XCTAssertFalse(app.staticTexts["Tu código Matchrim"].firstMatch.exists, "Passport must remain secondary and collapsed")
        let disclosure = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "Mi código y compartir")).firstMatch
        try tap(disclosure, app)
        XCTAssertTrue(app.staticTexts["Tu código Matchrim"].firstMatch.waitForExistence(timeout: 8))
        let qr = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "Ver mi QR")).firstMatch
        try tap(qr, app)
        let image = app.images.matching(NSPredicate(format: "label BEGINSWITH %@", "QR del pasaporte Matchrim ")).firstMatch
        try tap(image, app, activate: false)
        capture(app, "result248-local-qr-no-share-or-copy")
        try tap(app.links["Inicio"].firstMatch, app)
        try tap(app.buttons["Mis gustos"].firstMatch, app)
        let restart = app.buttons["Repetir el test"].firstMatch
        try tap(restart, app, activate: false)
        capture(app, "result248-restart-control-tail")
        try tap(restart, app)
        XCTAssertTrue(app.buttons["Comenzar el test"].firstMatch.waitForExistence(timeout: 10))
        try tap(app.links["Inicio"].firstMatch, app)
        XCTAssertTrue(app.buttons["Conocer mis gustos"].firstMatch.waitForExistence(timeout: 10))
        XCTAssertFalse(app.buttons["Mis gustos"].firstMatch.exists)
        app.terminate(); app.launch()
        XCTAssertTrue(app.buttons["Conocer mis gustos"].firstMatch.waitForExistence(timeout: 15))
        capture(app, "result248-restart-remains-reset-after-relaunch")
    }

    @MainActor func testAnonymousQuizAndHome() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "quiz225-end") }
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        capture(app, "quiz225-home-before")
        try tap(app.buttons["Conocer mis gustos"].firstMatch, app)
        try tap(app.buttons["Comenzar el test"].firstMatch, app)
        for index in 0..<20 {
            try assertQuizQuestion(index + 1, app)
            let label = ["Me gusta", "Me da igual", "No me gusta"][index % 3]
            let answer = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", label)).firstMatch
            XCTAssertTrue(answer.waitForExistence(timeout: 8))
            for _ in 0..<8 {
                if answer.isHittable && answer.frame.minY >= 0 && answer.frame.maxY <= app.frame.height { break }
                swipeContent(app)
            }
            if !answer.isHittable { capture(app, "quiz240-answer-\(index + 1)-unreachable") }
            XCTAssertTrue(answer.isHittable)
            XCTAssertGreaterThanOrEqual(answer.frame.minY, 0)
            XCTAssertLessThanOrEqual(answer.frame.maxY, app.frame.height)
            answer.tap()
            if index == 0 || index == 19 { capture(app, "quiz225-question-\(index + 1)") }
            try tap(app.buttons[index == 19 ? "Ver mi perfil" : "Siguiente"].firstMatch, app)
        }
        XCTAssertTrue(app.staticTexts["Tu perfil"].firstMatch.waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["Tus preferencias"].firstMatch.waitForExistence(timeout: 8))
        for label in ["Cuerpo", "Frescura", "Dulzor", "Taninos", "Fruta"] {
            XCTAssertTrue(app.staticTexts[label].firstMatch.exists)
        }
        let resultTitle = app.staticTexts["Tu perfil"].firstMatch
        XCTAssertGreaterThanOrEqual(resultTitle.frame.minY, 0, "Results must not inherit the last question's scroll offset")
        XCTAssertLessThanOrEqual(resultTitle.frame.maxY, app.frame.height)
        capture(app, "quiz240-results-initial")
        if app.staticTexts["Cuerpo"].firstMatch.frame.height > 35 {
            for (label, value) in [("Cuerpo", "Ligero"), ("Frescura", "Equilibrada"), ("Dulzor", "Un toque dulce"), ("Taninos", "Suaves"), ("Fruta", "Presente")] {
                try tap(app.staticTexts[label].firstMatch, app, activate: false)
                try tap(app.staticTexts[value].firstMatch, app, activate: false)
                capture(app, "quiz242-preference-\(label)")
            }
        }
        try tap(app.buttons["Escanear un vino"].firstMatch, app, activate: false)
        capture(app, "quiz225-results")
        try tap(app.links["Inicio"].firstMatch, app)
        XCTAssertTrue(app.buttons["Mis gustos"].firstMatch.waitForExistence(timeout: 10))
        XCTAssertFalse(app.buttons["Conocer mis gustos"].firstMatch.exists)
        capture(app, "quiz225-home-local-profile")
        app.terminate(); app.launch()
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        XCTAssertTrue(app.buttons["Mis gustos"].firstMatch.waitForExistence(timeout: 10))
        capture(app, "quiz225-home-reopened-local-profile")
        try tap(app.buttons["Mis gustos"].firstMatch, app)
        XCTAssertTrue(app.staticTexts["Tu perfil"].firstMatch.waitForExistence(timeout: 10), "Anonymous local tastes must reopen without requiring account sign-in")
        capture(app, "quiz245-local-tastes-reopened-without-account")
    }

    @MainActor private func assertQuizQuestion(_ number: Int, _ app: XCUIApplication) throws {
        // WKWebView may expose the interpolated counter as four text nodes.
        let prefix = app.staticTexts["Pregunta"].firstMatch
        let combined = app.staticTexts["Pregunta \(number) de 20"].firstMatch
        for _ in 0..<40 {
            if combined.exists && combined.frame.minY >= 0 && combined.frame.maxY <= app.frame.height { return }
            if prefix.exists {
                let start = prefix.frame
                let current = app.staticTexts.matching(NSPredicate(format: "label == %@", String(number)))
                    .allElementsBoundByIndex.first { element in
                        abs(element.frame.minY - start.minY) < 3
                            && abs(element.frame.minX - start.maxX) < 6
                    }
                if let current {
                    let totals = app.staticTexts.matching(NSPredicate(format: "label == %@", "20")).allElementsBoundByIndex
                    let total = totals.contains { element in
                        abs(element.frame.minY - start.minY) < 3 && element.frame.minX > current.frame.maxX + 8
                    }
                    if total { return }
                }
            }
            Thread.sleep(forTimeInterval: 0.2)
        }
        capture(app, "quiz225-counter-\(number)-unresolved")
        XCTFail("Expected visible quiz counter \(number) of20, combined or aligned WK text nodes")
        throw NSError(domain: "MatchrimQuizCounter", code: number)
    }

    @MainActor func testMaxDiscardVisualCoverage() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let checkbox = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if checkbox.waitForExistence(timeout: 3) { try tap(checkbox, app); try tap(app.buttons["Entiendo y continuar"].firstMatch, app) }
        try tap(app.switches["Una etiqueta"].firstMatch, app)
        try tap(app.buttons["QA220 cargar etiqueta local"].firstMatch, app)
        try tap(app.buttons["Corregir identificación"].firstMatch, app)
        try fill(app.textFields["Vino"].firstMatch, "Control visual QA223", app)
        let discard = app.buttons["Descartar cambios"].firstMatch
        try tap(discard, app, activate: false)
        capture(app, "max-discard-visible-before-activation-review-glyphs")
        try tap(discard, app)
        XCTAssertFalse(app.staticTexts["Cambios sin aplicar"].exists)
        try tap(app.buttons["Cerrar"].firstMatch, app)
        capture(app, "max-discard-return-no-save")
    }

    @MainActor func testLocalReanalysisRequiresReview() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let checkbox = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if checkbox.waitForExistence(timeout: 3) { try tap(checkbox, app); try tap(app.buttons["Entiendo y continuar"].firstMatch, app) }
        try tap(app.switches["Una etiqueta"].firstMatch, app)
        try tap(app.buttons["QA220 cargar etiqueta local"].firstMatch, app)
        try tap(app.buttons["Corregir identificación"].firstMatch, app)
        try fill(app.textFields["Vino"].firstMatch, "Reescaneo QA220", app)
        try tap(app.buttons["Aplicar corrección"].firstMatch, app)
        let manual = app.otherElements.matching(NSPredicate(format: "label == %@", "Reescaneo QA220")).firstMatch
        XCTAssertTrue(manual.waitForExistence(timeout: 8))
        capture(app, "rescan-before-local-reading")
        try tap(app.buttons["Reanalizar"].firstMatch, app)
        XCTAssertTrue(app.buttons["Corregir identificación"].firstMatch.waitForExistence(timeout: 45))
        XCTAssertFalse(manual.exists, "New local OCR must not retain an old manual identity")
        XCTAssertTrue(app.staticTexts["Nombre leído en la etiqueta"].firstMatch.exists)
        capture(app, "rescan-after-uncertain-no-invented-affinity")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        XCTAssertFalse(app.buttons["Guardar este vino en Por probar"].firstMatch.exists, "Reanalysis must not automatically reconfirm the old reference")
        capture(app, "rescan-still-requires-review")
    }

    @MainActor func testNativeCloseAndHubReturn() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch(); XCUIDevice.shared.orientation = .portrait
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let checkbox = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if checkbox.waitForExistence(timeout: 3) { try tap(checkbox, app); try tap(app.buttons["Entiendo y continuar"].firstMatch, app) }
        try tap(app.switches["Una etiqueta"].firstMatch, app)
        try tap(app.buttons["QA220 cargar etiqueta local"].firstMatch, app)
        let correct = app.buttons["Corregir identificación"].firstMatch
        XCTAssertTrue(correct.waitForExistence(timeout: 45))
        capture(app, "close-control-before")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        XCTAssertTrue(app.buttons["Ver si me gustará"].firstMatch.waitForExistence(timeout: 8))
        try tap(app.buttons["Volver a tipos de escaneo"].firstMatch, app)
        XCTAssertTrue(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch.waitForExistence(timeout: 8))
        capture(app, "close-return-hub")
    }

    @MainActor func testAnonymousBodegaBack() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch()
        XCUIDevice.shared.orientation = .portrait
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        try tap(app.links["Mis vinos"].firstMatch, app)
        XCTAssertTrue(app.secureTextFields["Contraseña"].firstMatch.waitForExistence(timeout: 10))
        capture(app, "bodega-anonymous-auth-boundary")
        try tap(app.buttons["Volver"].firstMatch, app)
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 10), "Back from anonymous Bodega auth must not redirect to the same login again")
        capture(app, "bodega-back-home")
    }

    @MainActor func testNativeOfflineCorrectionAndAuthBoundary() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "wine.matchrim.qa110offline220v1")
        app.terminate(); app.launch()
        XCUIDevice.shared.orientation = .portrait
        defer { capture(app, "99-end") }
        let skip = app.buttons["Saltar guía"].firstMatch
        if skip.waitForExistence(timeout: 2) && skip.isHittable { skip.tap() }
        XCTAssertTrue(app.buttons["Buscar vino o bodega"].waitForExistence(timeout: 15))
        capture(app, "01-home")
        try tap(app.links["Escanear"].firstMatch, app)
        try tap(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Botellas")).firstMatch, app)
        let checkbox = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "He leído el aviso de privacidad del escáner")).firstMatch
        if checkbox.waitForExistence(timeout: 3) {
            try tap(checkbox, app)
            try tap(app.buttons["Entiendo y continuar"].firstMatch, app)
        }
        let local = app.switches["Una etiqueta"].firstMatch
        XCTAssertTrue(local.waitForExistence(timeout: 10), "Never fall back to cloud")
        try tap(local, app)
        XCTAssertTrue(app.staticTexts["Fotografía una etiqueta"].waitForExistence(timeout: 5))
        capture(app, "02-local-mode-resident-injection-not-gallery")
        try tap(app.buttons["QA220 cargar etiqueta local"].firstMatch, app)
        let review = app.buttons["Ver si me gustará"].firstMatch
        let correct = app.buttons["Corregir identificación"].firstMatch
        XCTAssertTrue(correct.waitForExistence(timeout: 45) || review.exists, "Actual offline native OCR must finish; no model or catalogue fallback")
        capture(app, "03-native-ocr-result-catalogue-blocked")
        if !correct.exists { try tap(review, app) }
        try tap(correct, app)
        let name = app.textFields["Vino"].firstMatch
        XCTAssertTrue(name.waitForExistence(timeout: 8))
        capture(app, "04-editor-focus")
        try fill(name, "Control QA220", app)
        capture(app, "04b-name-draft-filled")
        try fill(app.textFields["Bodega"].firstMatch, "Productor QA220", app)
        try fill(app.textFields["Añada (opcional)"].firstMatch, "2023", app)
        capture(app, "05-year-keyboard")
        XCTAssertTrue(app.staticTexts["Cambios sin aplicar"].exists)
        try tap(app.buttons["Descartar cambios"].firstMatch, app)
        XCTAssertFalse(app.staticTexts["Cambios sin aplicar"].exists)
        try fill(app.textFields["Vino"].firstMatch, "Control QA220", app)
        try fill(app.textFields["Bodega"].firstMatch, "Productor QA220", app)
        try fill(app.textFields["Añada (opcional)"].firstMatch, "2023", app)
        try tap(app.buttons["Aplicar corrección"].firstMatch, app)
        XCTAssertTrue(app.otherElements.matching(NSPredicate(format: "label == %@", "Control QA220 · 2023")).firstMatch.waitForExistence(timeout: 8))
        XCTAssertFalse(app.staticTexts["Cambios sin aplicar"].exists)
        capture(app, "06-manual-correction-no-invented-score")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        try tap(app.buttons["Ver si me gustará"].firstMatch, app)
        XCTAssertTrue(app.otherElements.matching(NSPredicate(format: "label == %@", "Control QA220 · 2023")).firstMatch.waitForExistence(timeout: 8), "Correction must survive closing/reopening the current batch")
        capture(app, "07-correction-retained-current-batch")
        try tap(app.buttons["Cerrar"].firstMatch, app)
        try tap(app.buttons["Guardar este vino en Por probar"].firstMatch, app)
        XCTAssertTrue(app.secureTextFields["Contraseña"].firstMatch.waitForExistence(timeout: 10), "Anonymous save must require authentication, never claim a remote save")
        capture(app, "08-save-auth-boundary-no-credentials")
    }

    @MainActor private func fill(_ field: XCUIElement, _ value: String, _ app: XCUIApplication) throws {
        try tap(field, app)
        let current = field.value as? String ?? ""
        if !current.isEmpty {
            if field.label == "Añada (opcional)" {
                // Numeric selection differs at MAX size. Place the caret at
                // the trailing edge and clear with actual keyboard deletions.
                field.coordinate(withNormalizedOffset: CGVector(dx: 0.95, dy: 0.5)).tap()
                field.typeText(String(repeating: XCUIKeyboardKey.delete.rawValue, count: current.count))
                XCTAssertEqual(field.value as? String, "", "Existing year must actually clear before replacement")
            } else {
            // XCTest's installed iOS26 headers explicitly support this keyboard
            // modifier API; selection must not depend on the existing caret.
            field.typeKey("a", modifierFlags: .command)
            }
        }
        field.typeText(value)
        if field.label == "Añada (opcional)" { capture(app, "master259-year-field-edited") }
        XCTAssertEqual(field.value as? String, value)
    }
    @MainActor private func tap(_ element: XCUIElement, _ app: XCUIApplication, activate: Bool = true) throws {
        XCTAssertTrue(element.waitForExistence(timeout: 10))
        // MAX content can place the correction over 2,000pt below the viewport.
        // 171 (owner's decision, 1-dic-2026): 24 drags had become the exact number a passing run needed (16, 20, 21, 24
        // in builds 168-170) as the label sheet grew at the largest text, so one run in two stopped 2-3 pt short of the
        // «Corregir identificación» button. The budget is 36. What is asserted below is unchanged.
        for _ in 0..<36 {
            let body = app.otherElements.matching(NSPredicate(format: "label BEGINSWITH %@", "Contenido de la región ")).firstMatch
            let clippedControl = regionBodyControl(element)
            let frame = element.frame
            let fits = !body.exists || !clippedControl || (frame.minY >= body.frame.minY && frame.maxY <= body.frame.maxY)
            if element.isHittable && fits && frame.minY >= 0 && frame.maxY <= contentBottom(app, for: element) { break }
            if body.exists && body.frame.height > 60 {
                // Vaul skips the scrollable target itself in getScrollParent;
                // start on its content, not its padding, without a text long-press.
                let downward = frame.minY < body.frame.minY
                let missing = downward ? body.frame.minY - frame.minY + 8 : frame.maxY - body.frame.maxY + 8
                let fraction = min(0.55, max(18, missing) / body.frame.height)
                let start = downward ? 0.2 : 0.8
                let from = body.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: start))
                let to = body.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: start + (downward ? fraction : -fraction)))
                from.press(forDuration: 0.01, thenDragTo: to, withVelocity: .slow, thenHoldForDuration: 0.2)
            }
            else { swipeContent(app, downward: frame.minY < max(64, app.frame.minY)) }
        }
        XCTAssertTrue(element.isHittable, element.debugDescription)
        XCTAssertGreaterThanOrEqual(element.frame.minY, 0, "Control is above the viewport")
        XCTAssertLessThanOrEqual(element.frame.maxY, contentBottom(app, for: element) + 1, "Control is covered by the fixed tab bar")
        let body = app.otherElements.matching(NSPredicate(format: "label BEGINSWITH %@", "Contenido de la región ")).firstMatch
        if body.exists && regionBodyControl(element) {
            XCTAssertGreaterThanOrEqual(element.frame.minY, body.frame.minY - 1, "Control above visible sheet content")
            XCTAssertLessThanOrEqual(element.frame.maxY, body.frame.maxY + 1, "Control hidden behind the fixed footer")
        }
        XCTAssertGreaterThanOrEqual(element.frame.height, 43)
        XCTAssertGreaterThanOrEqual(element.frame.width, 43)
        if activate { element.tap() }
    }
    @MainActor private func regionBodyControl(_ element: XCUIElement) -> Bool {
        element.elementType == .textField || ["Aplicar corrección", "Descartar cambios", "Corregir identificación",
            "Buscar este vino en Winerim", "Esta es mi referencia", "Vino encontrado; faltan datos para compararlo contigo"].contains(element.label)
    }
    @MainActor private func contentBottom(_ app: XCUIApplication, for element: XCUIElement) -> CGFloat {
        let navigation = app.otherElements.matching(NSPredicate(format: "label BEGINSWITH %@", "Navegación principal")).firstMatch
        let home = app.links["Inicio"].firstMatch
        if navigation.exists && home.exists && home.isHittable {
            if element.elementType == .link && navigation.frame.contains(element.frame) { return app.frame.maxY }
            return navigation.frame.minY
        }
        return app.frame.maxY
    }
    @MainActor private func reveal(_ element: XCUIElement, _ app: XCUIApplication) {
        // Long MAX paragraphs may exceed the sheet; bring their first line into view for the capture.
        let body = app.otherElements.matching(NSPredicate(format: "label BEGINSWITH %@", "Contenido de la región ")).firstMatch
        for _ in 0..<12 {
            let top = body.exists ? body.frame.minY : 0, bottom = body.exists ? body.frame.maxY : app.frame.height
            if element.frame.minY >= top && element.frame.minY + 60 <= bottom { return }
            let downward = element.frame.minY < top
            let origin = body.exists && body.frame.height > 60 ? body : app
            let from = origin.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: downward ? 0.3 : 0.7))
            let to = origin.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: downward ? 0.6 : 0.4))
            from.press(forDuration: 0.01, thenDragTo: to, withVelocity: .slow, thenHoldForDuration: 0.2)
        }
    }
    @MainActor private func swipeContent(_ app: XCUIApplication, downward: Bool = false) {
        // AX main can include offscreen content. Anchor to the actual viewport,
        // otherwise MAX pages can turn a content drag into a system-edge gesture.
        let from = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: downward ? 0.35 : 0.65))
        let to = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: downward ? 0.75 : 0.25))
        from.press(forDuration: 0.01, thenDragTo: to, withVelocity: .slow, thenHoldForDuration: 0.2)
    }
    @MainActor private func capture(_ app: XCUIApplication, _ name: String) {
        let picture = XCTAttachment(screenshot: XCUIScreen.main.screenshot()); picture.name = name; picture.lifetime = .keepAlways; add(picture)
        let tree = XCTAttachment(string: app.debugDescription); tree.name = name + "-AX"; tree.lifetime = .keepAlways; add(tree)
    }
}
