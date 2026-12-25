(() => {
    if (!window.HTMLDialogElement) return;

    const viewer = document.createElement('dialog');
    viewer.className = 'photo-viewer';
    viewer.setAttribute('aria-label', 'Enlarged hardware photograph');
    viewer.innerHTML = `
        <form method="dialog"><button type="button">Zoom in</button> <button autofocus>Close ×</button></form>
        <figure><div><img alt=""></div><figcaption></figcaption></figure>`;
    document.body.append(viewer);
    const image = viewer.querySelector('img');
    const zoom = viewer.querySelector('button');
    zoom.addEventListener('click', () => {
        const enlarged = viewer.classList.toggle('zoomed');
        zoom.textContent = enlarged ? 'Fit image' : 'Zoom in';
        image.parentElement.scrollTo(0, 0);
    });
    viewer.addEventListener('close', () => {
        viewer.classList.remove('zoomed');
        zoom.textContent = 'Zoom in';
    });

    for (const link of document.querySelectorAll('.hardware-photo a')) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
            event.preventDefault();
            image.alt = link.querySelector('img').alt;
            image.src = link.href;
            viewer.querySelector('figcaption').textContent = link.nextElementSibling.textContent;
            viewer.showModal();
        });
    }
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
})();
