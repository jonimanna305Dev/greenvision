
document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("jobDetailsModal");
    const panel = document.getElementById("jobModalPanel");

    const viewButton = document.getElementById("viewJobDetails");
    const closeButton = document.getElementById("closeJobModal");
    const bottomClose = document.getElementById("modalCloseBottom");

    if (!modal || !panel || !viewButton || !closeButton) return;

    let previousFocus = null;
    let previousOverflow = "";

    //  OPEN MODAL 
    function openModal() {

        previousFocus = document.activeElement;
        previousOverflow = document.body.style.overflow;

        modal.classList.remove("hidden");
        modal.classList.add("flex");

        document.body.style.overflow = "hidden";

        // Restart Animate.css animation
        panel.classList.remove("animate__fadeInUp");
        void panel.offsetWidth;
        panel.classList.add("animate__fadeInUp");

        closeButton.focus();
    }

    //  CLOSE MODAL 
    function closeModal() {

        modal.classList.remove("flex");
        modal.classList.add("hidden");

        document.body.style.overflow = previousOverflow;

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    //  BUTTON EVENTS 
    viewButton.addEventListener("click", openModal);

    closeButton.addEventListener("click", closeModal);

    if (bottomClose) {
        bottomClose.addEventListener("click", closeModal);
    }

    //  OUTSIDE CLICK 
    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeModal();
        }

    });

    //  KEYBOARD CONTROL 
    document.addEventListener("keydown", (event) => {

        if (modal.classList.contains("hidden")) return;

        if (event.key === "Escape") {
            closeModal();
            return;
        }

        // Keep focus inside modal
        if (event.key === "Tab") {

            const focusable = Array.from(
                modal.querySelectorAll(
                    'a[href], button:not([disabled]), ' +
                    'input:not([disabled]), textarea:not([disabled]), ' +
                    'select:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
            ).filter(element => element.getClientRects().length);

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey &&
                document.activeElement === first) {

                event.preventDefault();
                last.focus();

            } else if (!event.shiftKey &&
                       document.activeElement === last) {

                event.preventDefault();
                first.focus();
            }
        }

    });

});
