

const subtitle = document.querySelector('.empty-subtitle');
const text = "معدل برمجيات مبتدئ"
const typingSpeed = 100; 
const deletingSpeed = 50; 
const pauseTime = 1500; 

let index = 0;
               
function typeDeleteLoop() {
    
    if (index <= text.length) {
        subtitle.textContent = text.slice(0, index);
        index++;
        setTimeout(typeDeleteLoop, typingSpeed);
    } 
    
    else {
        setTimeout(() => {
            let delIndex = text.length;
            function deleteLoop() {
                if (delIndex >= 0) {
                    subtitle.textContent = text.slice(0, delIndex);
                    delIndex--;
                    setTimeout(deleteLoop, deletingSpeed);
                } else {
                    index = 0; 
                    setTimeout(typeDeleteLoop, typingSpeed);
                }
            }
            deleteLoop();
        }, pauseTime);
    }
}
document.addEventListener('DOMContentLoaded', typeDeleteLoop);
