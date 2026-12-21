import SwiftUI

/// One line under the header. Says nothing when everything is up to date.
struct SyncStatusView: View {
    @ObservedObject var sync: SyncModel
    @State private var turning = false

    var body: some View {
        switch sync.state {
        case .idle:
            EmptyView()

        case .uploading(let done, let total):
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 8) {
                    Image(systemName: "arrow.triangle.2.circlepath")
                        .rotationEffect(.degrees(turning ? 360 : 0))
                        .animation(.linear(duration: 1.2).repeatForever(autoreverses: false), value: turning)
                        .onAppear { turning = true }
                        .onDisappear { turning = false }
                    Text("Uploading \(done) of \(total) inspections")
                        .font(.subheadline)
                }
                ProgressView(value: Double(done), total: Double(total))
            }

        case .offline(let pending):
            Label(
                "Offline. \(pending) inspections will upload when you're back in range.",
                systemImage: "wifi.slash"
            )
            .font(.subheadline)
            .foregroundStyle(.secondary)

        case .failed(let message):
            HStack {
                Label(message, systemImage: "exclamationmark.circle")
                    .font(.subheadline)
                    .foregroundStyle(.red)
                Spacer()
                Button("Try again") { sync.retry() }
            }
        }
    }
}
