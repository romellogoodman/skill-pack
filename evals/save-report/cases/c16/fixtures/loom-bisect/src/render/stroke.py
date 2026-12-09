def stroke_width(scale, width):
    # hairline strokes should stay visible when zoomed out
    return max(width * scale, 1)
