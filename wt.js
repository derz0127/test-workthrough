const workspace = document.getElementById('workspace');
const resizerV = document.getElementById('resizer-v');
const resizerH = document.getElementById('resizer-h');
const resizerCenter = document.getElementById('resizer-center');

let isDraggingV = false;
let isDraggingH = false;
let isDraggingCenter = false;

// 드래그 시작
resizerV.addEventListener('mousedown', () => isDraggingV = true);
resizerH.addEventListener('mousedown', () => isDraggingH = true);
resizerCenter.addEventListener('mousedown', () => isDraggingCenter = true);

// 드래그 중
window.addEventListener('mousemove', (e) => {
    if (!isDraggingV && !isDraggingH && !isDraggingCenter) return;

    workspace.classList.add('is-dragging');

    let x = (e.clientX / window.innerWidth) * 100;
    let y = (e.clientY / window.innerHeight) * 100;

    // 삐져나감 방지 바운더리 제한 (10% ~ 90%)
    x = Math.max(10, Math.min(x, 90));
    y = Math.max(10, Math.min(y, 90));

    if (isDraggingV || isDraggingCenter) {
        workspace.style.setProperty('--x', `${x}%`);
    }
    if (isDraggingH || isDraggingCenter) {
        workspace.style.setProperty('--y', `${y}%`);
    }
});

// 드래그 종료
window.addEventListener('mouseup', () => {
    isDraggingV = false;
    isDraggingH = false;
    isDraggingCenter = false;
    workspace.classList.remove('is-dragging');
});