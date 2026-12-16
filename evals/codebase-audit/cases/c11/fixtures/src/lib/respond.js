export function sendJson(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

export function sendText(response, status, contentType, text) {
  response.writeHead(status, { 'content-type': contentType });
  response.end(text);
}

export function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}
