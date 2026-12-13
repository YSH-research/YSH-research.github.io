// About Me 의 Email 버튼: 누르면 주소를 클립보드에 복사하고 버튼 글자를 잠깐 "Copied" 로 바꾼다.
// mailto 동작은 막지 않는다 (메일 앱이 있으면 함께 열린다).
// navigation.instant 로 페이지가 바뀌어도 동작하도록 document 에 한 번만 건다.
document.addEventListener("click", function (event) {
  var button = event.target.closest("a.copy-email");
  if (!button) return;
  var address = (button.getAttribute("href") || "").replace(/^mailto:/, "");
  if (!address) return;
  var label = button.querySelector(".copy-email__label");

  function showCopied() {
    if (!label) return;
    if (!label.dataset.original) label.dataset.original = label.textContent;
    label.textContent = "Copied";
    clearTimeout(button._copyTimer);
    button._copyTimer = setTimeout(function () {
      label.textContent = label.dataset.original;
    }, 1500);
  }

  function copyWithTextarea() {
    var area = document.createElement("textarea");
    area.value = address;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (e) { /* 복사가 막혀도 mailto 는 그대로 */ }
    document.body.removeChild(area);
    showCopied();
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(address).then(showCopied, copyWithTextarea);
  } else {
    copyWithTextarea();
  }
});
