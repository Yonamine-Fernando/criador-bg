document.addEventListener('DOMContentLoaded', () => {

    const form = document.querySelector(".form");
    const btn = document.querySelector(".btn");
    const htmlCode = document.querySelector(".html-code");
    const cssCode = document.querySelector(".css-code");
    const preview = document.querySelector(".preview-area");


    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const description = document.querySelector("#description").value;
        try {
            const response = await fetch("https://yonamine.app.n8n.cloud/webhook/62f6e9da-6342-42b8-8f45-fb2eb40b9afa",{
                method: "POST",
                headers:{"Content-Type": "application/json"},
                body: JSON.stringify({ description })
            });

            const data = await response.json()

            const result = JSON.parse(data.output);

           
            
            htmlCode.textContent = result.code;
            
            
            cssCode.textContent = result.style;


            preview.style.display = "block";
            preview.innerHTML = result.code;
            
            let styleTag = document.createElement("style");
            if(styleTag) styleTag.remove()
            if(result.style) {
                styleTag = document.createElement("style");
                styleTag.textContent = result.style;
                document.head.appendChild(styleTag);
            }
            
    

        } catch (error) {
            console.error("Erro", error);

        } finally {

         }
    });

    function setLoading(isloading) {
        btn.innerHTML = isloading ? "Gerando Background..." : "Gerar Background";
    }


});