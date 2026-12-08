import SwiftUI

struct OnboardingView: View {
    var onStart: () -> Void
    @State private var page = 0

    private let slogans = [
        "Unleash your apiary's full potential",
        "It's not just a logbook, it's your hive's command center.",
        "Seamless inspections. Effortless insights. Happier bees.",
    ]

    var body: some View {
        ZStack {
            Theme.heroGradient.ignoresSafeArea()

            VStack(spacing: 24) {
                Text("// WELCOME TO COMBNOTE")
                    .font(Theme.eyebrow)
                    .tracking(2.4)
                    .foregroundStyle(.white.opacity(0.8))

                TabView(selection: $page) {
                    ForEach(slogans.indices, id: \.self) { index in
                        Text(slogans[index])
                            .font(.system(size: 34, weight: .bold))
                            .multilineTextAlignment(.center)
                            .foregroundStyle(.white)
                            .padding(.horizontal, 28)
                            .tag(index)
                    }
                }
                .tabViewStyle(.page)
                .frame(height: 260)

                VStack(alignment: .leading, spacing: 12) {
                    Text("✨ Smart reminders")
                    Text("📊 Powerful analytics")
                    Text("☁️ Syncs everywhere")
                }
                .font(.headline)
                .foregroundStyle(.white)

                Button(action: onStart) {
                    Text("🚀 Get Started")
                        .font(.headline)
                        .padding(.horizontal, 36)
                        .padding(.vertical, 14)
                        .background(.white, in: Capsule())
                        .foregroundStyle(Theme.accent)
                }
                .shadow(color: .white.opacity(0.5), radius: 20)

                Text("Tap Get Started to get started.")
                    .font(.footnote)
                    .foregroundStyle(.white.opacity(0.8))

                Text("Built with SwiftUI + SwiftData. Syncs via CloudKit.")
                    .font(.caption2)
                    .foregroundStyle(.white.opacity(0.6))
            }
            .padding(.vertical, 40)
        }
    }
}
