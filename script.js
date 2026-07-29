
window.onload = function() {
    const profileForm = document.getElementById('profileForm');
    const previewSection = document.getElementById('previewSection');
    const downloadBtn = document.getElementById('downloadBtn');

    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            // Reload roko
            e.preventDefault();

            // Values collect karo
            const nameInput = document.getElementById('fullName').value.trim();
            const roleInput = document.getElementById('roleTitle').value.trim();
            const skillInput = document.getElementById('skillTag').value.trim();

            // Card me text daalo
            document.getElementById('cardName').innerText = nameInput;
            document.getElementById('cardRole').innerText = roleInput;
            document.getElementById('cardSkill').innerText = skillInput;

            // Avatar initial set karo
            if (nameInput.length > 0) {
                document.getElementById('cardAvatar').innerText = nameInput.charAt(0).toUpperCase();
            }

            // Unhide section
            previewSection.classList.remove('is-hidden');

            // Scroll for mobile view
            if (window.innerWidth < 768) {
                previewSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            window.print();
        });
    }
};