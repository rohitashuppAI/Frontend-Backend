document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('complaintForm');
    const submitBtn = document.getElementById('submitBtn');
    const spinner = document.getElementById('spinner');
    const btnText = submitBtn.querySelector('span');
    const statusMessage = document.getElementById('statusMessage');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Hide previous messages
        statusMessage.className = 'hidden';
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            mobile: document.getElementById('mobile').value,
            city: document.getElementById('city').value,
            complaint: document.getElementById('complaint').value
        };

        // Loading state
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        spinner.style.display = 'block';

        try {
            // Using JSONPlaceholder as a dummy API
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8',
                },
                body: JSON.stringify({
                    title: `Complaint from ${formData.name}`,
                    body: formData.complaint,
                    userId: 1, // Dummy user ID
                    ...formData
                })
            });

            const data = await response.json();
            
            if (response.ok) {
                // Show success message
                showStatus(`Complaint submitted successfully! Reference ID: ${data.id}`, 'success');
                form.reset();
            } else {
                throw new Error('Failed to submit complaint');
            }
        } catch (error) {
            // Show error message
            showStatus('An error occurred while submitting your complaint. Please try again.', 'error');
            console.error('Submission error:', error);
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            spinner.style.display = 'none';
        }
    });

    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = type;
    }
});
