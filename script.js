const img = document.getElementById("image");
        const dogAgeInput = document.getElementById("dogAge");
        const calculateBtn = document.getElementById("calculateBtn");
        const result = document.getElementById("result");

        calculateBtn.addEventListener("click", function () {
            const dogAge = Number(dogAgeInput.value);

            let humanAge;

            if (dogAge === 1) {
                humanAge = 15;
                img.src = "Image/paws.png";

            } else if (dogAge === 2) {
                humanAge = 24;
                img.src = "Image/paws.png";

            } else if (dogAge > 2 && dogAge <= 8) {
                humanAge = 24 + (dogAge - 2) * 4;
                img.src = "Image/adult.png";

            } else if (dogAge >= 9) {
                humanAge = 24 + (dogAge - 2) * 4;
                img.src = "Image/senior.png";


            } else {
                result.textContent = "Please enter a valid age.";
                img.src = "Image/puppy.png";
                return;
            }

            result.textContent = `Approximately ${humanAge} human years old.`;
        });