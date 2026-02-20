document.addEventListener('DOMContentLoaded', () => {
    
    const calculateBtn = document.getElementById('calculateBtn');
    const gpaResult = document.getElementById('gpaResult');

    if (calculateBtn) {
        calculateBtn.addEventListener('click', () => {
            const m1 = parseFloat(document.getElementById('mark1').value);
            const m2 = parseFloat(document.getElementById('mark2').value);
            const m3 = parseFloat(document.getElementById('mark3').value);

            if (isNaN(m1) || isNaN(m2) || isNaN(m3)) {
                gpaResult.style.color = "#ef4444";
                gpaResult.textContent = "Please enter all marks correctly.";
                return;
            }

            const avg = (m1 + m2 + m3) / 3;
            const gpa = (avg / 20).toFixed(2);
            let classification = "";
            let statusColor = "";

            if (gpa >= 4) {
                classification = "Excellent";
                statusColor = "#22c55e";
            } else if (gpa >= 3) {
                classification = "Very Good";
                statusColor = "#3b82f6";
            } else if (gpa >= 2) {
                classification = "Good";
                statusColor = "#f59e0b";
            } else {
                classification = "Fail";
                statusColor = "#ef4444";
            }

            gpaResult.style.color = "inherit";
            gpaResult.innerHTML = `GPA: <strong>${gpa}</strong> — <span style="color: ${statusColor}; font-weight: bold;">${classification}</span>`;
        });
    }

    const progressBars = document.querySelectorAll('.progress');
    const animateSkills = () => {
        progressBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom >= 0) {
                bar.style.width = bar.getAttribute('data-width');
            }
        });
    };

    window.addEventListener('scroll', animateSkills);
    animateSkills();

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            btn.textContent = "Sending...";
            btn.disabled = true;

            setTimeout(() => {
                alert("Message sent successfully!");
                contactForm.reset();
                btn.textContent = "Send Message";
                btn.disabled = false;
            }, 1500);
        });
    }
});