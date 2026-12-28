// Uno keeps one invisible <textarea id="uno-input"> for whichever text box has focus.
// HiddenInput.css makes it visible while the body has this class.
globalThis.RichEditStage = {
  toggleHiddenInput: () => document.body.classList.toggle("show-hidden-input"),
};
