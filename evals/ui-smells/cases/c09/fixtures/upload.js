(function () {
  var form = document.getElementById("upload-form");
  var input = document.getElementById("file-input");
  var list = document.getElementById("file-list");
  var button = document.getElementById("upload-button");
  var progress = document.getElementById("progress");
  var bar = document.getElementById("progress-bar");
  var progressText = document.getElementById("progress-text");
  var errorText = document.getElementById("error-text");
  var offlineBadge = document.getElementById("offline-badge");

  var MAX_BYTES = 20 * 1024 * 1024;

  function showConnection() {
    offlineBadge.hidden = navigator.onLine;
    button.disabled = !navigator.onLine;
  }
  window.addEventListener("online", showConnection);
  window.addEventListener("offline", showConnection);
  showConnection();

  input.addEventListener("change", function () {
    list.innerHTML = "";
    Array.prototype.forEach.call(input.files, function (file) {
      var item = document.createElement("li");
      var tooBig = file.size > MAX_BYTES;
      item.textContent = file.name + (tooBig ? " is over 20 MB and won't be sent" : "");
      list.appendChild(item);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var files = Array.prototype.filter.call(input.files, function (file) {
      return file.size <= MAX_BYTES;
    });
    if (files.length === 0) return;

    var data = new FormData();
    files.forEach(function (file) {
      data.append("documents", file);
    });

    var request = new XMLHttpRequest();
    request.open("POST", "/api/intake/documents");

    errorText.hidden = true;
    progress.hidden = false;
    form.classList.add("is-uploading");
    button.disabled = true;

    request.upload.addEventListener("progress", function (e) {
      if (!e.lengthComputable) return;
      var percent = Math.round((e.loaded / e.total) * 100);
      bar.style.width = percent + "%";
      progressText.textContent = "Sending " + files.length + (files.length === 1 ? " file, " : " files, ") + percent + "%";
    });

    function finish() {
      form.classList.remove("is-uploading");
      button.disabled = !navigator.onLine;
    }

    request.addEventListener("load", function () {
      finish();
      if (request.status >= 200 && request.status < 300) {
        progressText.textContent = "Sent. Reception will see your documents before your appointment.";
        list.innerHTML = "";
        form.reset();
      } else {
        progress.hidden = true;
        progressText.textContent = "";
        errorText.hidden = false;
      }
    });

    request.addEventListener("error", function () {
      finish();
      progress.hidden = true;
      progressText.textContent = "";
      errorText.hidden = false;
    });

    request.send(data);
  });
})();
