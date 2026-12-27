export function Dialog() {
  return (
    <dialog className="modal" id="modal">
      <button className="close" id="close" aria-label="Close dialog">
        {"Close ×"}
      </button>
      <div id="modal-content" />
    </dialog>
  );
}
