const boxes = document.querySelectorAll('.box');
const resultDiv = document.getElementById('result');
let sum = 0;

boxes.forEach(box => {
    box.addEventListener('click', () => {
        if (box.classList.contains('selected')) {
            box.classList.remove('selected');
            sum -= parseInt(box.dataset.value);
        } else {
            box.classList.add('selected');
            sum += parseInt(box.dataset.value);
        }
        resultDiv.textContent = `Sum: ${sum}`;
    });
});