import SwiftUI

struct HomeView: View {
    let hives: [Hive]
    @ObservedObject var sync: SyncModel
    @State private var pulsing = false

    private let columns = [GridItem(.adaptive(minimum: 160), spacing: 16)]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                header

                SyncStatusView(sync: sync)

                Text("02 — APIARY // LIVE")
                    .font(Theme.eyebrow)
                    .tracking(2.4)
                    .foregroundStyle(Theme.accent)

                LazyVGrid(columns: columns, spacing: 16) {
                    ForEach(hives) { hive in
                        hiveCard(hive)
                    }
                }
            }
            .padding(20)
        }
        .background(alignment: .top) {
            Circle()
                .fill(Theme.accentSoft)
                .frame(width: 420, height: 420)
                .blur(radius: 90)
                .opacity(0.35)
                .offset(y: -220)
        }
        .onAppear { pulsing = true }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("01 — OVERVIEW // ACTIVE")
                .font(Theme.eyebrow)
                .tracking(2.4)
                .foregroundStyle(Theme.accent)

            HStack {
                Text("🐝 Your Hives")
                    .font(.largeTitle.bold())
                Spacer()
                HStack(spacing: 6) {
                    Circle()
                        .fill(.green)
                        .frame(width: 8, height: 8)
                        .scaleEffect(pulsing ? 1.6 : 1)
                        .opacity(pulsing ? 0.4 : 1)
                        .animation(.easeInOut(duration: 1).repeatForever(), value: pulsing)
                    Text("ONLINE")
                        .font(.caption2.weight(.bold))
                        .tracking(1.2)
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 4)
                .background(.green.opacity(0.12), in: Capsule())
            }
        }
    }

    private func hiveCard(_ hive: Hive) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(hive.name)
                .font(.headline)

            VStack(alignment: .leading, spacing: 4) {
                Text("Queen")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                Text(hive.queenTag)
                    .font(.system(.footnote, design: .monospaced))
            }
            .glowCard()

            Text("\(hive.frames) frames")
                .font(.subheadline)

            if hive.needsInspection {
                Label("Inspection overdue by \(hive.daysOverdue) days", systemImage: "exclamationmark.triangle")
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(Theme.warning)
            } else {
                Text("Inspected \(hive.lastInspected, format: .dateTime.day().month())")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .glowCard()
    }
}
