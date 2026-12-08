document.addEventListener("DOMContentLoaded", () => {

    // Confirm before deleting a task
    const deleteForms = document.querySelectorAll(
        'form[action*="/tasks/delete/"]'
    );

    deleteForms.forEach(form => {

        form.addEventListener("submit", (event) => {

            const confirmed = confirm(
                "Are you sure you want to delete this task?"
            );

            if (!confirmed) {
                event.preventDefault();
            }

        });

    });

    // Validate file size before upload
    const fileInput = document.querySelector('input[name="attachment"]');

    if (fileInput) {

        fileInput.addEventListener("change", () => {

            const file = fileInput.files[0];

            if (file && file.size > 2 * 1024 * 1024) {

                alert("File size must be less than 2 MB.");

                fileInput.value = "";

            }

        });

    }

});