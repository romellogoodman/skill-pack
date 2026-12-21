import Foundation

struct Hive: Identifiable {
    let id: UUID
    var name: String
    var queenTag: String        // printed on the queen's marking disc, e.g. "Q-2291-B"
    var lastInspected: Date
    var daysOverdue: Int
    var frames: Int

    var needsInspection: Bool { daysOverdue > 0 }
}

enum SyncState: Equatable {
    case idle(lastSynced: Date?)
    case uploading(done: Int, total: Int)
    case offline(pending: Int)
    case failed(message: String)
}
