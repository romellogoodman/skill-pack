def stroke_width(scale, width):
    # hairline strokes should stay visible when zoomed out
    return max(round(width * scale), 1)
