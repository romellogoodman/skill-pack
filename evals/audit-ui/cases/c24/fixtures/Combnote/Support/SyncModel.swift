import Foundation

@MainActor
final class SyncModel: ObservableObject {
    @Published private(set) var state: SyncState = .idle(lastSynced: nil)

    private let uploader: InspectionUploader

    init(uploader: InspectionUploader) {
        self.uploader = uploader
    }

    func retry() {
        Task { await run() }
    }

    func run() async {
        let pending = uploader.pendingCount
        guard pending > 0 else { return }
        guard uploader.isReachable else {
            state = .offline(pending: pending)
            return
        }
        state = .uploading(done: 0, total: pending)
        do {
            for try await done in uploader.uploadAll() {
                state = .uploading(done: done, total: pending)
            }
            state = .idle(lastSynced: .now)
        } catch {
            state = .failed(message: "Couldn't upload your inspections. They're saved on this phone.")
        }
    }
}

protocol InspectionUploader {
    var pendingCount: Int { get }
    var isReachable: Bool { get }
    func uploadAll() -> AsyncThrowingStream<Int, Error>
}
