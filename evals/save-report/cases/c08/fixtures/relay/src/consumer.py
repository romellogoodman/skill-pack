VISIBILITY_TIMEOUT_S = 30


def handle(message, deliver):
    deliver(message.body)
    message.ack()
