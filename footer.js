const footerPlaceholder = document.querySelector("[data-index-footer]");

if (!footerPlaceholder) {
    console.error("Could not find the shared footer placeholder.");
} else {
    fetch("index.html")
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Failed to load index.html: ${response.status}`);
            }

            return response.text();
        })
        .then((html) => {
            const indexDocument = new DOMParser().parseFromString(html, "text/html");
            const footer = indexDocument.querySelector("footer");

            if (!footer) {
                throw new Error("index.html does not contain a footer.");
            }

            footerPlaceholder.replaceWith(document.importNode(footer, true));
        })
        .catch((error) => {
            console.error("Could not load the footer from index.html.", error);
        });
}
