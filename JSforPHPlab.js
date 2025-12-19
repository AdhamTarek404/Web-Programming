const form = document.getElementById('Form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(form);

    fetch('insert.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        console.log("Server response:", data);
        
        document.getElementById('result').innerText = data;
        
        if(data.includes("Success")) {
            alert("Message Sent Successfully!");
            form.reset();
        } else {
            alert("Error:\n" + data);
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });
});