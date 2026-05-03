function magic() {
            let name = document.getElementById('userName').value;
            
            if (name === "") {
                alert("Пожалуйста, введи имя!");
            } else {
                alert("Привет, " + name + "! Наблюдай за магией цвета.");
                
                let randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
                
                document.body.style.backgroundColor = randomColor;
            }
        }