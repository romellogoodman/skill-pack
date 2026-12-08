import SwiftUI

enum Theme {
    // Primary
    static let accent = Color(red: 0.388, green: 0.400, blue: 0.945)   // #6366F1
    static let accentSoft = Color(red: 0.545, green: 0.361, blue: 0.965) // #8B5CF6

    static let heroGradient = LinearGradient(
        colors: [accent, accentSoft],
        startPoint: .topLeading,
        endPoint: .bottomTrailing
    )

    static let eyebrow = Font.system(size: 11, weight: .semibold, design: .monospaced)
    static let cardRadius: CGFloat = 22

    static let warning = Color(red: 0.71, green: 0.33, blue: 0.04)
}

struct GlowCard: ViewModifier {
    func body(content: Content) -> some View {
        content
            .padding(16)
            .background(.background, in: RoundedRectangle(cornerRadius: Theme.cardRadius))
            .overlay(
                RoundedRectangle(cornerRadius: Theme.cardRadius)
                    .stroke(Color.secondary.opacity(0.2))
            )
            .shadow(color: Theme.accent.opacity(0.35), radius: 18, y: 10)
    }
}

extension View {
    func glowCard() -> some View { modifier(GlowCard()) }
}
