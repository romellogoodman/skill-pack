class YoutubeDLError(Exception):
    pass


class DownloadError(YoutubeDLError):
    def __init__(self, msg, exc_info=None):
        super().__init__(msg)
        self.msg = msg
        self.exc_info = exc_info


class ExtractorError(YoutubeDLError):
    pass
